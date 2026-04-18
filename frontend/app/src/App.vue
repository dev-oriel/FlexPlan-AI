<template>
  <div class="min-h-screen bg-white">
    <Header />
    <div class="mt-20">
      <RouterView />
    </div>
    <Footer />
  </div>
</template>

<script setup>
import { RouterView } from "vue-router";
import Header from "./components/Header.vue";
import Footer from "./components/Footer.vue";

/**VARIABLES */

/**FUNCTIONS*/
</script>

<style>
/* 1. REMOVE 'scoped' so these rules apply to the whole website */

html {
  scroll-behavior: smooth;
  /* This creates a global "camera offset" for the whole page */
  scroll-padding-top: 50px; 
}

/* Ensure sections are blocks so they respect the scroll padding */
section {
  display: block;
}
</style>
