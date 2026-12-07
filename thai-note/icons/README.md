# Icons

ไอคอนในโฟลเดอร์นี้มาจากชุดไอคอนของ LibreOffice
(`icon-themes/<ชุด>_svg/cmd/` ใน https://github.com/LibreOffice/core)

| โฟลเดอร์ | ชุดไอคอน | สัญญาอนุญาต (ตามไฟล์ใน icon-themes/<ชุด>/) |
|---|---|---|
| `icons/` | Colibre | ตรวจสอบใน `icon-themes/colibre/` |
| `icons/breeze/` | Breeze (KDE Visual Design Group) | ดู `icon-themes/breeze/COPYING` |
| `icons/sifr/` | Sifr | CC BY-SA 3.0 (ผู้สร้างตามไฟล์ AUTHORS) |
| `icons/elementary/` | Elementary | ตรวจสอบใน `icon-themes/elementary/` |
| `icons/sukapura/` | Sukapura | Mozilla Public License 2.0 |

หมายเหตุ: ชุด Sifr และ Elementary ไม่มีไฟล์ `lc_charmapcontrol.svg` โดยตรง
LibreOffice ลิงก์ไปที่ `lc_insertsymbol.svg` (ดู `links.txt`) จึงบันทึกไฟล์นั้นในชื่อ `lc_charmapcontrol.svg`

`lc_optionstreedialog.svg` (ไอคอนปุ่ม/แผง "ตั้งค่า" = Tools > Options ของ LibreOffice):
ชุด Breeze และ Elementary ไม่มีไฟล์นี้โดยตรง LibreOffice ลิงก์ไปที่ `lc_controlproperties.svg` (ดู `links.txt`)
จึงบันทึกไฟล์นั้นในชื่อ `lc_optionstreedialog.svg`

ไอคอนปุ่มมุมมอง (โหมดแก้ไข):
- `lc_sourceview.svg` (Markup) = ไอคอน View > Source ของ LibreOffice ชุด Colibre, Breeze และ Sukapura ไม่มีไฟล์นี้โดยตรง
  LibreOffice ลิงก์ไปที่ `lc_symbolshapes.brace-pair.svg` (ดู `links.txt`) จึงบันทึกไฟล์นั้นในชื่อ `lc_sourceview.svg`
- `lc_presentation.svg` (นำเสนอ) = ไอคอน Slide Show ของ LibreOffice (Breeze ลิงก์ไปที่ `lc_dia.svg`)
- `lc_notepage.svg` (พิมพ์โน้ต) ไม่ได้มาจาก LibreOffice วาดขึ้นใหม่: หน้ากระดาษ + ห้องโน้ต 4 ห้องต่อแถว
  โดยใช้รูปหน้ากระดาษ สี และขนาด 24×24 ตามแบบของแต่ละชุด

`lc_keyboard.svg` (ทุกชุด) ไม่ได้มาจาก LibreOffice เพราะไม่มีไอคอนคีย์บอร์ดในชุดใดเลย
วาดขึ้นใหม่สำหรับโปรเจกต์นี้ โดยเลียนแบบสไตล์ สี และขนาด 24×24 ของแต่ละชุด

กรุณาตรวจสอบเงื่อนไขสัญญาอนุญาตของแต่ละชุดไอคอน และใส่เครดิตตามที่กำหนด
