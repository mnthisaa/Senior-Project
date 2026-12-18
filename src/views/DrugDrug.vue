<script setup>
// ยากับยา: ใส่ชื่อยา (สูงสุด 4 ตัว)
import { ref, computed, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { readLabel } from '../lib/ocr'

const route = useRoute()
const router = useRouter()

// แต่ละช่อง: { name: ชื่อยา, photo: URL รูปฉลาก (ถ้ามี) }
const start = (route.query.drugs || '').split(',').filter(Boolean)
const rows = ref([0, 1, 2, 3].map(i => ({ name: start[i] || '', photo: '', reading: false, error: '' })))
const filled = computed(() => rows.value.map(r => r.name.trim()).filter(Boolean))

const sheetFor = ref(null)        // ช่องที่กำลังเลือกวิธีใส่ยา
const editing = ref(null)         // ช่องที่กำลังพิมพ์
const inputs = ref([])
const camera = ref(null)
const gallery = ref(null)

function openRow(i) {
  if (rows.value[i].name || rows.value[i].photo) { editing.value = i; focus(i); return }
  sheetFor.value = i
}
async function focus(i) { await nextTick(); inputs.value[i]?.focus() }

function chooseType() { const i = sheetFor.value; sheetFor.value = null; editing.value = i; focus(i) }
function chooseCamera() { camera.value.click() }
function chooseGallery() { gallery.value.click() }

async function onPhoto(e) {
  const file = e.target.files[0]; e.target.value = ''
  if (!file) return
  const i = sheetFor.value; sheetFor.value = null
  const r = rows.value[i]
  r.photo = URL.createObjectURL(file); r.name = ''; r.error = ''; r.reading = true
  try {
    const { name } = await readLabel(file)
    if (name) r.name = name
    else r.error = 'อ่านชื่อยาไม่ได้ กรุณาพิมพ์เอง'
  } catch {
    r.error = 'อ่านฉลากไม่สำเร็จ กรุณาพิมพ์เอง'
  }
  r.reading = false
  if (!r.name) { editing.value = i; focus(i) }
}

function clear(i) { rows.value[i] = { name: '', photo: '', reading: false, error: '' } }

function check() {
  if (filled.value.length < 2) return
  router.push({ path: '/interaction/drug-drug/result', query: { drugs: filled.value.join(',') } })
}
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
      <span v-if="filled.length" class="count">{{ filled.length }}/4</span>
    </div>

    <div class="list">
      <div v-for="(r, i) in rows" :key="i" class="row" @click="openRow(i)">
        <span class="num">{{ i + 1 }}.</span>
        <img v-if="r.photo" :src="r.photo" class="thumb" alt="รูปฉลากยา" />
        <span v-if="r.reading" class="hint">กำลังอ่านฉลาก...</span>
        <input
          v-else-if="editing === i || r.name"
          :ref="el => (inputs[i] = el)"
          v-model="r.name"
          :placeholder="r.error || (r.photo ? 'พิมพ์ชื่อยาตามฉลาก' : 'พิมพ์ชื่อยา')"
          @blur="editing = null"
          @keyup.enter="$event.target.blur()"
        />
        <span v-else-if="!r.photo" class="hint">(แตะเพื่อถ่ายรูปหรือพิมพ์ชื่อยา)</span>
        <span v-else class="hint">รูปฉลากยา</span>
        <button v-if="r.name || r.photo" class="x" :aria-label="'ลบ ' + r.name" @click.stop="clear(i)">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
    </div>

    <button class="cta" :disabled="filled.length < 2" @click="check">ตรวจสอบ</button>

    <!-- ตัวเลือกวิธีใส่ยา -->
    <div v-if="sheetFor !== null" class="overlay" @click.self="sheetFor = null">
      <div class="sheet">
        <button class="opt" @click="chooseType">
          พิมพ์ชื่อยา
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2" /><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10" /></svg>
        </button>
        <button class="opt" @click="chooseCamera">
          ถ่ายรูปฉลากยา
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" /><circle cx="12" cy="13" r="4" /></svg>
        </button>
        <button class="opt" @click="chooseGallery">
          อัปโหลดรูป
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2" /><circle cx="9" cy="10" r="2" /><path d="M21 16l-5-5-9 9" /></svg>
        </button>
        <button class="cancel" @click="sheetFor = null">ยกเลิก</button>
      </div>
    </div>
    <input ref="camera" type="file" accept="image/*" capture="environment" hidden @change="onPhoto" />
    <input ref="gallery" type="file" accept="image/*" hidden @change="onPhoto" />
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
.count { display: flex; align-items: center; height: 34px; padding: 0 14px; border-radius: 17px; border: 1px solid #141413; font-size: 16px; font-weight: 700; }
.list { display: flex; flex-direction: column; }
.row { display: flex; align-items: center; gap: 12px; min-height: 62px; border-bottom: 1px solid #D9DCD6; cursor: pointer; }
.num { width: 22px; font-size: 18px; font-weight: 700; }
.thumb { width: 44px; height: 44px; border-radius: 10px; object-fit: cover; border: 1px solid #141413; }
.hint { flex: 1; font-size: 20px; font-weight: 600; color: #A3A8A0; }
input {
  flex: 1; min-width: 0; border: 0; outline: none; background: transparent;
  font: 600 20px 'Noto Sans Thai Looped', sans-serif; color: #1C2421;
}
input::placeholder { color: #A3A8A0; }
.x { display: flex; padding: 10px; border: 0; background: none; cursor: pointer; }
.cta {
  height: 60px; border: 0; border-radius: 30px; background: #1C2421; color: #FFFFFF;
  font: 700 19px 'Noto Sans Thai Looped', sans-serif; cursor: pointer;
}
.cta:disabled { opacity: .35; cursor: default; }
.overlay {
  position: fixed; inset: 0; background: rgba(28, 36, 33, .4);
  display: flex; align-items: flex-end; justify-content: center; z-index: 10;
}
.sheet {
  width: 100%; max-width: 390px; box-sizing: border-box; padding: 12px 20px 28px;
  background: #F6F7F3; border-radius: 28px 28px 0 0; display: flex; flex-direction: column;
}
.opt {
  display: flex; align-items: center; justify-content: space-between; height: 68px;
  border: 0; border-bottom: 1px solid #D9DCD6; background: none; cursor: pointer;
  font: 600 21px 'Noto Sans Thai Looped', sans-serif; color: #1C2421; text-align: left;
}
.cancel {
  margin-top: 14px; height: 56px; border: 2px solid #1C2421; border-radius: 28px; background: none;
  font: 700 18px 'Noto Sans Thai Looped', sans-serif; color: #1C2421; cursor: pointer;
}
</style>
