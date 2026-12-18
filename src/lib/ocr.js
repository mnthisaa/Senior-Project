const URL = import.meta.env.VITE_SUPABASE_URL
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY

// ย่อรูปให้ด้านยาวสุดไม่เกิน 1600px (iApp ต้องการอย่างน้อย 1000px) แล้วแปลงเป็น base64 (ส่งเร็วขึ้น)
async function toBase64(file, max = 1600) {
  const img = await createImageBitmap(file)
  const s = Math.min(1, max / Math.max(img.width, img.height))
  const c = document.createElement('canvas')
  c.width = Math.round(img.width * s); c.height = Math.round(img.height * s)
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
  return c.toDataURL('image/jpeg', 0.85).split(',')[1]
}

// ส่งรูปไป Edge Function "read-label" → ได้ { name: ชื่อยา หรือ null, text: ข้อความทั้งหมดบนฉลาก }
export async function readLabel(file) {
  const res = await fetch(`${URL}/functions/v1/read-label`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', apikey: KEY, Authorization: `Bearer ${KEY}` },
    body: JSON.stringify({ image: await toBase64(file) })
  })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}
