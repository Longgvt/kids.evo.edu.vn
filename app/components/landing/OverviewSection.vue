<template>
  <section class="py-20">
    <div class="container grid lg:grid-cols-2 gap-12 items-center">
      <div class="relative w-full h-full min-h-[400px]">
        <img src="/assets/Kids-image/70.png" alt="Robotics Overview" class="w-full h-full object-contain">
      </div>
      <div>
        <h2 class="font-cooper text-3xl md:text-4xl text-primary">TÌM HIỂU TỔNG QUAN</h2>
        <h3 class="font-cooper text-3xl md:text-4xl bg-primary text-white inline-block px-4 py-1 rounded">KHOÁ HỌC ROBOTICS TẠI EVO</h3>
        <p class="mt-6 text-lg">
          <b class="text-danger">Robotics</b> là khoá học lắp ráp & lập trình robot, từ cơ bản đến nâng cao, được EVO thiết kế đặc biệt dành cho các bé từ <b class="text-danger">6-17 tuổi.</b>
        </p>
        <ul class="mt-4 space-y-3">
          <li v-for="item in overviewPoints" :key="item" class="flex items-start">
            <img src="/assets/Kids-image/38.png" class="w-6 h-6 mr-3 mt-1" alt="Checkmark"/>
            <span v-html="item"></span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
<script setup>
const overviewPoints = [
  'Phát triển vượt bậc <b>trí thông minh, tư duy logic</b> và <b>khả năng sáng tạo</b>.',
  'Hỗ trợ giúp con học tốt các môn học khác như: <b>Tiếng Anh, Toán học, Tin học.</b>',
  'Sử dụng bộ <b class="text-danger">VEX GO</b> từ thương hiệu <b class="text-danger">VEX Robotics</b> - <b>hiện đại bậc nhất</b> trên thế giới.'
];
</script>