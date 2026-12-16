//ฟังก์ชันแปลงตัวโน้ตไทยเป็น rtttl
let splitedNote = ""
let pureNote = []
let note = ""
let songName = ""

// ลบข้อมูลจัดหน้าของโหมดพิมพ์โน้ต (#pos, #composer, #text ...) ออกจากหัวเพลง (ก่อน ":") ไม่ให้ถูกเล่น
function stripLayoutMeta(text) {
  const i = text.indexOf(":");
  if (i < 0) return text;
  return text.slice(0, i).replace(/\(#[^)]*\)/g, "") + text.slice(i);
}

// ===== โน้ต 2 บรรทัด (ทางฆ้องวงใหญ่ / ฆ้องวงเล็ก / ระนาดทุ้ม) =====
// ระบุทางในหัวเพลง (ชื่อเพลง หรือช่อง "ผู้ประพันธ์/ทาง") หรือขึ้นต้นด้วย [2]
// บรรทัดโน้ตคี่ = แนวบน (มือขวา), บรรทัดคู่ = แนวล่าง (มือซ้าย) เล่นพร้อมกันด้วยนาฬิกาเดียวกัน
const TWO_LINE_TANG = ["ฆ้องวงใหญ่", "ฆ้องวงเล็ก", "ระนาดทุ้ม"];
function twoLineTang(text) {
  text = String(text || "");
  if (text.trim().startsWith("[2]")) return "2 บรรทัด";
  const i = text.indexOf(":");
  const head = i < 0 ? "" : text.slice(0, i);   // รวม (#composer ...) ของโหมดพิมพ์โน้ต
  return TWO_LINE_TANG.find(t => head.includes(t)) || null;
}
// ===== โน้ตตัวเลข =====
// 1–7 = ด ร ม ฟ ซ ล ท, 8 = ดํ, 9 = รํ · ตามหลังด้วย * หรือ + = เสียงสูง, . = เสียงต่ำ (เช่น 5* = ซํ, 6. = ลฺ)
// ตรวจสอบอัตโนมัติ: ตัวเลขที่อยู่นอกวงเล็บ ( ) ถือเป็นตัวโน้ต จึงใช้ปนกับโน้ตตัวอักษรได้
// (ข้อความในวงเล็บ เช่น ความเร็ว (100) หรือ (ท่อน 1) ไม่ถูกแปลง)
const NUM_NOTE = { 1: "ด", 2: "ร", 3: "ม", 4: "ฟ", 5: "ซ", 6: "ล", 7: "ท", 8: "ดํ", 9: "รํ" };
const NUM_NOTE_RE = /\([^)]*\)|([1-9])([*+.]*)/g;
function hasNumberNotes(text) {
  return /[1-9]/.test(String(text || "").replace(/\([^)]*\)/g, ""));
}
function numberToThaiNotes(text) {
  text = String(text || "");
  if (!hasNumberNotes(text)) return text;
  return text.replace(NUM_NOTE_RE, (m, d, mods) => {
    if (!d) return m;   // ข้อความในวงเล็บ
    return NUM_NOTE[d] + mods.replace(/[*+]/g, "\u0E4D").replace(/\./g, "\u0E3A");
  });
}
window.hasNumberNotes = hasNumberNotes;
window.numberToThaiNotes = numberToThaiNotes;

// บรรทัดที่มีโน้ต (ไม่นับบรรทัดว่าง บรรทัด //ข้อความ และข้อความในวงเล็บ) — index.html ใช้กฎเดียวกันตอนไฮไลต์
function isNoteLine(line) {
  if (/^[ \t]*\/\//.test(line)) return false;
  return /[ดรมฟซลทx1-9-]/.test(line.replace(/\([^)]*\)/g, ""));
}
window.twoLineTang = twoLineTang;
window.isNoteLine = isNoteLine;

