<template>
  <section id="contact" class="mx-auto max-w-7xl px-4 py-16 lg:py-24">
    <div class="mb-12 grid-cols-12 space-y-2 lg:grid">
      <div class="col-span-3">
        <span class="text-metadata text-brand block tracking-widest uppercase">
          Engagement
        </span>
      </div>
      <div class="col-span-9 flex flex-col space-y-5">
        <h1 class="text-h1 lg:text-h1-lg font-bold tracking-tight text-neutral-950">
          Ready to Build Something That Works?
        </h1>
        <p class="text-body lg:text-body-lg max-w-xl leading-relaxed text-neutral-600">
          Let’s create a website that actually grows your business. Tell us about your goals, 
          and we'll provide a fixed-price quote or an outcome-based offer.
        </p>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 lg:gap-12">
      <aside class="col-span-3 mb-12 space-y-12 lg:mb-0">
        <nav class="flex flex-col space-y-8">
          <div v-for="(step, index) in steps" :key="index" class="flex items-center gap-4">
            <div class="relative flex h-6 w-6 items-center justify-center">
              <div v-if="currentStep > index" class="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-950 text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div v-else-if="currentStep === index" class="flex h-6 w-6 items-center justify-center rounded-full border-2 border-neutral-950">
                <div class="h-2 w-2 rounded-full bg-neutral-950"></div>
              </div>
              <div v-else class="h-6 w-6 rounded-full border-2 border-neutral-200"></div>
            </div>
            <span :class="['text-sm font-medium transition-colors', currentStep >= index ? 'text-neutral-950' : 'text-neutral-400']">
              {{ step }}
            </span>
          </div>
        </nav>

        <div class="hidden space-y-8 border-t border-neutral-100 pt-8 lg:block">
          <div>
            <span class="text-metadata mb-2 block text-neutral-400 uppercase">Response Time</span>
            <p class="text-footnote text-neutral-950">Within 1 business day</p>
          </div>
          <div>
            <span class="text-metadata mb-2 block text-[10px] text-neutral-400 uppercase">Direct Contact</span>
            <p class="text-footnote-lg text-neutral-950">hello@bespokedigitalx.dev</p>
          </div>
          <div>
            <span class="text-metadata mb-2 block text-[10px] text-neutral-400 uppercase">Membership Promo</span>
            <p class="text-footnote text-neutral-950">7.5% Affiliate Credit Enabled</p>
          </div>
        </div>
      </aside>

      <main class="col-span-9">
        <div class="relative min-h-125 overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm transition-all">
          <div class="bg-brand absolute top-0 left-0 h-1 transition-all duration-500" :style="{ width: `${((currentStep + 1) / steps.length) * 100}%` }"></div>

          <div class="p-8 lg:p-16">
            <div v-if="currentStep === 0" class="space-y-10">
              <header>
                <span class="text-metadata text-brand mb-2 block">STEP 01 / 03</span>
                <h2 class="text-2xl font-bold text-neutral-950">What are we building?</h2>
              </header>

              <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <button v-for="type in projectTypes" :key="type.title" @click="formData.projectType = type.title"
                  :class="['group relative flex flex-col items-start rounded-2xl border p-6 text-left transition-all', formData.projectType === type.title ? 'border-brand ring-brand ring-1' : 'border-neutral-100 hover:border-neutral-300']">
                  <span class="mb-2 font-bold text-neutral-950">{{ type.title }}</span>
                  <span class="text-xs leading-relaxed text-neutral-500">{{ type.desc }}</span>
                  <div v-if="formData.projectType === type.title" class="text-brand absolute top-4 right-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                </button>
              </div>
            </div>

            <div v-if="currentStep === 1" class="space-y-10">
              <header>
                <span class="text-metadata text-brand mb-2 block">STEP 02 / 03</span>
                <h2 class="text-2xl font-bold text-neutral-950">Project Goals & Budget</h2>
              </header>

              <div class="space-y-8">
                <div>
                  <label class="text-metadata mb-4 block text-sm text-neutral-900">Estimated Project Value</label>
                  <div class="flex flex-wrap gap-3">
                    <button v-for="b in budgets" :key="b" @click="formData.budget = b"
                      :class="['rounded-xl border px-5 py-2.5 text-sm font-medium transition-all', formData.budget === b ? 'border-brand bg-brand text-white' : 'border-neutral-200 text-neutral-600 hover:border-neutral-400']">
                      {{ b }}
                    </button>
                  </div>
                </div>

                <div>
                  <label class="text-metadata mb-4 block text-sm text-neutral-900">Primary Goal</label>
                  <div class="flex flex-wrap gap-3">
                    <button v-for="g in goals" :key="g" @click="formData.goal = g"
                      :class="['rounded-xl border px-5 py-2.5 text-sm font-medium transition-all', formData.goal === g ? 'border-brand bg-brand text-white' : 'border-neutral-200 text-neutral-600 hover:border-neutral-400']">
                      {{ g }}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div v-if="currentStep === 2" class="space-y-10">
              <header>
                <span class="text-metadata text-brand mb-2 block">STEP 03 / 03</span>
                <h2 class="text-2xl font-bold text-neutral-950">Final Details</h2>
              </header>

              <div class="grid gap-6 md:grid-cols-2">
                <div class="space-y-2">
                  <label class="text-metadata text-[10px] text-neutral-400 uppercase">Full Name *</label>
                  <input v-model="formData.name" type="text" placeholder="Alex Johnson" class="w-full rounded-xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950" />
                </div>
                <div class="space-y-2">
                  <label class="text-metadata text-[10px] text-neutral-400 uppercase">Promo Code (Optional)</label>
                  <input v-model="formData.promo" type="text" placeholder="MEMBER-CODE" class="w-full rounded-xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950" />
                </div>
                <div class="col-span-2 space-y-2">
                  <label class="text-metadata text-[10px] text-neutral-400 uppercase">Email Address *</label>
                  <input v-model="formData.email" type="email" placeholder="alex@company.com" class="w-full rounded-xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950" />
                </div>
                <div class="col-span-2 space-y-2">
                  <label class="text-metadata text-[10px] text-neutral-400 uppercase">What business outcome are you chasing? *</label>
                  <textarea v-model="formData.brief" rows="4" placeholder="e.g., I want to increase my monthly enquiries by 30%..." class="w-full rounded-xl border border-neutral-200 px-4 py-3 outline-none focus:border-neutral-950"></textarea>
                </div>
              </div>
            </div>

            <div v-if="currentStep === 3" class="flex flex-col items-center justify-center py-10 text-center">
              <div class="bg-brand mb-8 flex h-16 w-16 items-center justify-center rounded-full text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h2 class="mb-4 text-3xl font-bold text-neutral-950">Proposal Initiated</h2>
              <p class="mb-12 max-w-md text-neutral-500">
                Thank you, <span class="font-bold text-neutral-900">{{ formData.name }}</span>. We're reviewing your goals and will reach out to <span class="font-bold text-neutral-900">{{ formData.email }}</span> to discuss your results-focused build.
              </p>
            </div>

            <footer v-if="currentStep < 3" class="mt-16 flex items-center justify-between">
              <button v-if="currentStep > 0" @click="currentStep--" class="flex items-center gap-2 rounded-xl border border-neutral-200 px-6 py-3 text-sm font-bold text-neutral-950 hover:bg-neutral-50">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m7-7-7 7 7 7"/></svg>
                Back
              </button>
              <div v-else></div>
              <button @click="nextStep" :disabled="!isStepValid" :class="['flex items-center gap-2 rounded-xl px-8 py-3.5 text-sm font-bold transition-all', isStepValid ? 'bg-neutral-950 text-white hover:bg-neutral-800' : 'cursor-not-allowed bg-neutral-100 text-neutral-400']">
                {{ currentStep === 2 ? 'Submit Brief' : 'Continue' }}
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
              </button>
            </footer>
          </div>
        </div>
      </main>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, computed } from "vue";

