<script setup>
import { useSelectionStore } from '../stores/selection.js'

const selection = useSelectionStore()
</script>

<template>
  <div v-if="selection.nombreFilms === 0" class="empty-state">
    <p>Votre sélection est vide pour le moment.</p>
    <RouterLink :to="{ name: 'accueil' }" class="btn btn-primary lien-accueil">
      Voir les films à l'affiche
    </RouterLink>
  </div>

  <ul v-else class="selection">
    <li v-for="film in selection.films" :key="film.id" class="selection__item">
      <img :src="film.imageURL" :alt="`Affiche du film ${film.titre}`" />

      <RouterLink
        :to="{ name: 'film-description', params: { id: film.id } }"
        class="selection__item-title"
      >
        {{ film.titre }}
      </RouterLink>

      <button type="button" class="btn btn-outline" @click="selection.retirerFilm(film.id)">
        Retirer
      </button>
    </li>
  </ul>
</template>

<style scoped>
.lien-accueil {
  margin-top: 1rem;
}
</style>
