<script setup>
// ยากับยา: ผลการตรวจ
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { checkPairs } from '../lib/interactions'

const route = useRoute()
const drugs = (route.query.drugs || '').split(',').filter(Boolean)

const groups = ref([])
const sample = ref(false)
const loading = ref(true)
const open = ref({})              // คู่ยาที่กดเปิดคำอธิบาย

onMounted(async () => {
  const r = await checkPairs(drugs)
  groups.value = r.groups
  sample.value = r.sample
  loading.value = false
})
const toggle = k => (open.value[k] = !open.value[k])
</script>

<template>
  <div class="page">
    <RouterLink to="/interaction" class="back">
      <span class="back-circle">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6" /></svg>
      </span>
      ตรวจยาตีกัน
    </RouterLink>

    <div class="head">
      <div>
        <h1>ยากับยา</h1>
        <span class="sub">เลือกยาได้สูงสุด 4 ตัว</span>
      </div>
      <RouterLink :to="{ path: '/interaction/drug-drug', query: { drugs: drugs.join(',') } }" class="edit">แก้ไข</RouterLink>
    </div>

    <div class="list">
      <div v-for="(d, i) in drugs" :key="d" class="row">
        <span class="num">{{ i + 1 }}.</span>
        <span class="name">{{ d }}</span>
      </div>
    </div>

    <section class="result">
      <h2>ผลการตรวจ</h2>
      <p v-if="sample" class="note">ข้อมูลตัวอย่าง (ยังไม่ได้เชื่อม Supabase)</p>
      <p v-if="loading" class="note">กำลังตรวจสอบ...</p>

      <div v-for="g in groups" :key="g.level" class="group">
        <span class="chip" :style="{ background: g.bg }"><span class="dot" :style="{ background: g.dot }"></span>{{ g.label }}</span>
        <button v-for="p in g.pairs" :key="p.a + p.b" class="pair" @click="toggle(p.a + p.b)">
          <span class="pair-top">
            <span class="pair-name">{{ p.a }} <span class="plus">+</span> {{ p.b }}</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path :d="open[p.a + p.b] ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6'" />
            </svg>
          </span>
          <span v-if="open[p.a + p.b]" class="pair-text">{{ p.note }}</span>
        </button>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page {
  max-width: 390px; min-height: 100vh; margin: 0 auto; box-sizing: border-box;
  padding: 20px 20px 24px; display: flex; flex-direction: column; gap: 16px;
  background: #F6F7F3; color: #1C2421; font-family: 'Noto Sans Thai Looped', sans-serif;
}
.back { display: flex; align-items: center; gap: 12px; color: #1C2421; font-size: 18px; font-weight: 500; text-decoration: none; }
.back-circle {
  width: 48px; height: 48px; box-sizing: border-box; border: 2px solid #1C2421; border-radius: 24px;
  display: flex; align-items: center; justify-content: center;
}
.head { display: flex; align-items: flex-end; justify-content: space-between; }
h1 { margin: 0; font: 700 26px/1.4 'Noto Serif Thai', serif; }
.sub { font-size: 16px; }
.edit { font-size: 17px; font-weight: 700; color: #1C2421; text-decoration: underline; }
.list { display: flex; flex-direction: column; }
.row { display: flex; align-items: center; gap: 12px; height: 44px; border-bottom: 1px solid #D9DCD6; }
.num { width: 22px; font-size: 18px; font-weight: 700; }
.name { flex: 1; font-size: 20px; font-weight: 600; }
.result { display: flex; flex-direction: column; gap: 14px; margin-top: 12px; }
h2 { margin: 0; font: 700 21px/1.4 'Noto Serif Thai', serif; }
.note { margin: 0; font-size: 14px; color: #6B7570; }
.group { display: flex; flex-direction: column; gap: 4px; }
.chip {
  align-self: flex-start; display: inline-flex; align-items: center; gap: 8px;
  height: 34px; padding: 0 14px; border-radius: 17px; font-size: 17px; font-weight: 700;
}
.dot { width: 10px; height: 10px; border-radius: 5px; }
.pair {
  display: flex; flex-direction: column; gap: 6px; padding: 10px 0 12px;
  border: 0; border-bottom: 1px solid #D9DCD6; background: none; cursor: pointer;
  font-family: inherit; color: #1C2421; text-align: left;
}
.pair-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.pair-name { font-size: 19px; font-weight: 700; }
.plus { font-weight: 400; }
.pair-text { font-size: 17px; line-height: 1.55; }
</style>
