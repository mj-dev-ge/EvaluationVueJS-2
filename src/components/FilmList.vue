<script setup>
import FilmCard from './FilmCard.vue'

defineProps({
  films: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <p v-if="films.length === 0" class="empty-state">Aucun film à l'affiche pour le moment.</p>

  <ul v-else class="film-list">
    <li v-for="film in films" :key="film.id">
      <FilmCard :film="film" />
    </li>
  </ul>
</template>
