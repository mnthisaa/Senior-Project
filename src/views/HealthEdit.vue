<script setup>
// ข้อมูลสุขภาพ: แก้ไขข้อมูล
import { ref, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { getHealth, saveHealth, CHIP_COLORS } from '../lib/health'
import { listReminders, removeReminder } from '../lib/reminders'

const router = useRouter()
const h = ref(getHealth())
const meds = ref(listReminders())

// โรคประจำตัว
const adding = ref(false)
const newDisease = ref('')
const diseaseInput = ref(null)
async function startAdd() { adding.value = true; await nextTick(); diseaseInput.value.focus() }
function addDisease() {
  const d = newDisease.value.trim()
  if (d && !h.value.diseases.includes(d)) h.value.diseases.push(d)
  newDisease.value = ''; adding.value = false
}
const removeDisease = i => h.value.diseases.splice(i, 1)

function removeMed(id) { removeReminder(id); meds.value = listReminders() }

function save() { saveHealth(h.value); router.replace('/health') }
</script>

<template>
  <div class="page">
    <div class="top">
      <RouterLink to="/health" aria-label="ย้อนกลับ" class="back-circle"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6" /></svg></RouterLink>
      <h1>แก้ไขข้อมูล</h1>
    </div>

    <section class="sec">
      <span class="title">ข้อมูลส่วนตัว</span>
      <div class="row"><label class="f"><span>ชื่อ-นามสกุล</span><input v-model="h.name" placeholder="เช่น สมใจ ใจดี" /></label></div>
      <div class="row">
        <label class="f"><span>อายุ (ปี)</span><input v-model="h.age" inputmode="numeric" /></label>
      </div>
    </section>

    <section class="sec">
      <span class="title">โรคประจำตัว</span>
      <div class="chips">
        <span v-for="(d, i) in h.diseases" :key="d" class="chip" :style="{ background: CHIP_COLORS[i % CHIP_COLORS.length] }">
          {{ d }}
          <button :aria-label="'ลบ ' + d" @click="removeDisease(i)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
        </span>
        <input v-if="adding" ref="diseaseInput" v-model="newDisease" class="chip-input" placeholder="ชื่อโรค" @keyup.enter="addDisease" @blur="addDisease" />
        <button v-else class="chip-add" @click="startAdd"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14" /></svg>เพิ่ม</button>
      </div>
    </section>

    <section class="sec">
      <span class="title">นัดหมายครั้งถัดไป</span>
      <div class="row">
        <label class="f"><span>วันที่</span><input v-model="h.appt.date" placeholder="18 ก.ย. 2569" /></label>
        <label class="f"><span>เวลา</span><input v-model="h.appt.time" placeholder="07:00–11:00" /></label>
      </div>
      <div class="row"><label class="f"><span>โรงพยาบาล</span><input v-model="h.appt.hospital" /></label></div>
      <div class="row">
        <label class="f"><span>แผนก / ห้อง</span><input v-model="h.appt.room" /></label>
        <label class="f"><span>สิ่งที่ต้องทำ</span><input v-model="h.appt.todo" /></label>
      </div>
    </section>

    <section class="sec meds">
      <span class="title">ยาที่ตั้งเตือน</span>
      <div v-for="m in meds" :key="m.id" class="med">
        <span class="med-text"><strong>{{ m.name }}</strong><small>{{ m.dose }} เม็ด · {{ m.times.join(' · ') }}</small></span>
        <RouterLink :to="{ path: '/reminder/setup', query: { id: m.id } }" class="u">แก้ไข</RouterLink>
        <button class="x" :aria-label="'ลบ ' + m.name" @click="removeMed(m.id)"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
      </div>
      <RouterLink to="/reminder/setup" class="add"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14" /></svg>เพิ่มยา</RouterLink>
    </section>

    <div class="spacer"></div>
    <button class="cta" @click="save">บันทึก</button>
  </div>
</template>

<style scoped>
.page {
  max-width: 390px; min-height: 100vh; margin: 0 auto; box-sizing: border-box;
  padding: 16px 20px 18px; display: flex; flex-direction: column; gap: 10px;
  background: #F6F7F3; color: #1C2421; font-family: 'Noto Sans Thai Looped', sans-serif;
}
a { color: #1C2421; text-decoration: none; }
button { font-family: inherit; color: #1C2421; cursor: pointer; }
.top { display: flex; align-items: center; gap: 12px; }
.back-circle { width: 44px; height: 44px; flex-shrink: 0; box-sizing: border-box; border: 2px solid #1C2421; border-radius: 22px; display: flex; align-items: center; justify-content: center; }
h1 { margin: 0; font: 700 23px/1.4 'Noto Serif Thai', serif; }
.sec { display: flex; flex-direction: column; gap: 6px; }
.title { font: 700 17px 'Noto Serif Thai', serif; }
.row { display: flex; gap: 8px; }
.f { flex: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.f span { font-size: 12px; color: #6B7570; }
.f input, .chip-input {
  height: 36px; box-sizing: border-box; padding: 0 12px; border: 1px solid #141413; border-radius: 12px; background: #FFFFFF;
  font: 600 16px 'Noto Sans Thai Looped', sans-serif; color: #1C2421; min-width: 0;
}
.f input::placeholder, .chip-input::placeholder { color: #A3A8A0; }
.chips { display: flex; flex-wrap: wrap; gap: 6px; }
.chip { display: inline-flex; align-items: center; gap: 6px; height: 34px; padding: 0 6px 0 12px; border-radius: 17px; font-size: 15px; font-weight: 700; }
.chip button { display: flex; padding: 4px; border: 0; background: transparent; }
.chip-add { display: inline-flex; align-items: center; gap: 4px; height: 34px; padding: 0 12px; border-radius: 17px; border: 1.5px dashed #1C2421; background: transparent; font-size: 15px; font-weight: 700; }
.chip-input { height: 34px; width: 140px; border-radius: 17px; }
.meds { gap: 2px; }
.med { display: flex; align-items: center; gap: 10px; padding: 5px 0; border-bottom: 1px solid #D9DCD6; }
.med-text { flex: 1; display: flex; flex-direction: column; line-height: 1.3; }
.med-text strong { font-size: 16px; }
.med-text small { font-size: 13px; }
.u { font-size: 14px; font-weight: 700; text-decoration: underline; }
.x { display: flex; padding: 6px; border: 0; background: transparent; }
.add { display: flex; align-items: center; gap: 6px; height: 36px; font-size: 15px; font-weight: 700; text-decoration: underline; }
.spacer { flex: 1; }
.cta { flex-shrink: 0; height: 58px; border: 0; border-radius: 29px; background: #1C2421; color: #FFFFFF; font-size: 18px; font-weight: 700; }
</style>
