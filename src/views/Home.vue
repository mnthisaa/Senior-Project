<template>
<div style="max-width: 390px; min-height: 100vh; margin: 0 auto; box-sizing: border-box; background: #FFFFFF; font-family: 'Noto Sans Thai Looped', sans-serif; color: #1C2421; display: flex; flex-direction: column">
  <div style="background: #EAF5DA; flex-shrink: 0">
    <div style="height: 50px; display: flex; align-items: flex-end; justify-content: space-between; padding: 0 28px 6px 40px; box-sizing: border-box; font-size: 17px; font-weight: 700"><span>15:23</span><span style="display: flex; align-items: center; gap: 6px; font-size: 14px"><svg width="18" height="12" viewBox="0 0 18 12" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1" fill="#1C2421"></rect><rect x="5" y="5" width="3" height="7" rx="1" fill="#1C2421"></rect><rect x="10" y="2" width="3" height="10" rx="1" fill="#1C2421"></rect><rect x="15" y="0" width="3" height="12" rx="1" fill="#1C2421"></rect></svg>5G<span style="display: inline-flex; align-items: center; height: 14px; padding: 0 4px; border-radius: 4px; background: #1C2421; color: #FFF; font-size: 11px">61</span></span></div>
    <div style="height: 50px; display: flex; align-items: center; gap: 10px; padding: 0 16px; color: #7CB342">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7CB342" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"></path></svg>
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5z" fill="#5FA8E8"></path><path d="M8 12l3 3 5-6" stroke="#FFF" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"></path></svg>
      <span style="flex: 1; font-size: 19px; font-weight: 700">สารา-ยา</span>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7CB342" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4M11 8v3l2 1.5"></path></svg>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7CB342" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"></path></svg>
    </div>
  </div>
  <div style="flex: 1; display: flex; flex-direction: column; gap: 6px; padding: 16px 14px; background: #FFFFFF">
    <div style="display: flex; align-items: flex-start; gap: 8px">
      <span style="width: 38px; height: 38px; flex-shrink: 0; border-radius: 19px; background: #DDF0E6; overflow: hidden; display: flex; align-items: flex-end; justify-content: center"><svg width="38" height="38" viewBox="0 0 120 120" aria-hidden="true"></svg></span>
      <div style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 13px; color: rgb(107, 117, 112)">สารา-ยา</span>
        <span style="max-width: 250px; padding: 12px 14px; border-radius: 4px 18px 18px; background: rgb(242, 244, 240); font-size: 16px; line-height: 1.55">สารา-ยาช่วยดูแลเรื่องยาให้คุณ เลือกเมนูด้านล่างได้เลย</span>
      </div>
    </div>
  </div>
  <nav aria-label="เมนู" style="height: 300px; flex-shrink: 0; box-sizing: border-box; display: grid; grid-template-columns: repeat(3, 1fr); grid-template-rows: 150px 1fr; gap: 10px; padding: 12px; background: #DDF0E6">
    <RouterLink to="/interaction" style="grid-column: span 2; position: relative; overflow: hidden; display: flex; flex-direction: column; justify-content: center; gap: 4px; padding: 0 18px; border-radius: 22px; background: #F6F7F3; color: #1C2421">
      <span style="position: absolute; right: -40px; top: -40px; width: 140px; height: 140px; border-radius: 70px; background: #E8F3EC"></span>
      <span style="position: relative; display: inline-flex; align-self: flex-start; height: 24px; align-items: center; padding: 0 10px; border-radius: 12px; background: #0B5D4B; color: #FFFFFF; font-size: 13px; font-weight: 700">เมนูหลัก</span>
      <span style="position: relative; max-width: 210px; font-family: 'Noto Serif Thai', serif; font-size: 21px; font-weight: 700; line-height: 1.3">ตรวจสอบ<br>ปฏิกิริยาของยา</span>
      <span style="position: relative; font-size: 12px; color: #6B7570">ยากับยา / อาหาร / โรค</span>
      
    </RouterLink>
    <RouterLink to="/reminder" style="display: flex; flex-direction: column; justify-content: space-between; padding: 14px 12px 12px; border-radius: 22px; background: #F6F7F3; color: #1C2421">
      <span style="font-family: 'Noto Serif Thai', serif; font-size: 17px; font-weight: 700; line-height: 1.35">เตือน<br>กินยา</span>
      <span style="align-self: flex-end"><svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="28" cy="34" r="20" fill="#FFF" stroke="#1C2421" stroke-width="2.5"></circle><path d="M12 14l6-5M44 14l-6-5" stroke="#1C2421" stroke-width="2.5" stroke-linecap="round"></path><path d="M28 23v11l7 5" stroke="#1C2421" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"></path><g transform="rotate(-35 50 48)"><rect x="38" y="42" width="26" height="12" rx="6" fill="#FFF" stroke="#1C2421" stroke-width="2.5"></rect><path d="M51 42h7a6 6 0 0 1 0 12h-7z" fill="#7FD1AE" stroke="#1C2421" stroke-width="2.5"></path></g></svg></span>
    </RouterLink>
    <RouterLink to="/health" style="display: flex; flex-direction: column; justify-content: space-between; padding: 12px; border-radius: 20px; background: #F6F7F3; color: #1C2421">
      <span style="font-family: 'Noto Serif Thai', serif; font-size: 15px; font-weight: 700; line-height: 1.35">ข้อมูลสุขภาพ<br>ของฉัน</span>
      <span style="align-self: flex-end"><svg width="52" height="52" viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect x="12" y="10" width="34" height="44" rx="5" fill="#FFF" stroke="#1C2421" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"></rect><rect x="21" y="6" width="16" height="8" rx="2" fill="#DDF0E6" stroke="#1C2421" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"></rect>
