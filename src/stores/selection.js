import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// Store de la sélection de films choisis par l'utilisateur
export const useSelectionStore = defineStore('selection', () => {
  // State : la liste des films sélectionnés
  const films = ref([])

  // Getters
  const nombreFilms = computed(() => films.value.length)

  function estSelectionne(id) {
    return films.value.some((film) => film.id === id)
  }

  // Actions
  function ajouterFilm(film) {
    // Un film ne peut figurer qu'une seule fois dans la sélection
    if (!estSelectionne(film.id)) {
      films.value.push(film)
    }
  }

  function retirerFilm(id) {
    films.value = films.value.filter((film) => film.id !== id)
  }

  return { films, nombreFilms, estSelectionne, ajouterFilm, retirerFilm }
})
