import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/account-types',
      name: 'account-types',
      component: () => import('@/views/AccountTypesView.vue'),
    },
  ],
})

export default router
