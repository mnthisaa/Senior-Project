<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { sbGet } from '../lib/supabase'
 
const route = useRoute()
const router = useRouter()
 
const drug = ref(null)
const loading = ref(true)
const error = ref('')
 
// ⚠ แก้ชื่อตารางและชื่อคอลัมน์ให้ตรงกับ Supabase ของคุณ
const TABLE = 'drugs'
 
onMounted(async () => {
  try {
    const rows = await sbGet(TABLE, `id=eq.${encodeURIComponent(route.params.id)}&select=*`)
    drug.value = rows[0] || null
  } catch (e) {
    error.value = 'โหลดข้อมูลไม่สำเร็จ'
  } finally {
    loading.value = false
  }
})
</script>
 
<template>
  <div class="page">
    <button class="back" @click="router.back()">
      <span class="back-circle">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6" /></svg>
      </span>
      ย้อนกลับ
    </button>
 
    <p v-if="loading" class="msg">กำลังโหลด...</p>
    <p v-else-if="error" class="msg">{{ error }}</p>
    <p v-else-if="!drug" class="msg">ไม่พบข้อมูลยา</p>
 
    <template v-else>
      <section class="hero">
        <svg width="280" height="170" viewBox="0 0 230 140">
          <defs>
            <radialGradient id="mi-top" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#FFFFFF" /><stop offset=".6" stop-color="#F1F2EE" /><stop offset="1" stop-color="#D6D9D2" /></radialGradient>
            <linearGradient id="mi-side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B9BDB5" /><stop offset=".45" stop-color="#E4E6E1" /><stop offset="1" stop-color="#A9AEA5" /></linearGradient>
            <linearGradient id="mi-groove" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C3C7BF" /><stop offset="1" stop-color="#9EA39A" /></linearGradient>
            <filter id="mi-blur" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="6" /></filter>
          </defs>
          <ellipse cx="84" cy="122" rx="62" ry="10" fill="#1C2421" opacity=".18" filter="url(#mi-blur)" />
          <ellipse cx="162" cy="104" rx="44" ry="8" fill="#1C2421" opacity=".16" filter="url(#mi-blur)" />
          <g transform="rotate(-14 160 62)">
            <path d="M118 60v12a42 22 0 0 0 84 0V60z" fill="url(#mi-side)" />
            <ellipse cx="160" cy="60" rx="42" ry="22" fill="url(#mi-top)" />
            <path d="M160 39v42" stroke="url(#mi-groove)" stroke-width="3" stroke-linecap="round" />
            <ellipse cx="146" cy="50" rx="14" ry="5" fill="#FFFFFF" opacity=".9" />
          </g>
          <path d="M24 76v16a60 31 0 0 0 120 0V76z" fill="url(#mi-side)" />
          <ellipse cx="84" cy="76" rx="60" ry="31" fill="url(#mi-top)" />
          <path d="M84 47v58" stroke="url(#mi-groove)" stroke-width="3.5" stroke-linecap="round" />
          <ellipse cx="64" cy="62" rx="20" ry="7" fill="#FFFFFF" opacity=".95" />
        </svg>
        <h1>{{ drug.brand }}</h1>
      </section>
 
      <section class="info">
        <h2>ข้อมูลยา</h2>
        <div class="card">
          <div class="row">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3" /><path d="M7.5 15h9" /></svg>
            <span class="label">ตัวยา</span>
            <span class="value">{{ drug.generic }}</span>
          </div>
          <div class="row">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z" /></svg>
            <span class="label">ใช้สำหรับ</span>
            <span class="value">{{ drug.indication }}</span>
          </div>
          <div class="row">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round"><ellipse cx="12" cy="12" rx="9" ry="6" /><path d="M12 6v12" /></svg>
            <span class="label">รูปแบบยา</span>
            <span class="value">{{ drug.dosage_form }}</span>
          </div>
          <div class="row last">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16M7 20V10M12 20V6M17 20v-7" /></svg>
            <span class="label">ขนาดยา</span>
            <span class="value">{{ drug.strength }}</span>
          </div>
        </div>
      </section>
    </template>
  </div>
</template>
 
<style scoped>
.page {
  max-width: 390px;
  min-height: 100vh;
  margin: 0 auto;
  box-sizing: border-box;
  padding: 20px 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  background: #F6F7F3;
  color: #1C2421;
  font-family: 'Noto Sans Thai Looped', sans-serif;
}
.back {
  display: flex; align-items: center; gap: 12px;
  background: none; border: 0; padding: 0;
  font: 500 18px 'Noto Sans Thai Looped', sans-serif; color: #1C2421;
  cursor: pointer; align-self: flex-start;
}
.back-circle {
  width: 48px; height: 48px; box-sizing: border-box;
  border: 2px solid #1C2421; border-radius: 24px;
  display: flex; align-items: center; justify-content: center;
}
.msg { text-align: center; font-size: 18px; margin-top: 40px; }
.hero { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 8px 0 4px; }
h1 { margin: 0; text-align: center; font: 700 28px/1.3 'Noto Serif Thai', serif; }
.info { display: flex; flex-direction: column; gap: 10px; }
h2 { margin: 0; font: 700 21px/1.4 'Noto Serif Thai', serif; }
.card {
  display: flex; flex-direction: column;
  padding: 4px 16px; border: 1px solid #141413; border-radius: 22px; background: #FFFFFF;
}
.row { display: flex; align-items: center; gap: 14px; padding: 12px 0; border-bottom: 1px solid #D9DCD6; }
.row.last { border-bottom: 0; }
.label { flex: 1; font-size: 17px; }
.value { font-size: 18px; font-weight: 700; text-align: right; }
</style>
 