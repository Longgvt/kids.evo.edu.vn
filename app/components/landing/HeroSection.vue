<template>
  <section class="relative h-[90vh] min-h-[600px] text-white flex items-center">
    <div class="absolute inset-0 bg-cover bg-center bg-no-repeat" style="background-image: url('/assets/Kids-image/banner-robotic-v1.png');">
      <div class="absolute inset-0 bg-black/40"></div>
    </div>
    <div class="container relative z-10">
      <div class="max-w-2xl">
        <h2 class="font-cooper-italic text-4xl md:text-5xl text-secondary">HỌC LẬP TRÌNH</h2>
        <h1 class="font-cooper-italic text-7xl md:text-9xl -mt-4">ROBOTICS</h1>
        <p class="mt-4 text-lg md:text-xl font-semibold">Nuôi dưỡng những thế hệ tiên phong, giúp con phát triển <span class="text-secondary">Tư duy Logic</span> và <span class="text-secondary">Trí thông minh</span> công nghệ vượt trội.</p>
        <p class="mt-2 text-gray-200">Dẫn đầu phát triển năng lực công nghệ Việt Nam.</p>
        <button @click="$emit('register')" class="mt-8 px-8 py-3 bg-danger text-white font-cooper rounded-full shadow-lg hover:bg-red-700 transform hover:scale-105 transition-all duration-300">
          Đăng Ký Học Thử Miễn Phí
        </button>
      </div>
    </div>
     <img src="/assets/Kids-image/Khung ảnh (5).png" alt="Robot Frame" class="absolute bottom-0 right-0 w-1/2 max-w-lg h-auto hidden lg:block" />
  </section>
</template>
<script setup>
defineEmits(['register']);
</script>