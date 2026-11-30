<script setup>
import FilmList from '../components/FilmList.vue'
import { films } from '../assets/arena-lapraille.js'
</script>

<template>
  <h2 class="titre-page">À l'affiche</h2>
  <FilmList :films="films" />
</template>

<style scoped>
.titre-page {
  margin-bottom: 1.5rem;
}
</style>
