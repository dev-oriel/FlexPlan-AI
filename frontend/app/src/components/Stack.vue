<template>
  <section class="mx-auto max-w-7xl px-4 py-16 lg:py-24">
    <div class="mb-16 grid grid-cols-12">
      <div class="col-span-12 lg:col-span-3">
        <span
          class="text-metadata text-brand mb-4 block tracking-widest uppercase lg:mb-0"
          >Technology Stack</span
        >
      </div>
      <div class="col-span-12 flex flex-col space-y-5 lg:col-span-9">
        <span
          class="text-4xl font-bold tracking-tight text-neutral-950 lg:text-5xl"
        >
          Tools We Trust
        </span>
        <p class="max-w-2xl text-lg leading-relaxed text-neutral-600">
          A curated set of battle-tested technologies — chosen for performance,
          developer ergonomics, and long-term maintainability.
        </p>
      </div>
    </div>

    <!-- Cards Section -->
    <div class="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div
        v-for="stack in techStacks"
        :key="stack.category"
        class="flex flex-col rounded-2xl border border-neutral-200 bg-neutral-50 p-8 lg:p-10 space-y-10"
      >
        <div class="">
          <h3 class="text-body lg:text-body-lg text-neutral-950">
            {{ stack.category }}
          </h3>
        </div>

        <div class="grid grid-cols-4 gap-6 ">
          <div
            v-for="tool in stack.tools"
            :key="tool.name"
            class="group relative mt-8 flex flex-col items-center justify-center"
          >
            <!-- Icon Container -->
            <div
              class="mb-1 text-3xl text-neutral-400 transition-all duration-300 group-hover:scale-110 "
            >
              <Icon :icon="tool.icon" />
            </div>

            <!-- Tooltip/Label (Optional) -->
            <span
              class="absolute -bottom-6 text-[10px] font-medium text-neutral-900 transition-all group-hover:scale-100"
            >
              {{ tool.name }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// Note: You will need to install iconify for vue: npm install --save-dev @iconify/vue
import { Icon } from "@iconify/vue";

const techStacks = [
  {
    category: "Frontend",
    tools: [
      { name: "Vue", icon: "logos:vue" },
      { name: "React", icon: "logos:react" },
      { name: "Angular", icon: "logos:angular-icon" },
      { name: "React Native", icon: "logos:react" },
      { name: "Javascript", icon: "logos:javascript" },
      { name: "Typescript", icon: "logos:typescript-icon" },
      { name: "Tailwind", icon: "logos:tailwindcss-icon" },
      { name: "Next", icon: "logos:nextjs-icon" },
      { name: "Nuxt", icon: "logos:nuxt-icon" },
      { name: "Expo", icon: "logos:expo-icon" },
    ],
  },
  {
    category: "Backend",
    tools: [
      { name: "Nest", icon: "logos:nestjs" },
      { name: "Laravel", icon: "logos:laravel" },
      { name: "Node", icon: "logos:nodejs-icon" },
      { name: "Bun", icon: "logos:bun" },
      { name: "Postgres", icon: "logos:postgresql" },
      { name: "Supabase", icon: "logos:supabase-icon" },
      { name: "Firebase", icon: "logos:firebase" },
      { name: "MongoDB", icon: "logos:mongodb-icon" },
      { name: "MySQL", icon: "logos:mysql-icon" },
      { name: "Express", icon: "skill-icons:expressjs-light" },
      { name: "Django", icon: "logos:django-icon" },
    ],
  },
  {
    category: "DevOps & Tools",
    tools: [
      { name: "GitHub Actions", icon: "logos:github-actions" },
      { name: "GitHub", icon: "logos:github-icon" },
      { name: "Jira", icon: "logos:jira" },
      { name: "Postman", icon: "logos:postman-icon" },
      { name: "Docker", icon: "logos:docker-icon" },
      { name: "Vercel", icon: "logos:vercel-icon" },
      { name: "Google Cloud", icon: "logos:google-cloud" },
      { name: "Daraja", icon: "mdi:api" }, // Generic API icon for Daraja
    //   { name: "Google Workspace", icon: "logos:google-workspace" },
    //   { name: "Cloudflare", icon: "logos:cloudflare" },
    ],
  },
];
</script>

<style scoped>
/* Ensure icons are neutral by default and colored on hover */
.grayscale {
  filter: grayscale(100%);
  opacity: 0.6;
}
.group:hover .grayscale {
  filter: grayscale(0%);
  opacity: 1;
}
</style>
