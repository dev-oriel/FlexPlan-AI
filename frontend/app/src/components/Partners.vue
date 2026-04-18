<template>
  <section class="mx-auto max-w-7xl px-4 py-16 lg:py-24">
    <div class="mb-12 flex flex-col justify-between gap-6 border-b border-neutral-200 pb-8 lg:flex-row lg:items-end">
      <div class="space-y-4">
        <span class="text-metadata text-brand block uppercase tracking-widest">Partnerships</span>
        <h2 class="text-neutral-950 text-4xl font-bold tracking-tight lg:text-5xl">Technology Partners</h2>
      </div>
      <p class="text-neutral-500 max-w-sm text-sm leading-relaxed lg:text-right">
        We maintain certified or preferred-partner status with a select set of platform vendors.
      </p>
    </div>

    <div class="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-8">
      <div 
        v-for="partner in partners" 
        :key="partner.name"
        class="group flex flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-white p-6 transition-all hover:bg-neutral-50"
      >
        <div class="mb-4 flex size-12 items-center justify-center transition-all duration-300 group-hover:scale-110">
          <Icon :icon="partner.icon" class="text-3xl" />
        </div>
        
        <div class="text-center">
          <div class="text-neutral-950 text-sm font-bold">{{ partner.name }}</div>
          <div class="text-metadata mt-1 text-[10px] uppercase tracking-widest text-neutral-400">
            {{ partner.category }}
          </div>
        </div>
      </div>
    </div>

    <div class="mt-8 flex flex-col items-center justify-between rounded-2xl border border-neutral-200 bg-neutral-50 p-8 md:flex-row lg:p-10">
      <div class="mb-6 space-y-2 md:mb-0">
        <h3 class="text-neutral-950 text-xl font-bold tracking-tight">Affiliate Program</h3>
        <p class="text-neutral-500 max-w-xl text-sm leading-relaxed">
          Existing customers who <span class="text-neutral-900 font-bold">join our membership</span> receive improved payment terms and <span class="text-brand font-bold">7.5% of newly introduced customer spend</span> through a dedicated member promo code.
        </p>
      </div>
      <button 
        @click="navigateToJoin" 
        class="bg-neutral-950 flex items-center justify-center gap-x-2 rounded-xl px-8 py-3.5 text-sm font-bold text-white transition-all hover:bg-neutral-800"
      >
        Join Our Membership
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>
      </button>
    </div>
  </section>
</template>

<script setup>
import { Icon } from "@iconify/vue";

const partners = [
  { name: 'Vercel', icon: 'logos:vercel-icon', category: 'Deployment' },
  { name: 'Stripe', icon: 'logos:stripe', category: 'Payments' },
  { name: 'Supabase', icon: 'logos:supabase-icon', category: 'Data' },
  { name: 'OpenAI', icon: 'logos:openai-icon', category: 'AI' },
  { name: 'Anthropic', icon: 'logos:anthropic-icon', category: 'AI' },
  { name: 'Shopify', icon: 'logos:shopify', category: 'Commerce' },
  { name: 'AWS', icon: 'logos:aws', category: 'Infrastructure' },
  { name: 'Cloudflare', icon: 'logos:cloudflare-icon', category: 'Edge' },
];

const navigateToJoin = () => {
  window.location.href = "#career";
};
</script>