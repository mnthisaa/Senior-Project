// อ่านข้อความจากใบนัด (ผล OCR) แล้วแยกเป็น วันที่ / เวลา / โรงพยาบาล / แผนก-ห้อง / สิ่งที่ต้องทำ
// เป็นการเดาจากรูปแบบข้อความ ผู้ใช้ตรวจและแก้ได้ในหน้าแก้ไขข้อมูล
const MONTHS = 'ม\\.?ค\\.?|ก\\.?พ\\.?|มี\\.?ค\\.?|เม\\.?ย\\.?|พ\\.?ค\\.?|มิ\\.?ย\\.?|ก\\.?ค\\.?|ส\\.?ค\\.?|ก\\.?ย\\.?|ต\\.?ค\\.?|พ\\.?ย\\.?|ธ\\.?ค\\.?|มกราคม|กุมภาพันธ์|มีนาคม|เมษายน|พฤษภาคม|มิถุนายน|กรกฎาคม|สิงหาคม|กันยายน|ตุลาคม|พฤศจิกายน|ธันวาคม'

export function parseAppointment(text) {
  const lines = text.split('\n').map(s => s.trim()).filter(Boolean)
  const find = re => { for (const l of lines) { const m = l.match(re); if (m) return m } return null }

  const date = find(new RegExp(`(\\d{1,2})\\s*(${MONTHS})\\s*(\\d{2,4})`))
    || find(/(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})/)
  const time = find(/(\d{1,2}[:.]\d{2})\s*(?:-|–|ถึง)\s*(\d{1,2}[:.]\d{2})/) || find(/(\d{1,2}[:.]\d{2})\s*น/)
  const hospital = lines.find(l => /โรงพยาบาล|รพ\./.test(l))
  const room = lines.find(l => /ห้อง|แผนก|อาคาร|คลินิก/.test(l) && l !== hospital)
  const todo = lines.find(l => /เจาะเลือด|งดน้ำ|งดอาหาร|พบแพทย์|ตรวจ/.test(l) && l !== room && l !== hospital)

  return {
    date: date ? date[0] : '',
    time: time ? (time[2] ? `${time[1]}–${time[2]}` : time[1]).replace(/\./g, ':') : '',
    hospital: hospital || '',
    room: room || '',
    todo: todo || ''
  }
}
