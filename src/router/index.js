import { createRouter, createWebHistory } from 'vue-router'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: () => import('../views/Home.vue') },                    // เมนูหลัก (LINE สารา-ยา)
    { path: '/interaction', component: () => import('../views/Interaction.vue') },  // ตรวจยาตีกัน
    { path: '/interaction/drug-drug', component: () => import('../views/DrugDrug.vue') },  // ยากับยา: ใส่ชื่อยา
    { path: '/interaction/drug-drug/result', component: () => import('../views/DrugDrugResult.vue') },  // ยากับยา: ผลการตรวจ
    { path: '/interaction/food-drug', component: () => import('../views/FoodDrug.vue') },  // ยากับอาหาร: ค้นหา
    { path: '/interaction/food-drug/result', component: () => import('../views/FoodDrugResult.vue') },  // ยากับอาหาร: ผลค้นหา
    { path: '/interaction/food-drug/detail', component: () => import('../views/FoodDrugDetail.vue') },  // ยากับอาหาร: รายละเอียด
    { path: '/interaction/disease-drug', component: () => import('../views/DiseaseDrug.vue') },  // ยากับโรค: ค้นหา
    { path: '/interaction/disease-drug/result', component: () => import('../views/DiseaseDrugResult.vue') },  // ยากับโรค: ผลค้นหา
    { path: '/interaction/disease-drug/detail', component: () => import('../views/DiseaseDrugDetail.vue') },  // ยากับโรค: รายละเอียด
    { path: '/reminder', component: () => import('../views/Reminder.vue') },        // ตั้งเตือนกินยา
    { path: '/reminder/setup', component: () => import('../views/ReminderSetup.vue') },  // ตั้งเตือนกินยา: ตั้งเวลา
    { path: '/health', component: () => import('../views/Health.vue') },            // ข้อมูลสุขภาพของฉัน
    { path: '/health/edit', component: () => import('../views/HealthEdit.vue') },  // ข้อมูลสุขภาพ: แก้ไขข้อมูล
    { path: '/caregiver', component: () => import('../views/CaregiverHome.vue') },  // ผู้ดูแล
    { path: '/caregiver/person', component: () => import('../views/CaregiverPerson.vue') },  // ผู้ดูแล: ผู้ที่ดูแล
    { path: '/caregiver/notifications', component: () => import('../views/CaregiverNotifications.vue') },  // ผู้ดูแล: แจ้งเตือน
    { path: '/caregiver/meds', component: () => import('../views/CaregiverMeds.vue') },  // ผู้ดูแล: จัดการยาและเวลา
    { path: '/caregiver/reminder-setup', component: () => import('../views/CaregiverReminderSetup.vue') },  // ผู้ดูแล: ตั้งเวลาแจ้งเตือน
    { path: '/caregiver/history', component: () => import('../views/CaregiverHistory.vue') },  // ผู้ดูแล: ประวัติการกินยา
    { path: '/caregiver/caregivers', component: () => import('../views/CaregiverCaregivers.vue') },  // ผู้ดูแล: จัดการผู้ดูแล
    { path: '/medinfo/:id', component: () => import('../views/MedInfo.vue') }       // ข้อมูลยา
  ]
})
