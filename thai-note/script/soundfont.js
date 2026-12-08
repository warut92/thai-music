'use strict';

/**
 * เสียงเครื่องดนตรีจาก soundfont (FluidR3_GM, MIT) ผ่าน gleitz/midi-js-soundfonts
 * - ไฟล์เสียงอัดไว้ตามระดับเสียงสากล: ใช้โน้ตสากลที่ใกล้ที่สุด แล้วปรับ playbackRate
 *   ให้ได้ความถี่ที่ rtttl.js คำนวณ (รองรับระดับเสียงไทย เครื่องสาย/ปี่พาทย์)
 * - rtttl.js เรียก prepare() ก่อนเล่น (โหลด/ถอดรหัสเฉพาะโน้ตที่ใช้) แล้วใช้ sample() ตอนจัดคิวเสียง
 */
var Soundfont = (function () {
  var BASE = 'https://gleitz.github.io/midi-js-soundfonts/FluidR3_GM/';
  // ring = true: เสียงตี/ดีด ปล่อยให้เสียงค้างหลังจบโน้ตได้อีกเล็กน้อย, false: เสียงเป่า หยุดตามความยาวโน้ต
  // font = ไฟล์เสียงที่ใช้ (ไม่ระบุ = ชื่อเดียวกับ key), octave = เลื่อนช่วงเสียงขึ้น/ลง (ทบ)
  // เครื่องดนตรีไทย: ใช้เสียง GM ตามไฟล์ MIDI วงปี่พาทย์ (แขกบรเทศชั้นเดียว.mid) ยกเว้นกลองและฉิ่ง
  var INSTRUMENTS = {
    thai_khlui: { label: 'ขลุ่ยเพียงออ', font: 'pan_flute', ring: false },
    thai_ranat_ek: { label: 'ระนาดเอก', font: 'kalimba', ring: true },
    thai_ranat_thum: { label: 'ระนาดทุ้ม', font: 'kalimba', ring: true, octave: -1 },
    thai_khong_yai: { label: 'ฆ้องวงใหญ่', font: 'vibraphone', ring: true },
    thai_khong_lek: { label: 'ฆ้องวงเล็ก', font: 'acoustic_grand_piano', ring: true, octave: 1 },
    xylophone: { label: 'Xylophone', ring: true },
    marimba: { label: 'Marimba', ring: true },
    flute: { label: 'Flute', ring: false },
    koto: { label: 'Koto', ring: true },
    acoustic_grand_piano: { label: 'Piano', ring: true },
    clarinet: { label: 'Clarinet', ring: false }
  };
  var RING_TIME = 0.6;   // วินาทีที่เสียงตี/ดีดค้างต่อหลังจบโน้ต

  window.MIDI = window.MIDI || {};
  window.MIDI.Soundfont = window.MIDI.Soundfont || {};

  var fonts = {};     // name -> Promise<{ "C4": "data:audio/mp3;base64,..." }>
  var buffers = {};   // name -> { midi: AudioBuffer }
  var decoder = null;
  var NOTE_NAMES = { C: 0, Db: 1, D: 2, Eb: 3, E: 4, F: 5, Gb: 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };

  function isInstrument(name) { return Object.prototype.hasOwnProperty.call(INSTRUMENTS, name); }
  function info(name) { return INSTRUMENTS[name]; }
  function fontOf(name) { return (INSTRUMENTS[name] && INSTRUMENTS[name].font) || name; }
  function shift(name, freq) { var o = INSTRUMENTS[name] && INSTRUMENTS[name].octave; return o ? freq * Math.pow(2, o) : freq; }
  function midiOf(key) {
    var m = /^([A-G]b?)(-?\d+)$/.exec(key);
    return m ? (Number(m[2]) + 1) * 12 + NOTE_NAMES[m[1]] : null;
  }
  function midiFreq(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }

  // โน้ตสากลที่ใกล้ที่สุด + อัตราเร็วที่ต้องเล่นให้ได้ความถี่ตรง
  function plan(freq) {
    var midi = Math.round(69 + 12 * Math.log2(freq / 440));
    return { midi: midi, rate: freq / midiFreq(midi) };
  }

  // โหลดไฟล์ <name>-mp3.js (กำหนด MIDI.Soundfont[name]) ครั้งเดียว
  function load(name) {
    if (fonts[name]) return fonts[name];
    fonts[name] = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = BASE + name + '-mp3.js';
      s.onload = function () {
        if (window.MIDI.Soundfont[name]) resolve(window.MIDI.Soundfont[name]);
        else { delete fonts[name]; reject(new Error('ไฟล์เสียงไม่ถูกต้อง')); }
      };
      s.onerror = function () { delete fonts[name]; s.remove(); reject(new Error('โหลดเสียงไม่สำเร็จ (ต้องต่ออินเทอร์เน็ต)')); };
      document.head.appendChild(s);
    });
    return fonts[name];
  }

  function decodeCtx() {
    if (!decoder) {
      var Offline = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      decoder = new Offline(1, 1, 44100);
    }
    return decoder;
  }

  function decode(name, font, midi) {
    buffers[name] = buffers[name] || {};
    if (buffers[name][midi]) return Promise.resolve(buffers[name][midi]);
    var key = Object.keys(font).find(function (k) { return midiOf(k) === midi; });
    if (!key) return Promise.resolve(null);
    return fetch(font[key])
      .then(function (r) { return r.arrayBuffer(); })
      .then(function (data) {
        return new Promise(function (resolve, reject) {
          decodeCtx().decodeAudioData(data, resolve, reject);   // แบบ callback รองรับ Safari รุ่นเก่า
        });
      })
      .then(function (buf) { buffers[name][midi] = buf; return buf; });
  }

  // เตรียมเสียงของทุกความถี่ที่จะเล่น (freqs: ตัวเลข Hz)
  function prepare(name, freqs) {
    var fn = fontOf(name);
    return load(fn).then(function (font) {
      var need = {};
      (freqs || []).forEach(function (f) { if (f > 0) need[plan(shift(name, f)).midi] = true; });
      return Promise.all(Object.keys(need).map(function (m) { return decode(fn, font, Number(m)); }));
    });
  }

  // AudioBuffer ที่ถอดรหัสแล้ว (null = ยังไม่พร้อม)
  // ยังไม่มีไฟล์ของโน้ตนี้ (เช่น เพิ่งเปลี่ยนคีย์ขณะเล่น กำลังโหลด): ใช้ไฟล์ที่ใกล้ที่สุดที่มีอยู่ ปรับอัตราเร็วแทนชั่วคราว
  function sample(name, freq) {
    var f = shift(name, freq), p = plan(f), fn = fontOf(name);
    var have = buffers[fn];
    if (!have) return null;
    if (have[p.midi]) return { buffer: have[p.midi], rate: p.rate };
    for (var d = 1; d <= 127; d++) {
      var m = have[p.midi - d] ? p.midi - d : have[p.midi + d] ? p.midi + d : null;
      if (m !== null) return { buffer: have[m], rate: f / midiFreq(m) };
    }
    return null;
  }

  return {
    INSTRUMENTS: INSTRUMENTS,
    RING_TIME: RING_TIME,
    isInstrument: isInstrument,
    info: info,
    load: function (name) { return load(fontOf(name)); },
    prepare: prepare,
    sample: sample,
    plan: plan
  };
})();

window.Soundfont = Soundfont;
