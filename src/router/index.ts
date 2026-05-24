import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  // 路由模式
  history: createWebHistory(),
  // 路由规则
  routes: [
    {
      path: '/home',
      name: 'home',
      component: () => import('@/pages/home/index.vue')
    },
    {
      path: '/hospital',
      name: 'hospital',
      component: () => import('@/pages/hospital/index.vue')
    },
    {
      path: '/',
      redirect: '/home'  // 访问根路径时重定向到home
    }
  ]
})

export default router