<path d="M18 26h14M18 33h10M18 40h12" stroke="#1C2421" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"></path><path d="M46 52s-12-7-12-15a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 8-12 15-12 15z" fill="#F0606A" stroke="#1C2421" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"></path></svg></span>
    </RouterLink>
    <RouterLink to="/caregiver" style="display: flex; flex-direction: column; justify-content: space-between; padding: 12px; border-radius: 20px; background: #F6F7F3; color: #1C2421">
      <span style="font-family: 'Noto Serif Thai', serif; font-size: 15px; font-weight: 700; line-height: 1.35">ผู้ดูแล</span>
      <span style="align-self: flex-end"><svg width="52" height="52" viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="22" cy="20" r="8" fill="#E2EEFB" stroke="#1C2421" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"></circle><path d="M8 50c0-9 6-15 14-15s14 6 14 15z" fill="#E2EEFB" stroke="#1C2421" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"></path><circle cx="44" cy="24" r="7" fill="#FFEBCC" stroke="#1C2421" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"></circle><path d="M32 52c0-8 5-13 12-13s12 5 12 13z" fill="#FFEBCC" stroke="#1C2421" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"></path><path d="M44 12s-6-3.5-6-7.5a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 4-6 7.5-6 7.5z" fill="#F0606A" stroke="#1C2421" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"></path></svg></span>
    </RouterLink>
    <a href="#help" style="display: flex; flex-direction: column; justify-content: space-between; padding: 12px; border-radius: 20px; background: #F6F7F3; color: #1C2421">
      <span style="font-family: 'Noto Serif Thai', serif; font-size: 15px; font-weight: 700; line-height: 1.35">วิธีใช้งาน</span>
      <span style="align-self: flex-end"><svg width="52" height="52" viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M8 14a8 8 0 0 1 8-8h32a8 8 0 0 1 8 8v20a8 8 0 0 1-8 8H26l-10 9v-9h0a8 8 0 0 1-8-8z" fill="#FFEBCC" stroke="#1C2421" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"></path>
<path d="M27 19a5 5 0 1 1 7 4.6c-1.4.7-2 1.6-2 3" stroke="#1C2421" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" fill="none"></path><circle cx="32" cy="32" r="1.8" fill="#141414"></circle></svg></span>
    </a>
  </nav>
  <div style="height: 56px; flex-shrink: 0; display: flex; align-items: center; padding: 0 16px; background: #FFFFFF; border-top: 1px solid #E6E8E4">
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7CB342" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"></rect><path d="M7 9h.01M10 9h.01M13 9h.01M16 9h.01M7 12h.01M10 12h.01M13 12h.01M16 12h.01M9 15h6" stroke-linecap="round"></path></svg>
    <span style="flex: 1; text-align: center; margin-right: 26px; font-size: 16px; font-weight: 600; color: #7CB342">เมนู ▾</span>
  </div>
</div>
</template>

<style scoped>
a { color: #0B5D4B; text-decoration: none; }
button { font-family: inherit; cursor: pointer; }
</style>
