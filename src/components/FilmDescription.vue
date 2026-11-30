<script setup>
import { computed } from 'vue'
import { formatDuree } from '../utils/formatDuree.js'
import { useSelectionStore } from '../stores/selection.js'

const props = defineProps({
  film: {
    type: Object,
    required: true,
  },
})

const selection = useSelectionStore()

const dureeFormatee = computed(() => formatDuree(props.film.duree))
const estSelectionne = computed(() => selection.estSelectionne(props.film.id))

function basculerSelection() {
  if (estSelectionne.value) {
    selection.retirerFilm(props.film.id)
  } else {
    selection.ajouterFilm(props.film)
  }
}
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

      <button
        type="button"
        class="btn bouton-selection"
        :class="estSelectionne ? 'btn-outline' : 'btn-primary'"
        @click="basculerSelection"
      >
        {{ estSelectionne ? 'Retirer de ma sélection' : 'Ajouter à ma sélection' }}
      </button>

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
/* Sans ça, le bouton prendrait toute la largeur de la colonne (flex) */
.bouton-selection {
  align-self: flex-start;
}

.titre-section {
  margin-bottom: 0.6rem;
}
</style>
