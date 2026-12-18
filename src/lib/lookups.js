import { sbGet } from './supabase'

// สีระดับความรุนแรง
export const SEVERITY = {
  'รุนแรงมาก': '#D92D20',
  'ปานกลาง': '#E07400',
  'เล็กน้อย': '#0B5D4B'
}
export const SEVERITY_ORDER = ['รุนแรงมาก', 'ปานกลาง', 'เล็กน้อย']

// ⚠ ข้อมูลตัวอย่าง (คัดจากดีไซน์) ใช้เฉพาะตอนยังต่อ Supabase ไม่ได้
const CA = 'กินแคลเซียมพร้อมอาหารช่วยให้ดูดซึมได้ดีขึ้น แต่อาหารที่มีกรดออกซาลิกสูง (ผักโขม รูบาร์บ) หรือกรดไฟติกสูง (รำข้าว ธัญพืชไม่ขัดสี) อาจทำให้ดูดซึมแคลเซียมได้น้อยลง'
const CA_ADV = 'กินแคลเซียมพร้อมอาหารได้ แต่ควรเว้นห่างอย่างน้อย 2 ชั่วโมง ก่อนหรือหลังกินอาหารที่มีกรดออกซาลิกหรือกรดไฟติกสูง'
const SAMPLE_FOOD = [
  ...['ผักโขม', 'รูบาร์บ', 'รำข้าว', 'ธัญพืช'].map((item, i) => ({
    drug: 'Calcium lactate', item, item_en: i === 0 ? 'Spinach' : null, category: 'อาหาร',
    severity: 'ปานกลาง', mechanism: 'การดูดซึม', detail: CA, advice: CA_ADV
  })),
  { drug: 'Warfarin', item: 'อาหารที่มีวิตามินเคสูง', item_en: null, category: 'อาหาร', severity: 'ปานกลาง', mechanism: null,
    detail: 'วิตามินเคช่วยให้เลือดแข็งตัว จึงทำให้วาร์ฟารินได้ผลลดลง ถ้ากินเพิ่มขึ้นยาจะได้ผลน้อยลง ถ้าลดลงกะทันหันค่า INR อาจสูงขึ้นและเสี่ยงเลือดออก พบมากในผักใบเขียว เช่น ผักโขม คะน้า บรอกโคลี กะหล่ำปลี ผักกาดหอม รวมถึงตับวัว ถั่วเหลือง ชาเขียว และน้ำมันพืชบางชนิด',
    advice: 'กินอาหารที่มีวิตามินเคในปริมาณใกล้เคียงกันทุกวัน ไม่เพิ่มหรือลดกะทันหัน และควรเลี่ยงหรือจำกัดน้ำแครนเบอร์รี่ น้ำทับทิม และน้ำแบล็กเคอแรนต์' },
  { drug: 'Warfarin', item: 'แอลกอฮอล์', item_en: 'Alcohol', category: 'เครื่องดื่ม', severity: 'ปานกลาง', mechanism: null,
    detail: 'แอลกอฮอล์ทำให้วาร์ฟารินออกฤทธิ์แรงขึ้น โดยเฉพาะเมื่อดื่มหนักหรือมีโรคตับ ทำให้เสี่ยงเลือดออกมากขึ้น',
    advice: 'หลีกเลี่ยงการดื่มปริมาณมาก ถ้าตับปกติดื่มได้ไม่เกิน 1–2 แก้วต่อวัน ตรวจค่า INR ตามนัด และรีบพบแพทย์หากมีเลือดออกผิดปกติ เช่น เลือดกำเดาไหล เลือดออกตามไรฟัน มีจ้ำเลือด หรือปัสสาวะ/อุจจาระสีแดงหรือดำ' }
]
const SAMPLE_DISEASE = [
  { drug: 'Acetaminophen', disease: 'ติดสุรา', disease_en: 'Alcoholism', severity: 'รุนแรงมาก', advice: null,
    detail: 'ผู้ที่ดื่มสุราเป็นประจำเสี่ยงตับเสียหายรุนแรงจากยานี้ มีรายงานถึงขั้นตับวาย ต้องปลูกถ่ายตับ หรือเสียชีวิต' },
  { drug: 'Acetaminophen', disease: 'โรคตับ', disease_en: 'Liver Diseases', severity: 'รุนแรงมาก', advice: null,
    detail: 'ยานี้ถูกเปลี่ยนที่ตับ ผู้ที่ตับทำงานบกพร่อง หรือใช้ยามากและนานเกินไป จะเกิดสารที่เป็นพิษต่อตับมากขึ้น มีรายงานถึงขั้นตับวาย ต้องปลูกถ่ายตับ หรือเสียชีวิต' },
  { drug: 'Acetaminophen', disease: 'ฟีนิลคีโตนูเรีย', disease_en: 'PKU', severity: 'ปานกลาง', advice: null,
    detail: 'ยานี้บางชนิด โดยเฉพาะเม็ดเคี้ยวแต่งรสและเม็ดฟู่ มีสารให้ความหวานแอสปาร์แตม ซึ่งร่างกายเปลี่ยนเป็นฟีนิลอะลานีน' }
]

async function lookup(table, sample, drug) {
  try {
    const rows = await sbGet(table, `select=*&drug=ilike.${encodeURIComponent(drug)}`)
    return { rows, sample: false }
  } catch {
    const d = drug.toLowerCase()
    return { rows: sample.filter(r => r.drug.toLowerCase() === d), sample: true }
  }
}

// ⚠ แก้ชื่อตาราง/คอลัมน์ให้ตรงกับ Supabase
// food_interactions: drug, item, item_en, category (อาหาร|เครื่องดื่ม), severity, mechanism, detail, advice
// disease_interactions: drug, disease, disease_en, severity, detail, advice
export const getFood = drug => lookup('food_interactions', SAMPLE_FOOD, drug)
export const getDisease = drug => lookup('disease_interactions', SAMPLE_DISEASE, drug)

export const label = (th, en) => (en ? `${th} (${en})` : th)
