<template>
<div style="max-width: 390px; min-height: 100vh; margin: 0 auto; box-sizing: border-box; background: #F6F7F3; font-family: 'Noto Sans Thai Looped', sans-serif; color: #1C2421; display: flex; flex-direction: column; padding: 20px 20px 28px; gap: 22px">
  <RouterLink to="/" style="display: flex; align-items: center; gap: 12px; color: #1C2421; font-size: 18px; font-weight: 500">
    <span style="width: 48px; height: 48px; border: 2px solid #1C2421; border-radius: 24px; box-sizing: border-box; display: flex; align-items: center; justify-content: center">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1C2421" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg>
    </span>
    ตรวจยาตีกัน
  </RouterLink>
  <h1 style="margin: 0; font-family: 'Noto Serif Thai', serif; font-size: 32px; font-weight: 700; line-height: 1.4">อยากตรวจ<br>เรื่องไหน</h1>
  <div role="group" aria-label="เลือกหัวข้อที่จะตรวจ" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
    <RouterLink to="/interaction/drug-drug" style="flex-direction: column; gap: 8px; min-height: 196px; padding: 16px 10px; justify-content: center; text-align: center; display: flex; align-items: center; border-radius: 28px; color: #1c2421; border-color: #1c2421; border-style: solid; background-color: #ffffff; background-image: none; border-width: 1px">
      <svg width="92" height="92" viewBox="0 0 96 96" aria-hidden="true"><ellipse cx="48" cy="88" rx="32" ry="5" fill="#000" opacity="0.08"></ellipse><g transform="rotate(-35 34 50)"><rect x="10" y="38" width="48" height="24" rx="12" fill="#FFFFFF" stroke="#1C2421" stroke-width="3"></rect><path d="M34 38h12a12 12 0 0 1 0 24H34z" fill="#F2A64A" stroke="#1C2421" stroke-width="3"></path></g><g transform="rotate(35 62 50)"><rect x="38" y="38" width="48" height="24" rx="12" fill="#FFFFFF" stroke="#1C2421" stroke-width="3"></rect><path d="M62 38h12a12 12 0 0 1 0 24H62z" fill="#7FD1AE" stroke="#1C2421" stroke-width="3"></path></g></svg>
      <span style="font-family: 'Noto Serif Thai', serif; font-size: 22px; font-weight: 700; line-height: 1.4">ยากับยา</span><span style="font-size: 15px; color: #36413C">กินร่วมกันได้ไหม</span>
    </RouterLink>
    <RouterLink to="/interaction/food-drug" style="flex-direction: column; gap: 8px; min-height: 196px; padding: 16px 10px; justify-content: center; text-align: center; display: flex; align-items: center; border-radius: 28px; color: #1C2421; background-color: #ffffff; border-color: #1c2421; border-width: 1px; border-style: solid">
      <svg width="92" height="92" viewBox="0 0 96 96" aria-hidden="true"><ellipse cx="44" cy="88" rx="34" ry="5" fill="#000" opacity="0.08"></ellipse><path d="M30 26c0-6 5-6 5-12M42 26c0-6 5-6 5-12" stroke="#A04E0C" stroke-width="3" stroke-linecap="round" fill="none"></path><path d="M44 38c10-9 26-9 32 0z" fill="#FFFFFF"></path><path d="M8 52h64a32 32 0 0 1-64 0z" fill="#FFFFFF" stroke="#1C2421" stroke-width="3" stroke-linejoin="round"></path><path d="M14 52c4-12 48-12 52 0" fill="#FFF7E8" stroke="#1C2421" stroke-width="3"></path><rect x="70" y="40" width="20" height="44" rx="4" fill="#F2A64A" stroke="#1C2421" stroke-width="3"></rect><path d="M70 52h20" stroke="#1C2421" stroke-width="3"></path></svg>
      <span style="font-family: 'Noto Serif Thai', serif; font-size: 22px; font-weight: 700; line-height: 1.4">ยากับอาหาร</span><span style="font-size: 15px; color: #36413C">ที่ควรระวังเมื่อทานยานี้</span>
    </RouterLink>
    <RouterLink to="/interaction/disease-drug" style="grid-column: span 2; flex-direction: row; gap: 16px; min-height: 120px; padding: 14px 20px; justify-content: flex-start; text-align: left; display: flex; align-items: center; border-radius: 28px; color: #1C2421; background-color: #ffffff; border-color: #1c2421; border-width: 1px; border-style: solid">
      <svg width="88" height="88" viewBox="0 0 96 96" aria-hidden="true"><ellipse cx="48" cy="90" rx="30" ry="5" fill="#000" opacity="0.08"></ellipse><path d="M48 84S12 62 12 36a18 18 0 0 1 36-6 18 18 0 0 1 36 6c0 26-36 48-36 48z" fill="#E8697D" stroke="#1C2421" stroke-width="3" stroke-linejoin="round"></path><path d="M22 46h14l6-12 9 22 6-10h17" stroke="#FFFFFF" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg>
      <span style="display: flex; flex-direction: column; gap: 2px"><span style="font-family: &quot;Noto Serif Thai&quot;, serif; font-size: 22px; font-weight: 700; line-height: 1.4">ยากับโรค</span><span style="font-size: 15px; color: rgb(54, 65, 60)">โรคที่ต้องระวังเมื่อทานยานี้</span></span>
    </RouterLink>
  </div>
  <div style="flex: 1"></div>
  
</div>
</template>

<style scoped>
a { color: #0B5D4B; text-decoration: none; }
button { font-family: inherit; cursor: pointer; }
</style>