const currentStep = ref(0);
const steps = ["Strategy", "Scope", "Your Details"];

const formData = reactive({
  projectType: "",
  budget: "",
  goal: "",
  name: "",
  promo: "",
  email: "",
  brief: "",
});

/**
 * PROJECT TYPES: Synced with Services.vue
 */
const projectTypes = [
  { title: "Web Development", desc: "High-performing and scalable websites." },
  { title: "Custom Web Applications", desc: "Tailored solutions for specific business needs." },
  { title: "UI/UX Design", desc: "Interface design that makes commercial sense." },
  { title: "Engineering Leadership", desc: "Consulting and culture for internal dev teams." },
  { title: "AI & Digital Transformation", desc: "Complete foundation: hosting, email, and strategy." },
  { title: "Codebase Upgrade", desc: "Debt reduction and long-term app health." },
];

const budgets = ["£1,000 – £3,000", "£3,000 – £10,000", "£10,000+", "Fixed Price Request"];
const goals = ["More Enquiries", "Higher Sales", "Faster Speed", "Better Brand Positioning", "Other"];

const isStepValid = computed(() => {
  if (currentStep.value === 0) return !!formData.projectType;
  if (currentStep.value === 1) return !!formData.budget && !!formData.goal;
  if (currentStep.value === 2) return !!formData.name && !!formData.email && !!formData.brief;
  return true;
});

const nextStep = () => {
  if (isStepValid.value) {
    currentStep.value++;
  }
};
</script>