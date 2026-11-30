<script setup>
import { ref } from 'vue'
import { useSelectionStore } from '../stores/selection.js'

const selection = useSelectionStore()

const nomCinema = ref('La Praille')
const titre = ref('Maximilien Junod')
</script>

<template>
  <header class="cinema-header">
    <div class="container cinema-header__inner">
      <h1 class="cinema-header__title">
        Cinéma {{ nomCinema }} <span>{{ titre }}</span>
      </h1>

      <nav class="nav">
        <RouterLink :to="{ name: 'accueil' }">Accueil</RouterLink>
        <RouterLink :to="{ name: 'access' }">Accès au cinéma</RouterLink>
        <RouterLink :to="{ name: 'selection' }">Ma sélection ({{ selection.nombreFilms }})</RouterLink>
      </nav>
    </div>
  </header>
</template>
