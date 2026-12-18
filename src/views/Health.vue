<script setup>
// ข้อมูลสุขภาพของฉัน (ครั้งแรกจะเป็นหน้าว่าง)
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getHealth, saveHealth, CHIP_COLORS } from '../lib/health'
import { listReminders } from '../lib/reminders'
import { readLabel } from '../lib/ocr'
import { parseAppointment } from '../lib/appointment'

const router = useRouter()

const h = ref(getHealth())
const meds = ref([])
onMounted(() => { h.value = getHealth(); meds.value = listReminders() })

const hasAppt = computed(() => Object.values(h.value.appt).some(Boolean))
const isEmpty = computed(() => !h.value.name && !h.value.diseases.length && !hasAppt.value)
const sub = computed(() => h.value.age ? `อายุ ${h.value.age} ปี` : '')
// สแกนใบนัด: ถ่ายรูป / อัปโหลดรูป → OCR → เติมนัดหมาย แล้วไปหน้าแก้ไขให้ตรวจ
const sheet = ref(false)
const scanning = ref(false)
const scanError = ref('')
const camera = ref(null)
const gallery = ref(null)
async function onPhoto(e) {
  const file = e.target.files[0]; e.target.value = ''
  if (!file) return
  sheet.value = false; scanning.value = true; scanError.value = ''
  try {
    const { text } = await readLabel(file)
    const appt = parseAppointment(text || '')
    if (!Object.values(appt).some(Boolean)) throw new Error('empty')
    const cur = getHealth()
    cur.appt = appt
    saveHealth(cur)
    router.push('/health/edit')
  } catch {
    scanError.value = 'อ่านใบนัดไม่สำเร็จ ลองใหม่หรือพิมพ์เอง'
  }
  scanning.value = false
}

const place = computed(() => [h.value.appt.hospital, h.value.appt.room].filter(Boolean).join(' · '))
</script>

<template>
  <div class="page">
    <div class="top">
      <RouterLink to="/" aria-label="หน้าหลัก" class="back-circle"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6" /></svg></RouterLink>
      <h1>ข้อมูลสุขภาพของฉัน</h1>
    </div>

    <!-- ชื่อ -->
    <section class="card person">
      <span class="avatar"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg></span>
      <span class="person-text"><strong :class="{ muted: !h.name }">{{ h.name || 'ยังไม่ได้ใส่ชื่อ' }}</strong><small v-if="sub">{{ sub }}</small></span>
    </section>

    <!-- โรคประจำตัว -->
    <section class="card">
      <span class="title">โรคประจำตัว</span>
      <div v-if="h.diseases.length" class="chips">
        <span v-for="(d, i) in h.diseases" :key="d" class="chip" :style="{ background: CHIP_COLORS[i % CHIP_COLORS.length] }">{{ d }}</span>
      </div>
      <span v-else class="muted small">ยังไม่มีข้อมูล</span>
    </section>

    <!-- นัดหมาย -->
    <section class="card">
      <div class="row-head">
        <span class="title">นัดหมายครั้งถัดไป</span>
        <button class="mini-link" :disabled="scanning" @click="sheet = true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16" /></svg>{{ scanning ? 'กำลังอ่าน...' : 'สแกนใบนัด' }}</button>
      </div>
      <template v-if="hasAppt">
        <span class="appt-when">{{ [h.appt.date, h.appt.time && h.appt.time + ' น.'].filter(Boolean).join(' · ') }}</span>
        <span class="appt-where">{{ place }}<template v-if="place && h.appt.todo"><br /></template>{{ h.appt.todo }}</span>
      </template>
      <span v-else class="muted small">ยังไม่มีนัด</span>
      <span v-if="scanError" class="error small">{{ scanError }}</span>
    </section>

    <!-- ยาที่ตั้งเตือน -->
    <section class="card meds">
      <div class="row-head">
        <span class="title">ยาที่ตั้งเตือน</span>
        <RouterLink v-if="meds.length" to="/reminder" class="mini-link">ดูทั้งหมด</RouterLink>
      </div>
      <div v-for="m in meds" :key="m.id" class="med">
        <span class="med-text"><strong>{{ m.name }}</strong><small>{{ m.dose }} เม็ด<template v-if="m.meal !== 'ไม่ระบุ'"> · {{ m.meal }}</template></small></span>
        <span class="med-time"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>{{ m.times.join(' · ') }}</span>
      </div>
      <div v-if="!meds.length" class="med">
        <span class="muted small">ยังไม่ได้ตั้งเตือน</span>
        <RouterLink to="/reminder/setup" class="mini-link">+ ตั้งเตือนกินยา</RouterLink>
      </div>
    </section>

    <RouterLink to="/health/edit" class="outline">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path v-if="isEmpty" d="M12 5v14M5 12h14" /><template v-else><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M13.5 6.5l4 4" /></template></svg>
      {{ isEmpty ? 'เพิ่มข้อมูล' : 'แก้ไขข้อมูล' }}
    </RouterLink>

    <div class="spacer"></div>

    <section class="caregiver">
      <span class="title big">ผู้ดูแล</span>
      <RouterLink to="/caregiver/caregivers" class="cta"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14" /></svg>เพิ่มผู้ดูแล</RouterLink>
    </section>
    <div v-if="sheet" class="overlay" @click.self="sheet = false">
      <div class="sheet">
        <button class="opt" @click="camera.click()">
          ถ่ายรูปใบนัด
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" /><circle cx="12" cy="13" r="4" /></svg>
        </button>
        <button class="opt" @click="gallery.click()">
          อัปโหลดรูป
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="M21 16l-5-5-9 9" /></svg>
        </button>
        <button class="cancel" @click="sheet = false">ยกเลิก</button>
      </div>
    </div>
    <input ref="camera" type="file" accept="image/*" capture="environment" hidden @change="onPhoto" />
    <input ref="gallery" type="file" accept="image/*" hidden @change="onPhoto" />
  </div>
