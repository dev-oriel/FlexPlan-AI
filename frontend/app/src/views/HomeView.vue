<template>
  <div class="px-2">
    <Hero id="hero" />
    <About id="about" />
    <Partners />
    <Services id="services" />
    <Work id="work" />
    <Process id="process" />
    <Stack />
    <Career id="career" />
    <RequestService id="contact" />
  </div>
</template>

<script setup>
import Hero from "@/components/Hero.vue";
import About from "@/components/About.vue";
import Partners from "@/components/Partners.vue";
import Services from "@/components/Services.vue";
import Work from "@/components/Work.vue";
import Process from "@/components/Process.vue";
import Stack from "@/components/Stack.vue";
import Career from "@/components/Career.vue";
import RequestService from "@/components/RequestService.vue";
</script>
