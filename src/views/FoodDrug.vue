<script setup>
// ยากับอาหาร: ค้นหา
import { ref, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { readLabel } from '../lib/ocr'

const router = useRouter()
const q = ref('')
const sheet = ref(false)       // ตัวเลือก พิมพ์ / ถ่ายรูปฉลาก / อัปโหลดรูป
const typing = ref(false)
const reading = ref(false)
const hint = ref('พิมพ์ชื่อยาหรือยี่ห้อ')
const input = ref(null)
const camera = ref(null)
const gallery = ref(null)

function openBox() { if (!typing.value && !q.value && !reading.value) sheet.value = true }
async function chooseType() { sheet.value = false; typing.value = true; await nextTick(); input.value.focus() }
const chooseCamera = () => camera.value.click()
const chooseGallery = () => gallery.value.click()

async function onPhoto(e) {
  const file = e.target.files[0]; e.target.value = ''
  if (!file) return
  sheet.value = false; reading.value = true; q.value = ''
  try {
    const { name } = await readLabel(file)
    if (name) q.value = name
    else hint.value = 'อ่านชื่อยาไม่ได้ กรุณาพิมพ์เอง'
  } catch {
    hint.value = 'อ่านฉลากไม่สำเร็จ กรุณาพิมพ์เอง'
  }
  reading.value = false
  if (!q.value) chooseType()
}
const go = () => q.value.trim() && router.push({ path: '/interaction/food-drug/result', query: { drug: q.value.trim() } })
</script>

<template>
  <div class="page">
    <RouterLink to="/interaction" class="back"><span class="back-circle"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6" /></svg></span>ตรวจยาตีกัน</RouterLink>
    <h1>ยากับอาหาร</h1>
    <label class="search" @click="openBox">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
      <input ref="input" v-model="q" type="search" :placeholder="reading ? 'กำลังอ่านฉลาก...' : hint" :readonly="!typing && !q" aria-label="ชื่อยาหรือยี่ห้อ" @keyup.enter="go" @blur="typing = false" />
      
    </label>
    <button class="cta" :disabled="!q.trim()" @click="go">ค้นหา</button>

    <!-- ตัวเลือกวิธีใส่ยา -->
    <div v-if="sheet" class="overlay" @click.self="sheet = false">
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
        <button class="cancel" @click="sheet = false">ยกเลิก</button>
      </div>
    </div>
    <input ref="camera" type="file" accept="image/*" capture="environment" hidden @change="onPhoto" />
    <input ref="gallery" type="file" accept="image/*" hidden @change="onPhoto" />
  </div>
</template>

<style scoped>
.page {
  max-width: 390px; min-height: 100vh; margin: 0 auto; box-sizing: border-box;
  padding: 20px 20px 28px; display: flex; flex-direction: column; gap: 18px;
  background: #F6F7F3; color: #1C2421; font-family: 'Noto Sans Thai Looped', sans-serif;
}
.back {
  display: flex; align-items: center; gap: 12px; align-self: flex-start; padding: 0; border: 0; background: none;
  color: #1C2421; font: 500 18px 'Noto Sans Thai Looped', sans-serif; text-decoration: none; cursor: pointer;
}
.back-circle {
  width: 48px; height: 48px; box-sizing: border-box; border: 2px solid #1C2421; border-radius: 24px;
  display: flex; align-items: center; justify-content: center;
}
h1 { margin: 0; font: 700 26px/1.4 'Noto Serif Thai', serif; }
.search {
  display: flex; align-items: center; gap: 12px; height: 64px; box-sizing: border-box;
  padding: 0 16px; border: 2px solid #1C2421; border-radius: 32px; background: #FFFFFF;
}
.search input {
  flex: 1; min-width: 0; height: 40px; border: 0; outline: none; background: transparent;
  font: 600 19px 'Noto Sans Thai Looped', sans-serif; color: #1C2421;
}
.search input::-webkit-search-cancel-button { display: none; }
.clear { display: flex; padding: 6px; border: 0; background: none; cursor: pointer; }
.cta {
  height: 64px; border: 0; border-radius: 32px; background: #1C2421; color: #FFFFFF;
  font: 600 20px 'Noto Sans Thai Looped', sans-serif; cursor: pointer;
}
.cta:disabled { opacity: .35; cursor: default; }
.count { padding: 0 4px; font-size: 16px; }
.note { margin: 0; padding: 0 4px; font-size: 14px; color: #6B7570; }
h2.group { margin: 6px 0 0; display: flex; align-items: baseline; gap: 8px; font-size: 22px; font-weight: 700; line-height: 1.4; }
h2.group span { font-size: 16px; font-weight: 500; }
.item {
  display: flex; align-items: center; gap: 12px; padding: 16px; border: 2px solid #1C2421; border-radius: 22px;
  color: #1C2421; text-decoration: none;
}
.item span { flex: 1; font-size: 19px; font-weight: 700; line-height: 1.4; }
h2.title { margin: 0; font: 700 28px/1.4 'Noto Serif Thai', serif; }
.facts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 4px 0; }
.fact { display: flex; flex-direction: column; gap: 2px; }
.fact.divider { padding-right: 16px; border-right: 2px solid #1C2421; }
.fact + .fact { padding-left: 16px; }
.fact small { font-size: 15px; }
.fact strong { display: flex; align-items: center; gap: 8px; font: 700 22px 'Noto Serif Thai', serif; }
.dot { width: 16px; height: 16px; border-radius: 8px; }
.block { display: flex; flex-direction: column; gap: 6px; }
h3 { margin: 0; font: 700 21px/1.4 'Noto Serif Thai', serif; }
.block p { margin: 0; font-size: 17px; line-height: 1.6; }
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
