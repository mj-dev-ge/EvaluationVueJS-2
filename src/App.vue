<script setup>
import CinemaHeader from './components/CinemaHeader.vue'
import FilmList from './components/FilmList.vue'
import { films } from './assets/arena-lapraille.js'
</script>

<template>
  <CinemaHeader />

  <main class="container page">
    <h2 class="titre-page">À l'affiche</h2>
    <FilmList :films="films" />
  </main>
</template>

<style scoped>
.titre-page {
  margin-bottom: 1.5rem;
}
</style>
