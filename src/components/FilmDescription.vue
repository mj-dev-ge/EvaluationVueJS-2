<script setup>
import { computed } from 'vue'
import { formatDuree } from '../utils/formatDuree.js'

const props = defineProps({
  film: {
    type: Object,
    required: true,
  },
})

const dureeFormatee = computed(() => formatDuree(props.film.duree))
</script>

<template>
  <article class="film-detail">
    <img class="film-detail__poster" :src="film.imageURL" :alt="`Affiche du film ${film.titre}`" />

    <div class="film-detail__content">
      <div>
        <h2>{{ film.titre }}</h2>
        <p v-if="film.titreOriginal" class="film-card__original">{{ film.titreOriginal }}</p>
      </div>

      <ul class="tags">
        <li class="tag tag--age">{{ film.ageLegal }}+</li>
        <li v-for="genre in film.genre" :key="genre" class="tag">{{ genre }}</li>
      </ul>

      <p class="film-card__meta">{{ dureeFormatee }} · {{ film.langue }}</p>

      <p class="film-detail__description">{{ film.description }}</p>

      <section>
        <h3 class="titre-section">Séances</h3>
        <ul class="seances">
          <li v-for="seance in film.seances" :key="`${seance.heure}-${seance.salle}`" class="seance">
            <span class="seance__heure">{{ seance.heure }}</span>
            <span class="seance__salle">Salle {{ seance.salle }}</span>
          </li>
        </ul>
      </section>
    </div>
  </article>
</template>

<style scoped>
.titre-section {
  margin-bottom: 0.6rem;
}
</style>
