<template>
  <section id="hero" class="relative overflow-hidden bg-white">
    <!-- Background halftone texture (optional subtle detail) -->
    <div
      class="pointer-events-none absolute inset-0 opacity-[0.03]"
      style="
        background-image: radial-gradient(#000 1px, transparent 1px);
        background-size: 20px 20px;
      "
    ></div>

    <div class="mx-auto max-w-7xl px-4 py-10">
      <div
        class="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-24"
      >
        <!-- Left Side: Messaging -->
        <div class="z-10 flex flex-col space-y-8">
          <span class="text-metadata text-[#D95D39] uppercase">
            Bespoke Digital / Engineering Collective
          </span>

          <h1
            class="text-5xl font-bold tracking-tight text-neutral-950 lg:text-7xl"
          >
            Built to Impress, Designed to Convert. <br />
            <div class="relative h-[1.2em] overflow-hidden">
              <Transition name="slide-up" mode="out-in">
                <span :key="currentIndex" class="text-[#D95D39]">
                  {{ slides[currentIndex].title }}
                </span>
              </Transition>
            </div>
          </h1>

          <p
            class="max-w-lg text-lg leading-relaxed text-neutral-600 lg:text-xl"
          >
            {{ slides[currentIndex].description }}
          </p>

          <div class="flex flex-wrap gap-4 pt-4">
            <button
              class="rounded-lg bg-neutral-950 px-8 py-4 text-sm font-bold tracking-widest text-white uppercase transition-all hover:bg-[#D95D39]"
              @click="navigate"
            >
              Get a Quote
            </button>
            <button
              class="flex items-center gap-2 rounded-lg border border-neutral-200 px-8 py-4 text-sm font-bold tracking-widest text-neutral-950 uppercase transition-all hover:bg-neutral-50"
              @click="navigateToServices"
            >
              View Our Work
            </button>
          </div>
        </div>

        <!-- Right Side: The Halftone Impressions -->
        <div
          class="relative lg:flex hidden min-h-100 items-center justify-center lg:min-h-150"
        >
          <!-- Decorative Background Shape (Matching the Orange in your SVGs) -->
          <div class="absolute inset-0 flex items-center justify-center">
            <div
              class="size-75 rounded-full bg-[#D95D39]/5 blur-3xl lg:size-112.5"
            ></div>
          </div>

          <Transition name="image-fade" mode="out-in">
            <div :key="currentIndex" class="relative z-10 w-full max-w-125">
              <!-- Image Impression -->
              <img
                :src="slides[currentIndex].image"
                :alt="slides[currentIndex].title"
                class="h-auto w-full object-contain drop-shadow-2xl"
              />
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from "vue";

/**
 * PATH NOTE:
 * Change the 'image' paths below to match your actual asset folder structure.
 * e.g., '/assets/founders.svg' or '@/assets/hero/brands.svg'
 */
const slides = [
  {
    title: "Trusted",
    description:
      "We design and build bespoke websites that don’t just look exceptional - they generate leads, drive sales and give your business a measurable edge.",
    image:
      "https://res.cloudinary.com/drrbbatfp/image/upload/v1773880760/startups_amkhfb.png", // Replace with your file name
    color: "#D95D39",
  },
  {
    title: "Custom",
    description:
      "We don’t use templates. Every website is built from scratch, tailored to your business, your audience and your goals.",
    image:
      "https://res.cloudinary.com/drrbbatfp/image/upload/v1773880759/digitization_mw3v7z.png", // Replace with your file name
    color: "#D95D39",
  },
  {
    title: "Fast turnaround",
    description:
      "Modernize legacy systems and bridge the gap between old-world reliability and new-world speed with our technical advisory.",
    image:
      "https://res.cloudinary.com/drrbbatfp/image/upload/v1773880760/partnerships_qg0xim.png", // Replace with your file name (Typewriter to PC)
    color: "#D95D39",
  },
];

const currentIndex = ref(0);

onMounted(() => {
  setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % slides.length;
  }, 7500); // Slightly longer to let the user appreciate the art
});

const navigate = () => {
  window.location.href = "#contact";
};
const navigateToServices = () => {
  window.location.href = "#services";
};
</script>

<style scoped>
/* Text Slide Animation */
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
}
.slide-up-enter-from {
  transform: translateY(100%);
  opacity: 0;
}
.slide-up-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}

/* Image Swap Animation */
.image-fade-enter-active,
.image-fade-leave-active {
  transition: all 0.8s ease;
}
.image-fade-enter-from {
  opacity: 0;
  transform: scale(0.9) rotate(-2deg);
}
.image-fade-leave-to {
  opacity: 0;
  transform: scale(1.1) rotate(2deg);
}

/* Specific accent color for the brand */
.text-brand {
  color: #d95d39;
}
</style>
