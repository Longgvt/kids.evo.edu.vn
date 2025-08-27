<template>
  <section class="py-12 bg-gray-50">
    <div class="container">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div v-for="stat in stats" :key="stat.label" class="flex items-center p-4 bg-white rounded-lg shadow-sm">
          <img :src="stat.icon" :alt="stat.label" class="w-16 h-16 mr-4">
          <div>
            <h3 class="font-bold text-primary text-lg">{{ stat.label }}</h3>
            <p class="text-gray-600">{{ stat.value }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
const stats = [
  { icon: '/assets/Kids-image/32.png', label: 'Thời gian học', value: '12 Tháng | 45 Buổi' },
  { icon: '/assets/Kids-image/33.png', label: 'Thời lượng buổi học', value: '1 Buổi/Tuần | 2h/Buổi' },
  { icon: '/assets/Kids-image/34.png', label: 'Độ tuổi phù hợp', value: '6 - 17 Tuổi' },
  { icon: '/assets/Kids-image/35.png', label: 'Số lượng học viên', value: '3 - 5 Học viên' },
];
</script>