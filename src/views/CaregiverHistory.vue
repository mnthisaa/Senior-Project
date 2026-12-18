<script setup>
// ผู้ดูแล: ประวัติการกินยา (เทมเพลตเปล่า)
import '../assets/caregiver.css'
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const mode = ref('รายสัปดาห์')
const offset = ref(0)
const MON = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.']
const range = computed(() => {
  const s = new Date(); s.setDate(s.getDate() - ((s.getDay() + 6) % 7) + offset.value * 7)
  const e = new Date(s); e.setDate(s.getDate() + 6)
  const f = d => `${d.getDate()} ${MON[d.getMonth()]}`
  return `${f(s)} – ${f(e)} ${e.getFullYear() + 543}`
})
</script>

<template>
  <div class="cg">
    <div class="cg-top"><button class="cg-back" aria-label="ย้อนกลับ" @click="router.back()"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6" /></svg></button><h1>ประวัติการกินยา</h1></div>
    <div class="cg-tabs">
      <button v-for="t in ['รายวัน', 'รายสัปดาห์', 'รายเดือน']" :key="t" :class="{ on: mode === t }" @click="mode = t">{{ t }}</button>
    </div>
    <div class="range">
      <button aria-label="ก่อนหน้า" @click="offset--"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6" /></svg></button>
      <span>{{ range }}</span>
      <button aria-label="ถัดไป" @click="offset++"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6" /></svg></button>
    </div>
    <div class="cg-empty"><span class="cg-empty-icon"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#6B7570" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20V12M10 20V7M15 20v-9M20 20V4" /></svg></span><strong>ยังไม่มีประวัติ</strong><span>เมื่อเริ่มตั้งเตือนกินยา<br />สรุปผลจะแสดงที่นี่</span></div>
    <section class="cg-card">
      <h2>สรุป</h2>
      <div class="sum"><span>กินยาตามเวลา</span><strong>0 มื้อ</strong></div>
      <div class="sum"><span>ลืม / เลยเวลา</span><strong>0 มื้อ</strong></div>
    </section>
  </div>
</template>

<style scoped>
.range { display: flex; align-items: center; justify-content: space-between; }
.range span { font-size: 17px; font-weight: 700; }
.range button { display: flex; padding: 8px; border: 0; background: none; }
.sum { display: flex; justify-content: space-between; font-size: 16px; padding: 6px 0; border-top: 1px solid #D9DCD6; }
</style>
