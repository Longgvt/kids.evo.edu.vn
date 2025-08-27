<template>
  <section class="py-20 bg-cover bg-center bg-fixed" style="background-image: url('/assets/Kids-image/Khung ảnh (7).png');">
    <div class="container text-center text-white">
      <h2 class="font-cooper text-3xl md:text-4xl">LỘ TRÌNH CHI TIẾT TỪNG NĂM</h2>
      <p class="mt-2 text-lg">Bấm vào để xem thông tin chi tiết của từng năm</p>
      <div class="flex justify-center gap-4 mt-8">
        <button @click="activeTab = 1" :class="['tab-button', activeTab === 1 ? 'bg-white text-primary' : 'bg-primary/50']">LỘ TRÌNH NĂM 1</button>
        <button @click="activeTab = 2" :class="['tab-button', activeTab === 2 ? 'bg-white text-primary' : 'bg-primary/50']">LỘ TRÌNH NĂM 2</button>
      </div>

      <div class="mt-10 bg-white/90 text-gray-800 p-8 rounded-2xl shadow-xl max-w-4xl mx-auto">
        <div v-if="activeTab === 1" class="text-left space-y-4">
          <h3 class="font-cooper text-2xl text-primary text-center">Năm 1: Nền tảng Robotics</h3>
          <div class="grid md:grid-cols-2 gap-8 items-center">
            <img src="/assets/Kids-image/58.png" alt="Năm 1" class="rounded-lg w-full">
            <div>
              <p class="mb-4">Khóa học nhập môn Robotics, phù hợp nhất với các bé từ 6 tuổi, hướng tới sở thích tìm tòi, khám phá về bộ môn Thiết kế và Lập trình Robotics.</p>
              <ul class="space-y-2">
                <li v-for="point in year1Points" :key="point" class="flex items-start">
                  <img src="/assets/Kids-image/38.png" class="w-5 h-5 mr-2 mt-1" alt="Checkmark"/>
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div v-if="activeTab === 2" class="text-left space-y-4">
          <h3 class="font-cooper text-2xl text-primary text-center">Năm 2: Robotics Nâng Cao</h3>
           <div class="grid md:grid-cols-2 gap-8 items-center">
            <img src="/assets/Kids-image/55.png" alt="Năm 2" class="rounded-lg w-full">
            <div>
              <p class="mb-4">Dành cho các bé đã có nền tảng, chương trình tập trung vào việc lắp ráp & lập trình Robot phức tạp, thực hiện các nhiệm vụ gắn liền với thực tế.</p>
              <ul class="space-y-2">
                <li v-for="point in year2Points" :key="point" class="flex items-start">
                  <img src="/assets/Kids-image/38.png" class="w-5 h-5 mr-2 mt-1" alt="Checkmark"/>
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { ref } from 'vue';
const activeTab = ref(1);
const year1Points = [
  "Sử dụng bộ VEX GO Robotics hiện đại.",
  "Phát triển tư duy logic và khả năng sáng tạo.",
  "Giải phóng cảm xúc qua lắp ráp và lập trình.",
  "Trải nghiệm hành trình khám phá các vùng đất mới qua mỗi Level."
];
const year2Points = [
  "Tìm hiểu và phân loại Robot theo hình dáng, công việc.",
  "Lắp ráp các Robot phức tạp hơn.",
  "Giải quyết các bài toán thực tế.",
  "Nâng cao kiến thức về Toán, Vật lý và Điều khiển học."
];
</script>
<style scoped>
.tab-button {
  @apply px-6 py-3 font-cooper text-lg rounded-lg transition-all duration-300;
}
</style>