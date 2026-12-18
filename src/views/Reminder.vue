<script setup>
// เตือนกินยา: ยังไม่มียา / ตั้งเสร็จ (รายการวันนี้)
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { listReminders, getTaken, setTaken, todayLabel } from '../lib/reminders'

const route = useRoute()
const items = ref([])
const taken = ref({})
const toast = ref(route.query.added || '')

onMounted(() => {
  items.value = listReminders()
  taken.value = getTaken()
  if (toast.value) setTimeout(() => (toast.value = ''), 3000)
})

// จัดกลุ่มตามเวลา
const slots = computed(() => {
  const map = {}
  for (const r of items.value) for (const t of r.times) (map[t] ||= []).push(r)
  return Object.keys(map).sort().map(time => ({ time, meds: map[time] }))
})
const total = computed(() => slots.value.reduce((n, s) => n + s.meds.length, 0))
const done = computed(() => Object.values(taken.value).filter(Boolean).length)

function toggle(time, r) {
  const k = `${r.id}@${time}`
  taken.value = { ...taken.value, [k]: !taken.value[k] }
  setTaken(k, taken.value[k])
}
</script>

<template>
  <div class="page">
    <RouterLink to="/" class="back"><span class="back-circle"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6" /></svg></span>หน้าหลัก</RouterLink>

    <div class="head">
      <div>
        <h1>เตือนกินยา</h1>
        <span class="sub">{{ todayLabel() }}</span>
      </div>
      <span v-if="total" class="count">กินแล้ว {{ done }}/{{ total }}</span>
    </div>

    <!-- ยังไม่มียา -->
    <div v-if="!items.length" class="empty">
      <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
        <circle cx="60" cy="60" r="56" fill="#ECEEEB" />
        <path d="M60 30a18 18 0 0 0-18 18v12l-6 10h48l-6-10V48a18 18 0 0 0-18-18z" fill="#FFFFFF" stroke="#1C2421" stroke-width="3" stroke-linejoin="round" />
        <path d="M53 76a7 7 0 0 0 14 0" stroke="#1C2421" stroke-width="3" stroke-linecap="round" />
      </svg>
      <span class="empty-title">ยังไม่มียาที่ต้องเตือน</span>
      <span class="empty-text">กด เพิ่มยา เพื่อตั้งเวลาเตือน</span>
    </div>

    <!-- ตั้งเสร็จ: รายการตามเวลา -->
    <template v-else>
      <section v-for="s in slots" :key="s.time" class="slot">
        <span class="time">{{ s.time }}</span>
        <div v-for="r in s.meds" :key="r.id" class="med">
          <span class="med-info">
            <strong>{{ r.name }}</strong>
            <small>{{ r.dose }} เม็ด<template v-if="r.meal !== 'ไม่ระบุ'"> · {{ r.meal }}</template></small>
          </span>
          <button class="tick" :class="{ on: taken[`${r.id}@${s.time}`] }" :aria-label="'กดเมื่อกิน ' + r.name" @click="toggle(s.time, r)">
            <svg v-if="taken[`${r.id}@${s.time}`]" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
          </button>
        </div>
      </section>
      <div class="spacer"></div>
    </template>

    <div v-if="toast" role="status" class="toast">
      <span class="toast-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
      ตั้งเตือน {{ toast }} แล้ว
    </div>

    <RouterLink to="/reminder/setup" class="cta">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14" /></svg>เพิ่มยา
    </RouterLink>
  </div>
</template>

<style scoped>
.page {
  position: relative; max-width: 390px; min-height: 100vh; margin: 0 auto; box-sizing: border-box;
  padding: 20px 20px 24px; display: flex; flex-direction: column; gap: 16px;
  background: #F6F7F3; color: #1C2421; font-family: 'Noto Sans Thai Looped', sans-serif;
}
.back { display: flex; align-items: center; gap: 12px; color: #1C2421; font-size: 18px; font-weight: 500; text-decoration: none; }
.back-circle { width: 48px; height: 48px; box-sizing: border-box; border: 2px solid #1C2421; border-radius: 24px; display: flex; align-items: center; justify-content: center; }
.head { display: flex; align-items: flex-end; justify-content: space-between; }
h1 { margin: 0; font: 700 26px/1.4 'Noto Serif Thai', serif; }
.sub { font-size: 16px; }
.count { display: flex; align-items: center; height: 34px; padding: 0 14px; border-radius: 17px; border: 1px solid #141413; font-size: 16px; font-weight: 700; }
.empty { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; text-align: center; }
.empty-title { font: 700 21px 'Noto Serif Thai', serif; }
.empty-text { font-size: 17px; line-height: 1.5; }
.slot { display: flex; flex-direction: column; }
.time { font: 700 20px 'Noto Serif Thai', serif; }
.med { display: flex; align-items: center; gap: 14px; padding: 10px 0; border-bottom: 1px solid #D9DCD6; }
.med-info { flex: 1; display: flex; flex-direction: column; }
.med-info strong { font-size: 19px; line-height: 1.35; }
.med-info small { font-size: 15px; }
.tick {
  width: 44px; height: 44px; flex-shrink: 0; box-sizing: border-box; border: 2px solid #1C2421; border-radius: 22px;
  background: #FFFFFF; display: flex; align-items: center; justify-content: center; cursor: pointer;
}
.tick.on { background: #0B5D4B; border-color: #0B5D4B; }
.spacer { flex: 1; }
.toast {
  position: fixed; left: 50%; transform: translateX(-50%); bottom: 100px; width: calc(min(390px, 100vw) - 40px); box-sizing: border-box;
  display: flex; align-items: center; gap: 10px; padding: 14px 16px; border-radius: 18px; background: #DDF0E6; font-size: 17px; font-weight: 700;
}
.toast-icon { width: 30px; height: 30px; flex-shrink: 0; border-radius: 15px; background: #0B5D4B; display: flex; align-items: center; justify-content: center; }
.cta {
  flex-shrink: 0; display: flex; align-items: center; justify-content: center; gap: 8px; height: 60px; border-radius: 30px;
  background: #1C2421; color: #FFFFFF; font-size: 19px; font-weight: 700; text-decoration: none;
}
</style>