// แปลงโน้ตไทย (ส่วนหลัง ":") เป็นรายการโน้ต rtttl คั่นด้วย "," (ไม่มี "," ท้าย)
function thaiToRtttlNotes(note) {
  //การทำความสะอาดโน้ต
  // console.log(note);
  // บรรทัด "//ข้อความ" (เช่น //กลับต้น) = ข้อความกำกับ ไม่ถูกเล่น (ต้องตัดก่อนลบขึ้นบรรทัด)
  note = note.replace(/^[ \t]*\/\/.*$/gm, '');
  // โน้ตตัวเลข (1–9, * + .) → โน้ตตัวอักษร ก่อนตัดเครื่องหมาย * ที่ไม่มีเสียงทิ้ง
  note = numberToThaiNotes(note);
  note = note.replace(/\s/g, '');
  note = note.replace(/\n/g, '');
  note = note.replace(/\//g, '');
  note = note.replace(/\,/g, '');
  note = note.replace(/\*/g, '');   // * = เครื่องหมายกำกับ ไม่มีเสียง (ไม่นับในการแทรกช่องว่างเช่นกัน)

  //ลบ string ที่อยู่ในวงเล็บ คือเราจะไม่แปลงอะไรในวงเล็บ ก็เลยต้องลบทิ้งเสีย
  note = note.replace(/ *\([^)]*\) */g, "");

  // สะบัดแบบกลุ่ม: [ ] = ทุกตัวในวงเล็บยาวครึ่งหนึ่ง, [[ ]] = ยาวหนึ่งในสี่
  // แปลงเป็นเครื่องหมาย ' หรือ '' นำหน้าโน้ต/-/x ทีละตัว เช่น [ดร-] → 'ด'ร'-
  const UNIT = /[ดรมฟซลท][ฺํ#b]*|[-x]/g;
  note = note
    .replace(/\[\[([^\]]*)\]\]/g, (_, g) => g.replace(UNIT, "''$&"))
    .replace(/\[([^\]]*)\]/g, (_, g) => g.replace(UNIT, "'$&"));

  // Map โน้ต (รวมโน้ตครึ่งเสียง และโน้ตเสียงสูง-ต่ำ)
const charMap = {
  // --- โน้ตปกติ (Octave 5) ---
  'ด': '6c5,',  'ร': '6d5,',  'ม': '6e5,',
  'ฟ': '6f5,',  'ซ': '6g5,',  'ล': '6a5,',  'ท': '6b5,',

  // --- โน้ตครึ่งเสียง (Accidentals) ---
  'ด#': '6c#5,', 'ดb': '6b4,',
  'ร#': '6d#5,', 'รb': '6c#5,',
  'ฟ#': '6f#5,', 'มb': '6d#5,',
  'ซ#': '6g#5,', 'ซb': '6f#5,',
  'ล#': '6a#5,', 'ลb': '6g#5,',
  'ทb': '6a#5,',

  // --- โน้ตเสียงสูง (Octave 6) ---
  'ดํ': '6c6,',  'รํ': '6d6,',  'มํ': '6e6,',
  'ฟํ': '6f6,',  'ซํ': '6g6,',  'ลํ': '6a6,',  'ทํ': '6b6,',
  'ลํb': '6g#6,', 'ทํb': '6a#6,', // ตัวอย่างครึ่งเสียงสูง

  // --- โน้ตเสียงต่ำ (Octave 4) ---
  'ดฺ': '6c4,',  'รฺ': '6d4,',  'มฺ': '6e4,',
  'ฟฺ': '6f4,',  'ซฺ': '6g4,',  'ลฺ': '6a4,',  'ทฺ': '6b4,',
  'ลฺb': '6g#4,', 'ทฺb': '6a#4,', // ตัวอย่างครึ่งเสียงต่ำ
};

