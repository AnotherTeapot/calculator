import { createRouter, createWebHistory } from 'vue-router'
import Calculator from '@/components/Calculator.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'calculator',
      component: Calculator,
    },
  ],
})

export default router
