<script setup>
// ผู้ดูแล: ตั้งเวลาแจ้งเตือน (เทมเพลตเปล่า)
import '../assets/caregiver.css'
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()
const name = ref('')
const time = ref('')
const picker = ref(null)
const opts = ref([
  { label: 'ส่งข้อความทาง LINE', on: false },
  { label: 'เตือนผู้ดูแล หากไม่ยืนยันภายใน 30 นาที', on: false }
])
const pick = () => (picker.value.showPicker ? picker.value.showPicker() : picker.value.click())
</script>

<template>
  <div class="cg">
    <div class="cg-top"><button class="cg-back" aria-label="ย้อนกลับ" @click="router.back()"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6" /></svg></button><h1>ตั้งเวลาแจ้งเตือน</h1></div>
    <label class="name"><span class="cg-sub">ชื่อยา</span><input v-model="name" placeholder="พิมพ์ชื่อยา" /></label>
    <section class="sec">
      <h2>เวลาทานยา</h2>
      <button class="time" @click="pick">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
        <span :class="{ placeholder: !time }">{{ time ? time + ' น.' : 'เลือกเวลา' }}</span>
      </button>
      <input ref="picker" v-model="time" type="time" class="native" tabindex="-1" />
    </section>
    <section class="sec">
      <h2>รูปแบบการเตือน</h2>
      <label v-for="o in opts" :key="o.label" class="opt"><input v-model="o.on" type="checkbox" /><span>{{ o.label }}</span></label>
    </section>
    <div class="cg-spacer"></div>
    <button class="cg-cta" :disabled="!name.trim() || !time" @click="router.back()">บันทึก</button>
  </div>
</template>

<style scoped>
.name { display: flex; flex-direction: column; gap: 2px; padding-bottom: 8px; border-bottom: 1px solid #D9DCD6; }
.name input { height: 44px; border: 0; outline: none; background: transparent; padding: 0; font: 700 21px 'Noto Sans Thai Looped', sans-serif; color: #1C2421; }
.name input::placeholder, .placeholder { color: #A3A8A0; }
.sec { position: relative; display: flex; flex-direction: column; gap: 8px; }
.time { display: flex; align-items: center; gap: 12px; height: 56px; padding: 0 16px; border: 1px solid #141413; border-radius: 16px; background: #FFFFFF; font-size: 22px; font-weight: 700; text-align: left; }
.native { position: absolute; left: 20px; bottom: 4px; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
.opt { display: flex; align-items: center; gap: 12px; min-height: 52px; padding: 0 14px; border: 1px solid #141413; border-radius: 16px; background: #FFFFFF; font-size: 16px; font-weight: 600; }
.opt input { width: 22px; height: 22px; accent-color: #0B5D4B; }
</style>
