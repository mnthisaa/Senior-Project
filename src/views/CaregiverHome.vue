<script setup>
// ผู้ดูแล: หน้าหลัก (เทมเพลตเปล่า)
import '../assets/caregiver.css'
import CaregiverNav from '../components/CaregiverNav.vue'
</script>

<template>
  <div class="cg has-nav">
    <div class="cg-top">
      <RouterLink to="/" class="cg-back" aria-label="หน้าหลัก"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6" /></svg></RouterLink>
      <span class="hello"><span class="cg-sub">สารา-ยา · ผู้ดูแล</span><strong>สวัสดี</strong></span>
      <RouterLink to="/caregiver/notifications" aria-label="แจ้งเตือน" class="bell"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" /><path d="M10 20a2 2 0 0 0 4 0" /></svg></RouterLink>
    </div>
    <div class="cg-row-head"><h2>คนที่คุณดูแล</h2><RouterLink to="/caregiver/caregivers" class="cg-link"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14" /></svg>เพิ่ม/เชื่อมต่อ</RouterLink></div>
    <div class="cg-empty"><span class="cg-empty-icon"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#6B7570" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><circle cx="17" cy="9" r="2.8" /><path d="M16 14a5 5 0 0 1 6 5" /></svg></span><strong>ยังไม่มีคนที่คุณดูแล</strong><span>กด เพิ่ม/เชื่อมต่อ<br />เพื่อเริ่มดูแลการกินยาของคนในครอบครัว</span></div>
    <section class="tiles">
      <RouterLink to="/caregiver/meds" class="tile"><span :style="{ background: '#DDF0E6' }"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4" /></svg></span>จัดการยา<br />และเวลา</RouterLink>
      <RouterLink to="/caregiver/history" class="tile"><span :style="{ background: '#E2EEFB' }"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20V12M10 20V7M15 20v-9M20 20V4" /></svg></span>รายงาน<br />สรุปผล</RouterLink>
      <RouterLink to="/caregiver/caregivers" class="tile"><span :style="{ background: '#FFEBCC' }"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><circle cx="17" cy="9" r="2.8" /><path d="M16 14a5 5 0 0 1 6 5" /></svg></span>จัดการสิทธิ์<br />ผู้ดูแล</RouterLink>
      <RouterLink to="/caregiver/reminder-setup" class="tile"><span :style="{ background: '#FDE3E1' }"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" /><path d="M10 20a2 2 0 0 0 4 0" /></svg></span>ตั้งค่า<br />การแจ้งเตือน</RouterLink>
    </section>
    <CaregiverNav active="home" />
  </div>
</template>

<style scoped>
.hello { flex: 1; display: flex; flex-direction: column; line-height: 1.3; }
.hello strong { font: 700 21px 'Noto Serif Thai', serif; }
.bell { display: flex; padding: 8px; }
.tiles { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; padding-top: 4px; }
.tile { display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center; font-size: 13px; font-weight: 600; line-height: 1.3; }
.tile span { width: 56px; height: 56px; border-radius: 18px; display: flex; align-items: center; justify-content: center; }
</style>
