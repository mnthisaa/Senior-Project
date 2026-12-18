// ข้อมูลสุขภาพ เก็บไว้ในเครื่อง (localStorage) ชั่วคราว — ภายหลังย้ายไป Supabase ได้โดยแก้ไฟล์นี้ไฟล์เดียว
const KEY = 'yacare.health'

export const EMPTY = {
  name: '', age: '',
  diseases: [],
  appt: { date: '', time: '', hospital: '', room: '', todo: '' }
}

export function getHealth() {
  const saved = JSON.parse(localStorage.getItem(KEY) || 'null')
  return saved ? { ...EMPTY, ...saved, appt: { ...EMPTY.appt, ...saved.appt } } : structuredClone(EMPTY)
}
export function saveHealth(h) {
  localStorage.setItem(KEY, JSON.stringify(h))
}

// สีชิปโรคประจำตัว วนตามลำดับ
export const CHIP_COLORS = ['#FDE3E1', '#FFEBCC', '#E2EEFB', '#DDF0E6']
