import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AccessView from '../views/AccessView.vue'
import FilmView from '../views/FilmView.vue'
import SelectionView from '../views/SelectionView.vue'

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
      path: '/films/:id',
      name: 'film-description',
      component: FilmView,
      // Le paramètre :id est passé en prop au composant FilmView
      props: true,
    },
    {
      path: '/selection',
      name: 'selection',
      component: SelectionView,
    },
    {
      // Toute URL inconnue renvoie vers l'accueil (toujours en dernier)
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})

export default router
