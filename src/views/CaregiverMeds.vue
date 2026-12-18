<script setup>
// ผู้ดูแล: จัดการยาและเวลา (เทมเพลตเปล่า)
import '../assets/caregiver.css'
import { ref } from 'vue'
const tab = ref('รายการยา')
</script>

<template>
  <div class="cg">
    <div class="cg-top"><RouterLink to="/caregiver" class="cg-back" aria-label="ย้อนกลับ"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6" /></svg></RouterLink><h1>จัดการยาและเวลา</h1></div>
    <span class="cg-sub">0 รายการ</span>
    <div class="cg-tabs">
      <button v-for="t in ['รายการยา', 'ตารางเวลา']" :key="t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
    </div>
    <div class="cg-empty"><span class="cg-empty-icon"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#6B7570" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="18" height="7" rx="3.5" transform="rotate(-35 12 12.5)" /><path d="M10 8.5l4 6" /></svg></span><strong>ยังไม่มีรายการยา</strong><span>กด เพิ่มรายการยา เพื่อเริ่มตั้งเวลา</span></div>
    <div class="cg-spacer"></div>
    <RouterLink to="/caregiver/reminder-setup" class="cg-cta"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14" /></svg>เพิ่มรายการยา</RouterLink>
  </div>
</template>
