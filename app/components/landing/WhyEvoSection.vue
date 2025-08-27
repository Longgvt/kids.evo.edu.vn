<template>
  <section class="py-20">
    <div class="container">
      <div class="text-center">
        <h2 class="font-cooper text-3xl md:text-4xl text-white bg-primary inline-block px-4 py-2 rounded">VÌ SAO EVO LÀ LỰA CHỌN TỐT NHẤT?</h2>
      </div>
      <div class="grid md:grid-cols-3 gap-8 mt-12">
        <div v-for="reason in reasons" :key="reason.title" class="bg-white rounded-lg shadow-lg overflow-hidden">
          <img :src="reason.image" :alt="reason.title" class="w-full h-56 object-cover">
          <div class="p-6">
            <h3 class="font-cooper text-xl text-primary">{{ reason.title }}</h3>
            <p class="mt-2 text-gray-600">{{ reason.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
const reasons = [
  {
    title: 'TRƯỜNG HỌC QUY MÔ LỚN',
    description: 'EVO với hơn 30+ cơ sở toàn quốc, đào tạo hơn 40.000 học viên, tự tin mang lại chất lượng đào tạo và kết quả học tập tốt nhất.',
    image: '/assets/Kids-image/footer_img_1.jpg'
  },
  {
    title: 'PHÁT TRIỂN KỸ NĂNG MỀM',
    description: 'Ngoài lập trình, trẻ được phát triển mạnh tư duy logic, rèn luyện tính kỷ luật, tinh thần tự giác và các kỹ năng mềm tối quan trọng khác.',
    image: '/assets/Kids-image/footer_img_2.jpg'
  },
  {
    title: 'CƠ HỘI THỰC TẬP SỚM',
    description: 'EVO là đối tác của nhiều doanh nghiệp lớn. Học viên có cơ hội tham gia thực tập và làm việc thực tế ngay cả khi khoá học chưa kết thúc.',
    image: '/assets/Kids-image/footer_img_3.jpg'
  }
];
</script>