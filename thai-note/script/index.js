//โค้ดสำหรับหน้า index ที่ไม่เกี่ยวกับการแปลงตัวโน้ต
//โน้ตเพลงตัวอย่าง
const melodies = {
  "template": {
    title: "ชื่อเพลง",
    bpm: 120,
    notes: `----`
},
  "lao-kruan": {
      title: "ลาวครวญ 2 ชั้น",
      bpm: 120,
      notes: `---- ---- ->ซ-ม รดรม ---- -ด-ร -ด-ม -รรร
---ซ -ซซซ ลซมซ -ล-ดํ ---ดํ -ดํดํดํ -ซ-ม รด-ร`
  },

  "lao-phung-khao": {
      title: "ลาวพุงขาว 2 ชั้น",
      bpm: 120,
      notes: `---- ---- >รมซล ซม-ซ ---- -ดํ-ล -ซ-ม รด-ร
---ม ---ร ---ดํ มํรํดํล -ซ-ด -ร-ม ซลซม -ร-ด`
  },

  "lao-joy-song": {
      title: "ลาวจ้อย สองชั้น",
      bpm: 120,
      notes: `---ด รมซร ---- -ม-ร ---ด รมซร มรดร -ม-ซ
---ม ซลดํซ ---ม รดรม --ซล -ดํ-รํ มํรํดํล ดํซซซ
---ซ -ซซซ -ซ-ล ดํรํมํล ---- -ซ-ล -ลซล ดํซซซ
---ซ -ซซซ ซมรด -ร-ม ---- ซลดํรํ มํรํดํรํ -มํ-ดํ`
  },

  "lao-joy-single": {
      title: "ลาวจ้อย ชั้นเดียว",
      bpm: 150,
      notes: `-ดรม ซด-ร -ดรม ซล-ซ -มซม รดรม รมซม ซล-ซ
---- รมซล --ดํล ซม-ซ -มรด -ร-ม รด-ร -มรด`
  },

  "lao-long-nan": {
      title: "ลาวล่องน่าน ชั้นเดียว",
      bpm: 200,
      notes: `---- มซลดํ -ดํ-ล ซม-ซ -ดํรํมํ ซํรํ-มํ มํรํดํท ลซ-ดํ`
  },

  "khaek-borathete": {
      title: "แขกบรเทศ ชั้นเดียว",
      bpm: 150,
      notes: `ดํลลล ดํลลล ดํซซซ ดํลซม ซมรด ซดรม ซลซม ซมรด
มมซร มรดล ซมซล ซลดํรํ ซมรด ซดรม ซลซม ซมรด`
  },

  "lao-siang-thian": {
      title: "ลาวเสี่ยงเทียน 2 ชั้น",
      bpm: 120,
      notes: `(ท่อน 1)
---- ---- ->ลลล ซลดํซ ---ฟ -ม-- -ร-ซ -ลซซ
---- ---- -ลลล ซลดํซ ---ฟ -ม-- -ร-ซ -ลซซ
-ลซม ซรมซ --ดํรํ มํรํดํล --ดํล ซมซล -ดํรํมํ -รํ-ดํ
-มํ-รํ -ดํ-มํ --ดํรํ มํรํดํล --ดํล ซมซล -ดํรํมํ -รํ-ดํ

(ท่อน 2)
---- ---- ซลซม ซรมซ ---- ---- ซลซม รด-ร
---- ---- ซลซม ซรมซ ---- ---- ซลซม รด-ร
-มํ-รํ -ดํ-มํ --ดํรํ มํรํดํล --ดํล ซมซล -ดํรํมํ -รํ-ดํ
-มํ-รํ -ดํ-มํ --ดํรํ มํรํดํล --ดํล ซมซล -ดํรํมํ -รํ-ดํ`
  },

  "khaek-borathete-khong": {
      title: "แขกบรเทศ ชั้นเดียว [ฆ้องวงใหญ่] ",
      bpm: 220,
      notes: `--ลล --ลล --ซซ --มม -ซ-ดํ -รํ-มํ -มํ-มํ -รํ-ดํ
-ลฺ-- -ลฺ-- -ซฺ-- -ทฺ-- -ร-ด -ร-ม -ซ-ม -ร-ด

--ลล --ลล --ซซ --มม -ซ-ดํ -รํ-มํ -มํ-มํ -รํ-ดํ
-ลฺ-- -ลฺ-- -ซฺ-- -ทฺ-- -ร-ด -ร-ม -ซ-ม -ร-ด

-มํ-รํ -ดํ-ล --ซล -ดํ-รํ -ซ-ดํ -รํ-มํ -มํ-มํ -รํ-ดํ
-ม-ร -ด-ม -ฟx- -ด-ร -ร-ด -ร-ม -ซ-ม -ร-ด

-มํ-รํ -ดํ-ล --ซล -ดํ-รํ -ซ-ดํ -รํ-มํ -มํ-มํ -รํ-ดํ
-ม-ร -ด-ม -ฟx- -ด-ร -ร-ด -ร-ม -ซ-ม -ร-ด`
  },

  "laa": {
    title: "ลา [ฆ้องวงใหญ่]",
    bpm: 180,
    notes: `---ล -ท-- -ม-ร ---ม -ท-ล -ซ-ม --รม -ซ-ล
-ลฺ-- ---ทฺ ---ลฺ ---ทฺ -ทฺ-ลฺ -ซฺ-ทฺ -ด-- -ซฺ-ลฺ

-รํ-ท -ล-- ซซ-- ลล-ท --ลท -รํ-มํ -มํ-มํ -รํ-ท
-ร-ทฺ -ลฺ-ซฺ ---ลฺ ---ทฺ -ซ-- -ร-ม -ซ-ม -ร-ทฺ

--ลล -ท-ล -ซ-ม -ซ-ล -ท-รํ -ท-- ลล-- ซซ-ม
-ลฺ-- -ทฺ-ลฺ -ซฺ-ทฺ -ซฺ-ลฺ -ทฺ-ร -ทฺ-ลฺ ---ซฺ ---ทฺ

--รร -ม-ซ -ท-ล -ซ-ม -รํ-ท -ล-ซ -ลซซ ---ซ
-ลฺ-- -ทฺ-ซฺ -ทฺ-ลฺ -ซฺ-ทฺ -ร-ทฺ -ลฺ-ซฺ ---ด -ซฺ--`
},

  "luk-om": {
      title: "ลูกอม",
      bpm: 120,
      notes: `--->ซ ลดํดํ- ---มํ รํดํรํ- ---ซ ลดํลดํ ---มํ รํดํรํ-
--มํ- ซํมํรํดํ ---ล ล-ซ- ดํ-ดํ- --ซฟ -มฟ- ล-มํ- รํ---`
  },

  "sai-ta-lok-kan": {
      title: "สายตาหลอกกันไม่ได้",
      bpm: 120,
      notes: `--->ท -ดํ-รํ ---ท ลซ-ซ -ม-ซ -รํ-รํ --ท-
---- ---รํ ดํทดํท -ซซ- มร-- -ม-ซ -ล-ท --xดํ --xท
--xท -ดํ-รํ ---ท ลซ-ซ -ม-ซ -รํ-รํ --ท-
---- --ทท ดํทดํรํ ท-ซ- --มร -มซ- -ล-ซ ---x`
  },

  "tai-thang-pen": {
      title: "ตายทั้งเป็น",
      bpm: 120,
      notes: `---- --->ท -ล-ล -ซล- ---ซ -ล-ท -ล-ล -ซล-
---ท -รํ-มํ -รํ-รํ -ทรํ- ---- -รํ-มํ -รํ-รํ -ทรํ-
---รํ -มํ-ท -ล-ล -ซล- ---ซ -ล-ท -ล-ล -ซล-
---ท -รํ-มํ -รํ-รํ -ทรํ- ---- -รํ-มํ -รํ-รํ -ทรํ-
---มํ ---ซํ ---- -มํ-- ---- ---ซํ -ซํ-ซํ -ซํ-ฟํ#
-มํ-มํ -มํ-มํ ---- -รํ-- ---- -ฟํ-- -ฟํ-ฟํ -มํมํ-
-ท-ดํ -รํ-ท ---ซ -ล-- ---- -ล-ท ---ล ---ซ
---ล ---ซ ---- ---- ---- ---- ---- ----
-ซ-ซ -ซ-ซํ ---- -มํ-- ---- ---ซํ -ซํ-ซํ -ซํ-ฟํ#
-มํ-มํ -มํ-มํ ---- -รํ--- --- -ฟํ-- -ฟํ-ฟํ -มํมํ-
-ท-ดํ -รํ-ท ---ล -ล-- ---- -ล-ท ---ล ---ซ
---ล ---ซ ---- ---- ---- ---- ---- ----`
  },

  "kaem-nong-nang": {
      title: "แก้มน้องนางนั้นแดงกว่าใคร",
      bpm: 120,
      notes: `---- --->ล ซลซล ทลซม
-ร-- -มซล ซลซล -มํรํ-
---- -ทรํมํ รํมํซํมํ รํทท-
---- -ทรํล ทลซม -ซล-`
  },

  "thak-khrab": {
      title: "ทักครับ - Lipta",
      bpm: 160,
      notes: `---- ->ซ-ท --รํท -ล-ซ ---ม -ซ-ท --รํท -ล-ซ
---- -ซ-ฟ# --ซฟ# -ม-ร ---ทฺ -ร-ฟ# --ซฟ# -ม-ร
---- -ซ-ท --รํท -ล-ซ ---ม -ซ-ท --รํท -ล-ซ
---- -มซฟ# --ซฟ# -ม-ร ---ม -ล-- -ซ-- -`
  },

  "sao-suan-taeng": {
      title: "สาวสวนแตง",
      bpm: 120,
      notes: `---- --->ดํ --ลซ ฟซลดํ --ซล ดํลซฟ -ฟรฟ ซลฟซ
---- ดํลซฟ --ซล ดํลซฟ ---ร ฟซฟด -รฟซ ดํลซฟ`
  },

  "nirat-wiang-phing": {
      title: "นิราศเวียงพิงค์",
      bpm: 120,
      notes: `---- --->ด --รม ซลซล --ดํม ซลซล --ซม ซมรม
---- xมซด --รม รมลฺด --รม รมซด --ซฺด รมซม
---- -มซล --ซม รมดร --มร ดลฺซฺด -ลฺซฺลฺ ดลฺซฺลฺ
---- ---ด --รม ซลซล --ดํม ซลซล --ซม ซมรม
---- xมซด --รม รมลฺด --รม รมซด --ซฺด รมซม
---- -มซล --ซม รมดร --มร ดลฺซฺด -ลฺซฺลฺ ดลฺซฺลฺ ---`
  }
};

