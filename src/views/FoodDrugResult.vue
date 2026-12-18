<script setup>
// ยากับอาหาร: ผลค้นหา (รายการ)
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getFood, label, SEVERITY_ORDER } from '../lib/lookups'

const route = useRoute()
const router = useRouter()
const q = ref(route.query.drug || '')
const rows = ref([])
const sample = ref(false)
const loading = ref(true)

async function load() {
  loading.value = true
  const r = await getFood(route.query.drug || '')
  rows.value = r.rows; sample.value = r.sample; loading.value = false
}
watch(() => route.query.drug, load, { immediate: true })

const groups = computed(() => ['อาหาร', 'เครื่องดื่ม']
  .map(name => ({ name, items: rows.value.filter(x => x.category === name) }))
  .filter(g => g.items.length))

const go = () => q.value.trim() && router.replace({ query: { drug: q.value.trim() } })
const clear = () => router.push('/interaction/food-drug')
const detail = r => ({ path: '/interaction/food-drug/detail', query: { drug: route.query.drug, item: r.item } })
</script>

<template>
  <div class="page">
    <RouterLink to="/interaction" class="back"><span class="back-circle"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6" /></svg></span>ตรวจยาตีกัน</RouterLink>
    <h1>ยากับอาหาร</h1>
    <label class="search">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
      <input v-model="q" type="search" placeholder="พิมพ์ชื่อยาหรือยี่ห้อ" aria-label="ชื่อยาหรือยี่ห้อ" @keyup.enter="go" />
      <button v-if="q" class="clear" aria-label="ล้างคำค้น" @click.prevent="clear"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg></button>
    </label>
    <p v-if="loading" class="note">กำลังค้นหา...</p>
    <template v-else>
      <span class="count">อาหาร / เครื่องดื่มที่ควรระวัง ({{ rows.length }} รายการ)</span>
      <p v-if="sample" class="note">ข้อมูลตัวอย่าง (ยังไม่ได้เชื่อม Supabase)</p>
      <template v-for="g in groups" :key="g.name">
        <h2 class="group">{{ g.name }} <span>({{ g.items.length }} รายการ)</span></h2>
        <RouterLink v-for="r in g.items" :key="r.item" :to="detail(r)" class="item">
          <span>{{ label(r.item, r.item_en) }}</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6" /></svg>
        </RouterLink>
      </template>
    </template>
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
</style>
