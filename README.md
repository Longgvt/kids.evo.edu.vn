# Landing page kids.evo.edu.vn (bản tĩnh)

Trang một file `index.html` kèm thư mục ảnh `anh/`, không cần cài đặt hay build.

## Đưa lên hosting (Tenten cPanel)

1. cPanel → **Subdomains**: tạo `kids` cho `evo.edu.vn` (thư mục gốc ví dụ `public_html/kids`).
2. **File Manager** → mở thư mục đó → tải lên `index.html` và cả thư mục `anh/` (hoặc tải cả repo về rồi tải lên).
3. **SSL/TLS Status (AutoSSL)** → cấp SSL cho `kids.evo.edu.vn`.

## Sửa nhanh

Mở `index.html`, tìm mục `CẤU HÌNH` ở đầu phần `<script>`:

- `hotline`, `zalo`: số điện thoại và Zalo của trung tâm
- `endpoint`: email nhận đăng ký qua FormSubmit (đang là longgiang382@gmail.com). Lần đầu có đăng ký, FormSubmit gửi email xác nhận, bấm *Activate Form* một lần
- `sheetUrl`: Google Apps Script ghi đăng ký vào sheet "[EVO EDU | SALE] SITE SUBMITED" (cùng sheet với web evo.edu.vn)
- Nếu cả hai cách đều lỗi, trang chuyển sang cho phụ huynh gửi thông tin qua Zalo
- `ga4`, `metaPixel`: mã Google Analytics và Facebook Pixel
- Logo, biểu tượng tab (`favicon.ico`) và biểu tượng app (`apple-touch-icon.png`, `icon-*.png`, `manifest.webmanifest`) làm từ logo EVO edu
- `heroWords`: các câu chạy ở tiêu đề đầu trang
- `routes`: lộ trình 6 năm của Coding, Robotics, Art (tên khóa, độ tuổi, thiết bị), đang khớp với web evo.edu.vn

Ảnh lớp học lấy từ bản Nuxt cũ, đã thu nhỏ để trang tải nhanh. Bản Nuxt cũ vẫn còn trong lịch sử Git, ở commit `ffd4e18` ("update ui").