</template>

<style scoped>
.page {
  max-width: 390px; min-height: 100vh; margin: 0 auto; box-sizing: border-box;
  padding: 20px 20px 24px; display: flex; flex-direction: column; gap: 12px;
  background: #F6F7F3; color: #1C2421; font-family: 'Noto Sans Thai Looped', sans-serif;
}
a { color: #1C2421; text-decoration: none; }
.top { display: flex; align-items: center; gap: 12px; }
.back-circle { width: 44px; height: 44px; flex-shrink: 0; box-sizing: border-box; border: 2px solid #1C2421; border-radius: 22px; display: flex; align-items: center; justify-content: center; }
h1 { flex: 1; margin: 0; font: 700 22px/1.4 'Noto Serif Thai', serif; }
.card { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; background: #FFFFFF; border: 1px solid #141413; border-radius: 20px; }
.person { flex-direction: row; align-items: center; gap: 12px; }
.avatar { width: 44px; height: 44px; flex-shrink: 0; border-radius: 22px; background: #E2EEFB; display: flex; align-items: center; justify-content: center; }
.person-text { display: flex; flex-direction: column; line-height: 1.3; }
.person-text strong { font-size: 19px; }
.person-text small { font-size: 14px; }
.title { font: 700 17px 'Noto Serif Thai', serif; }
.title.big { font-size: 19px; }
.muted { color: #6B7570; }
.small { font-size: 15px; }
.chips { display: flex; flex-wrap: wrap; gap: 6px; }
.chip { display: inline-flex; align-items: center; height: 32px; padding: 0 12px; border-radius: 16px; font-size: 15px; font-weight: 700; }
.row-head { display: flex; align-items: center; justify-content: space-between; }
.mini-link { padding: 0; border: 0; background: none; font-family: inherit; color: #1C2421; cursor: pointer; display: flex; align-items: center; gap: 4px; font-size: 14px; font-weight: 700; text-decoration: underline; }
.appt-when { font-size: 20px; font-weight: 700; line-height: 1.35; }
.appt-where { font-size: 15px; line-height: 1.45; }
.meds { gap: 0; padding-bottom: 4px; }
.med { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 0; border-bottom: 1px solid #D9DCD6; }
.med:last-child { border-bottom: 0; }
.med-text { flex: 1; display: flex; flex-direction: column; line-height: 1.3; }
.med-text strong { font-size: 17px; }
.med-text small { font-size: 14px; }
.med-time { display: flex; align-items: center; gap: 4px; font-size: 15px; font-weight: 700; }
.outline { flex-shrink: 0; display: flex; align-items: center; justify-content: center; gap: 8px; height: 48px; border: 2px solid #1C2421; border-radius: 24px; font-size: 17px; font-weight: 700; }
.spacer { flex: 1; }
.caregiver { margin: 0 -20px -24px; padding: 18px 20px 24px; background: #DDF0E6; border-radius: 28px 28px 0 0; display: flex; flex-direction: column; gap: 12px; }
.cta { color: #FFFFFF !important; text-decoration: none; display: flex; align-items: center; justify-content: center; gap: 8px; height: 56px; border: 0; border-radius: 28px; background: #1C2421; color: #FFFFFF; font: 700 18px 'Noto Sans Thai Looped', sans-serif; cursor: pointer; }
.error { color: #D92D20; }
.overlay { position: fixed; inset: 0; background: rgba(28, 36, 33, .4); display: flex; align-items: flex-end; justify-content: center; z-index: 10; }
.sheet { width: 100%; max-width: 390px; box-sizing: border-box; padding: 12px 20px 28px; background: #F6F7F3; border-radius: 28px 28px 0 0; display: flex; flex-direction: column; }
.opt { display: flex; align-items: center; justify-content: space-between; height: 68px; border: 0; border-bottom: 1px solid #D9DCD6; background: none; cursor: pointer; font: 600 21px 'Noto Sans Thai Looped', sans-serif; color: #1C2421; }
.cancel { margin-top: 14px; height: 56px; border: 2px solid #1C2421; border-radius: 28px; background: none; font: 700 18px 'Noto Sans Thai Looped', sans-serif; color: #1C2421; cursor: pointer; }
</style>
