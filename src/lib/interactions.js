import { sbGet } from './supabase'

// ระดับผล 3 แบบ (เรียงจากอันตรายมากไปน้อย)
export const LEVELS = {
  avoid:   { label: 'ไม่ควรกินคู่กัน',      bg: '#FDE3E1', dot: '#D92D20', text: 'อันตรายร้ายแรงหรือถึงชีวิต ไม่ควรทานยา 2 ตัวนี้ร่วมกัน' },
  caution: { label: 'ไม่แนะนำให้กินคู่กัน', bg: '#FFEBCC', dot: '#E8770E', text: 'อาจทำให้อาการแย่ลง ไม่แนะนำให้ทานยา 2 ตัวนี้ร่วมกัน' },
  ok:      { label: 'กินคู่กันได้',          bg: '#DDF0E6', dot: '#0B5D4B', text: 'ผลน้อยมากหรือแทบไม่มีผล สามารถทาน 2 ตัวนี้ร่วมกันได้' }
}
export const ORDER = ['avoid', 'caution', 'ok']

// ⚠ ข้อมูลตัวอย่าง ใช้เฉพาะตอนยังต่อ Supabase ไม่ได้ — ไม่ใช่ข้อมูลจริง
const SAMPLE = [
  { drug_a: 'Aspirin', drug_b: 'Warfarin', level: 'avoid' },
  { drug_a: 'Warfarin', drug_b: 'Paracetamol', level: 'caution' },
  { drug_a: 'Aspirin', drug_b: 'Paracetamol', level: 'ok' }
]

// ⚠ แก้ชื่อตาราง/คอลัมน์ให้ตรงกับ Supabase: drug_a, drug_b, level ('avoid' | 'caution' | 'ok'), note (ไม่บังคับ)
const TABLE = 'drug_interactions'

export async function checkPairs(drugs) {
  let rows, sample = false
  try {
    const list = drugs.map(d => `"${d}"`).join(',')
    rows = await sbGet(TABLE, `select=*&drug_a=in.(${list})&drug_b=in.(${list})`)
  } catch {
    rows = SAMPLE; sample = true
  }
  const key = (a, b) => [a, b].map(s => s.toLowerCase()).sort().join('|')
  const map = new Map(rows.map(r => [key(r.drug_a, r.drug_b), r]))

  const pairs = []
  for (let i = 0; i < drugs.length; i++)
    for (let j = i + 1; j < drugs.length; j++) {
      const r = map.get(key(drugs[i], drugs[j]))
      if (r) pairs.push({ a: drugs[i], b: drugs[j], level: r.level, note: r.note || LEVELS[r.level].text })
    }
  const groups = ORDER.map(level => ({ level, ...LEVELS[level], pairs: pairs.filter(p => p.level === level) }))
                      .filter(g => g.pairs.length)
  return { groups, sample }
}
