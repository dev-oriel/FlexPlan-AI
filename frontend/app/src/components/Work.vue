<template>
  <section id="work" class="mx-auto max-w-7xl px-4 py-16 lg:py-24">
    <div class="mb-16 grid grid-cols-1 lg:grid-cols-12 space-y-5">
      <div class="col-span-3">
        <span class="text-metadata text-brand block uppercase tracking-widest"
          >Case Studies</span
        >
      </div>
      <div class="col-span-9 flex flex-col space-y-5">
        <span
          class="text-display lg:display-lg font-bold tracking-tight text-neutral-950"
        >
          Selected Work
        </span>
        <p
          class="text-body lg:text-body-lg max-w-2xl leading-relaxed text-neutral-600"
        >
          A selection of enterprise engagements — from greenfield architecture
          to complex systems integration at scale.
        </p>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-8 md:grid-cols-2">
      <div
        v-for="(project, index) in projects"
        :key="index"
        class="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white"
      >
        <div
          class="relative flex h-64 items-center justify-center border-b border-neutral-100 transition-colors duration-300"
          :class="[project.image ? 'bg-neutral-900' : 'bg-neutral-50']"
          :style="
            project.image
              ? {
                  backgroundImage: `url(${project.image})`,
                  backgroundSize: 'contain',
                  backgroundPosition: 'center',
                }
              : {
                  backgroundImage: `radial-gradient(${brandColor} 1px, transparent 1px)`,
                  backgroundSize: '24px 24px',
                }
          "
        >
          <div v-if="project.image" class="absolute inset-0 bg-neutral-950/60 transition-opacity group-hover:opacity-80"></div>

       
          <div class="absolute top-4 right-6 flex items-center gap-2">
            <span class="size-1.5 rounded-full bg-emerald-500"></span>
            <span
              class="text-[10px] font-bold uppercase tracking-tighter"
              :class="[project.image ? 'text-white' : 'text-neutral-900']"
              >Live</span
            >
          </div>

          <div
            class="relative z-10 text-center transition-transform duration-500 group-hover:scale-105"
          >
            <h3 
              class="text-2xl font-bold"
              :class="[project.image ? 'text-white' : 'text-neutral-950']"
            >
              {{ project.title }}
            </h3>
            <p
              class="text-metadata mt-1 text-xs uppercase tracking-widest"
              :class="[project.image ? 'text-neutral-100' : 'text-brand']"
            >
              {{ project.category }}
            </p>
          </div>

          <div
            class="absolute right-6 bottom-4 transition-colors"
            :class="[project.image ? 'text-neutral-400 group-hover:text-white' : 'text-neutral-300 group-hover:text-neutral-900']"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </div>
        </div>

        <div class="p-8">
          <div
            class="mb-6 grid grid-cols-3 border-b border-neutral-100 pb-6 text-[10px] uppercase tracking-widest"
          >
            <div class="flex flex-col gap-1">
              <span class="text-neutral-400">Client</span>
              <span class="text-brand font-bold">{{ project.client }}</span>
            </div>
            <div class="flex flex-col gap-1">
              <span class="text-neutral-400">Year</span>
              <span class="font-bold text-neutral-900">{{ project.year }}</span>
            </div>
            <div class="flex flex-col gap-1">
              <span class="text-neutral-400">Outcome</span>
              <span class="font-bold text-neutral-900">{{
                project.outcome
              }}</span>
            </div>
          </div>

          <p class="mb-8 text-sm leading-relaxed text-neutral-600">
            {{ project.description }}
          </p>

          <div class="flex flex-wrap gap-2">
            <span
              v-for="tag in project.tags"
              :key="tag"
              class="rounded-md border border-neutral-200 px-2.5 py-1 text-[10px] font-medium text-neutral-500 uppercase transition-colors hover:border-neutral-900 hover:text-neutral-900"
            >
              {{ tag }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <div
      class="mt-12 flex flex-col items-center justify-between gap-6 border-t border-neutral-100 pt-8 md:flex-row"
    >
      <span
        class="text-metadata text-xs uppercase tracking-widest text-neutral-400"
      >
        Showing 2 of 17+ Projects
      </span>
      <button
        class="flex items-center gap-2 rounded-xl border border-neutral-200 px-6 py-3 text-sm font-bold uppercase tracking-widest text-neutral-950 transition-all hover:bg-neutral-50"
      >
        View All Work
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M7 17L17 7M17 7H7M17 7V17" />
        </svg>
      </button>
    </div>
  </section>
</template>

<script setup>
const brandColor = '#d85f2c';

const projects = [
  // {
  //   title: "Fintech Dashboard UI",
  //   category: "Web Application",
  //   client: "QuantumForge",
  //   year: "2026",
  //   outcome: "-40% Latency",
  //   description:
  //     "A high-performance real-time data orchestration system unifying 12 disparate data sources into a single analytical layer for fintech operations.",
  //   tags: ["React", "Tailwind", "Node.js", "PostgreSQL"],
  // },
  // {
  //   title: "Luxury E-Commerce",
  //   category: "Headless Commerce",
  //   client: "Vertex",
  //   year: "2025",
  //   outcome: "+125% Conv.",
  //   description:
  //     "Decoupled storefront for a global luxury brand, engineered for lightning-fast load times and total creative freedom over the checkout flow.",
  //   tags: ["Next.js", "Shopify Plus", "Framer Motion", "Stripe"],
  // },
  // {
  //   title: "Global Logistics Portal",
  //   category: "Enterprise Software",
  //   client: "Lumina",
  //   year: "2025",
  //   outcome: "Zero Downtime",
  //   description:
  //     "Mission-critical supply chain management platform handling multi-country logistics with real-time inventory tracking and AWS edge deployment.",
  //   tags: ["Vue", "AWS", "gRPC", "Kubernetes"],
  // },
  {
    title: "AI Intake Automation",
    category: "Custom Tooling",
    client: "Nova.io",
    year: "2024",
    outcome: "40hr/wk Saved",
    description:
      "Enterprise-grade RAG pipeline and multi-agent system powering an automated intake process for legal and financial documentation.",
    tags: ["Python", "OpenAI API", "LangChain", "Supabase"],
  },
  {
    title: "Cheapskate",
    category: "Enterprise Website",
    client: "Cheapskate LTD",
    year: "2026",
    outcome: "+125% Conversion",
    description:
      "CHEAPSKATE Ltd connects world-class international producers with markets across United Kingdom and Europe.",
    tags: ["Vue", "vercel", "Tailwind", "Node.js"],
    image: "https://res.cloudinary.com/djutz3vit/image/upload/v1774611269/cheapskate_tlgilk.png",
  },
];
</script>