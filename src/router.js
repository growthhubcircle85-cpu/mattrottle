import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue')
  },
  {
    path: '/roots',
    name: 'roots',
    component: () => import('@/views/RootsView.vue')
  },
  {
    path: '/life',
    name: 'life',
    component: () => import('@/views/LifeView.vue')
  },
  {
    path: '/future',
    name: 'future',
    component: () => import('@/views/FutureView.vue')
  },
  {
    path: '/family',
    name: 'family',
    component: () => import('@/views/FamilyView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router