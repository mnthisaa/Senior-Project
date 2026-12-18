<script setup>
// แถบเมนูล่างของแอปผู้ดูแล
defineProps({ active: String })
</script>

<template>
  <nav class="nav" aria-label="เมนูหลัก">
    <RouterLink to="/caregiver" :class="{ on: active === 'home' }">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7v9H4z" /><path d="M10 20v-5h4v5" /></svg>หน้าหลัก
    </RouterLink>
    <RouterLink to="/caregiver/person" :class="{ on: active === 'person' }">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><circle cx="17" cy="9" r="2.8" /><path d="M16 14a5 5 0 0 1 6 5" /></svg>ผู้ที่ดูแล
    </RouterLink>
    <RouterLink to="/caregiver/notifications" :class="{ on: active === 'notifications' }">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" /><path d="M10 20a2 2 0 0 0 4 0" /></svg>แจ้งเตือน
    </RouterLink>
    <a href="#" :class="{ on: active === 'account' }">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>บัญชี
    </a>
  </nav>
</template>

<style scoped>
.nav {
  position: fixed; left: 50%; transform: translateX(-50%); bottom: 0; width: 100%; max-width: 390px; height: 76px; box-sizing: border-box;
  padding: 8px 6px 14px; display: grid; grid-template-columns: repeat(4, 1fr); background: #FFFFFF; border-top: 1px solid #E6E8E4;
}
.nav a { display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 13px; font-weight: 500; color: #6B7570; text-decoration: none; }
.nav a:focus { outline: none; }
.nav a.on { color: #0B5D4B; font-weight: 700; }
</style>
