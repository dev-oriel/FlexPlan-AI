<template>
  <section id="process" class="mx-auto max-w-7xl px-4 py-16 lg:py-24">
    <div class="mb-16 grid grid-cols-1 lg:grid-cols-12 space-y-5">
      <div class="col-span-3">
        <span class="text-metadata text-brand block tracking-widest uppercase"
          >Methodology</span
        >
      </div>
      <div class="col-span-9 flex flex-col space-y-5">
        <span
          class="text-display lg:display-lg font-bold tracking-tight text-neutral-950"
        >
          How We Work
        </span>
        <p
          class="text-body lg:text-body-lg max-w-2xl leading-relaxed text-neutral-600"
        >
          A structured, transparent engagement model designed for technical
          teams that demand precision and accountability.
        </p>
      </div>
    </div>

    <div class="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
      <div
        v-for="(step, index) in steps"
        :key="index"
        class="group relative flex flex-col gap-8 p-8 transition-colors hover:bg-neutral-50 md:flex-row md:items-start md:p-12"
        :class="{ 'border-b border-neutral-100': index !== steps.length - 1 }"
      >
        <div
          class="flex items-center gap-6 md:w-1/4 md:flex-col md:items-start lg:w-1/5"
        >
          
          <div
            class="text-brand flex size-14 items-center justify-center rounded-xl border border-neutral-200 bg-white shadow-sm transition-transform group-hover:scale-110"
          >
            <svg
              v-html="step.svg"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="size-6"
            ></svg>
          </div>
        </div>

        <div class="flex-1 space-y-4">
          <h3 class="text-2xl font-bold text-neutral-950">{{ step.title }}</h3>
          <p class="max-w-2xl leading-relaxed text-neutral-600">
            {{ step.description }}
          </p>
        </div>

        <div
          class="flex flex-col border-t border-neutral-100 pt-6 md:w-1/4 md:border-t-0 md:pt-0 md:text-right"
        >
          <span
            class="text-metadata text-brand mb-1 block text-[10px] tracking-widest uppercase"
            >Typical Duration</span
          >
          <span class="font-bold text-neutral-950 tabular-nums">{{
            step.duration
          }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const steps = [
  {
    title: "Discovery & Scoping",
    description:
      "We conduct a rigorous technical audit of your existing infrastructure, map integration touchpoints, and define a precise scope — eliminating ambiguity before a line of code is written.",
    duration: "1–2 weeks",
    // Search Icon Path
    svg: '<circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line>',
  },
  {
    title: "Architecture Design",
    description:
      "Our engineers produce detailed system diagrams, API contracts, and data models. Every architectural decision is documented with rationale — so your team owns it long after we’re done.",
    duration: "1–3 weeks",
    // Layers Icon Path
    svg: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
  },
  {
    title: "Engineering & Build",
    description:
      "We build in focused sprints with weekly demos and async updates. Code is peer-reviewed, tested at unit and integration levels, and deployed via CI/CD from the very first day.",
    duration: "4–16 weeks",
    // Code Icon Path
    svg: '<polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline>',
  },
  {
    title: "Launch & Handoff",
    description:
      "We handle production deployments, write exhaustive technical documentation, and conduct structured knowledge-transfer sessions — ensuring your team is fully equipped to operate and extend the system.",
    duration: "1–2 weeks",
    // Rocket Icon Path
    svg: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>',
  },
];
</script>
