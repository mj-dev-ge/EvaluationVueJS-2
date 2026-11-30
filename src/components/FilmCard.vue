<script setup>
import { computed } from 'vue'

const props = defineProps({
  film: {
    type: Object,
    required: true,
  },
})

// 94 minutes -> "1h34"
const dureeFormatee = computed(() => {
  const heures = Math.floor(props.film.duree / 60)
  const minutes = String(props.film.duree % 60).padStart(2, '0')
  return `${heures}h${minutes}`
})
</script>

<template>
  <article class="film-card">
    <img class="film-card__poster" :src="film.imageURL" :alt="`Affiche du film ${film.titre}`" />

    <div class="film-card__body">
      <h3 class="film-card__title">{{ film.titre }}</h3>
      <p v-if="film.titreOriginal" class="film-card__original">{{ film.titreOriginal }}</p>
      <p class="film-card__meta">{{ dureeFormatee }}</p>

      <ul class="tags">
        <li v-for="genre in film.genre" :key="genre" class="tag">{{ genre }}</li>
      </ul>
    </div>
  </article>
</template>
