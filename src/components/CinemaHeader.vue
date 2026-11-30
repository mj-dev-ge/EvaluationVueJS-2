<template>
    <header>
        <h1>Bienvenue au cinéma {{ nomCinema }} - {{ titre }}</h1>
    </header>
</template>

<script setup>
import { ref } from 'vue';
const nomCinema = ref("La Praille");
const titre = ref("Maximilien Junod");
</script>