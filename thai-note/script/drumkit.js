// ===== ชุดกลองสังเคราะห์ตามมาตรฐาน General MIDI (ช่อง 10 โน้ต 35–81) =====
// ไม่ใช้ไฟล์เสียง: สร้างจากคลื่น (oscillator) และสัญญาณรบกวน (noise) ของ Web Audio
// ใช้ร่วมกันระหว่างตัวเล่นเพลง (rtttl.js: ฉิ่ง/กลองแขก) และหน้าทดสอบเสียง (drum-test.html)
//   DrumKit.play(ctx, out, key, time, velocity)  key = ชื่อเสียง (เช่น 'lowConga') หรือเลขโน้ต MIDI
//   DrumKit.LIST = [{ note, key, name, th, group }]
(function () {
  'use strict';

  var LIST = [
    [35, 'acousticBassDrum', 'Acoustic Bass Drum', 'กระเดื่อง (อะคูสติก)', 'drum'],
    [36, 'bassDrum', 'Bass Drum 1', 'กระเดื่อง', 'drum'],
    [37, 'sideStick', 'Side Stick', 'ตีขอบสแนร์', 'drum'],
    [38, 'acousticSnare', 'Acoustic Snare', 'สแนร์ (อะคูสติก)', 'drum'],
    [39, 'handClap', 'Hand Clap', 'ตบมือ', 'drum'],
    [40, 'electricSnare', 'Electric Snare', 'สแนร์ (ไฟฟ้า)', 'drum'],
    [41, 'lowFloorTom', 'Low Floor Tom', 'ทอมตั้งพื้น ต่ำ', 'tom'],
    [42, 'closedHiHat', 'Closed Hi-Hat', 'ไฮแฮท ปิด', 'cymbal'],
    [43, 'highFloorTom', 'High Floor Tom', 'ทอมตั้งพื้น สูง', 'tom'],
    [44, 'pedalHiHat', 'Pedal Hi-Hat', 'ไฮแฮท เหยียบ', 'cymbal'],
    [45, 'lowTom', 'Low Tom', 'ทอม ต่ำ', 'tom'],
    [46, 'openHiHat', 'Open Hi-Hat', 'ไฮแฮท เปิด', 'cymbal'],
    [47, 'lowMidTom', 'Low-Mid Tom', 'ทอม กลางต่ำ', 'tom'],
    [48, 'hiMidTom', 'Hi-Mid Tom', 'ทอม กลางสูง', 'tom'],
    [49, 'crashCymbal1', 'Crash Cymbal 1', 'ฉาบแครช 1', 'cymbal'],
    [50, 'highTom', 'High Tom', 'ทอม สูง', 'tom'],
    [51, 'rideCymbal1', 'Ride Cymbal 1', 'ฉาบไรด์ 1', 'cymbal'],
    [52, 'chineseCymbal', 'Chinese Cymbal', 'ฉาบจีน', 'cymbal'],
    [53, 'rideBell', 'Ride Bell', 'ระฆังฉาบไรด์', 'cymbal'],
    [54, 'tambourine', 'Tambourine', 'แทมบูรีน', 'perc'],
    [55, 'splashCymbal', 'Splash Cymbal', 'ฉาบสแปลช', 'cymbal'],
    [56, 'cowbell', 'Cowbell', 'กระดิ่งวัว', 'perc'],
    [57, 'crashCymbal2', 'Crash Cymbal 2', 'ฉาบแครช 2', 'cymbal'],
    [58, 'vibraslap', 'Vibraslap', 'ไวบราสแลป', 'perc'],
    [59, 'rideCymbal2', 'Ride Cymbal 2', 'ฉาบไรด์ 2', 'cymbal'],
    [60, 'hiBongo', 'Hi Bongo', 'บองโก สูง', 'latin'],
    [61, 'lowBongo', 'Low Bongo', 'บองโก ต่ำ', 'latin'],
    [62, 'muteHiConga', 'Mute Hi Conga', 'คองกา สูง (อุด)', 'latin'],
    [63, 'openHiConga', 'Open Hi Conga', 'คองกา สูง (เปิด)', 'latin'],
    [64, 'lowConga', 'Low Conga', 'คองกา ต่ำ', 'latin'],
    [65, 'highTimbale', 'High Timbale', 'ทิมบาเล สูง', 'latin'],
    [66, 'lowTimbale', 'Low Timbale', 'ทิมบาเล ต่ำ', 'latin'],
    [67, 'highAgogo', 'High Agogo', 'อาโกโก สูง', 'latin'],
    [68, 'lowAgogo', 'Low Agogo', 'อาโกโก ต่ำ', 'latin'],
    [69, 'cabasa', 'Cabasa', 'คาบาซา', 'perc'],
    [70, 'maracas', 'Maracas', 'มาราคัส', 'perc'],
    [71, 'shortWhistle', 'Short Whistle', 'นกหวีด สั้น', 'perc'],
    [72, 'longWhistle', 'Long Whistle', 'นกหวีด ยาว', 'perc'],
    [73, 'shortGuiro', 'Short Guiro', 'กีโร สั้น', 'perc'],
    [74, 'longGuiro', 'Long Guiro', 'กีโร ยาว', 'perc'],
    [75, 'claves', 'Claves', 'เคลฟส์', 'perc'],
    [76, 'hiWoodBlock', 'Hi Wood Block', 'เกราะไม้ สูง', 'perc'],
    [77, 'lowWoodBlock', 'Low Wood Block', 'เกราะไม้ ต่ำ', 'perc'],
    [78, 'muteCuica', 'Mute Cuica', 'คูอีกา (อุด)', 'perc'],
    [79, 'openCuica', 'Open Cuica', 'คูอีกา (เปิด)', 'perc'],
    [80, 'muteTriangle', 'Mute Triangle', 'ไทรแองเกิล (อุด)', 'perc'],
    [81, 'openTriangle', 'Open Triangle', 'ไทรแองเกิล (เปิด)', 'perc']
  ].map(function (r) { return { note: r[0], key: r[1], name: r[2], th: r[3], group: r[4] }; });

  var BY_NOTE = {};
  LIST.forEach(function (d) { BY_NOTE[d.note] = d.key; });

  // สัญญาณรบกวนขาว 1 วินาที (สร้างครั้งเดียวต่อ AudioContext)
  var noiseCache = typeof WeakMap !== 'undefined' ? new WeakMap() : null;
  function noiseBuffer(ctx) {
    var b = noiseCache && noiseCache.get(ctx);
    if (b) return b;
    b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    var d = b.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    if (noiseCache) noiseCache.set(ctx, b);
    return b;
  }

  function play(ctx, out, key, t, velocity) {
    if (typeof key === 'number') key = BY_NOTE[key];
    var fn = SOUNDS[key];
    if (!fn) return false;
    t = t == null ? ctx.currentTime : t;
    var master = ctx.createGain();
    master.gain.value = velocity == null ? 1 : velocity;
    master.connect(out);

    // ชิ้นส่วนเสียง ----------------------------------------------------
    // env(peak, len): ซองเสียงตีแล้วจางลง · ส่งคืน gain node ที่ต่อเข้า master แล้ว
    // delay = เริ่มช้ากว่าจังหวะตี (ใช้กับเสียงที่มีหลายครั้งติดกัน เช่น ตบมือ กีโร)
    var env = function (peak, len, attack, delay) {
      var g = ctx.createGain();
      var s = t + (delay || 0);
      g.connect(master);
      g.gain.setValueAtTime(0.0001, t);
      if (attack) {
        g.gain.setValueAtTime(0.0001, s);
        g.gain.exponentialRampToValueAtTime(peak, s + attack);
      } else {
        g.gain.setValueAtTime(peak, s);
      }
      g.gain.exponentialRampToValueAtTime(0.001, s + len);
      return g;
    };
    // tone: คลื่นเสียงความถี่ f0 → f1 ภายใน sweep วินาที
    var tone = function (dest, type, f0, f1, sweep, end, delay) {
      var o = ctx.createOscillator();
      var s = t + (delay || 0);
      o.type = type;
      o.frequency.setValueAtTime(f0, s);
      if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, s + sweep);
      o.connect(dest);
      o.start(s);
      o.stop(s + end);
      return o;
    };
    // noise: สัญญาณรบกวนผ่านตัวกรอง (type = highpass / bandpass / lowpass)
    var noise = function (dest, filterType, freq, q, end, delay) {
      var src = ctx.createBufferSource();
      var s = t + (delay || 0);
      src.buffer = noiseBuffer(ctx);
      var f = ctx.createBiquadFilter();
      f.type = filterType;
      f.frequency.value = freq;
      if (q) f.Q.value = q;
      src.connect(f);
      f.connect(dest);
      src.start(s, Math.random() * 0.5);
      src.stop(s + end);
      return src;
    };
    // metal: คลื่นสี่เหลี่ยมหลายความถี่ที่ไม่ลงตัวกัน = เสียงโลหะ (ฉาบ/ไฮแฮท)
    var metal = function (dest, base, hp, end) {
      var f = ctx.createBiquadFilter();
      f.type = 'highpass';
      f.frequency.value = hp;
      f.connect(dest);
      [2, 3, 4.16, 5.43, 6.79, 8.21].forEach(function (r) { tone(f, 'square', base * r, base * r, 0, end); });
    };

    fn({ ctx: ctx, t: t, env: env, tone: tone, noise: noise, metal: metal });
    return true;
  }

  // ทอม: ความถี่เริ่ม f แล้วตกลงเล็กน้อย
  var tom = function (f, len) {
    return function (k) {
      k.tone(k.env(0.9, len), 'sine', f, f * 0.72, len * 0.6, len + 0.02);
      k.noise(k.env(0.12, 0.05), 'lowpass', 3000, 0, 0.06);
    };
  };
  var snare = function (f, nf, len) {
    return function (k) {
      k.tone(k.env(0.5, 0.12), 'triangle', f, f * 0.8, 0.05, 0.14);
      k.noise(k.env(0.6, len), 'highpass', nf, 0, len + 0.02);
    };
  };
  var cymbal = function (base, hp, len, noisePeak) {
    return function (k) {
      k.metal(k.env(0.22, len), base, hp, len + 0.02);
      k.noise(k.env(noisePeak, len * 0.8), 'highpass', hp + 1000, 0, len);
    };
  };
  var bell = function (freqs, len, peak) {
    return function (k) {
      var g = k.env(peak, len);
      freqs.forEach(function (f) { k.tone(g, 'sine', f, f, 0, len + 0.02); });
    };
  };

  var SOUNDS = {
    // ----- เสียงที่ใช้ในเพลงไทย (ฉิ่ง / กลองแขก) คงเดิมตาม rtttl.js -----
    bassDrum: function (k) { k.tone(k.env(1, 0.4), 'sine', 140, 48, 0.12, 0.42); },
    lowConga: function (k) { k.tone(k.env(0.8, 0.32), 'sine', 200, 165, 0.06, 0.34); },
    hiBongo: function (k) {
      var g = k.env(0.7, 0.14);
      k.tone(g, 'sine', 440, 400, 0.03, 0.16);
      k.tone(g, 'triangle', 880, 800, 0.02, 0.05);
    },
    muteHiConga: function (k) {
      var g = k.env(0.75, 0.07);
      k.tone(g, 'sine', 330, 290, 0.02, 0.09);
      k.tone(g, 'triangle', 660, 600, 0.01, 0.04);
    },
    openTriangle: bell([4186, 5274, 6645, 8372], 1.4, 0.16),
    muteTriangle: bell([4186, 5274, 6645, 8372], 0.09, 0.16),

    // ----- กลอง -----
    acousticBassDrum: function (k) {
      k.tone(k.env(1, 0.5), 'sine', 120, 42, 0.15, 0.52);
      k.noise(k.env(0.2, 0.02), 'lowpass', 2000, 0, 0.03);
    },
    sideStick: function (k) {
      k.tone(k.env(0.5, 0.04), 'triangle', 1700, 1500, 0.02, 0.05);
      k.noise(k.env(0.4, 0.03), 'bandpass', 3500, 2, 0.04);
    },
    acousticSnare: snare(185, 1200, 0.22),
    electricSnare: snare(240, 2000, 0.16),
    handClap: function (k) {
      [0, 0.011, 0.022].forEach(function (d) { k.noise(k.env(1.2, 0.012, 0, d), 'bandpass', 1300, 1.5, 0.014, d); });
      k.noise(k.env(1, 0.18, 0, 0.033), 'bandpass', 1200, 1.2, 0.2, 0.033);
    },
    lowFloorTom: tom(90, 0.5),
    highFloorTom: tom(110, 0.45),
    lowTom: tom(130, 0.4),
    lowMidTom: tom(150, 0.36),
    hiMidTom: tom(175, 0.32),
    highTom: tom(200, 0.3),

    // ----- ฉาบ / ไฮแฮท -----
    closedHiHat: cymbal(40, 7000, 0.05, 0.25),
    pedalHiHat: cymbal(40, 6000, 0.08, 0.12),
    openHiHat: cymbal(40, 7000, 0.45, 0.2),
    crashCymbal1: cymbal(34, 4500, 1.6, 0.35),
    crashCymbal2: cymbal(37, 5000, 1.8, 0.35),
    splashCymbal: cymbal(45, 6000, 0.7, 0.3),
    chineseCymbal: function (k) {
      k.metal(k.env(0.25, 1.2), 31, 3000, 1.22);
      k.noise(k.env(0.4, 1), 'bandpass', 4000, 0.8, 1.02);
    },
    rideCymbal1: function (k) {
      k.metal(k.env(0.12, 1), 52, 6000, 1.02);
      k.tone(k.env(0.08, 0.6), 'sine', 3200, 3200, 0, 0.62);
    },
    rideCymbal2: function (k) {
      k.metal(k.env(0.12, 1.1), 48, 5500, 1.12);
      k.tone(k.env(0.08, 0.6), 'sine', 2900, 2900, 0, 0.62);
    },
    rideBell: bell([2400, 3610, 5280], 1, 0.25),

    // ----- ละติน -----
    lowBongo: function (k) {
      var g = k.env(0.7, 0.18);
      k.tone(g, 'sine', 320, 285, 0.03, 0.2);
      k.tone(g, 'triangle', 640, 580, 0.02, 0.05);
    },
    openHiConga: function (k) { k.tone(k.env(0.8, 0.3), 'sine', 290, 260, 0.05, 0.32); },
    highTimbale: function (k) {
      k.tone(k.env(0.6, 0.3), 'triangle', 420, 400, 0.02, 0.32);
      k.noise(k.env(0.3, 0.12), 'bandpass', 3000, 1, 0.14);
    },
    lowTimbale: function (k) {
      k.tone(k.env(0.6, 0.35), 'triangle', 300, 285, 0.02, 0.37);
      k.noise(k.env(0.3, 0.14), 'bandpass', 2500, 1, 0.16);
    },
    highAgogo: bell([920, 1395, 2300], 0.35, 0.3),
    lowAgogo: bell([660, 1000, 1650], 0.4, 0.3),

    // ----- เครื่องเคาะอื่น ๆ -----
    tambourine: function (k) {
      [0, 0.015, 0.03].forEach(function (d) { k.noise(k.env(0.3, 0.2, 0, d), 'highpass', 8000, 0, 0.22, d); });
      k.metal(k.env(0.06, 0.2), 120, 7000, 0.22);
    },
    cowbell: function (k) {
      var g = k.env(0.3, 0.32);
      k.tone(g, 'square', 587, 587, 0, 0.34);
      k.tone(g, 'square', 845, 845, 0, 0.34);
    },
    vibraslap: function (k) {
      for (var i = 0; i < 24; i++) k.noise(k.env(1.2 * (1 - i / 24) + 0.02, 0.03, 0, i * 0.033), 'bandpass', 3200, 3, 0.032, i * 0.033);
    },
    cabasa: function (k) { k.noise(k.env(0.35, 0.12, 0.03), 'highpass', 6000, 0, 0.13); },
    maracas: function (k) { k.noise(k.env(0.35, 0.06, 0.01), 'highpass', 5000, 0, 0.07); },
    shortWhistle: function (k) { k.tone(k.env(0.5, 0.14, 0.01), 'sine', 2500, 2450, 0.1, 0.15); },
    longWhistle: function (k) { k.tone(k.env(0.5, 0.55, 0.02), 'sine', 2300, 2250, 0.5, 0.56); },
    shortGuiro: function (k) {
      for (var i = 0; i < 5; i++) k.noise(k.env(1.5, 0.018, 0, i * 0.025), 'bandpass', 3000, 3, 0.02, i * 0.025);
    },
    longGuiro: function (k) {
      for (var i = 0; i < 16; i++) k.noise(k.env(1.5, 0.018, 0, i * 0.028), 'bandpass', 2800 + i * 40, 3, 0.02, i * 0.028);
    },
    claves: bell([2500], 0.07, 0.5),
    hiWoodBlock: function (k) { k.tone(k.env(0.6, 0.06), 'sine', 1800, 1700, 0.02, 0.07); },
    lowWoodBlock: function (k) { k.tone(k.env(0.6, 0.08), 'sine', 1200, 1130, 0.02, 0.09); },
    muteCuica: function (k) { k.tone(k.env(0.4, 0.12, 0.01), 'sine', 650, 900, 0.1, 0.13); },
    openCuica: function (k) {
      var g = k.env(0.4, 0.4, 0.02);
      var o = k.tone(g, 'sine', 480, 900, 0.15, 0.42);
      o.frequency.exponentialRampToValueAtTime(520, k.t + 0.38);
    }
  };

  window.DrumKit = { LIST: LIST, play: play, has: function (key) { return !!SOUNDS[key]; } };
})();