function changeMelody() {

    const id = document.getElementById("melody").value;

    if (!id) {
        document.getElementById("thm").value = "";
        return;
    }

    const melody = melodies[id];

    document.getElementById("thm").value = melody.title + "(" + melody.bpm + "):\n" + melody.notes;

    // ถ้ามีช่องแสดง BPM
    // document.getElementById("tempo").value = melody.bpm;

    addRowTextarea();
}

function addRowTextarea() {
    var lines = document.querySelector("textarea").value.split(/\r\n|\r|\n/).length;
    document.getElementById("thm").rows = lines;
}


//สร้างลิงก์สำหรับการแชร์
function getSongHash() {
  //สร้างตัวแปรสำหรับการสร้างลิงก์ใหม่ โดยการกดปุ่มเพื่อรันฟังก์ชัน
  // thmFullText() = โน้ต + ข้อมูลแบบอักษร (#font ...) ที่ซ่อนจากช่องพิมพ์
  let song = typeof thmFullText === "function" ? thmFullText() : document.getElementById('thm').value;
  // % ต้องเข้ารหัสก่อน ไม่งั้น decodeURI ตอนเปิดลิงก์จะถอดรหัส %20 %28 ฯลฯ ใน (#font) (#composer) ผิด
  song = song.replace(/%/g, "%25").replace(/\n/g, "%0A")
  let songName = song.split("(")[0];
  location.hash = song
  navigator.clipboard.writeText(" https://music.warut.net/thai-note/"+ location.hash)
  alert(`คัดลอกลิงก์ URL ${songName} เรียบร้อย`)
}


