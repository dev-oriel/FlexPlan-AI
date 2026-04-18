<template>
  <section id="career" class="mx-auto max-w-7xl px-4 py-16 lg:py-24">
    <!-- Header Section -->
    <div class="grid-cols-12 space-y-2 lg:grid">
      <div class="col-span-3">
        <span class="text-metadata text-brand block tracking-widest uppercase"
          >Careers</span
        >
      </div>
      <div class="col-span-9 flex flex-col space-y-5">
        <span class="text-h1 lg:text-h1-lg tracking-tight text-neutral-950">
          Join the Collective
        </span>
        <p
          class="text-body lg:text-body-lg max-w-2xl leading-relaxed text-neutral-600"
        >
          We hire builders — engineers who take ownership, write clean systems,
          and care deeply about craft. No corporate overhead. No bureaucracy.
          Just great work with great people.
        </p>
      </div>
    </div>

    <!-- General Application Box -->
    <div
      v-if="!selectedJob"
      class="my-8 flex flex-col items-center justify-between rounded-2xl border border-neutral-200 p-8 md:flex-row lg:p-10"
    >
      <div class="mb-6 space-y-2 md:mb-0">
        <h3 class="text-body lg:text-body-lg font-bold text-neutral-950">
          General application
        </h3>
        <p class="text-footnote lg:text-footnote-lg text-neutral-500">
          We always review strong general applications
        </p>
      </div>
      <!-- Changed from <a> to <button> -->
      <button
        @click="selectJob({ id: 'general', title: 'General Application' })"
        class="text-metadata flex items-center justify-center gap-x-2 rounded-xl border border-neutral-200 px-6 py-3 font-medium text-neutral-900 transition-all hover:bg-neutral-50"
      >
        General Application
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M7 17L17 7M17 7H7M17 7V17" />
        </svg>
      </button>
    </div>

    <div v-if="!selectedJob" class="py-5">
      <span
        class="text-metadata text-xs tracking-widest text-neutral-400 uppercase"
      >
        What is your niche
      </span>
    </div>

    <!-- Jobs Table / Form Container -->
    <div class="space-y-6">
      <!-- Show Job List if no job is selected -->
      <div
        v-if="!selectedJob"
        class="overflow-hidden rounded-2xl border border-neutral-200 bg-white"
      >
        <div
          v-for="(job, index) in jobs"
          :key="index"
          class="group relative flex flex-col justify-between gap-6 p-8 transition-colors hover:bg-neutral-50 lg:flex-row lg:p-12"
          :class="{ 'border-b border-neutral-100': index !== jobs.length - 1 }"
        >
          <div class="flex-1 space-y-3">
            <div class="flex items-center gap-3">
              <h3 class="text-body-lg font-bold text-neutral-950">
                {{ job.title }}
              </h3>
              <span
                class="rounded-md border border-neutral-200 px-2 py-0.5 text-[11px] font-medium text-brand"
              >
                {{ job.department }}
              </span>
            </div>

            <!-- Metadata Icons (Location, Salary etc - keep your existing code here) -->
            <!-- ... -->

            <p class="text-body max-w-3xl leading-relaxed text-neutral-500">
              {{ job.description }}
            </p>

            <!-- Tech Tags -->
            <div class="flex flex-wrap gap-2 pt-2">
              <span
                v-for="tag in job.tags"
                :key="tag"
                class="rounded border border-neutral-200 px-2 py-1 text-[11px] text-neutral-500"
              >
                {{ tag }}
              </span>
            </div>
          </div>

          <div class="flex items-start">
            <!-- CLICK HANDLER ADDED HERE -->
            <button
              @click="selectJob(job)"
              class="flex w-full items-center justify-center gap-2 rounded-lg bg-neutral-950 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800 lg:w-auto"
            >
              Apply Now
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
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
      </div>
      <!-- SHOW FORM WHEN JOB IS SELECTED -->
      <ApplicationForm
        v-if="selectedJob"
        :jobId="selectedJob.id"
        :jobTitle="selectedJob.title"
        @close="selectedJob = null"
        @submit="onApplicationSubmit"
      />
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";
import ApplicationForm from "./ApplicationForm.vue";

const selectedJob = ref(null);

const selectJob = (job) => {
  selectedJob.value = job;
  // Scroll to form position if needed
  setTimeout(() => {
    document.getElementById("careers").scrollIntoView({ behavior: "smooth" });
  }, 100);
};

const onApplicationSubmit = (data) => {
  console.log("Application Data to send:", data);
  // Here you would call your API or Email service
};

const jobs = [
  {
    title: "Senior Full-Stack Engineer",
    department: "Engineering",
    location: "Remote (US/EU)",
    type: "Full-time",
    salary: "$160k – $220k",
    description:
      "Own end-to-end feature development across client projects. You'll architect and ship full-stack systems with a high degree of autonomy and minimal overhead.",
    tags: ["TypeScript", "React", "Node.js", "PostgreSQL"],
  },
  {
    title: "API Systems Architect",
    department: "Engineering",
    location: "Remote (Global)",
    type: "Full-time",
    salary: "$180k – $240k",
    description:
      "Design API gateways, microservice boundaries, and integration layers for enterprise clients. A systems-thinker role for engineers who obsess over correctness.",
    tags: ["Golang", "gRPC", "Kubernetes", "GraphQL"],
  },
  {
    title: "Junior Product Manager",
    department: "Product",
    location: "Remote (Global)",
    type: "Full-time",
    salary: "$170k – $230k",
    description:
      "Build production AI systems — RAG pipelines, agent frameworks, and LLM integrations — that operate reliably at scale in real enterprise environments.",
    tags: ["Python", "LangChain", "RAG", "LLMs"],
  },
];
</script>
