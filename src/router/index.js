import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AccessView from '../views/AccessView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'accueil',
      component: HomeView,
    },
    {
      path: '/access',
      name: 'access',
      component: AccessView,
    },
    {
      // Toute URL inconnue renvoie vers l'accueil
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

export default router
