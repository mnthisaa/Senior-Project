<script setup>
// เตือนกินยา: ตั้งเวลา (พิมพ์ชื่อยาเองได้)
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { addReminder, getReminder, updateReminder } from '../lib/reminders'

const route = useRoute()
const router = useRouter()
// ถ้ามี ?id= คือแก้ไขรายการเดิม
const editing = route.query.id ? getReminder(route.query.id) : null
const name = ref(editing?.name ?? '')
const dose = ref(editing?.dose ?? 1)
const times = ref(editing ? [...editing.times] : ['08:00'])
const meal = ref(editing?.meal ?? 'หลังอาหาร')
const pickers = ref([])

const doseLabel = computed(() => (dose.value % 1 ? (dose.value === 0.5 ? 'ครึ่ง' : dose.value) : dose.value) + ' เม็ด')
const canSave = computed(() => name.value.trim() && times.value.length)

const less = () => { if (dose.value > 0.5) dose.value -= 0.5 }
const more = () => { dose.value += 0.5 }

function pick(i) {
  const el = pickers.value[i]
  el.showPicker ? el.showPicker() : el.click()
}
function addTime() {
  times.value.push('12:00')
  setTimeout(() => pick(times.value.length - 1))
}
const removeTime = i => times.value.splice(i, 1)

function save() {
  if (!canSave.value) return
  const sorted = [...new Set(times.value)].sort()
  const data = { name: name.value.trim(), dose: dose.value, times: sorted, meal: meal.value }
  if (editing) {
    updateReminder({ ...editing, ...data })
    router.back()
  } else {
    addReminder(data)
    router.replace({ path: '/reminder', query: { added: data.name } })
  }
}
</script>

<template>
  <div class="page">
    <button class="back" @click="router.back()"><span class="back-circle"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6" /></svg></span>ย้อนกลับ</button>

    <h1>{{ editing ? 'แก้ไขการเตือน' : 'ตั้งเวลาเตือน' }}</h1>

    <label class="name">
      <span class="label">ชื่อยา</span>
      <input v-model="name" placeholder="พิมพ์ชื่อยา เช่น ยาความดัน" />
    </label>

    <div class="field">
      <span class="label">กินครั้งละ</span>
      <div class="stepper">
        <button aria-label="ลด" @click="less">−</button>
        <span>{{ doseLabel }}</span>
        <button aria-label="เพิ่ม" @click="more">+</button>
      </div>
    </div>

    <div class="field times">
      <span class="label">เวลาที่กิน</span>
      <div v-for="(t, i) in times" :key="i" class="time-row">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
        <button class="time" :aria-label="'เปลี่ยนเวลา ' + t" @click="pick(i)">{{ t }} <small>น.</small></button>
        <input :ref="el => (pickers[i] = el)" v-model="times[i]" type="time" class="native" tabindex="-1" />
        <button class="x" :aria-label="'ลบเวลา ' + t" @click="removeTime(i)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
      <button class="add" @click="addTime">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14" /></svg>เพิ่มเวลา
      </button>
    </div>

    <div class="field">
      <span class="label">กินตอนไหน</span>
      <div class="meals">
        <button v-for="m in ['ก่อนอาหาร', 'หลังอาหาร', 'ไม่ระบุ']" :key="m" :class="{ on: meal === m }" :aria-pressed="meal === m" @click="meal = m">{{ m }}</button>
      </div>
    </div>

    <div class="spacer"></div>
    <button class="cta" :disabled="!canSave" @click="save">บันทึก</button>
  </div>
</template>

<style scoped>
.page {
  max-width: 390px; min-height: 100vh; margin: 0 auto; box-sizing: border-box;
  padding: 20px 20px 24px; display: flex; flex-direction: column; gap: 20px;
  background: #F6F7F3; color: #1C2421; font-family: 'Noto Sans Thai Looped', sans-serif;
}
button { font-family: inherit; color: #1C2421; cursor: pointer; }
.back { padding: 0; border: 0; background: none; font-family: inherit; align-self: flex-start; display: flex; align-items: center; gap: 12px; color: #1C2421; font-size: 18px; font-weight: 500; text-decoration: none; }
.back-circle { width: 48px; height: 48px; box-sizing: border-box; border: 2px solid #1C2421; border-radius: 24px; display: flex; align-items: center; justify-content: center; }
h1 { margin: 0; font: 700 26px/1.4 'Noto Serif Thai', serif; }
.label { font: 700 19px 'Noto Serif Thai', serif; }
.name { display: flex; flex-direction: column; gap: 4px; padding-bottom: 8px; border-bottom: 1px solid #D9DCD6; }
.name input {
  height: 44px; border: 0; outline: none; background: transparent; padding: 0;
  font: 700 21px 'Noto Sans Thai Looped', sans-serif; color: #1C2421;
}
.name input::placeholder { color: #A3A8A0; font-weight: 600; }
.field { display: flex; flex-direction: column; gap: 8px; }
.times { gap: 0; }
.stepper { display: flex; align-items: center; gap: 18px; }
.stepper button { width: 48px; height: 48px; border: 2px solid #1C2421; border-radius: 24px; background: #FFFFFF; font-size: 24px; font-weight: 700; }
.stepper span { min-width: 70px; text-align: center; font-size: 22px; font-weight: 700; }
.time-row { position: relative; display: flex; align-items: center; gap: 12px; padding: 8px 0; border-bottom: 1px solid #D9DCD6; }
.time { flex: 1; height: 48px; padding: 0; border: 0; background: transparent; text-align: left; font-size: 26px; font-weight: 700; }
.time small { font-size: 17px; font-weight: 500; }
.native { position: absolute; left: 36px; bottom: 8px; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
.x { display: flex; padding: 10px; border: 0; background: none; }
.add { display: flex; align-items: center; gap: 12px; height: 56px; padding: 0; border: 0; background: none; font-size: 18px; font-weight: 700; text-decoration: underline; }
.meals { display: flex; gap: 8px; }
.meals button {
  flex: 1; min-height: 52px; padding: 4px 6px; border-radius: 16px; border: 2px solid #1C2421;
  background: #FFFFFF; font-size: 16px; font-weight: 700;
}
.meals button.on { background: #1C2421; color: #FFFFFF; }
.spacer { flex: 1; }
.cta { flex-shrink: 0; height: 60px; border: 0; border-radius: 30px; background: #1C2421; color: #FFFFFF; font-size: 19px; font-weight: 700; }
.cta:disabled { opacity: .35; cursor: default; }
</style>