// function getSongQR() {
//     //สร้างตัวแปรสำหรับการสร้างลิงก์ใหม่ โดยการกดปุ่มเพื่อรันฟังก์ชัน
//     let song = document.getElementById('thm').value;
//     song = song.replace(/\n/g, "%0A")
//     let songName = song.split("(")[0];
//     location.hash = song
//   // สร้าง URL สำหรับแชร์
//   const shareUrl =
//       "https://music.warut.net/thai-note/" + location.hash;

//   // เตรียมพื้นที่แสดง QR Code
//   const qrArea = document.getElementById("qrcode");
//   qrArea.innerHTML = "";

//   // สร้าง QR Code
//   new QRCode(qrArea, {
//       text: shareUrl,
//       width: 1000,
//       height: 1000,
//       correctLevel: QRCode.CorrectLevel.H
//   });
// }


function loadShareSong() {
    //โหลดเพลง หากลิงก์มีข้อมูลสำหรับโน้ต ให้ดำเนินการรับค่ามาใส่ใน textarea
    if (location.hash) {
        let shareSong = location.hash
        let decodeSongSlice = shareSong.slice(1)
        document.getElementById('thm').innerHTML = decodeURI(decodeSongSlice)
    }
}
loadShareSong()

//ฟังก์ชันคีย์บอร์ดสำหรับมือถือ
//ใส่ค่าโน้ต/สัญญลักษณ์ที่ต้องการ
const thmNote = document.getElementById('thm');

document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", function () {
        const value = this.value;
        // คีย์บอร์ดบนจอในหน้าพิมพ์โน้ต: พิมพ์ลงช่องที่เคอร์เซอร์อยู่บนหน้า A4 (script/keyboard.js)
        if (this.closest("#keyboard") && window.webKbInsert && window.webKbInsert(value)) return;

        // ตำแหน่ง caret
        const start = thmNote.selectionStart;
        const end = thmNote.selectionEnd;

        // แทรกข้อความ
        thmNote.value =
            thmNote.value.substring(0, start) +
            value +
            thmNote.value.substring(end);

        // ย้าย caret ไปหลังข้อความที่เพิ่งแทรก
        // thmNote.focus();
        thmNote.selectionStart = thmNote.selectionEnd =
            start + value.length;
            //แทรกช่องว่างในการใช้ keyboard
            formatTextarea()
    });
});

function keyboardDelete() {
  if (window.webKbBackspace && window.webKbBackspace()) return;
  const start = thmNote.selectionStart;
  const end = thmNote.selectionEnd;
  const text = thmNote.value;

  // ถ้ามีการเลือกข้อความ ไม่ต้องทำอะไร
  if (start !== end) {
      return;
  }

  // ถ้า caret อยู่ต้นข้อความ
  if (start === 0) {
      return;
  }

  // ลบเฉพาะตัวก่อนหน้า caret
  thmNote.value =
      text.substring(0, start - 1) +
      text.substring(start);

  // เลื่อน caret กลับไป 1 ตำแหน่ง
  // thmNote.focus();
  thmNote.selectionStart = start - 1;
  thmNote.selectionEnd = start - 1;
}

const textarea = document.getElementById('thm');

//หน้าต่างผุดสำหรับการโหลดไฟล์
var modal = document.getElementById("saveFilePopup");
var btn = document.getElementById("openFile");
var span = document.getElementsByClassName("close")[0];

btn.onclick = function () {
    modal.style.display = "block";
}

span.onclick = function () {
    modal.style.display = "none";
}

