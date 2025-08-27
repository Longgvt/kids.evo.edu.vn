<template>
  <section class="py-20 bg-cover bg-center" style="background-image: url('/assets/Kids-image/Khung ảnh (7).png');">
    <div class="container grid lg:grid-cols-2 gap-12 items-center">
      <div class="text-white text-center lg:text-left">
        <h2 class="font-cooper text-3xl md:text-4xl">ƯU ĐÃI ĐẶC BIỆT</h2>
        <h3 class="font-cooper text-4xl md:text-5xl my-4">TRẢI NGHIỆM <span class="text-danger">MIỄN PHÍ</span></h3>
        <p class="text-lg">Dành cho 30 phụ huynh đăng ký đầu tiên!</p>
        <div class="flex justify-center lg:justify-start items-baseline gap-4 my-6">
          <div class="text-center">
            <p>Giá niêm yết</p>
            <p class="text-2xl font-bold line-through">399.000đ</p>
          </div>
          <div class="text-center bg-danger p-4 rounded-lg">
            <p>Giá ưu đãi</p>
            <p class="text-4xl font-bold">0đ</p>
          </div>
        </div>
        <p class="font-semibold animate-pulse">Chỉ còn 12 suất cho phụ huynh đăng ký nhanh nhất!</p>
      </div>
      <div class="bg-white p-8 rounded-2xl shadow-2xl">
        <h3 class="text-2xl font-bold text-center text-danger">Form đăng ký chính thức</h3>
        <p class="text-center text-gray-600 mb-6">Phụ huynh vui lòng điền đầy đủ thông tin</p>
        <form @submit.prevent="onSubmitForm" class="space-y-4">
          <div class="grid sm:grid-cols-2 gap-4">
            <el-input v-model="formData.parentName" placeholder="Tên phụ huynh" size="large" />
            <el-input v-model="formData.phoneNumber" placeholder="Số điện thoại" size="large" />
          </div>
          <el-input v-model="formData.address" placeholder="Địa chỉ sinh sống" size="large" />
           <div class="grid sm:grid-cols-2 gap-4">
            <el-input v-model="formData.studentName" placeholder="Tên học viên" size="large" />
            <el-input v-model="formData.age" placeholder="Độ tuổi" size="large" />
          </div>
          <el-input v-model="formData.email" placeholder="Email (không bắt buộc)" size="large" />
          <el-button type="danger" size="large" native-type="submit" :loading="isLoading" class="w-full !font-cooper !text-lg">
            Hoàn tất đăng ký
          </el-button>
        </form>
      </div>
    </div>
  </section>
</template>
<script setup>
import { reactive, ref } from 'vue';
import { ElNotification } from 'element-plus';

const formData = reactive({
  parentName: '',
  phoneNumber: '',
  address: '',
  studentName: '',
  age: '',
  email: '',
});
const isLoading = ref(false);

const validateVietnamesePhoneNumber = (phoneNumber) => {
  const regex = /(84|0[3|5|7|8|9])+([0-9]{8})\b/g;
  return regex.test(phoneNumber);
};

const validate = () => {
  if (!formData.parentName) {
    ElNotification({ title: 'Lỗi', message: 'Vui lòng nhập tên phụ huynh', type: 'error' });
    return false;
  }
  if (!formData.phoneNumber) {
    ElNotification({ title: 'Lỗi', message: 'Vui lòng nhập số điện thoại', type: 'error' });
    return false;
  }
  if (!validateVietnamesePhoneNumber(formData.phoneNumber)) {
    ElNotification({ title: 'Lỗi', message: 'Số điện thoại không hợp lệ', type: 'error' });
    return false;
  }
  return true;
};

const appendData = async (data) => {
  try {
    const endpoint = 'https://script.google.com/macros/s/AKfycbwjkgyNCM22StD8sUM2d55FT7kqTn1ZrXyN8cMJHhDqSIZfSLh4cOdSlTGf-uarH9KT/exec';
    const params = new URLSearchParams({
      fullname: `${data.parentName} - PH Hoc vien: ${data.studentName}`,
      phone_number: data.phoneNumber,
      address: data.address,
      subject: 'Robotics',
      age: data.age,
      submited_at: new Date().toISOString(),
      email: data.email
    });
    const res = await fetch(`${endpoint}?${params.toString()}`);
    return await res.json();
  } catch (error) {
    console.error("Error submitting form:", error);
    ElNotification({ title: 'Lỗi', message: 'Đã có lỗi xảy ra, vui lòng thử lại.', type: 'error' });
    return null;
  }
};

const onSubmitForm = async () => {
  if (validate()) {
    isLoading.value = true;
    const res = await appendData(formData);
    isLoading.value = false;
    if (res) {
      ElNotification({ title: 'Thành công!', message: 'Thông tin đã được gửi. EVO sẽ liên hệ với bạn sớm!', type: 'success' });
      // Reset form
      Object.keys(formData).forEach(key => formData[key] = '');
    }
  }
};
</script>