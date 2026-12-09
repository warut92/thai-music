'use strict';

/**
 * RTTTL Parser + Player + Audio-Synced Highlighting System
 * (รองรับ Triplet Notes: 3, 6, 12, 24)
 */

var rtttlPlay = (function () {
  // =========================
  //  RTTTL PARSER
  // =========================
  function parse(rtttl) {
    console.log(rtttl);
    var statusElem = document.getElementById('status');
    if (statusElem) statusElem.innerHTML = ": กำลังเล่น";

    var REQUIRED_SECTIONS_NUM = 3;
    var SECTIONS = rtttl.split(':');

    if (SECTIONS.length !== REQUIRED_SECTIONS_NUM) {
      throw new Error('Invalid RTTTL file.');
    }

    var NAME = getName(SECTIONS[0]);
    var DEFAULTS = getDefaults(SECTIONS[1]);
    var MELODY = getData(SECTIONS[2], DEFAULTS);

    return {
      name: NAME,
      defaults: DEFAULTS,
      melody: MELODY
    };
  }

  function getName(name) {
    var MAX_LENGTH = 30; // ขยายความยาวชื่อเพลง
    if (name.length > MAX_LENGTH) {
      console.warn('Tune name exceeds 30 characters.');
    }
    return name || 'Unknown';
  }

  function getDefaults(defaults) {
    var VALUES = defaults.split(',');
    var VALUES_ARR = VALUES.map(function (value) {
      if (value === '') return {};

      var KEY_VAL = value.split('=');
      if (KEY_VAL.length !== 2) {
        throw new Error('Invalid setting ' + value);
      }

      var KEY = KEY_VAL[0];
      var VAL = KEY_VAL[1];

      // เพิ่มความยาวโน้ต Triplet (3, 6, 12, 24)
      var ALLOWED_DURATION = ['1', '2', '3', '4', '6', '8', '12', '16', '24', '32', '64'];
      var ALLOWED_OCTAVE = ['1', '2', '3', '4', '5', '6', '7'];
      var ALLOWED_BPM = [
        '25', '28', '31', '35', '40', '45', '50', '56',
        '63', '70', '80', '90', '100', '112', '125', '140',
        '160', '180', '200', '225', '250', '285', '320',
        '355', '400', '450', '500', '565', '635', '715',
        '800', '900'
      ];

      switch (KEY) {
        case 'd':
          if (ALLOWED_DURATION.indexOf(VAL) !== -1) return { duration: VAL };
          throw new Error('Invalid duration ' + VAL);
        case 'o':
          if (ALLOWED_OCTAVE.indexOf(VAL) === -1) {
            console.warn('Invalid octave ' + VAL);
          }
          return { octave: VAL };
        case 'b':
          if (ALLOWED_BPM.indexOf(VAL) === -1) {
            console.warn('Invalid BPM ' + VAL);
          }
          return { bpm: VAL };
      }
    });

    var VALUES_OBJ = _toObject({}, VALUES_ARR);
    var DEFAULT_VALUES = {
      duration: '4',
      octave: '6',
      bpm: '63'
    };

    return Object.assign(DEFAULT_VALUES, VALUES_OBJ);
  }

  function _toObject(obj, arr) {
    if (arr.length === 0) return obj;
    var newObj = Object.assign(obj, arr[0]);
    return _toObject(newObj, arr.slice(1));
  }

  function getData(melody, defaults) {
    var NOTES = melody.split(',');
    var BEAT_EVERY = 60000 / parseInt(defaults.bpm);

    return NOTES.map(function (note) {
      // ปรับ Regex รองรับตัวเลขสัดส่วนโน้ตทุกรูปแบบ (\d+)
      // r = ตัวหยุดที่เติมให้แนวบน-ล่างยาวเท่ากัน (โน้ต 2 บรรทัด): เงียบ และไม่นับเป็นตำแหน่งไฮไลต์
      var NOTE_REGEX = /(\d+)?((?:[a-g]|h|p|r)#?){1}(\.?)([1-7])?/;
      var NOTE_PARTS = note.match(NOTE_REGEX);

      if (!NOTE_PARTS) {
        throw new Error('Invalid note format: ' + note);
      }

      var NOTE_DURATION = NOTE_PARTS[1] || parseInt(defaults.duration);
      var NOTE = NOTE_PARTS[2] === 'h' ? 'b' : NOTE_PARTS[2];
      var NOTE_DOTTED = NOTE_PARTS[3] === '.';
      var NOTE_OCTAVE = NOTE_PARTS[4] || parseInt(defaults.octave);

      // ความยาวเวลาจริงของโน้ต (วินาที)
      var totalDurationSec = _calculateDuration(BEAT_EVERY, parseFloat(NOTE_DURATION), NOTE_DOTTED) / 1000;

      // คำนวณจำนวนตำแหน่ง Highlight (Sub-beats)
      var durVal = parseFloat(NOTE_DURATION);
      var subBeatCount = Math.round(8 / durVal);

      if (NOTE_DOTTED) {
        subBeatCount = Math.round(subBeatCount * 1.5);
      }
      if (subBeatCount < 1) subBeatCount = 1;

      return {
        note: NOTE,
        octave: NOTE_OCTAVE,   // เก็บไว้คำนวณความถี่ใหม่เมื่อเปลี่ยนคีย์/ช่วงทบเสียงขณะเล่น
        duration: totalDurationSec,
        frequency: _calculateFrequency(NOTE, NOTE_OCTAVE),
        subBeatCount: subBeatCount,
        pad: NOTE === 'r'
      };
    });
  }

  function _calculateFrequency(note, octave) {
    if (note === 'p' || note === 'r') return 0;

    let kElem = document.getElementById('key');
    let oElem = document.getElementById('octave');
    let k = kElem ? Number(kElem.value) : 0;
    let o = oElem ? Number(oElem.value) : 1;

    // ====== เสียงในดนตรีไทย ======
    if (k > 11) {
      let thaiBase;

      if (k === 12) {
        thaiBase = {
          'c': 230.3, 'd': 254.2, 'e': 280.7,
          'f': 309.9, 'g': 342.2, 'a': 377.8, 'b': 417.2
        };
        o = 1;
      } else if (k === 13) {
        thaiBase = {
          'c': 254.2, 'd': 280.7, 'e': 309.9,
          'f': 342.2, 'g': 377.8, 'a': 417.2, 'b': 460.6
        };
        o = 1;
      }

      var noteOrder = [
        'c', 'c#', 'd', 'd#', 'e', 'f',
        'f#', 'g', 'g#', 'a', 'a#', 'b'
      ];

      var baseNote = note.replace('#', '');
      var baseFreq = thaiBase ? thaiBase[baseNote] : 230.3;

      if (!baseFreq || !isFinite(baseFreq)) {
        baseFreq = 230.3;
      }

      var semitoneShift = noteOrder.indexOf(note) - noteOrder.indexOf(baseNote);
      if (!isFinite(semitoneShift)) {
        semitoneShift = 0;
      }

      var octaveMultiplier = Math.pow(2, o - 1);
      var freq = baseFreq * Math.pow(2, semitoneShift / 12) * octaveMultiplier;
      var freqAdjusted = freq * Math.pow(2, octave - 4);

      return Math.round(freqAdjusted * 10) / 10;
    }

    // ====== เสียงดนตรีตะวันตก ======
    var DO4 = 466.164 * Math.pow(2, k / 12);
    var octaveMultiplier = Math.pow(2, o - 1);
    DO4 *= octaveMultiplier;

    var N = _calculateSemitonesFromC4(note, octave);
    var FREQUENCY = DO4 * Math.pow(2, N / 12);

    if (!isFinite(FREQUENCY)) {
      FREQUENCY = 0;
    }

    return Math.round(FREQUENCY * 10) / 10;
  }

  function _calculateSemitonesFromC4(note, octave) {
    var NOTE_ORDER = ['c', 'c#', 'd', 'd#', 'e', 'f', 'f#', 'g', 'g#', 'a', 'a#', 'b'];
    var MIDDLE_OCTAVE = 4;
    var SEMITONES_IN_OCTAVE = 12;
    var OCTAVE_JUMP = (octave - MIDDLE_OCTAVE) * SEMITONES_IN_OCTAVE;
    return NOTE_ORDER.indexOf(note) + OCTAVE_JUMP;
  }

  function _calculateDuration(beatEvery, noteDuration, isDotted) {
    var DURATION = beatEvery * 4 / noteDuration;
    var PROLONGED = isDotted ? DURATION / 2 : 0;
    return DURATION + PROLONGED;
  }

  // =========================
  //  PLAYER + HIGHLIGHT SYSTEM
  // =========================
  var shouldStop = false;
  var currentActiveNote = null;
  var animFrameId = null;
  var audioCtx = null;
  var schedTimer = null;

  // ===== ปรับความเร็วขณะเล่น (realtime tempo) =====
  // ความยาวโน้ตจาก parse() คิดตาม BPM ในหัวเพลง (baseBpm)
  // เวลาเล่นจริง = ความยาวเดิม × tempoScale โดย tempoScale = baseBpm / BPM ปัจจุบัน
  // โน้ตถูกจัดคิวล่วงหน้าเพียงช่วงสั้น ๆ (LOOKAHEAD) จึงเปลี่ยนความเร็วได้ตั้งแต่โน้ตถัดไป
  var LOOKAHEAD = 0.2;        // วินาทีที่จัดคิวเสียงล่วงหน้า
  var SCHED_INTERVAL = 25;    // ms ระหว่างรอบจัดคิว
  var baseBpm = 0;
  var tempoScale = 1;
  var player = null;          // สถานะการเล่นของเพลงปัจจุบัน

  function setTempo(bpm) {
    bpm = parseFloat(bpm);
    if (!(bpm > 0) || !(baseBpm > 0)) return;
    tempoScale = baseBpm / bpm;
  }

  // rtttl = ข้อความ rtttl หรือรายการหลายแนว (โน้ต 2 บรรทัด) ที่เล่นพร้อมกันด้วยนาฬิกาเดียวกัน
  //   แนวแรกใช้ไฮไลต์โน้ต · ทุกแนวใช้ความเร็วและเสียงเดียวกัน
  // opts.preview = เสียงตัวอย่าง (กดคีย์บอร์ดบนจอ): ไม่ไฮไลต์โน้ตในเพลง
  function play(rtttl, opts) {
    try {
      stop();
      shouldStop = false;

      // แต่ละแนว: ข้อความ rtttl หรือ { rtttl, kit } (kit = เครื่องประกอบจังหวะ: 'ching' / 'klong')
      var items = Array.isArray(rtttl) ? rtttl : [rtttl];
      var parsedAll = items.map(function (it) {
        var pr = parse(typeof it === 'string' ? it : it.rtttl);
        pr.kit = typeof it === 'string' ? null : (it.kit || null);
        return pr;
      });
      var parsedRtttl = parsedAll[0];
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();

      baseBpm = parseInt(parsedRtttl.defaults.bpm, 10) || 0;
      tempoScale = 1;   // เริ่มที่ BPM ตามหัวเพลง (ช่อง ♩ = ซิงก์กับหัวเพลงอยู่แล้ว)

      var typeElem = document.getElementById('type');
      var waveType = typeElem ? typeElem.value : 'sine';
      // หลายแนวดังพร้อมกัน: ลดความดังรวมไม่ให้เสียงแตก
      var out = audioCtx.createGain();
      // ตัวจำกัดเสียง: เครื่องดนตรี + ฉิ่ง + กลองดังพร้อมกันแล้วไม่แตก
      var limiter = audioCtx.createDynamicsCompressor ? audioCtx.createDynamicsCompressor() : null;
      if (limiter) {
        limiter.threshold.value = -4;
        limiter.knee.value = 3;
        limiter.ratio.value = 20;
        limiter.attack.value = 0.001;
        limiter.release.value = 0.12;
        out.connect(limiter);
        // ชั้นสุดท้าย: โค้งเสียงนุ่ม ๆ ไม่ให้ยอดคลื่นเกินเต็มสเกล (ตัวจำกัดเสียงตามยอดที่มาเร็วไม่ทัน)
        var clip = audioCtx.createWaveShaper ? audioCtx.createWaveShaper() : null;
        if (clip) {
          clip.curve = _softClipCurve();
          limiter.connect(clip);
          clip.connect(audioCtx.destination);
        } else {
          limiter.connect(audioCtx.destination);
        }
      } else {
        out.connect(audioCtx.destination);
      }
      // ช่องเสียงแยก: เครื่องดนตรี (โน้ตเพลง) / ฉิ่ง / กลองแขก → เสียงหลัก
      var bus = {};
      Object.keys(VOLUME).forEach(function (k) {
        if (k === 'master') return;
        bus[k] = audioCtx.createGain();
        bus[k].connect(out);
      });
      var p = player = {
        ctx: audioCtx,
        out: out,
        bus: bus,
        multi: parsedAll.length > 1,
        // แต่ละแนว: timeline/nextNoteId = ลำดับจังหวะย่อยสำหรับไฮไลต์ของแนวนั้น
        voices: parsedAll.map(function (pr) { return { melody: pr.melody, kit: pr.kit, nextIndex: 0, nextTime: 0, timeline: [], nextNoteId: 1 }; }),
        waveType: waveType,
        // เสียงเครื่องดนตรี (soundfont.js) แทนคลื่นสังเคราะห์
        instrument: window.Soundfont && Soundfont.isInstrument(waveType) ? waveType : null,
        soundType: waveType,                // ค่า #type ล่าสุดที่เลือก (อาจยังโหลดเสียงไม่เสร็จ)
        pitchSig: _pitchSig(),              // คีย์|ช่วงทบเสียง ที่ใช้คำนวณ melody[].frequency
        preview: !!(opts && opts.preview)
      };

      _applyVolume(p, true);

      var start = function () {
        if (shouldStop || p !== player) return;   // กดหยุด/เล่นใหม่ระหว่างโหลดเสียง
        var t0 = p.ctx.currentTime + 0.05;
        p.voices.forEach(function (v) { v.nextTime = t0; });
        _scheduleAhead(p);
        schedTimer = setInterval(function () { _scheduleAhead(p); }, SCHED_INTERVAL);
        _syncHighlight(p);
      };

      if (p.instrument) {
        // โหลด/ถอดรหัสเสียงของโน้ตที่ใช้ให้ครบก่อนเริ่ม จังหวะจะได้ไม่สะดุด
        var statusElem = document.getElementById('status');
        if (statusElem) statusElem.innerHTML = ': กำลังโหลดเสียง ' + Soundfont.info(p.instrument).label + '…';
        Soundfont.prepare(p.instrument, _freqsFrom(p))
          .then(function () {
            if (statusElem && p === player) statusElem.innerHTML = ': กำลังเล่น';
            start();
          })
          .catch(function (err) {
            if (p !== player) return;
            if (statusElem) statusElem.innerHTML = ': ' + err.message + ' ใช้เสียง Sine แทน';
            p.instrument = null;
            p.waveType = 'sine';
            start();
          });
      } else {
        start();
      }
    } catch (err) {
      alert(err);
    }
  }

  function stop() {
    shouldStop = true;

    if (schedTimer) {
      clearInterval(schedTimer);
      schedTimer = null;
    }

    if (animFrameId) {
      cancelAnimationFrame(animFrameId);
      animFrameId = null;
    }

    if (audioCtx) {
      try {
        audioCtx.close();
      } catch (e) {}
      audioCtx = null;
    }
    player = null;

    clearHighlight();
    var statusElem = document.getElementById('status');
    if (statusElem) statusElem.innerHTML = ": สั่งหยุด";
  }

  // แจ้งตำแหน่งโน้ตที่กำลังเล่น (null = หยุด/จบ) ให้ส่วนอื่นของหน้าใช้
  // เช่น ตัวแสดงตำแหน่งในหน้าพิมพ์โน้ต: document.addEventListener('rtttl:note', ...)
  // detail.noteIndex = แนวแรก, detail.noteIndexes = ทุกแนว (null = แนวนั้นไม่มีโน้ตเล่นอยู่)
  var lastEmittedIndex = null;
  function emitNote(noteIndex, all) {
    all = all || [noteIndex];
    var key = noteIndex === null && all.every(function (x) { return x === null; }) ? null : all.join(',');
    if (key === lastEmittedIndex) return;
    lastEmittedIndex = key;
    document.dispatchEvent(new CustomEvent('rtttl:note', { detail: { noteIndex: noteIndex, noteIndexes: all } }));
  }

  function highlightStep(noteIndex, all) {
    emitNote(noteIndex, all);
    var elem = document.getElementById('note-' + noteIndex);
    if (currentActiveNote === elem) return;

    clearHighlight(true);

    if (elem) {
      elem.style.backgroundColor = '#ffeb3b';
      elem.style.color = '#000000';
      currentActiveNote = elem;
    }
  }

  // keepEmitted = true: ล้างเฉพาะไฮไลต์ในตาราง (ใช้ตอนเปลี่ยนโน้ต) ไม่แจ้งว่าหยุดเล่น
  function clearHighlight(keepEmitted) {
    if (!keepEmitted) emitNote(null);
    if (currentActiveNote) {
      currentActiveNote.style.backgroundColor = '';
      currentActiveNote.style.color = '';
      currentActiveNote = null;
    }
  }

  // ===== ระดับความดัง (0–100%): เสียงหลัก / เครื่องดนตรี / ฉิ่ง / กลองแขก =====
  // เก็บใน localStorage 'volume' · เปลี่ยนขณะเล่นได้ทันที
  var VOL_MAX = 200;   // สูงสุด 200% (เกิน 100% = ขยายเสียง · ตัวจำกัดเสียงกันแตก)
  var VOLUME = { master: 100, melody: 100, ching: 100, klong: 100 };
  try {
    var savedVol = JSON.parse(localStorage.getItem('volume') || '{}');
    Object.keys(VOLUME).forEach(function (k) {
      var v = Number(savedVol[k]);
      if (savedVol[k] !== undefined && isFinite(v)) VOLUME[k] = Math.max(0, Math.min(VOL_MAX, v));
    });
  } catch (e) {}

  // ความดังตามการได้ยิน: ยกกำลัง 2 ให้แถบเลื่อนช่วงล่างละเอียดขึ้น
  // 100% เว้นที่ว่างไว้ (HEADROOM) ให้ปรับขึ้นถึง 200% แล้วยังดังขึ้นได้จริง
  var HEADROOM = 0.5;
  function _gainOf(pct) { var x = pct / 100; return x * x; }
  var softCurve = null;
  function _softClipCurve() {
    if (softCurve) return softCurve;
    var n = 2048, c = new Float32Array(n), knee = 0.8;
    for (var i = 0; i < n; i++) {
      var x = i / (n - 1) * 2 - 1, a = Math.abs(x);
      // ต่ำกว่า knee = ผ่านตรง ๆ · สูงกว่า = โค้งเข้าหา 1 (ไม่เกิน)
      var y = a <= knee ? a : knee + (1 - knee) * Math.tanh((a - knee) / (1 - knee));
      c[i] = x < 0 ? -y : y;
    }
    return (softCurve = c);
  }

  function _applyVolume(p, instant) {
    if (!p || !p.ctx) return;
    var t = p.ctx.currentTime;
    var set = function (node, value) {
      if (!node) return;
      if (instant || !node.gain.setTargetAtTime) node.gain.value = value;
      else node.gain.setTargetAtTime(value, t, 0.015);   // เปลี่ยนนุ่ม ๆ ไม่มีเสียงคลิก
    };
    // หลายแนวดังพร้อมกัน: ลดความดังรวมไม่ให้เสียงแตก
    set(p.out, _gainOf(VOLUME.master) * HEADROOM * (p.multi ? 0.6 : 1));
    Object.keys(p.bus).forEach(function (k) { set(p.bus[k], _gainOf(VOLUME[k])); });
  }

  function setVolume(name, pct) {
    if (!(name in VOLUME)) return;
    VOLUME[name] = Math.max(0, Math.min(VOL_MAX, Number(pct) || 0));
    try { localStorage.setItem('volume', JSON.stringify(VOLUME)); } catch (e) {}
    _applyVolume(player, false);
  }
  function getVolume(name) { return name ? VOLUME[name] : Object.assign({}, VOLUME); }

  // ===== เปลี่ยนเสียงขณะเล่น: คีย์ / ช่วงทบเสียง / คลื่นเสียง / เครื่องดนตรี =====
  // ตรวจทุกรอบจัดคิว โน้ตที่จัดคิวไปแล้ว (ไม่เกิน LOOKAHEAD) เล่นเสียงเดิม ตั้งแต่โน้ตถัดไปใช้เสียงใหม่
  function _pitchSig() {
    var kElem = document.getElementById('key');
    var oElem = document.getElementById('octave');
    return (kElem ? kElem.value : '') + '|' + (oElem ? oElem.value : '');
  }

  function _syncSound(p) {
    // คีย์ / ช่วงทบเสียง: คำนวณความถี่ของโน้ตที่ยังไม่เล่นใหม่
    var sig = _pitchSig();
    if (sig !== p.pitchSig) {
      p.pitchSig = sig;
      p.voices.forEach(function (v) {
        for (var i = v.nextIndex; i < v.melody.length; i++) {
          var m = v.melody[i];
          m.frequency = _calculateFrequency(m.note, m.octave);
        }
      });
      // เครื่องดนตรี: โหลดเสียงของระดับใหม่ (ระหว่างโหลดใช้ไฟล์เสียงที่ใกล้ที่สุดที่มีอยู่แล้ว)
      if (p.instrument) Soundfont.prepare(p.instrument, _freqsFrom(p)).catch(function () {});
    }

    // คลื่นเสียง / เครื่องดนตรี
    var typeElem = document.getElementById('type');
    var type = typeElem ? typeElem.value : p.soundType;
    if (type === p.soundType) return;
    p.soundType = type;
    var isInst = window.Soundfont && Soundfont.isInstrument(type);
    if (!isInst) {
      p.instrument = null;
      p.waveType = type;
      return;
    }
    // เครื่องดนตรีใหม่: เล่นเสียงเดิมต่อจนโหลดเสร็จ แล้วจึงสลับ
    var statusElem = document.getElementById('status');
    if (statusElem && !p.preview) statusElem.innerHTML = ': กำลังโหลดเสียง ' + Soundfont.info(type).label + '…';
    Soundfont.prepare(type, _freqsFrom(p))
      .then(function () {
        if (p !== player || p.soundType !== type) return;
        p.instrument = type;
        if (statusElem && !p.preview) statusElem.innerHTML = ': กำลังเล่น';
      })
      .catch(function (err) {
        if (p !== player || p.soundType !== type) return;
        if (statusElem && !p.preview) statusElem.innerHTML = ': ' + err.message;
      });
  }

  // ความถี่ของโน้ตที่ยังไม่เล่นของทุกแนว
  function _freqsFrom(p) {
    var out = [];
    p.voices.forEach(function (v) {
      if (v.kit) return;   // เครื่องประกอบจังหวะ: เสียงสังเคราะห์ ไม่ต้องโหลด
      for (var i = v.nextIndex; i < v.melody.length; i++) out.push(v.melody[i].frequency);
    });
    return out;
  }
  function _allScheduled(p) {
    return p.voices.every(function (v) { return v.nextIndex >= v.melody.length; });
  }

  // จัดคิวโน้ตที่จะเริ่มภายในช่วง LOOKAHEAD ด้วยความเร็วปัจจุบัน
  function _scheduleAhead(p) {
    if (shouldStop || p !== player) return;
    _syncSound(p);
    var ctx = p.ctx;
    var horizon = ctx.currentTime + LOOKAHEAD;

    p.voices.forEach(function (v, vi) {
      while (v.nextIndex < v.melody.length && v.nextTime < horizon) {
        var item = v.melody[v.nextIndex];
        var noteDuration = item.duration * tempoScale;
        if (v.kit) _scheduleDrum(p, v.kit, item, v.nextTime);
        else _scheduleNote(p, item, v.nextTime, noteDuration);
        // ตำแหน่งไฮไลต์ของแนวนี้ (ตัวหยุดที่เติมไม่มีตำแหน่งในโน้ต)
        if (!item.pad) {
          var subBeats = item.subBeatCount;
          var stepDuration = noteDuration / subBeats;
          for (var i = 0; i < subBeats; i++) {
            v.timeline.push({
              startTime: v.nextTime + (i * stepDuration),
              endTime: v.nextTime + ((i + 1) * stepDuration),
              noteIndex: v.nextNoteId + i
            });
          }
          v.nextNoteId += subBeats;
        }
        v.nextTime += noteDuration;
        v.nextIndex++;
      }
    });

    if (_allScheduled(p) && schedTimer) {
      clearInterval(schedTimer);
      schedTimer = null;
    }
  }

  // ===== เครื่องประกอบจังหวะ (เสียงสังเคราะห์แบบ General MIDI) =====
  // โน้ต c d e f (พิมพ์ 1 2 3 4): ฉิ่ง 1 = Open Triangle, 2 = Mute Triangle · กลองแขก 1 = Low Conga, 2 = Bass Drum, 3 = Hi Bongo, 4 = Mute Hi Conga
  var KIT_SOUNDS = {
    ching: { c: 'openTriangle', d: 'muteTriangle' },
    klong: { c: 'lowConga', d: 'bassDrum', e: 'hiBongo', f: 'muteHiConga' }
  };
  function _scheduleDrum(p, kit, item, when) {
    if (item.note === 'p' || item.note === 'r') return;
    var name = KIT_SOUNDS[kit] && KIT_SOUNDS[kit][item.note.replace('#', '')];
    if (name) _drum(p.ctx, p.bus[kit] || p.out, name, when);
  }
  function _drum(ctx, out, name, t) {
    // ชุดกลองกลาง (script/drumkit.js) ใช้ร่วมกับหน้าทดสอบเสียง · ไม่มีไฟล์นั้น = ใช้เสียงด้านล่าง
    if (window.DrumKit && DrumKit.play(ctx, out, name, t)) return;
    var g = ctx.createGain();
    g.connect(out);
    var tone = function (type, f0, f1, sweep, end) {
      var o = ctx.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(f0, t);
      if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + sweep);
      o.connect(g);
      o.start(t);
      o.stop(t + end);
      return o;
    };
    if (name === 'bassDrum') {
      g.gain.setValueAtTime(1, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
      tone('sine', 140, 48, 0.12, 0.42);
    } else if (name === 'lowConga') {
      // GM 64: กลองหนังเสียงต่ำ ก้องพอประมาณ
      g.gain.setValueAtTime(0.8, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
      tone('sine', 200, 165, 0.06, 0.34);
    } else if (name === 'hiBongo') {
      // GM 60: เสียงสูง สั้น แหลม
      g.gain.setValueAtTime(0.7, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      tone('sine', 440, 400, 0.03, 0.16);
      tone('triangle', 880, 800, 0.02, 0.05);
    } else if (name === 'muteHiConga') {
      // GM 62: กลองเสียงสูงแบบอุดหน้า (ตบเบา ๆ เสียงด้าน สั้นมาก)
      g.gain.setValueAtTime(0.75, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      tone('sine', 330, 290, 0.02, 0.09);
      tone('triangle', 660, 600, 0.01, 0.04);
    } else {
      // triangle: เสียงโลหะแหลมหลายความถี่ · open = ก้องยาว, mute = สั้น (จับไว้)
      var len = name === 'openTriangle' ? 1.4 : 0.09;
      g.gain.setValueAtTime(0.16, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + len);
      [4186, 5274, 6645, 8372].forEach(function (f) { tone('sine', f, f, 0, len + 0.02); });
    }
  }

  function _scheduleNote(p, item, when, noteDuration) {
    var ctx = p.ctx;
    var smp = item.frequency > 0 && p.instrument ? Soundfont.sample(p.instrument, item.frequency) : null;
    if (smp) {
      // เสียงเครื่องดนตรี: เล่นไฟล์เสียงสากลที่ใกล้ที่สุด ปรับ playbackRate ให้ได้ความถี่ตรง
      var src = ctx.createBufferSource();
      var gain = ctx.createGain();
      src.buffer = smp.buffer;
      src.playbackRate.value = smp.rate;
      src.connect(gain);
      gain.connect(p.bus.melody);
      var ring = Soundfont.info(p.instrument).ring
        ? Math.min(smp.buffer.duration / smp.rate, noteDuration + Soundfont.RING_TIME)
        : noteDuration;
      gain.gain.setValueAtTime(1, when);
      gain.gain.setTargetAtTime(0, when + Math.max(0.01, ring - 0.03), 0.03);   // ค่อย ๆ เบาลง ไม่ให้มีเสียงคลิก
      src.start(when);
      src.stop(when + ring + 0.2);
    } else if (item.frequency > 0) {
      var osc = ctx.createOscillator();
      osc.type = p.instrument ? 'sine' : p.waveType;   // เครื่องดนตรีที่ไม่มีไฟล์เสียงโน้ตนั้น ใช้ sine แทน
      osc.frequency.value = item.frequency;
      osc.connect(p.bus.melody);
      osc.start(when);
      osc.stop(when + noteDuration);
    }
  }

  // เวลาของเสียงที่ "ได้ยิน" อยู่ตอนนี้ (นาฬิกาเดียวกับที่จัดคิวเสียง)
  // ctx.currentTime = เวลาที่ระบบกำลังประมวลผลเสียง ซึ่งยังต้องผ่านบัฟเฟอร์และลำโพงอีกช่วงหนึ่ง
  // (สาย/ลำโพงในเครื่อง ~10–50 ms, หูฟังบลูทูธ ~100–300 ms) จึงหักความหน่วงนี้ออก ไม่ให้ไฮไลต์นำหน้าเสียง
  // ชดเชยเพิ่มเอง (ms): บางเครื่อง/หูฟังบลูทูธรายงานความหน่วงไม่ครบ · บวก = ไฮไลต์ช้าลง
  var hlDelay = 0;
  try { hlDelay = Number(localStorage.getItem('hlDelay')) || 0; } catch (e) {}
  function setHighlightDelay(ms) {
    hlDelay = Math.max(-500, Math.min(1000, Number(ms) || 0));
    try { localStorage.setItem('hlDelay', String(hlDelay)); } catch (e) {}
  }
  function getHighlightDelay() { return hlDelay; }

  function _heardTime(ctx) {
    return _outputTime(ctx) - hlDelay / 1000;
  }
  function _outputTime(ctx) {
    if (ctx.getOutputTimestamp) {
      var ts = ctx.getOutputTimestamp();
      if (ts && ts.contextTime > 0 && ts.performanceTime > 0 && window.performance) {
        var t = ts.contextTime + (performance.now() - ts.performanceTime) / 1000;
        if (t <= ctx.currentTime && t > ctx.currentTime - 1) return t;
      }
    }
    return ctx.currentTime - (ctx.baseLatency || 0) - (ctx.outputLatency || 0);
  }

  function _syncHighlight(p) {
    if (shouldStop || p !== player) return;

    var now = _heardTime(p.ctx);
    var active = p.voices.map(function (v) {
      var timeline = v.timeline;
      // ตัดช่วงที่เล่นผ่านไปแล้วทิ้ง
      while (timeline.length && timeline[0].endTime <= now) timeline.shift();
      var item = timeline[0];
      if (v.kit) return null;   // เครื่องประกอบจังหวะ: ไม่มีตำแหน่งในโน้ตเพลง (ใช้ timeline ตรวจจบเพลงอย่างเดียว)
      return item && now >= item.startTime && now < item.endTime ? item.noteIndex : null;
    });
    var any = active.some(function (x) { return x !== null; });

    if (any) {
      if (!p.preview) highlightStep(active[0], active);
    } else if (_allScheduled(p) &&
               p.voices.every(function (v) { return !v.timeline.length && now >= v.nextTime; })) {
      clearHighlight();
      var statusElem = document.getElementById('status');
      if (statusElem && !p.preview) statusElem.innerHTML = ": จบเพลง";
      return;
    }

    animFrameId = requestAnimationFrame(function () {
      _syncHighlight(p);
    });
  }

  return {
    parse: parse,
    play: play,
    stop: stop,
    setTempo: setTempo,
    setVolume: setVolume,
    getVolume: getVolume,
    setHighlightDelay: setHighlightDelay,
    getHighlightDelay: getHighlightDelay
  };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = rtttlPlay;
} else {
  window.rtttlPlay = rtttlPlay;
}