<script setup>
// ผู้ดูแล: แจ้งเตือน (เทมเพลตเปล่า)
import '../assets/caregiver.css'
import CaregiverNav from '../components/CaregiverNav.vue'
</script>

<template>
  <div class="cg has-nav">
    <div class="cg-top"><RouterLink to="/caregiver" class="cg-back" aria-label="ย้อนกลับ"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6" /></svg></RouterLink><h1>แจ้งเตือน</h1></div>
    <div class="chips"><button class="on">ทั้งหมด</button></div>
    <div class="cg-empty"><span class="cg-empty-icon"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#6B7570" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" /><path d="M10 20a2 2 0 0 0 4 0" /></svg></span><strong>ยังไม่มีการแจ้งเตือน</strong><span>เมื่อคนที่คุณดูแลกินยาหรือลืมกินยา<br />จะแจ้งเตือนที่นี่</span></div>
    <CaregiverNav active="notifications" />
  </div>
</template>

<style scoped>
.chips { display: flex; gap: 8px; }
.chips button { height: 38px; padding: 0 16px; border: 1.5px solid #1C2421; border-radius: 19px; background: #FFFFFF; font-size: 15px; font-weight: 700; }
.chips button.on { background: #1C2421; color: #FFFFFF; }
</style>
