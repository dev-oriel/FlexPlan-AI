<!-- components/ApplicationForm.vue -->
<template>
  <div
    class="mt-8 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm"
  >
    <!-- Header -->
    <div
      class="flex items-center justify-between border-b border-neutral-100 px-8 py-6 lg:px-12"
    >
      <div>
        <span
          class="text-[10px] font-bold tracking-widest text-neutral-400 uppercase"
          >Application</span
        >
        <h2 class="text-lg font-bold text-neutral-900">{{ jobTitle }}</h2>
      </div>
      <button
        @click="$emit('close')"
        class="rounded-lg border border-neutral-200 p-2 text-neutral-400 transition-colors hover:bg-neutral-50 hover:text-neutral-900"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Form State -->
    <div v-if="!submitted" class="p-8 lg:p-12">
      <form @submit.prevent="handleSubmit" class="space-y-8">
        <div class="grid gap-6 md:grid-cols-2">
          <!-- Full Name -->
          <div class="space-y-2">
            <label
              class="text-[10px] font-bold tracking-widest text-neutral-400 uppercase"
              >Full Name *</label
            >
            <input
              v-model="form.name"
              type="text"
              required
              placeholder="Immanuel Kimani"
              class="w-full rounded-xl border border-neutral-200 px-4 py-3 text-neutral-900 transition-colors outline-none focus:border-neutral-900"
            />
          </div>
          <!-- Email -->
          <div class="space-y-2">
            <label
              class="text-[10px] font-bold tracking-widest text-neutral-400 uppercase"
              >Email Address *</label
            >
            <input
              v-model="form.email"
              type="email"
              required
              placeholder="immanuel@email.com"
              class="w-full rounded-xl border border-neutral-200 px-4 py-3 text-neutral-900 transition-colors outline-none focus:border-neutral-900"
            />
          </div>
          <!-- Portfolio -->
          <div class="space-y-2">
            <label
              class="text-[10px] font-bold tracking-widest text-neutral-400 uppercase"
              >Portfolio / GitHub</label
            >
            <input
              v-model="form.portfolio"
              type="url"
              placeholder="https://github.com/yourhandle"
              class="w-full rounded-xl border border-neutral-200 px-4 py-3 text-neutral-900 transition-colors outline-none focus:border-neutral-900"
            />
          </div>
          <!-- LinkedIn -->
          <div class="space-y-2">
            <label
              class="text-[10px] font-bold tracking-widest text-neutral-400 uppercase"
              >LinkedIn Profile</label
            >
            <input
              v-model="form.linkedin"
              type="url"
              placeholder="https://linkedin.com/in/yourname"
              class="w-full rounded-xl border border-neutral-200 px-4 py-3 text-neutral-900 transition-colors outline-none focus:border-neutral-900"
            />
          </div>
        </div>

        <!-- Why Us -->
        <div class="space-y-2">
          <label
            class="text-[10px] font-bold tracking-widest text-neutral-400 uppercase"
            >Why Bespoke Digital x? Tell us about your background *</label
          >
          <textarea
            v-model="form.message"
            required
            rows="5"
            placeholder="Share a bit about your experience, the kind of systems youve built and why you are drawn to working at Bespoke digitalx. Be direct we value specifics over generalities"
            class="w-full resize-none rounded-xl border border-neutral-200 px-4 py-3 text-neutral-900 transition-colors outline-none focus:border-neutral-900"
          ></textarea>
        </div>

        <!-- Footer -->
        <div
          class="flex flex-col items-center justify-between gap-4 border-t border-neutral-100 pt-8 md:flex-row"
        >
          <p class="text-xs text-neutral-400">
            We respond to all applications within 5 business days.
          </p>
          <button
            type="submit"
            class="flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-950 px-8 py-3.5 text-sm font-bold text-white transition-all hover:bg-neutral-800 md:w-auto"
          >
            Submit Application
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
              <path d="M5 12h14m-7-7 7 7-7 7" />
            </svg>
          </button>
        </div>
      </form>
    </div>

    <!-- Success State -->
    <div
      v-else
      class="flex flex-col items-center justify-center px-8 py-20 text-center lg:px-12"
    >
      <div
        class="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-neutral-950 text-white"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </div>
      <h3 class="mb-4 text-2xl font-bold text-neutral-900">
        Application Received
      </h3>
      <p class="max-w-md leading-relaxed text-neutral-500">
        Thank you,
        <span class="font-bold text-neutral-900">{{ form.name }}</span
        >. We've received your application and will be in touch at
        <span class="font-bold text-neutral-900">{{ form.email }}</span> within
        5 business days if there's a match.
      </p>
      <button
        @click="$emit('close')"
        class="mt-10 rounded-xl border border-neutral-200 px-8 py-3 text-sm font-bold text-neutral-900 transition-colors hover:bg-neutral-50"
      >
        View Other Roles
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";

const props = defineProps({
  jobId: String,
  jobTitle: String,
});

const emit = defineEmits(["close", "submit"]);

const submitted = ref(false);

const form = reactive({
  name: "",
  email: "",
  portfolio: "",
  linkedin: "",
  message: "",
});

const handleSubmit = () => {
  // Emit the data to the parent (for email/API handling)
  emit("submit", {
    jobId: props.jobId,
    jobTitle: props.jobTitle,
    ...form,
  });

  // Show success state
  submitted.value = true;
};
</script>
