<script setup lang="ts">
import HeroSection from '@/components/landing/HeroSection.vue';
import StatsSection from '@/components/landing/StatsSection.vue';
import RegisterSection from '@/components/landing/RegisterSection.vue';
import OverviewSection from '@/components/landing/OverviewSection.vue';
import BenefitsSection from '@/components/landing/BenefitsSection.vue';
import RoadmapSection from '@/components/landing/RoadmapSection.vue';
import CompetitionSection from '@/components/landing/CompetitionSection.vue';
import TestimonialsSection from '@/components/landing/TestimonialsSection.vue';
import WhyEvoSection from '@/components/landing/WhyEvoSection.vue';

const registerSection = ref<HTMLElement | null>(null);

const scrollToRegister = () => {
  registerSection.value?.scrollIntoView({ behavior: 'smooth', block: 'center' });
};
</script>

<template>
  <div class="bg-white overflow-hidden">
    <HeroSection @register="scrollToRegister" />
    <StatsSection />
    <div ref="registerSection">
      <RegisterSection />
    </div>
    <OverviewSection />
    <BenefitsSection />
    <RoadmapSection />
    <CompetitionSection />
    <!-- Video Section can be added here if needed -->
    <!-- Pricing Section can be added here if needed -->
    <TestimonialsSection />
    <WhyEvoSection />

    <!-- Floating Register Button -->
    <div class="fixed bottom-5 left-1/2 -translate-x-1/2 z-50">
      <button @click="scrollToRegister"
        class="px-8 py-4 bg-primary text-white font-cooper rounded-full shadow-lg hover:bg-opacity-90 transform hover:scale-105 transition-all duration-300 animate-pulse">
        ĐĂNG KÝ NGAY
      </button>
    </div>
  </div>
</template>
