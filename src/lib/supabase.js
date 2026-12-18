const URL = import.meta.env.VITE_SUPABASE_URL
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

// ดึงข้อมูลจาก Supabase REST API (ไม่ต้องลงไลบรารีเพิ่ม)
// ตัวอย่าง: sbGet('drugs', 'id=eq.1&select=*')
export async function sbGet(table, query = 'select=*') {
  const res = await fetch(`${URL}/rest/v1/${table}?${query}`, {
    headers: { apikey: KEY, Authorization: `Bearer ${KEY}` }
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}
