import { createRouter, createWebHistory } from 'vue-router'
import CampIntro from '../views/CampIntro.vue'
import Admin from '../views/Admin.vue'

const routes = [
  {
    path: '/',
    name: 'CampIntro',
    component: CampIntro
  },
  {
    path: '/admin',
    name: 'Admin',
    component: Admin
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

