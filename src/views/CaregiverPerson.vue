<script setup>
// ผู้ดูแล: ผู้ที่ดูแล (เทมเพลตเปล่า)
import '../assets/caregiver.css'
import CaregiverNav from '../components/CaregiverNav.vue'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const tab = ref('ภาพรวม')
</script>

<template>
  <div class="cg has-nav">
    <div class="cg-top">
      <button class="cg-back" aria-label="ย้อนกลับ" @click="router.back()"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6" /></svg></button>
      <span class="avatar"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B7570" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg></span>
      <span class="who"><strong>ยังไม่ได้เลือก</strong><span class="cg-sub">ยังไม่มีข้อมูล</span></span>
    </div>
    <div class="cg-tabs">
      <button v-for="t in ['ภาพรวม', 'รายการยา', 'ประวัติ', 'ตั้งค่า']" :key="t" :class="{ on: tab === t }" @click="tab = t">{{ t }}</button>
    </div>
    <section class="cg-card today">
      <span class="today-text"><span>การกินยาวันนี้</span><strong>0/0 <small>มื้อ</small></strong></span>
      <svg width="72" height="72" viewBox="0 0 72 72"><circle cx="36" cy="36" r="30" fill="none" stroke="#ECEEEB" stroke-width="8" /><text x="36" y="41" text-anchor="middle" font-size="15" font-weight="700" fill="#6B7570">0%</text></svg>
    </section>
    <h2>ตารางยาวันนี้</h2>
    <div class="cg-empty"><span class="cg-empty-icon"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#6B7570" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="9" width="18" height="7" rx="3.5" transform="rotate(-35 12 12.5)" /><path d="M10 8.5l4 6" /></svg></span><strong>ยังไม่มีรายการยา</strong><span>เพิ่มยาได้ที่ จัดการยาและเวลา</span></div>
    <button class="cg-cta" disabled>ส่งเตือนตอนนี้</button>
    <CaregiverNav active="person" />
  </div>
</template>

<style scoped>
.avatar { width: 48px; height: 48px; flex-shrink: 0; border-radius: 24px; background: #ECEEEB; display: flex; align-items: center; justify-content: center; }
.who { flex: 1; display: flex; flex-direction: column; line-height: 1.3; }
.who strong { font: 700 21px 'Noto Serif Thai', serif; }
.today { flex-direction: row; align-items: center; justify-content: space-between; }
.today-text { display: flex; flex-direction: column; font-size: 15px; }
.today-text strong { font-size: 28px; }
.today-text small { font-size: 16px; font-weight: 500; }
</style>
