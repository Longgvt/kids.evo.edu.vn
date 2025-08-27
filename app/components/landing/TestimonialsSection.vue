<template>
  <section class="py-20 bg-primary/10">
    <div class="container text-center">
      <h2 class="font-cooper text-3xl md:text-4xl text-primary">CẢM NHẬN CỦA PHỤ HUYNH</h2>
      <p class="mt-2 text-lg text-gray-600">Những chia sẻ thực tế của Phụ huynh đang có con học Robotics tại EVO</p>
      <div class="grid md:grid-cols-2 gap-8 mt-12">
        <div v-for="testimonial in testimonials" :key="testimonial.name" class="bg-white p-6 rounded-lg shadow-lg text-left flex items-start space-x-4">
          <img :src="testimonial.image" :alt="testimonial.name" class="w-24 h-24 rounded-full object-cover border-4 border-secondary">
          <div>
            <p class="text-gray-600 italic">"{{ testimonial.quote }}"</p>
            <h4 class="mt-4 font-bold text-primary">{{ testimonial.name }}</h4>
            <p class="text-sm text-gray-500">{{ testimonial.relation }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
const testimonials = [
  {
    image: '/assets/Kids-image/59.png',
    quote: 'Từ ngày học Robotics, con trai tôi trở nên tự tin và ham học hỏi hơn hẳn. Cháu không còn dán mắt vào điện thoại mà thay vào đó là say mê lắp ráp, sáng tạo.',
    name: 'Chị Mai Anh',
    relation: 'Phụ huynh bé Minh Khang'
  },
  {
    image: '/assets/Kids-image/60.png',
    quote: 'Chương trình học rất bài bản và thú vị. Các thầy cô ở EVO rất nhiệt tình và kiên nhẫn. Tôi hoàn toàn yên tâm khi cho con theo học tại đây.',
    name: 'Anh Quốc Tuấn',
    relation: 'Phụ huynh bé An Nhiên'
  }
];
</script>