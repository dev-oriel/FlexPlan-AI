<template>
  <section id="services" class="mx-auto max-w-7xl px-4 py-16 lg:py-24">
    <div class="mb-16 grid grid-cols-1 lg:grid-cols-12 space-y-5">
      <div class="col-span-3">
        <span
          class="text-metadata text-brand block tracking-widest uppercase"
          >Capabilities</span
        >
      </div>
      <div class="col-span-9 flex flex-col space-y-5">
        <span
          class="text-display lg:display-lg font-bold tracking-tight text-neutral-950"
        >
          What We Build
      </span>
        <p class="max-w-2xl text-body lg:text-body-lg leading-relaxed text-neutral-600">
          Two core engineering disciplines, each delivering production-ready
          systems that integrate cleanly with your existing infrastructure.
        </p>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <div
        class="flex flex-col rounded-2xl border border-neutral-200 bg-white p-8 lg:p-12"
      >
        <div class="mb-12 flex items-start justify-between">
          <div
            class="bg-brand flex size-12 items-center justify-center rounded-xl text-white"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          </div>
          <span class="text-brand text-sm font-medium tabular-nums">01</span>
        </div>

        <div class="mb-8">
          <span
            class="text-metadata mb-2 block tracking-widest text-neutral-500 uppercase"
            >Production Systems</span
          >
          <h3 class="text-3xl font-bold text-neutral-950">
            Technical Engineering
          </h3>
        </div>

        <p class="mb-10 leading-relaxed text-neutral-600">
          High-performing, scalable assets engineered with a performance-first
          mindset. We build the digital infrastructure that powers your revenue.
        </p>

        <ul class="mb-12 space-y-4 border-t border-neutral-100 pt-8">
          <li
            v-for="item in technicalServices"
            :key="item.title"
            class="flex flex-col gap-1"
          >
            <span class="font-bold text-neutral-900">{{ item.title }}</span>
            <span class="text-sm text-neutral-500">{{ item.desc }}</span>
          </li>
        </ul>

        <button
          class="mt-auto flex items-center justify-between border-t border-neutral-100 pt-6 text-sm font-bold tracking-widest text-neutral-950 uppercase transition-opacity hover:opacity-70"
        >
          Explore Technical Stack
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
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

      <div
        class="flex flex-col rounded-2xl border border-neutral-200 bg-neutral-50 p-8 lg:p-12"
      >
        <div class="mb-12 flex items-start justify-between">
          <div
            class="text-brand flex size-12 items-center justify-center rounded-xl border border-neutral-200 bg-white"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </div>
          <span class="text-brand text-sm font-medium tabular-nums">02</span>
        </div>

        <div class="mb-8">
          <span
            class="text-metadata mb-2 block tracking-widest text-neutral-500 uppercase"
            >Strategic Advisory</span
          >
          <h3 class="text-3xl font-bold text-neutral-950">
            Consulting Services
          </h3>
        </div>

        <p class="mb-10 leading-relaxed text-neutral-600">
          Level up your internal teams and navigate complex digital
          transformations with embedded engineering leadership.
        </p>

        <ul class="mb-12 space-y-4 border-t border-neutral-200 pt-8">
          <li
            v-for="item in consultingServices"
            :key="item.title"
            class="flex flex-col gap-1"
          >
            <span class="font-bold text-neutral-900">{{ item.title }}</span>
            <span class="text-sm text-neutral-500">{{ item.desc }}</span>
          </li>
        </ul>

        <button
          class="mt-auto flex items-center justify-between border-t border-neutral-200 pt-6 text-sm font-bold tracking-widest text-neutral-950 uppercase transition-opacity hover:opacity-70"
        >
          View Advisory Process
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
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
    </div>
  </section>
</template>

<script setup>
const technicalServices = [
  { title: "Web Development", desc: "High-performing and scalable websites." },
  {
    title: "Custom Web Applications",
    desc: "Tailored solutions for specific business needs.",
  },
  {
    title: "UI/UX Design",
    desc: "From idea to interface: design that makes sense.",
  },
  {
    title: "Mobile Applications",
    desc: "Engaging native experiences for iOS and Android.",
  },
];

const consultingServices = [
  {
    title: "Team Augmentation",
    desc: "Expert full-stack developers embedded in your team.",
  },
  {
    title: "Codebase Upgrades",
    desc: "Technical debt reduction and health plans.",
  },
  {
    title: "Engineering Leadership",
    desc: "Culture of excellence and empathy for your devs.",
  },
  {
    title: "AI & Digital Transformation",
    desc: "End-to-end digital foundation and setup.",
  },
];
</script>