// แปลงตัวอักษรไทยใน {}
// RegEx ใหม่: สแกนหาคำย่อย 3 ตัวใน {} โดยรองรับวรรณยุกต์/สระบน-ล่าง (ํ ฺ) และเครื่องหมาย # b
note = note.replace(/\{((?:[ดรมฟซลท][ํฺ]?[#b]?){3})\}/g, (match, group) => {
  // สกัดโน้ตแต่ละตัวออกจากกลุ่ม (จับคู่ตัวอักษร + สระบนล่าง + # หรือ b)
  const notes = group.match(/[ดรมฟซลท][ํฺ]?[#b]?/g);
  
  if (!notes) return match;
  
  const converted = notes.map(ch => charMap[ch] || ch).join('');
  return `${converted}`;
});

  //โน้ตไทยต่อไปนี้จะใช้ทางเพียงออ
  //กลุ่ม ท
  const BASE  = { ด: 0, ร: 2, ม: 4, ฟ: 5, ซ: 7, ล: 9, ท: 11 };
  const PITCH = ['c','c#','d','d#','e','f','f#','g','g#','a','a#','b'];
  const LEN   = [[8,'1',''],[6,'2','.'],[4,'2',''],[3,'4','.'],[2,'4',''],[1,'8','']];
  
  //สร้างตัวโน้ตปกติ
  // แตกจำนวนหน่วยเป็นรายการความยาว [ตัวเลข, จุด] แบบ greedy
  const split = n => {
    const r = [];
    for (const [u, d, dot] of LEN) for (; n >= u; n -= u) r.push([d, dot]);
    return r;
  };
  const token = ([d, dot], name, oct) => `${d}${name}${dot}${oct},`;
  
  note = note
    .replace(/([ดรมฟซลท])([\u0E3A\u0E4D#b]*)(-*)/g, (_, k, mods, dash) => {
      const n = c => mods.split(c).length - 1;
      const p = (5 - n('\u0E3A') + n('\u0E4D')) * 12 + BASE[k] + n('#') - n('b');
      const [first, ...tail] = split(dash.length + 1);
      return token(first, PITCH[p % 12], (p / 12) | 0)
           + tail.map(l => token(l, 'p', 5)).join('');
    })
    .replace(/-+|x+/g, m => split(m.length).map(l => token(l, 'p', 5)).join(''));
  note = note.replace(/''8/g, "32")
  note = note.replace(/'8/g, "16")

  return note.replace(/,$/, "");
}

// ความยาวของรายการโน้ต rtttl (หน่วย 1/96 ตัวกลม) ใช้เติมตัวหยุดให้แนวบน-ล่างยาวเท่ากัน
function rtttlUnits(list) {
  let u = 0;
  list.split(",").forEach(t => {
    const m = t.match(/^(\d+)?[a-hpr]/);
    if (!m) return;
    u += (96 / (Number(m[1]) || 32)) * (t.includes(".") ? 1.5 : 1);
  });
  return u;
}
// ตัวหยุดสำหรับเติม: "r" = เงียบ และไม่นับเป็นตำแหน่งไฮไลต์ (rtttl.js)
function padRests(units) {
  const out = [];
  for (const [u, d] of [[96, 1], [48, 2], [32, 3], [24, 4], [16, 6], [12, 8], [8, 12], [6, 16], [4, 24], [3, 32]]) {
    for (; units >= u - 0.01; units -= u) out.push(d + "r5");
  }
  return out.join(",");
}

// ตัดแนว rtttl ให้เหลือช่วง [from, from + len) (หน่วย 1/96 ตัวกลม) · โน้ตที่คร่อมขอบช่วงกลายเป็นตัวหยุด
function cropRtttl(rtttl, from, len) {
  const i = rtttl.lastIndexOf(":");
  const out = [];
  let pos = 0;
  const end = from + len;
  rtttl.slice(i + 1).split(",").forEach(t => {
    const u = rtttlUnits(t);
    const a = Math.max(pos, from), b = Math.min(pos + u, end);
    if (b - a > 0.01) out.push(a === pos && b === pos + u ? t : padRests(b - a));
    pos += u;
  });
  return rtttl.slice(0, i + 1) + (out.filter(Boolean).join(",") || "r");
}

// ===== เครื่องประกอบจังหวะ (ฉิ่ง 1 บรรทัด, กลองแขก 2 บรรทัด) =====
// เก็บในหัวเพลง (#rhythm ...) ค่าเข้ารหัสแบบเดียวกับ (#composer ...)
//   หนึ่งบรรทัดต่อบรรทัดโน้ตเพลง (โน้ต 2 บรรทัด = ต่อคู่บรรทัด): "ฉิ่ง|กลองแขก 1|กลองแขก 2" ห้องคั่นด้วยช่องว่าง
// ตัวโน้ต: 1, 2, - (และ [ ] { } แบบโน้ตเพลง) · ฉิ่ง 1 = Open Triangle 2 = Mute Triangle · กลองแขก 1 = Low Conga 2 = Bass Drum 3 = Hi Bongo 4 = Mute Hi Conga
const RHYTHM_ROWS = [
  { key: "ching", label: "ฉิ่ง", kit: "ching" },
  { key: "klong1", label: "กลองแขก", kit: "klong" },
  { key: "klong2", label: "กลองแขก", kit: "klong" },
];
function rhythmFromHeader(text) {
  const i = String(text || "").indexOf(":");
  const m = (i < 0 ? "" : text.slice(0, i)).match(/\(#rhythm ?([^)]*)\)/);
  if (!m) return [];
  const val = m[1].replace(/%([0-9A-Fa-f]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16)));
  return val.split("\n").map(line => {
    const rows = line.split("|");
    return RHYTHM_ROWS.map((_, r) => (rows[r] || "").split(" "));
  });
}
window.RHYTHM_ROWS = RHYTHM_ROWS;
window.rhythmFromHeader = rhythmFromHeader;

// ความยาวของแต่ละบรรทัดโน้ตเพลง (หน่วย 1/96 ตัวกลม) · โน้ต 2 บรรทัด = ต่อคู่
function songLineUnits(body, two) {
  const lines = body.split("\n").filter(isNoteLine).map(l => rtttlUnits(thaiToRtttlNotes(l)));
  if (!two) return lines;
  const out = [];
  for (let i = 0; i < lines.length; i += 2) out.push(Math.max(lines[i], lines[i + 1] || 0));
  return out;
}
// แนวเครื่องประกอบจังหวะสำหรับ rtttlPlay.play: [{ rtttl, kit }] (ไม่มีตัวโน้ต = ไม่มีแนว)
function rhythmVoices(rhythm, units, head) {
  const voices = [];
  RHYTHM_ROWS.forEach((row, r) => {
    let hit = false;
    const parts = units.map((u, i) => {
      const rooms = rhythm[i] ? rhythm[i][r] : [];
      // 1 → ด, 2 → ร, 3 → ม, 4 → ฟ แล้วใช้กฎความยาวเดียวกับโน้ตเพลง (ห้องว่าง = หยุด 4 จังหวะย่อย)
      const txt = rooms.map(x => x.replace(/[^1-4\-x\[\]{}]/g, "") || "----").join(" ").replace(/[1-4]/g, d => "ดรมฟ"[d - 1]);
      if (/[ดรมฟ]/.test(txt)) hit = true;
      let list = thaiToRtttlNotes(txt);
      const diff = u - rtttlUnits(list);
      if (diff > 0.01) list = [list, padRests(diff)].filter(Boolean).join(",");
      return list;
    }).filter(Boolean);
    if (hit && parts.length) voices.push({ rtttl: row.label + head + parts.join(","), kit: row.kit });
  });
  return voices;
}

function convert() {
  //โน้ตทั้งหมด
  let thmtextarea = document.getElementById('thm');
  const tang = twoLineTang(thmtextarea.value);
  let allText = stripLayoutMeta(thmtextarea.value).replace(/^\s*\[2\]/, "");

  if (allText.trim() == "") {
    alert("กรุณากรอกโน้ตดนตรีไทยก่อนกดปุ่มเล่น")
  }

  const ALLTEXT_ARR = allText.split(":");
  if (ALLTEXT_ARR.length < 2) {
    ALLTEXT_ARR.unshift("");   // ไม่มีหัวเพลง: ทั้งหมดเป็นโน้ต
  }

  const nameWithBeat = ALLTEXT_ARR[0].split("(");
  songName = nameWithBeat[0]
  beat = nameWithBeat[1]
  //หากไม่ได้กำหนดไว้ จะตั้งค่าปริยายไว้ 100
  if (beat === undefined) {
    beat = "100 "
  }
  beat = beat.slice(0, -1)
  const head = ":d=32,o=5,b=" + beat + ":";
  pureNote = ALLTEXT_ARR[1];

  if (tang) {
    // จับคู่บรรทัดโน้ต (บน, ล่าง) ทีละคู่ ถ้าคู่ไหนยาวไม่เท่ากันเติมตัวหยุดให้แนวที่สั้นกว่า จังหวะจะไม่เหลื่อมกัน
    // (จุดเริ่ม/หยุดเล่น > ยังไม่รองรับในโหมดนี้: เล่นทั้งเพลง)
    const noteLines = pureNote.replace(/>/g, "").split("\n").filter(isNoteLine);
    const up = [], down = [];
    for (let i = 0; i < noteLines.length; i += 2) {
      const u = thaiToRtttlNotes(noteLines[i]);
      const d = thaiToRtttlNotes(noteLines[i + 1] || "");
      const diff = rtttlUnits(u) - rtttlUnits(d);
      if (u) up.push(u);
      if (d) down.push(d);
      if (diff > 0.01) down.push(padRests(diff));
      else if (diff < -0.01) up.push(padRests(-diff));
    }
    const upList = up.filter(Boolean).join(",") || "p";
    const downList = down.filter(Boolean).join(",") || "p";
    document.getElementById('rtttl').value = "บรรทัดบน" + songName + head + upList;
    document.getElementById('rtttl1').value = "บรรทัดล่าง" + songName + head + downList;
    window.thmVoices = [document.getElementById('rtttl').value, document.getElementById('rtttl1').value];
    const rhythm = rhythmFromHeader(thmtextarea.value);
    if (rhythm.length) window.thmVoices.push(...rhythmVoices(rhythm, songLineUnits(pureNote.replace(/>/g, ""), true), head));
  } else {
    //split เพื่อการเลือกเล่นเสียงเฉพาะที่
    splitedNote = pureNote.split(">");
    note = splitedNote[1];
    if (splitedNote[1] === undefined) {
      note = pureNote
    }
    document.getElementById('rtttl').value = songName + head + thaiToRtttlNotes(note);
    document.getElementById('rtttl1').value = songName + head + "p";
    window.thmVoices = [document.getElementById('rtttl').value];
    // เครื่องประกอบจังหวะเล่นพร้อมเพลงเสมอ · มีจุดเริ่ม/หยุดเล่น ">" = ตัดฉิ่ง/กลองให้ตรงช่วงเดียวกับโน้ตเพลง
    const rhythm = rhythmFromHeader(thmtextarea.value);
    if (rhythm.length) {
      let voices = rhythmVoices(rhythm, songLineUnits(pureNote.replace(/>/g, ""), false), head);
      if (splitedNote.length > 1) {
        const from = rtttlUnits(thaiToRtttlNotes(splitedNote[0]));
        const len = rtttlUnits(thaiToRtttlNotes(note));
        voices = voices.map(v => Object.assign({}, v, { rtttl: cropRtttl(v.rtttl, from, len) }));
      }
      window.thmVoices.push(...voices);
    }
  }
}

// ทดสอบเครื่องประกอบจังหวะ: เล่นเฉพาะฉิ่งและกลองแขก (ความยาวแต่ละบรรทัดยังตามโน้ตเพลง จังหวะจึงตรงกับตอนเล่นพร้อมเพลง)
function playRhythmOnly() {
  const thm = document.getElementById('thm');
  const rhythm = rhythmFromHeader(thm.value);
  const statusElem = document.getElementById('status');
  if (!rhythm.length) {
    if (statusElem) statusElem.innerHTML = ": ยังไม่มีโน้ตฉิ่ง/กลอง";
    return;
  }
  convert();
  const head = ":d=32,o=5,b=" + beat + ":";
  const voices = rhythmVoices(rhythm, songLineUnits(pureNote.replace(/>/g, ""), !!twoLineTang(thm.value)), head);
  if (!voices.length) {
    if (statusElem) statusElem.innerHTML = ": ยังไม่มีโน้ตฉิ่ง/กลอง";
    return;
  }
  rtttlPlay.play(voices);
}

// เล่นเพลงจากปุ่มเล่น: โน้ต 2 บรรทัดเล่นสองแนวพร้อมกัน
function playSong() {
  checkMultipleLine();
  convert();
  rtttlPlay.play(window.thmVoices || document.querySelector('.rtttl').value);
}

// แสดงในแถบสถานะว่าเป็นโน้ต 1 หรือ 2 บรรทัด (เรียกตอนพิมพ์ในช่องโน้ต)
function checkMultipleLine() {
  const textarea = document.querySelector('.thm');
  const statusElem = document.getElementById('status');
  if (!textarea || !statusElem) return;
  const tang = twoLineTang(textarea.value);
  statusElem.innerHTML = tang ? ": โน้ต 2 บรรทัด (" + tang + ")" : ": โน้ต 1 บรรทัด";
}
document.addEventListener("DOMContentLoaded", checkMultipleLine);
