<script setup>
import { ref, computed } from 'vue'
import FilmCard from './FilmCard.vue'

const props = defineProps({
  films: {
    type: Array,
    required: true,
  },
})

const recherche = ref('')

// Garde les films dont le titre ou le titre original contient la recherche, sans tenir compte des majuscules / minuscules.
const filmsFiltres = computed(() => {
  const texte = recherche.value.trim().toLowerCase()

  if (texte === '') {
    return props.films
  }

  return props.films.filter((film) => {
    const titre = film.titre.toLowerCase()
    const titreOriginal = (film.titreOriginal ?? '').toLowerCase()
    return titre.includes(texte) || titreOriginal.includes(texte)
  })
})
</script>

<template>
  <div class="filter">
    <input
      v-model="recherche"
      type="search"
      placeholder="Rechercher un film…"
      aria-label="Rechercher un film par son titre"
    />
  </div>

  <p v-if="films.length === 0" class="empty-state">Aucun film à l'affiche pour le moment.</p>

  <p v-else-if="filmsFiltres.length === 0" class="empty-state">
    Aucun film ne correspond à « {{ recherche }} ».
  </p>

  <ul v-else class="film-list">
    <li v-for="film in filmsFiltres" :key="film.id">
      <RouterLink :to="{ name: 'film-description', params: { id: film.id } }" class="lien-film">
        <FilmCard :film="film" />
      </RouterLink>
    </li>
  </ul>
</template>

<style scoped>
/* Le lien prend toute la hauteur de la case pour que les cartes restent alignées */
.lien-film {
  display: block;
  height: 100%;
}
</style>
