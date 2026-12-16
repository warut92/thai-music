// =====================================================================
// คีย์บอร์ดบนจอ: โน้ต (ดรมฟ) / ไทย (เกษมณี) / อังกฤษ (QWERTY) / เครื่องประกอบจังหวะ (1 2 3 4 -)
// หน้าตาและวิธีจัดผังตาม SyyDai IME (https://syydai.gitlab.io/ime/):
//  - ผังแป้นเป็นข้อมูล อ้างอิงตำแหน่งแป้นด้วย KeyboardEvent.code → [ปกติ, Shift]
//  - จอกว้าง ≥ 500px ใช้กริด 52 คอลัมน์แบบ PC (แถวเหลื่อม, Enter สูง 2 แถว)
//    จอแคบใช้กริด 11 คอลัมน์แบบมือถือ
//  - ตัวหลักอยู่กลางแป้น ตัวที่ได้เมื่อกด Shift อยู่มุมขวาบน
//  - Shift แตะครั้งเดียว = ตัวถัดไป, แตะซ้ำ = ล็อก, แตะอีกครั้ง = ปิด
//  - อุปกรณ์สัมผัส: ช่องพิมพ์โน้ตตั้ง inputmode="none" เสมอ (คีย์บอร์ดของระบบไม่เด้ง)
//    แตะช่องพิมพ์แล้วเปิดคีย์บอร์ดบนจอแทน
// ต้องโหลดหลัง script/index.js (ใช้ thmNote, showKeyboard)
// =====================================================================
(function () {
  const LAYOUTS = {
    thai: {
      keys: {
        Backquote: ["_", "%"], Digit1: ["ๅ", "+"], Digit2: ["/", "๑"], Digit3: ["-", "๒"],
        Digit4: ["ภ", "๓"], Digit5: ["ถ", "๔"], Digit6: ["ุ", "ู"], Digit7: ["ึ", "฿"],
        Digit8: ["ค", "๕"], Digit9: ["ต", "๖"], Digit0: ["จ", "๗"], Minus: ["ข", "๘"], Equal: ["ช", "๙"],
        KeyQ: ["ๆ", "๐"], KeyW: ["ไ", "\""], KeyE: ["ำ", "ฎ"], KeyR: ["พ", "ฑ"], KeyT: ["ะ", "ธ"],
        KeyY: ["ั", "ํ"], KeyU: ["ี", "๊"], KeyI: ["ร", "ณ"], KeyO: ["น", "ฯ"], KeyP: ["ย", "ญ"],
        BracketLeft: ["บ", "ฐ"], BracketRight: ["ล", ","], Backslash: ["ฃ", "ฅ"],
        KeyA: ["ฟ", "ฤ"], KeyS: ["ห", "ฆ"], KeyD: ["ก", "ฏ"], KeyF: ["ด", "โ"], KeyG: ["เ", "ฌ"],
        KeyH: ["้", "็"], KeyJ: ["่", "๋"], KeyK: ["า", "ษ"], KeyL: ["ส", "ศ"], Semicolon: ["ว", "ซ"], Quote: ["ง", "."],
        KeyZ: ["ผ", "("], KeyX: ["ป", ")"], KeyC: ["แ", "ฉ"], KeyV: ["อ", "ฮ"], KeyB: ["ิ", "ฺ"],
        KeyN: ["ื", "์"], KeyM: ["ท", "?"], Comma: ["ม", "ฒ"], Period: ["ใ", "ฬ"], Slash: ["ฝ", "ฦ"],
      },
    },
    en: {
      keys: {
        Backquote: ["`", "~"], Digit1: ["1", "!"], Digit2: ["2", "@"], Digit3: ["3", "#"], Digit4: ["4", "$"],
        Digit5: ["5", "%"], Digit6: ["6", "^"], Digit7: ["7", "&"], Digit8: ["8", "*"], Digit9: ["9", "("],
        Digit0: ["0", ")"], Minus: ["-", "_"], Equal: ["=", "+"],
        KeyQ: ["q", "Q"], KeyW: ["w", "W"], KeyE: ["e", "E"], KeyR: ["r", "R"], KeyT: ["t", "T"],
        KeyY: ["y", "Y"], KeyU: ["u", "U"], KeyI: ["i", "I"], KeyO: ["o", "O"], KeyP: ["p", "P"],
        BracketLeft: ["[", "{"], BracketRight: ["]", "}"], Backslash: ["\\", "|"],
        KeyA: ["a", "A"], KeyS: ["s", "S"], KeyD: ["d", "D"], KeyF: ["f", "F"], KeyG: ["g", "G"],
        KeyH: ["h", "H"], KeyJ: ["j", "J"], KeyK: ["k", "K"], KeyL: ["l", "L"], Semicolon: [";", ":"], Quote: ["'", "\""],
        KeyZ: ["z", "Z"], KeyX: ["x", "X"], KeyC: ["c", "C"], KeyV: ["v", "V"], KeyB: ["b", "B"],
        KeyN: ["n", "N"], KeyM: ["m", "M"], Comma: [",", "<"], Period: [".", ">"], Slash: ["/", "?"],
      },
    },
  };

  // ลำดับแป้น (กริดจัดตำแหน่ง/ความกว้างด้วย CSS ตาม data-code) · "@lang" / "@hide" = แถบเลือกผัง / ปุ่มซ่อน
  const ORDER = {
    pc: ("Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus Equal Backspace " +
      "KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft BracketRight Enter " +
      "KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote Backslash " +
      "ShiftLeft KeyZ KeyX KeyC KeyV KeyB KeyN KeyM Comma Period Slash ShiftRight Backquote " +
      "@lang Space @hide").split(" "),
    mbl: ("Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0 Minus " +
      "KeyQ KeyW KeyE KeyR KeyT KeyY KeyU KeyI KeyO KeyP BracketLeft " +
      "KeyA KeyS KeyD KeyF KeyG KeyH KeyJ KeyK KeyL Semicolon Quote " +
      "ShiftLeft KeyX KeyC KeyV KeyB KeyN KeyM Comma Period Slash Backspace " +
      "KeyZ Backslash Backquote Space Equal BracketRight Enter " +
      "@lang @hide").split(" "),
  };

  const FN_LABEL = { Backspace: "⌫", Enter: "⏎", ShiftLeft: "⇧", ShiftRight: "⇧" };
  const LANGS = [["note", "ดรมฟ"], ["thai", "ไทย"], ["en", "EN"]];
  const STORE_KEY = "kbLayout";

  const kb = document.getElementById("keyboard");
  // ย้ายไปอยู่ใต้ <body> โดยตรง เพื่อให้ลอยอยู่เหนือแถบสถานะได้ (ไม่ติด stacking context ของพื้นที่ทำงาน)
  document.body.appendChild(kb);
  const noteBox = document.getElementById("kbNote");
  const noteNav = document.getElementById("kbNoteNav");
  const textBox = document.getElementById("kbText");
  // ผังเครื่องประกอบจังหวะ (ฉิ่ง / กลองแขก): 1 2 3 4 - · ใช้เมื่อเคอร์เซอร์อยู่ในห้องของหน้าเครื่องประกอบจังหวะ
  const rhythmBox = document.createElement("div");
  rhythmBox.className = "kb-layout";
  rhythmBox.id = "kbRhythm";
  rhythmBox.hidden = true;
  textBox.after(rhythmBox);
  const narrow = window.matchMedia("(max-width: 499px)");
  const touch = window.matchMedia("(pointer: coarse)");

  let current = "note";
  let shift = 0; // 0 = ปิด, 1 = ตัวถัดไป, 2 = ล็อก

  // อักขระประกอบ (สระบน/ล่าง วรรณยุกต์): ไม่ใช้ ◌ แต่วางบนช่องว่างไม่ตัดบรรทัด (NBSP)
  // แล้วเลื่อนมากลางปุ่มด้วย class kb-mark-above / kb-mark-below (CSS ใน index.html)
  const COMBINING = /^[ัิ-ฺ็-๎]$/;
  const BELOW = /^[ุ-ฺ]$/;   // สระล่าง ุ ู และพินทุ ฺ
  function setLabel(el, ch) {
    const mark = !!ch && COMBINING.test(ch);
    el.textContent = mark ? " " + ch : ch;
    el.classList.toggle("kb-mark-above", mark && !BELOW.test(ch));
    el.classList.toggle("kb-mark-below", mark && BELOW.test(ch));
  }

  // ---------- แทรก/ลบข้อความที่ตำแหน่ง caret ----------
  function changed() {
    thmNote.dispatchEvent(new Event("input", { bubbles: true }));
    keepCaretVisible();
  }
  function insertText(text) {
    if (webKbInsert(text)) return;
    thmNote.setRangeText(text, thmNote.selectionStart, thmNote.selectionEnd, "end");
    changed();
  }
  function backspace() {
    if (webKbBackspace()) return;
    const s = thmNote.selectionStart, e = thmNote.selectionEnd;
    if (s !== e) thmNote.setRangeText("", s, e, "end");
    else if (s > 0) {
      // ลบทีละ 1 code unit เหมือนคีย์บอร์ดจริง (สระ/วรรณยุกต์ลบทีละตัว)
      thmNote.setRangeText("", s - 1, s, "end");
    } else return;
    changed();
  }
  // พิมพ์ต่อท้ายแล้วบรรทัดล่างสุดไม่ถูกคีย์บอร์ดบัง
  function keepCaretVisible() {
    if (thmNote.selectionEnd < thmNote.value.length - 1) return;
    const over = thmNote.getBoundingClientRect().bottom - kb.getBoundingClientRect().top + 8;
    if (over > 0) window.scrollBy(0, over);
  }

  // ---------- แถบเลือกผัง + ปุ่มซ่อน (ย้ายไปอยู่ในผังที่แสดงอยู่) ----------
  const lang = document.createElement("div");
  lang.className = "kb-lang";
  lang.setAttribute("role", "tablist");
  lang.setAttribute("aria-label", "ผังแป้นพิมพ์");
  const globe = document.createElement("button");
  globe.type = "button";
  globe.textContent = "🌐";
  globe.title = "สลับผังแป้นพิมพ์";
  globe.addEventListener("click", () => {
    const i = LANGS.findIndex(l => l[0] === current);
    setLayout(LANGS[(i + 1) % LANGS.length][0]);
  });
  lang.appendChild(globe);
  LANGS.forEach(([id, label]) => {
    const t = document.createElement("button");
    t.type = "button";
    t.dataset.layout = id;
    t.setAttribute("role", "tab");
    t.textContent = label;
    t.addEventListener("click", () => setLayout(id));
    lang.appendChild(t);
  });

  const hideBtn = document.createElement("button");
  hideBtn.type = "button";
  hideBtn.className = "kb-key kb-fn kb-hide";
  hideBtn.textContent = "▼";
  hideBtn.title = "ซ่อนคีย์บอร์ด";
  hideBtn.addEventListener("click", () => { kb.style.display = "none"; });

  // ---------- สร้างผังข้อความ (ไทย/EN) จากข้อมูล ----------
  function buildText() {
    const style = narrow.matches ? "mbl" : "pc";
    const layout = LAYOUTS[current];
    textBox.className = "kb-layout kb-text " + style;
    textBox.innerHTML = "";
    ORDER[style].forEach(code => {
      if (code === "@lang") return textBox.appendChild(lang);
      if (code === "@hide") return textBox.appendChild(hideBtn);
      const b = document.createElement("button");
      b.type = "button";
      b.className = "kb-key";
      b.dataset.code = code;
      if (FN_LABEL[code]) {
        b.classList.add("kb-fn");
        b.textContent = FN_LABEL[code];
        b.setAttribute("aria-label", code.replace(/Left|Right/, ""));
      } else if (code === "Space") {
        b.innerHTML = '<span class="kb-space-label"></span>';
        b.setAttribute("aria-label", "เว้นวรรค");
      } else {
        const [n, sh] = layout.keys[code] || ["", ""];
        b.dataset.n = n;
        b.dataset.s = sh;
        b.innerHTML = '<span class="kb-main"></span><span class="kb-l3"></span>';
      }
      textBox.appendChild(b);
    });
    const sp = textBox.querySelector(".kb-space-label");
    if (sp) sp.textContent = current === "thai" ? "ไทย" : "English";
    paintShift();
  }

  function paintShift() {
    textBox.querySelectorAll(".kb-key").forEach(b => {
      const code = b.dataset.code;
      if (code === "ShiftLeft" || code === "ShiftRight") {
        b.classList.toggle("on", shift > 0);
        b.classList.toggle("locked", shift === 2);
        b.textContent = shift ? "⬆" : "⇧";
        b.setAttribute("aria-pressed", String(shift > 0));
        b.title = shift === 2 ? "Shift ล็อกอยู่" : "Shift (แตะสองครั้งเพื่อล็อก)";
        return;
      }
      if (b.dataset.n === undefined) return;
      const main = shift ? b.dataset.s : b.dataset.n;
      const alt = shift ? b.dataset.n : b.dataset.s;
      setLabel(b.querySelector(".kb-main"), main);
      // ตัวอังกฤษพิมพ์ใหญ่/เล็กไม่ต้องแสดงซ้ำที่มุม
      setLabel(b.querySelector(".kb-l3"), alt && alt.toLowerCase() !== main.toLowerCase() ? alt : "");
      b.setAttribute("aria-label", main);
    });
  }

  function press(code) {
    switch (code) {
      case "ShiftLeft": case "ShiftRight": shift = (shift + 1) % 3; paintShift(); return;
      case "Backspace": backspace(); return;
      case "Enter": insertText("\n"); return;
      case "Space": insertText(" "); return;
    }
    const b = textBox.querySelector(`[data-code="${code}"]`);
    const ch = b && (shift ? b.dataset.s : b.dataset.n);
    if (ch) insertText(ch);
    if (shift === 1) { shift = 0; paintShift(); }
  }

  // คลิก (รวมถึงกด Enter/Space บนปุ่มด้วยคีย์บอร์ดจริง) · Backspace ใช้ pointer เพื่อกดค้างลบต่อเนื่อง
  textBox.addEventListener("click", e => {
    const b = e.target.closest(".kb-key[data-code]");
    if (!b) return;
    if (b.dataset.code === "Backspace" && e.detail !== 0) return;
    press(b.dataset.code);
  });
  let repeatT = null;
  const stopRepeat = () => { clearTimeout(repeatT); clearInterval(repeatT); repeatT = null; };
  textBox.addEventListener("pointerdown", e => {
    const b = e.target.closest('.kb-key[data-code="Backspace"]');
    if (!b) return;
    backspace();
    repeatT = setTimeout(() => { repeatT = setInterval(backspace, 60); }, 400);
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach(t => textBox.addEventListener(t, stopRepeat));

  // ---------- ทุกปุ่มในคีย์บอร์ด: ไม่แย่งโฟกัสจากช่องพิมพ์ + แสดงสถานะกด ----------
  kb.addEventListener("mousedown", e => { if (e.target.closest("button")) e.preventDefault(); });
  kb.addEventListener("pointerdown", e => {
    const b = e.target.closest("button");
    if (b) b.classList.add("pressed");
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach(t => kb.addEventListener(t, () => {
    kb.querySelectorAll("button.pressed").forEach(b => b.classList.remove("pressed"));
  }, true));

  // ---------- ผังเครื่องประกอบจังหวะ ----------
  // ใต้ตัวเลขแสดงเสียงของแถวที่เคอร์เซอร์อยู่ (ฉิ่ง / กลองแขก) ตามคำอธิบายในหน้าเครื่องประกอบจังหวะ
  const RH_SOUNDS = {
    ching: { 1: "Open Triangle", 2: "Mute Triangle" },
    klong: { 1: "Low Conga", 2: "Bass Drum", 3: "Hi Bongo", 4: "Mute Hi Conga" },
  };
  const rhKeys = document.createElement("div");
  rhKeys.className = "kb-rh-keys";
  ["1", "2", "3", "4", "-"].forEach(v => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "bntKb kb-rh-key";
    b.dataset.rh = v;
    b.innerHTML = '<span class="kb-rh-main"></span><span class="kb-rh-hint"></span>';
    b.querySelector(".kb-rh-main").textContent = v;
    rhKeys.appendChild(b);
  });
  const rhTools = document.createElement("div");
  rhTools.className = "kb-rh-tools";
  [[" ", "⎵ ห้องถัดไป", "เว้นวรรค = ห้องถัดไป"], ["\n", "↵ บรรทัดถัดไป", "Enter = บรรทัดถัดไป"], ["Backspace", "⌫ ลบ", "ลบ"]].forEach(([v, label, title]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "bntKb";
    b.dataset.rh = v;
    b.textContent = label;
    b.title = title;
    rhTools.appendChild(b);
  });
  const rhNav = document.createElement("div");
  rhNav.className = "kb-navrow";
  rhythmBox.append(rhKeys, rhTools, rhNav);

  let rhTarget = null, rhRange = null;   // ห้องที่จะพิมพ์ลง และตำแหน่งเคอร์เซอร์ล่าสุดในห้องนั้น
  const rhCellOf = el => el && el.closest && el.closest(".rhythm-sheet td[contenteditable]");
  function paintRhythmHints() {
    const kit = rhTarget && rhTarget.dataset.r === "0" ? "ching" : "klong";
    rhKeys.querySelectorAll(".kb-rh-key").forEach(b => {
      const hint = RH_SOUNDS[kit][b.dataset.rh] || (b.dataset.rh === "-" ? "ยาว/หยุด" : "");
      b.querySelector(".kb-rh-hint").textContent = hint;
      b.classList.toggle("kb-rh-unused", !hint);   // ฉิ่งมีแค่ 1 2
    });
  }
  function rhFocus() {
    const t = rhTarget && rhTarget.isConnected ? rhTarget : rhCellOf(document.activeElement);
    if (!t) return null;
    if (document.activeElement !== t) t.focus({ preventScroll: true });
    const sel = getSelection();
    if (rhRange && t.contains(rhRange.startContainer) && !(sel.rangeCount && t.contains(sel.anchorNode))) {
      sel.removeAllRanges();
      sel.addRange(rhRange);
    }
    return t;
  }
  // ส่งปุ่มให้ตัวจัดการของห้องก่อน (เว้นวรรค / Enter / Backspace ที่ต้นห้อง = ย้ายห้อง, มีช่วงที่เลือก = ลบทั้งช่วง)
  function rhPress(v) {
    const t = rhFocus();
    if (!t) return;
    if (v === " " || v === "\n") { sendKey(t, v === " " ? " " : "Enter"); return; }
    if (v === "Backspace") { if (sendKey(t, "Backspace")) document.execCommand("delete"); return; }
    document.execCommand("insertText", false, v);   // ห้องจัดกลุ่ม/ล้นไปห้องถัดไปเองใน input
  }
  rhythmBox.addEventListener("click", e => {
    const b = e.target.closest("button[data-rh]");
    if (!b) return;
    if (b.dataset.rh === "Backspace" && e.detail !== 0) return;   // ใช้ pointerdown (กดค้างลบต่อเนื่อง)
    rhPress(b.dataset.rh);
  });
  rhythmBox.addEventListener("pointerdown", e => {
    if (!e.target.closest('button[data-rh="Backspace"]')) return;
    rhPress("Backspace");
    repeatT = setTimeout(() => { repeatT = setInterval(() => rhPress("Backspace"), 60); }, 400);
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach(t => rhythmBox.addEventListener(t, stopRepeat));

  // ---------- เลือกผัง ----------
  // "rhythm" = ผังชั่วคราวขณะอยู่ในห้องเครื่องประกอบจังหวะ (ไม่บันทึกเป็นผังที่เลือก) ออกจากห้องแล้วกลับผังเดิม
  let beforeRhythm = null;
  function setLayout(id) {
    if (id !== "note" && id !== "rhythm" && !LAYOUTS[id]) id = "note";
    if (id !== "rhythm") beforeRhythm = null;
    current = id;
    shift = 0;
    noteBox.hidden = id !== "note";
    textBox.hidden = id === "note" || id === "rhythm";
    rhythmBox.hidden = id !== "rhythm";
    if (id === "note") {
      noteNav.append(lang, hideBtn);
    } else if (id === "rhythm") {
      rhNav.append(lang, hideBtn);
      paintRhythmHints();
    } else {
      buildText();
    }
    lang.querySelectorAll("[data-layout]").forEach(t => t.setAttribute("aria-selected", String(t.dataset.layout === id)));
    if (id !== "rhythm") try { localStorage.setItem(STORE_KEY, id); } catch (e) {}
  }
  function enterRhythm() {
    if (current === "rhythm") { paintRhythmHints(); return; }
    beforeRhythm = current;
    setLayout("rhythm");
    beforeRhythm = beforeRhythm || "note";
  }
  function leaveRhythm() {
    if (current === "rhythm") setLayout(beforeRhythm || "note");
  }
  narrow.addEventListener("change", () => { if (LAYOUTS[current]) buildText(); });

  // ---------- เปิด/ปิด: เว้นที่ด้านล่างของหน้าเท่าความสูงคีย์บอร์ด ----------
  const isOpen = () => kb.style.display !== "none";
  function syncOpen() {
    document.body.classList.toggle("kb-open", isOpen());
    document.documentElement.style.setProperty("--kb-h", kb.offsetHeight + "px");
  }
  new MutationObserver(syncOpen).observe(kb, { attributes: true, attributeFilter: ["style"] });
  if ("ResizeObserver" in window) new ResizeObserver(syncOpen).observe(kb);

  // ---------- อุปกรณ์สัมผัส: ไม่ให้คีย์บอร์ดของระบบปรากฏ ----------
  // ทั้งช่อง Markup (#thm) และทุกช่องบนหน้าพิมพ์โน้ต (ชื่อเพลง ข้อความ ช่องพิมพ์โน้ต ป้าย ช่องในตารางโน้ต)
  const pane = document.getElementById("wysiwygPane");
  const noSysKb = el => {
    if (touch.matches) el.setAttribute("inputmode", "none");
    else el.removeAttribute("inputmode");
  };
  function syncInputMode() {
    noSysKb(thmNote);
    if (pane) pane.querySelectorAll("[contenteditable]").forEach(noSysKb);
  }
  touch.addEventListener("change", syncInputMode);
  syncInputMode();
  // ช่องที่สร้างใหม่ภายหลัง (ตารางโน้ตวาดใหม่ทุกครั้งที่แก้, ป้ายท่อน, กล่องข้อความ)
  if (pane) new MutationObserver(muts => {
    if (!touch.matches) return;
    muts.forEach(m => m.addedNodes.forEach(n => {
      if (n.nodeType !== 1) return;
      if (n.isContentEditable || n.hasAttribute("contenteditable")) noSysKb(n);
      n.querySelectorAll && n.querySelectorAll("[contenteditable]").forEach(noSysKb);
    }));
  }).observe(pane, { childList: true, subtree: true });

  // แตะช่องพิมพ์ → เปิดคีย์บอร์ดบนจอ
  const openOnTouch = () => { if (touch.matches && !isOpen()) kb.style.display = "block"; };
  thmNote.addEventListener("focus", openOnTouch);
  thmNote.addEventListener("pointerup", openOnTouch);

  // ---------- หน้าพิมพ์โน้ต: คีย์บอร์ดบนจอพิมพ์ลงช่องที่เคอร์เซอร์อยู่ (ไม่ใช่ #thm) ----------
  // ช่องโน้ต/ตารางโน้ต ใช้ผังโน้ต · ช่องข้อความ (ชื่อเพลง ผู้ประพันธ์ ป้าย) สลับเป็นผังไทยให้เอง
  let editTarget = null, editRange = null, autoThai = false;
  const editableOf = el => el && el.closest && el.closest("#wysiwygPane [contenteditable]");
  const isNoteField = el => !!el && (el.dataset.part === "notes" ||
    !!(el._g && (el._g.type === "cell" || el._g.type === "ghost" || el._g.type === "newline")));
  document.addEventListener("focusin", e => {
    const rc = rhCellOf(e.target);
    if (rc) {   // ห้องเครื่องประกอบจังหวะ: ใช้ผัง 1 2 3 4 -
      rhTarget = rc;
      editTarget = null;
      openOnTouch();
      enterRhythm();
      return;
    }
    if (!kb.contains(e.target)) { rhTarget = null; if (current === "rhythm") leaveRhythm(); }
    const el = editableOf(e.target);
    if (el) {
      editTarget = el;
      if (touch.matches) {
        openOnTouch();
        if (isNoteField(el)) { if (autoThai && current === "thai") setLayout("note"); autoThai = false; }
        else if (current === "note") { setLayout("thai"); autoThai = true; }
      }
    } else if (!kb.contains(e.target)) editTarget = null;
  });
  if (pane) {
    // กันไว้อีกชั้น: ตั้ง inputmode ก่อนช่องได้โฟกัส (ก่อนระบบตัดสินใจเปิดคีย์บอร์ด)
    pane.addEventListener("pointerdown", e => { const el = editableOf(e.target); if (el) noSysKb(el); }, true);
    pane.addEventListener("pointerup", e => { if (editableOf(e.target)) openOnTouch(); });
  }
  // ห้องเครื่องประกอบจังหวะ (สร้างใหม่ทุกครั้งที่วาด): ไม่ให้แป้นตัวเลขของระบบเด้งบนอุปกรณ์สัมผัส แตะแล้วเปิดคีย์บอร์ดบนจอ
  document.addEventListener("pointerdown", e => { const td = rhCellOf(e.target); if (td) noSysKb(td); }, true);
  document.addEventListener("pointerup", e => { if (rhCellOf(e.target)) openOnTouch(); });
  document.addEventListener("selectionchange", () => {
    const sel = getSelection();
    if (rhTarget && sel.rangeCount && rhTarget.contains(sel.anchorNode)) rhRange = sel.getRangeAt(0).cloneRange();
    if (editTarget && sel.rangeCount && editTarget.contains(sel.anchorNode)) editRange = sel.getRangeAt(0).cloneRange();
    queueRevealCaret();
  });

  // ---------- หน้าพิมพ์โน้ต: บรรทัดที่กำลังแก้ไขต้องอยู่เหนือคีย์บอร์ดบนจอเสมอ (ไม่ถูกบัง) ----------
  // เลื่อนหน้าให้บรรทัดของเคอร์เซอร์อยู่ระหว่างแถบด้านบน (แถบเครื่องมือ/แถบส่วนหน้า A4) กับขอบบนคีย์บอร์ด
  let revealQueued = false;
  function queueRevealCaret() {
    if (revealQueued) return;
    revealQueued = true;
    requestAnimationFrame(() => { revealQueued = false; revealCaret(); });
  }
  function caretRect(t) {
    const sel = getSelection();
    if (sel.rangeCount && t.contains(sel.focusNode)) {
      const r = sel.getRangeAt(0).cloneRange();
      r.collapse(false);
      const rects = r.getClientRects();
      if (rects.length && rects[rects.length - 1].height) return rects[rects.length - 1];
      const n = sel.focusNode.nodeType === 1 ? sel.focusNode : sel.focusNode.parentElement;
      if (n && n !== t && t.contains(n)) { const b = n.getBoundingClientRect(); if (b.height) return b; }
    }
    // ห้องโน้ตในตาราง / ช่องว่าง: ใช้กรอบของช่อง (ช่องพิมพ์โน้ตหลายบรรทัด: ใช้ขอบบนของช่อง)
    const b = t.getBoundingClientRect();
    return b.height > 80 ? { top: b.top, bottom: b.top + 40 } : b;
  }
  function scrollerOf(el) {
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const oy = getComputedStyle(p).overflowY;
      if ((oy === "auto" || oy === "scroll") && p.scrollHeight > p.clientHeight + 1) return p;
    }
    return null;
  }
  function revealCaret() {
    if (!isOpen() || document.body.dataset.present) return;
    const t = webKbTarget();
    if (!t || document.activeElement !== t) return;
    const c = caretRect(t);
    const kbTop = kb.getBoundingClientRect().top;
    let top = 0;   // ขอบล่างของแถบที่ลอยอยู่ด้านบน
    document.querySelectorAll(".appbar, #a4PartsBar").forEach(el => {
      const r = el.getBoundingClientRect();
      const pos = getComputedStyle(el).position;
      if ((pos === "fixed" || pos === "sticky") && r.height && r.top <= 1 + top && r.bottom < innerHeight / 2) top = Math.max(top, r.bottom);
    });
    const gap = 12;
    let dy = 0;
    if (c.bottom > kbTop - gap) dy = c.bottom - (kbTop - gap);
    else if (c.top < top + gap) dy = c.top - (top + gap);
    if (Math.abs(dy) < 1) return;
    const sc = scrollerOf(t);
    if (sc) sc.scrollTop += dy; else window.scrollBy(0, dy);
  }
  document.addEventListener("input", e => { if (editableOf(e.target)) queueRevealCaret(); });
  // เปิดคีย์บอร์ดแล้ว (ความสูงเปลี่ยน): เลื่อนบรรทัดที่แก้อยู่ขึ้นมาเหนือคีย์บอร์ด
  new MutationObserver(() => setTimeout(queueRevealCaret, 30)).observe(kb, { attributes: true, attributeFilter: ["style"] });
  if (window.ResizeObserver) new ResizeObserver(() => queueRevealCaret()).observe(kb);
  // ช่องที่จะพิมพ์ลง (null = พิมพ์ลง #thm แบบเดิม)
  function webKbTarget() {
    const b = document.body.dataset;
    if (b.editMode !== "wysiwyg" || b.present) return null;
    let t = editTarget && editTarget.isConnected ? editTarget : editableOf(document.activeElement);
    return t || null;
  }
  function focusTarget(t) {
    if (document.activeElement !== t) t.focus({ preventScroll: true });
    const sel = getSelection();
    if (editRange && t.contains(editRange.startContainer) && !(sel.rangeCount && t.contains(sel.anchorNode))) {
      sel.removeAllRanges();
      sel.addRange(editRange);
    }
  }
  // ส่งปุ่มกด (Enter / Backspace) ให้ตัวจัดการของช่องนั้นก่อน เช่น ตารางโน้ตขึ้นบรรทัด/รวมช่องเอง
  const sendKey = (t, key) => t.dispatchEvent(new KeyboardEvent("keydown", { key, code: key, bubbles: true, cancelable: true }));
  function webKbInsert(text) {
    const t = webKbTarget();
    if (!t) return false;
    focusTarget(t);
    if (text === "\n") {
      if (sendKey(t, "Enter")) document.execCommand("insertText", false, "\n");
    } else if (window.insertNoteText) window.insertNoteText(t, text);   // ใส่ ' '' ตามค่าโน้ตที่เลือก
    else document.execCommand("insertText", false, text);
    return true;
  }
  function webKbBackspace() {
    const t = webKbTarget();
    if (!t) return false;
    focusTarget(t);
    if (sendKey(t, "Backspace")) document.execCommand("delete");
    return true;
  }
  window.webKbInsert = webKbInsert;
  window.webKbBackspace = webKbBackspace;

  let saved = "note";
  try { saved = localStorage.getItem(STORE_KEY) || "note"; } catch (e) {}
  if (saved === "rhythm") saved = "note";
  setLayout(saved);
  syncOpen();
})();
