<script setup>
import { computed } from 'vue'
import FilmDescription from '../components/FilmDescription.vue'
import { films } from '../assets/arena-lapraille.js'

// L'id vient de l'URL (/films/:id) grâce à `props: true` dans le router.
// C'est une chaîne de caractères : on la convertit en nombre pour comparer.
const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const film = computed(() => films.find((f) => f.id === Number(props.id)))
</script>

<template>
  <RouterLink :to="{ name: 'accueil' }" class="btn btn-outline retour">← Retour aux films</RouterLink>

  <FilmDescription v-if="film" :film="film" />

  <p v-else class="empty-state">Aucun film ne correspond à l'identifiant « {{ id }} ».</p>
</template>

<style scoped>
.retour {
  margin-bottom: 2rem;
}
</style>
