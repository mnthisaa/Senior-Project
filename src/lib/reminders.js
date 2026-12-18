// เก็บรายการเตือนกินยาไว้ในเครื่อง (localStorage) ชั่วคราว
// ภายหลังเปลี่ยนไปเก็บใน Supabase ได้ โดยแก้แค่ 3 ฟังก์ชันนี้
const KEY = 'yacare.reminders'

// รูปแบบ: { id, name, dose, times: ['08:00', '19:30'], meal: 'ก่อนอาหาร' | 'หลังอาหาร' | 'ไม่ระบุ' }
export function listReminders() {
  return JSON.parse(localStorage.getItem(KEY) || '[]')
}
export function addReminder(r) {
  const all = listReminders()
  all.push({ ...r, id: Date.now() })
  localStorage.setItem(KEY, JSON.stringify(all))
}
export function getReminder(id) {
  return listReminders().find(r => r.id === Number(id))
}
export function updateReminder(r) {
  localStorage.setItem(KEY, JSON.stringify(listReminders().map(x => (x.id === r.id ? r : x))))
}
export function removeReminder(id) {
  localStorage.setItem(KEY, JSON.stringify(listReminders().filter(r => r.id !== id)))
}

// ติ๊ก "กินแล้ว" ของวันนี้
const todayKey = () => 'yacare.taken.' + new Date().toISOString().slice(0, 10)
export const getTaken = () => JSON.parse(localStorage.getItem(todayKey()) || '{}')
export function setTaken(slot, value) {
  const t = getTaken(); t[slot] = value
  localStorage.setItem(todayKey(), JSON.stringify(t))
}

// "วันนี้ จันทร์ 14 ธ.ค."
export function todayLabel() {
  const d = new Date()
  const day = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'][d.getDay()]
  const mon = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'][d.getMonth()]
  return `วันนี้ ${day} ${d.getDate()} ${mon}`
}
