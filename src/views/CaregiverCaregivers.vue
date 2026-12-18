<script setup>
// ผู้ดูแล: จัดการผู้ดูแล (เทมเพลตเปล่า)
import '../assets/caregiver.css'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const perms = ref([
  { label: 'ดูรายการยาและประวัติการกินยา', on: false },
  { label: 'เพิ่ม / แก้ไขรายการยา', on: false },
  { label: 'ตั้งเวลาแจ้งเตือน', on: false },
  { label: 'รับแจ้งเตือนเมื่อลืมกินยา', on: false }
])
</script>

<template>
  <div class="cg">
    <div class="cg-top"><button class="cg-back" aria-label="ย้อนกลับ" @click="router.back()"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6" /></svg></button><h1>จัดการผู้ดูแล</h1></div>
    <h2>ผู้ดูแล</h2>
    <div class="cg-empty"><span class="cg-empty-icon"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#6B7570" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><circle cx="17" cy="9" r="2.8" /><path d="M16 14a5 5 0 0 1 6 5" /></svg></span><strong>ยังไม่มีผู้ดูแลคนอื่น</strong><span>เชิญคนในครอบครัวมาช่วยดูแลได้</span></div>
    <button class="cg-outline"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14" /></svg>เชิญผู้ดูแลเพิ่ม</button>
    <section class="sec">
      <h2>สิทธิ์ที่อนุญาต</h2>
      <span class="cg-sub">สำหรับผู้ดูแลทั้งหมด</span>
      <label v-for="p in perms" :key="p.label" class="opt"><input v-model="p.on" type="checkbox" /><span>{{ p.label }}</span></label>
    </section>
  </div>
</template>

<style scoped>
.sec { display: flex; flex-direction: column; gap: 8px; }
.opt { display: flex; align-items: center; gap: 12px; min-height: 48px; padding: 0 14px; border: 1px solid #141413; border-radius: 16px; background: #FFFFFF; font-size: 16px; font-weight: 600; }
.opt input { width: 22px; height: 22px; accent-color: #0B5D4B; }
</style>