// เลือกเพลงตัวอย่างจากหน้าต่างเปิดไฟล์: โหลดโน้ต แล้วปิดหน้าต่าง
function pickMelody() {
    const select = document.getElementById("melody");
    if (!select.value) return;
    changeMelody();
    getTempo();
    const tempoBox = document.getElementById("tempoInput");
    if (tempoBox && typeof getTempoFromText === "function") tempoBox.value = getTempoFromText();
    select.value = "";          // คืนเป็นหัวข้อ เพื่อเลือกเพลงเดิมซ้ำได้
    modal.style.display = "none";
}

window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

function editor() {
    let ed = document.getElementById('editor');
    if (ed.style.display === "none") {
        ed.style.display = "block"
    } else {
        ed.style.display = "none"
    }
}

document.addEventListener("DOMContentLoaded", function () {
    const thm = document.getElementById("thm");
    const toggleBtn = document.getElementById("toggle");
  
    const keyMap = {
      '1': 'ด',
      '2': 'ร',
      '3': 'ม',
      '4': 'ฟ',
      '5': 'ซ',
      '6': 'ล',
      '7': 'ท',
      '8': 'ดํ',
      '9': 'รํ',
      '+': 'มํ',
      '*': 'ํ',
      '.': 'ฺ'
    };
  
    // โหลดค่าที่บันทึกไว้ (ค่าเริ่มต้น = เปิด)
    let isEnabled = true;
    try { isEnabled = localStorage.getItem("autoNoteConvert") !== "0"; } catch (e) {}

    // Update button label
    function updateButton() {
      toggleBtn.textContent = isEnabled ? "✔ Auto" : "✘ Auto";
    }

    // Toggle function
    toggleBtn.addEventListener("click", function () {
      isEnabled = !isEnabled;
      try { localStorage.setItem("autoNoteConvert", isEnabled ? "1" : "0"); } catch (e) {}
      updateButton();
    });
  
    // ===== แปลง 8 9 → 1* 2* (สำหรับพิมพ์โน้ตตัวเลข) =====
    // ทำงานเมื่อปิด "แปลงโน้ต Auto" (ถ้าเปิดอยู่ 8 9 แปลงเป็น ดํ รํ อยู่แล้ว)
    // ปุ่มสร้างด้วย JS เพราะทุก <button> ที่มีตอนโหลดถูกผูกให้แทรกข้อความลงช่องโน้ต
    const NUM_HIGH = { '8': '1*', '9': '2*' };
    let num89 = true;
    try { num89 = localStorage.getItem("num89Convert") !== "0"; } catch (e) {}
    const num89Field = document.createElement("div");
    num89Field.className = "field";
    num89Field.innerHTML = '<span>แปลง 8 9 → <span class="ndot-raw">1* 2*</span><span class="ndot-demo">1<span class="ndot hi">*</span> 2<span class="ndot hi">*</span></span> <abbr class="info" title="สำหรับพิมพ์โน้ตตัวเลข: กด 8 ได้ 1* (ดํ) กด 9 ได้ 2* (รํ) · ทำงานเมื่อปิด Auto ของแปลงตัวโน้ต 12 → ดร">i</abbr></span>';
    const num89Btn = document.createElement("button");
    num89Btn.type = "button";
    num89Btn.id = "toggleNum89";
    num89Field.appendChild(num89Btn);
    toggleBtn.closest(".field").after(num89Field);
    function updateNum89() {
      num89Btn.textContent = num89 ? "✔ เปิด" : "✘ ปิด";
      num89Btn.setAttribute("aria-pressed", String(num89));
    }
    num89Btn.addEventListener("click", function () {
      num89 = !num89;
      try { localStorage.setItem("num89Convert", num89 ? "1" : "0"); } catch (e) {}
      updateNum89();
    });
    updateNum89();

    // ===== พินทุ นิคหิต → จุด (หน้าพิมพ์โน้ต / ตารางโน้ต) =====
    // แสดง ฺ (พินทุ = เสียงต่ำ) และ ํ (นิคหิต = เสียงสูง) ของโน้ตไทยเป็นจุดดำแบบโน้ตตัวเลข · markup ยังเก็บตัวอักษรเดิม
    const thDotField = document.createElement("div");
    thDotField.className = "field";
    // ป้าย: ตัวอักษรที่พิมพ์ → จุดที่แสดง (แบบเดียวกับ "แปลง 8 9 → 1̇ 2̇") · ด้านขวาแสดงจุดเสมอ (.ndot-demo.always)
    thDotField.innerHTML = '<span>แปลง ดํ รฺ → <span class="ndot-demo always">ด<span class="ndot hi th">ํ</span> ร<span class="ndot lo th">ฺ</span></span> <abbr class="info" title="หน้าพิมพ์โน้ต: แสดงนิคหิต (ดํ = เสียงสูง) และพินทุ (รฺ = เสียงต่ำ) เป็นจุดดำบน/ใต้ตัวโน้ต · ในไฟล์และ Markup ยังเป็นตัวอักษรเดิม">i</abbr></span>';
    const thDotBtn = document.createElement("button");
    thDotBtn.type = "button";
    thDotBtn.id = "toggleThaiDots";
    thDotField.appendChild(thDotBtn);
    num89Field.after(thDotField);
    function updateThDot() {
      const on = window.getThaiNoteDots ? window.getThaiNoteDots() : true;
      thDotBtn.textContent = on ? "✔ เปิด" : "✘ ปิด";
      thDotBtn.setAttribute("aria-pressed", String(on));
    }
    thDotBtn.addEventListener("click", function () {
      if (window.setThaiNoteDots) window.setThaiNoteDots(!window.getThaiNoteDots());
      updateThDot();
    });
    updateThDot();

    // Keydown logic (only if enabled)
    document.addEventListener('keydown', function (event) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const map = isEnabled ? keyMap : (num89 ? NUM_HIGH : null);
      if (!map) return;
  
      if (map[event.key]) {
        // โหมดพิมพ์โน้ต: ช่องอื่นบนหน้า A4 (ชื่อเพลง, ผู้ประพันธ์ ฯลฯ) พิมพ์ตัวเลขได้ตามปกติ
        // (ยกเว้นช่องในตารางโน้ต)
        if (event.target.isContentEditable && event.target.dataset.part !== "notes" && !event.target.closest(".a4-grid")) return;
        // แปลง 8 9: เฉพาะช่องโน้ต (#thm, ช่องโน้ตบนหน้า A4, ตารางโน้ต) ช่องอื่นพิมพ์ 8 9 ได้ตามปกติ
        if (map === NUM_HIGH && !event.target.isContentEditable && event.target !== thm) return;

        event.preventDefault();

        // ช่องพิมพ์โน้ตบนหน้า A4: แทรกที่ตำแหน่งเคอร์เซอร์ (input event จะซิงก์กลับไปที่ #thm เอง)
        if (event.target.isContentEditable) {
          // ค่าโน้ต 1/2, 1/4 ที่เลือกในแถบบนหน้า A4: ใส่ ' หรือ '' นำหน้า
          if (window.insertNoteText) window.insertNoteText(event.target, map[event.key]);
          else document.execCommand("insertText", false, map[event.key]);
          return;
        }

        const start = thm.selectionStart;
        const end = thm.selectionEnd;
        const text = thm.value;
        const insertChar = map[event.key];
  
        thm.value = text.slice(0, start) + insertChar + text.slice(end);
        thm.selectionStart = thm.selectionEnd = start + insertChar.length;
      }
    });
  
    // Initial button label
    updateButton();
});

    const text = document.getElementById("thm");
    const increaseBtn = document.getElementById("increaseBtn");
    const decreaseBtn = document.getElementById("decreaseBtn");
    const fontInput = document.getElementById("fontInput");

    // Load from localStorage or set default
    let fontSize = parseInt(localStorage.getItem("fontSize")) || 18;
    fontInput.value = fontSize;
    text.style.fontSize = fontSize + "px";

    function updateFontSize() {
      text.style.fontSize = fontSize + "px";
      fontInput.value = fontSize;
      localStorage.setItem("fontSize", fontSize);
      addRowTextarea()
    }

    if (increaseBtn) increaseBtn.addEventListener("click", () => {   // ปุ่ม −/+ เดิมถูกนำออก (ใช้ แบบอักษร > โน้ตดนตรี แทน)
      fontSize += 2;
      updateFontSize();
    });

    if (decreaseBtn) decreaseBtn.addEventListener("click", () => {
      if (fontSize > 8) {
        fontSize -= 2;
        updateFontSize();
      }
    });

    fontInput.addEventListener("input", () => {
      fontSize = parseInt(fontInput.value) || 8;
      updateFontSize();
    });
 
    function getTempo() {
      let textarea = document.getElementById("thm");
      let noteData = textarea.value;
      if (noteData === " (100):") {
        textarea.value = ""
      } else if (noteData.value === "") {
        textarea.value = ""
      }
      
      let match = noteData.match(/\((\d+)\)/);
      let numberTempo;
    
      if (match) {
        // ถ้ามี tempo อยู่แล้ว
        numberTempo = parseInt(match[1]);
      } else {
        // ถ้าไม่มี → ใส่ค่า default
        numberTempo = 100;
        // เพิ่ม (100) ต่อท้ายชื่อเพลงก่อน :
        if (noteData.includes(":")) {
          textarea.value = noteData.replace(":", `(${numberTempo}):`);
        } else {
          console.log(textarea.value);
          if (textarea.value === "") {
            textarea.value = "";
          } else 
          textarea.value = noteData + ` (${numberTempo}):`;
        }
      }
    
      return numberTempo;
    }
    getTempo()
    
    // const textarea = document.getElementById("thm");
    const tempoInput = document.getElementById("tempoInput");
    const deBtn = document.getElementById("deBtn");
    const inBtn = document.getElementById("inBtn");
    
    function getTempoFromText() {
      let match = textarea.value.match(/\((\d+)\)/);
    
      if (match) {
        return parseInt(match[1]);
      } else {
        // ถ้าไม่มี tempo ให้ใส่ default
        let defaultTempo = 100;
        textarea.value = textarea.value.replace(":", `(${defaultTempo}):`);
        return defaultTempo;
      }
    }
    
    function updateTempoInText(newTempo) {
      textarea.value = textarea.value.replace(/\(\d+\)/, `(${newTempo})`);
      tempoInput.value = newTempo;
      // เปลี่ยนความเร็วเพลงที่กำลังเล่นทันที (ข้ามค่าที่ยังพิมพ์ไม่เสร็จ เช่น "1" ระหว่างพิมพ์ "120")
      const min = parseInt(tempoInput.min) || 1;
      const max = parseInt(tempoInput.max) || Infinity;
      if (newTempo >= min && newTempo <= max && window.rtttlPlay && rtttlPlay.setTempo) {
        rtttlPlay.setTempo(newTempo);
      }
    }
    
    // โหลดค่าเริ่มต้น
    tempoInput.value = getTempoFromText();
    
    inBtn.addEventListener("click", () => {
      let current = parseInt(tempoInput.value) || 100;
      let max = parseInt(tempoInput.max);
      if (current < max) {
        updateTempoInText(current + 10);
      }
    });
    
    deBtn.addEventListener("click", () => {
      let current = parseInt(tempoInput.value) || 100;
      let min = parseInt(tempoInput.min);
      if (current > min) {
        updateTempoInText(current - 10);
      }
    });
    
    // ถ้าพิมพ์เลขตรง input เอง
    tempoInput.addEventListener("input", () => {
      let value = parseInt(tempoInput.value);
      if (!isNaN(value)) {
        updateTempoInText(value);
      }
    });


    function loadSongKey() {
      let allText = textarea.value
      let match = allText.match(/\(([A-Za-z][#b]?)\)/);

    if (match) {
      selectKeyByText(match[1]);
    }
    
    }
    
    function selectKeyByText(letter) {
      let select = document.getElementById("key");
      let options = select.options;
    
      // เทียบแบบตรงตัว (A ต้องไม่ไปเลือก A#) รองรับทั้ง data-key และข้อความแบบ "A#/Bb"
      for (let i = 0; i < options.length; i++) {
        const names = options[i].dataset.key
          ? [options[i].dataset.key]
          : options[i].text.split("/").map(s => s.trim());
        if (names.includes(letter)) {
          select.selectedIndex = i;
          break;
        }
      }
    }

    loadSongKey()

    //เปลี่ยนข้อความข้อตัวบ่งชี้คีย์เพลง
    function changeKeyText() {
      //ดึงคีย์จาก select
      let select = document.getElementById("key");
      let option = select.options[select.selectedIndex];
      let key = option.dataset.key || option.text.split("/")[0];
      //ลบคีย์เดิมออก
      let textarea = document.getElementById("thm");
      // (เว้นวงเล็บที่ขึ้นต้นด้วย # = ข้อมูลจัดหน้าของโหมดพิมพ์โน้ต)
      let str = textarea.value.replace(/\((?!\d+\)|#)[^)]*\)/g, "");
    
      if (str.match(/\(\d+\)\([A-G][#b]?\)/)) {
        // ดำเนินการเปลี่ยนคีย์
        str = str.replace(/\(\d+\)\([A-G][#b]?\)/, function(m){
          return m.replace(/\([A-G][#b]?\)/, "(" + key + ")");
        });
      } else {
        // หากไม่มีการใส่คีย์
        str = str.replace(/\(\d+\)/, "$&(" + key + ")");
      }
    
      textarea.value = str;
    }

//ฟังก์ชันสลับการแสดงผลตัวหนังสือของฟังก์ชันแปลงตัวเลขเป็นตัวโน้ตไทยและกลับกัน
/* ไม่ทำงาน??? */
function changeText() {

  const button = document.getElementById("manualNumChange");

  if (button.innerText === "1234=>ดรมฟ") {
      button.innerText = "1234=>1234";
      numberalNote()
  } else {
      button.innerText = "1234=>ดรมฟ";
      alphabetNote()
  }

}
    //ฟังก์ชันแปลงตัวเลขเป็นตัวโน้ตไทย
function alphabetNote() {
  var thmtext = document.getElementById('thm').value;
  let i = thmtext.split(':')
  note = i[1]

  note = note.replace(/1/g, 'ด');
  note = note.replace(/2/g, 'ร');
  note = note.replace(/3/g, 'ม');
  note = note.replace(/4/g, 'ฟ');
  note = note.replace(/5/g, 'ซ');
  note = note.replace(/6/g, 'ล');
  note = note.replace(/7/g, 'ท');
  note = note.replace(/8/g, 'ดํ');
  note = note.replace(/9/g, 'รํ');
  note = note.replace(/\*/g, 'ํ');
  note = note.replace(/\+/g, 'ํ');
  note = note.replace(/\./g, 'ฺ');

  document.getElementById('thm').value = i[0] + ":" + note;
}


//ฟังก์ชันแปลงตัวโน้ตไทยเป็นตัวเลข
function numberalNote() {
  var thmtext = document.getElementById('thm').value;
  let i = thmtext.split(':')
  note = i[1]
  //regex ไม่แปลงสตริงใด ๆ ในเครื่องหมาย ()
  // note = note.replace(/ *\([^)]*\) */g, /(\w*)/);

  note = note.replace(/ด/g, '1');
  note = note.replace(/ร/g, '2');
  note = note.replace(/ม/g, '3');
  note = note.replace(/ฟ/g, '4');
  note = note.replace(/ซ/g, '5');
  note = note.replace(/ล/g, '6');
  note = note.replace(/ท/g, '7');
  note = note.replace(/ํ/g, '*');
  note = note.replace(/ฺ/g, '.');

  document.getElementById('thm').value = i[0] + ":" + note;
}

//ฟังก์ชันอ่านไฟล์โน้ต
//Read file https://www.w3docs.com/learn-javascript/file-and-filereader.html
function readFile(input) {
  let file = input.files[0];
  let fileReader = new FileReader();
  fileReader.readAsText(file);
  fileReader.onload = function() {
    document.getElementById("thm").value = fileReader.result;
  };
  fileReader.onerror = function() {
    alert(fileReader.error);
  };
}
//Save file https://stackoverflow.com/a/30740104
function saveTextAsFile() {
  // thmFullText() = โน้ต + ข้อมูลแบบอักษร (#font ...) ที่ซ่อนจากช่องพิมพ์
  var textToWrite = typeof thmFullText === "function" ? thmFullText() : document.getElementById("thm").value;
  var textFileAsBlob = new Blob([textToWrite], {
    type: "text/plain"
  });
  var splitedText = textToWrite.split(":");
  nameAndBPM = splitedText[0];
  onlyName = nameAndBPM.split("(")
  var fileNameToSaveAs = onlyName[0] + ".txt";

  var downloadLink = document.createElement("a");
  downloadLink.download = fileNameToSaveAs;
  downloadLink.innerHTML = "Download File";
  if (window.webkitURL != null) {
    // Chrome allows the link to be clicked
    // without actually adding it to the DOM.
    downloadLink.href = window.webkitURL.createObjectURL(textFileAsBlob);
  } else {
    // Firefox requires the link to be added to the DOM
    // before it can be clicked.
    downloadLink.href = window.URL.createObjectURL(textFileAsBlob);
    downloadLink.onclick = destroyClickedElement;
    downloadLink.style.display = "none";
    document.body.appendChild(downloadLink);
  }
  downloadLink.click();
}
// var button = document.getElementById("save");
// button.addEventListener("onclick", saveTextAsFile);

  //แสดง/ซ่อนคีย์บอร๋ด
  function showKeyboard() {
    // console.log("k");
    let k = document.getElementById('keyboard');
    if (k.style.display === "none") {
        k.style.display = "block"
    } else {
        k.style.display = "none"
    }
}

// แสดงพาเนลธีม
function themePanel() {
  let themePanel = document.getElementById('theme');
  let editor = document.getElementById('editor');

  if (themePanel.style.display === "none") {
    themePanel.style.display = "block"
    editor.style.display = "none"   
  } else {
    themePanel.style.display = "none"
    editor.style.display = "block"   

  }
}

// ฟังก์ชันการแทรกช่องว่าง (โหลดค่าที่บันทึกไว้ ค่าเริ่มต้น = เปิด)
let spaceEnabled = true;
try { spaceEnabled = localStorage.getItem("insertSpace") !== "0"; } catch (e) {}

function updateSpaceButton() {
    const button = document.getElementById("toggleSpace");
    if (button) {
        button.textContent = spaceEnabled
            ? "✔ เปิดแทรกช่องว่าง"
            : "✘ ปิดแทรกช่องว่าง";
    }
}
document.addEventListener("DOMContentLoaded", updateSpaceButton);

// ตั้งค่าจำนวนกลุ่มอักขระต่อชุด
const SPACE_EVERY = 4;

// อักขระที่ไม่นับ (นิคหิต, พินทุ, เครื่องหมายแปลงเสียง # b ♯ ♭ และเครื่องหมายที่ไม่ใช่ตัวโน้ต ' > [ ] { } * + .)
// # b ♯ ♭ ต่อท้ายโน้ตตัวก่อนหน้า (ไม่อยู่ใน PREFIX_CHARS) จึงไม่ถูกแยกไปกลุ่มถัดไป
// * + . = จุดสูง/ต่ำของโน้ตตัวเลข (เช่น 1* จากปุ่มแปลง 8 9, 5. = ซต่ำ) ต่อท้ายตัวเลข ไม่นับเป็นจังหวะ
const IGNORE_CHARS = new Set(["ํ", "ฺ", "'", ">", "[", "]", "{", "}", "#", "b", "♯", "♭", "*", "+", "."]);

// เครื่องหมายที่ "นำหน้า" โน้ต (สะบัด ' [, เริ่มเล่นที่ >, วงเล็บเปิด {) ต้องอยู่กลุ่มเดียวกับโน้ตตัวถัดไป
// ส่วน ํ ฺ ] } เป็นเครื่องหมายต่อท้ายโน้ตตัวก่อนหน้า
const PREFIX_CHARS = new Set(["'", ">", "[", "{"]);

// ใช้แบ่งข้อความตามกลุ่มอักขระ เช่น ก่ เป็นหนึ่งกลุ่ม
const segmenter = new Intl.Segmenter("th", {
    granularity: "grapheme"
});

// แทรกช่องว่างทุก 4 กลุ่มอักขระ
function insertSpaceEvery4(text) {
    const colonIndex = text.indexOf(":");

    // แยกหัวเพลงและเนื้อเพลง
    const header = colonIndex !== -1
        ? text.slice(0, colonIndex + 1)
        : "";

    const melody = colonIndex !== -1
        ? text.slice(colonIndex + 1)
        : text;

    const lines = melody.split("\n").map(line => {
        if (/^\s*\/\//.test(line)) return line;   // บรรทัด //กลับต้น: ข้อความ ไม่จัดกลุ่ม
        // เอาช่องว่างเดิมออกก่อน
        const chars = [...segmenter.segment(
            line.replace(/\s/g, "")
        )].map(item => item.segment);

        let result = "";
        let count = 0;
        // น้ำหนักของโน้ตตัวถัดไป: ปกติ 1, หลัง ' = 0.5, หลัง '' = 0.25
        // เช่น '6'53-5 → 0.5 + 0.5 + 1 + 1 + 1 = 4 (ครบ 1 กลุ่ม)
        let nextWeight = 1;
        // สะบัดแบบกลุ่ม: ภายใน [ ] โน้ตหนักตัวละ 0.5, ภายใน [[ ]] ตัวละ 0.25
        let bracketScale = 1;
        let joinNext = false;   // เพิ่งผ่าน }

        for (const char of chars) {
            if (char === "[") bracketScale /= 2;
            else if (char === "]") bracketScale = Math.min(1, bracketScale * 2);

            const ignored = [...char].every(c => IGNORE_CHARS.has(c));
            const prefix = [...char].every(c => PREFIX_CHARS.has(c));

            // ครบกลุ่มแล้ว: เว้นวรรคก่อนโน้ตตัวถัดไป หรือก่อนเครื่องหมายนำหน้าของมัน
            // เช่น ดรมฟ'ซลทด → "ดรมฟ 'ซลทด" (' อยู่กับ ซ ที่ถูกสะบัด)
            // หลัง } : โน้ตตัวถัดไป 1 ตัวยังอยู่ห้องเดิม (ไม่เว้นวรรคก่อนมัน)
            if (count >= SPACE_EVERY && (!ignored || prefix) && !joinNext) {
                result += " ";
                count = 0;
            }

            result += char;

            // } = จบห้องหลังโน้ตตัวถัดไป 1 ตัว: โน้ตตัวที่ 2 หลัง } ขึ้นกลุ่มใหม่ (รม}รม → รม}ร ม)
            if (char === "}") {
                joinNext = true;
            } else if (char === "'") {
                nextWeight /= 2;            // ' ลดเหลือครึ่ง, '' เหลือหนึ่งในสี่
            } else if (!ignored) {
                count += nextWeight * bracketScale; // อักขระที่ไม่นับ: ไม่เพิ่มตัวนับ
                nextWeight = 1;
                if (joinNext) { joinNext = false; count = SPACE_EVERY; }
            }
        }

        return result.trimEnd();
    });

    return header + lines.join("\n");
}

// เปิด/ปิดการแทรกช่องว่าง
function toggleSpace() {
    spaceEnabled = !spaceEnabled;
    try { localStorage.setItem("insertSpace", spaceEnabled ? "1" : "0"); } catch (e) {}
    updateSpaceButton();

    if (spaceEnabled) {
        formatTextarea();
    }
}

// จัดข้อความขณะพิมพ์
function formatTextarea() {
    if (!spaceEnabled) return;

    const textarea = document.getElementById("thm");
    if (!textarea) return;

    const oldValue = textarea.value;
    const oldCursor = textarea.selectionStart;

    const newValue = insertSpaceEvery4(oldValue);

    if (newValue === oldValue) return;

    // จัดข้อความก่อนตำแหน่งเคอร์เซอร์เพื่อคำนวณตำแหน่งใหม่
    const beforeCursor = oldValue.slice(0, oldCursor);
    const newCursor = insertSpaceEvery4(beforeCursor).length;

    textarea.value = newValue;

    const cursor = Math.min(newCursor, newValue.length);
    textarea.setSelectionRange(cursor, cursor);
}

// ผูกเหตุการณ์ input
const thmTextarea = document.getElementById("thm");

if (thmTextarea) {
  thmTextarea.addEventListener("keyup", function() {
      formatTextarea();
  });
}

// กำหนดข้อความปุ่มให้ตรงกับสถานะเริ่มต้น
const spaceButton = document.getElementById("toggleSpace");

if (spaceButton) {
    spaceButton.textContent = spaceEnabled
        ? "✔ เปิดแทรกช่องว่าง"
        : "✘ ปิดแทรกช่องว่าง";
}


const rtttlNotes = {
  "ด": "c",
  "ร": "d",
  "ม": "e",
  "ฟ": "f",
  "ซ": "g",
  "ล": "a",
  "ท": "b"
};

// ค่าเริ่มต้นของ RTTTL
const rtttlSettings = {
  duration: 32,
  octave: 5,
  bpm: 100
};

// แปลงโน้ตไทยเป็นโน้ต RTTTL
function thaiNoteToRTTTL(thaiNote) {
  // ตรวจสอบเครื่องหมายระดับเสียง
  let octave = rtttlSettings.octave;
  let note = thaiNote;

  if (note.includes("ํ")) {
      octave++;
      note = note.replace("ํ", "");
  } else if (note.includes("ฺ")) {
      octave--;
      note = note.replace("ฺ", "");
  }

  // แปลงชื่อโน้ตไทยเป็นโน้ตสากล
  const rtttlNote = rtttlNotes[note];

  if (!rtttlNote) {
      return "";
  }

  return `${rtttlSettings.duration}${rtttlNote}${octave}`;
}

// รับค่าจากปุ่มและนำไปเล่น
function keyboardInputPlay(button) {
  console.log(button);
  const thaiNote = button.value;
  const rtttlNote = thaiNoteToRTTTL(thaiNote);

  if (!rtttlNote) return;

  const rtttlSong =
      `keyboard:d=${rtttlSettings.duration},o=${rtttlSettings.octave},b=${rtttlSettings.bpm}:${rtttlNote}`;

  console.log(rtttlSong);

  // เล่นเสียงด้วย rtttlPlay ที่มีอยู่แล้ว
  rtttlPlay.play(rtttlSong, { preview: true });   // ไม่ไฮไลต์โน้ตตัวแรกของเพลง
}

