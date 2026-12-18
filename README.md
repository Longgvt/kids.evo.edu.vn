# Landing page kids.evo.edu.vn (bản tĩnh)

Trang một file `index.html` kèm thư mục ảnh `anh/`, không cần cài đặt hay build.

## Đưa lên hosting (Tenten cPanel)

1. cPanel → **Subdomains**: tạo `kids` cho `evo.edu.vn` (thư mục gốc ví dụ `public_html/kids`).
2. **File Manager** → mở thư mục đó → tải lên `index.html` và cả thư mục `anh/` (hoặc tải cả repo về rồi tải lên).
3. **SSL/TLS Status (AutoSSL)** → cấp SSL cho `kids.evo.edu.vn`.

## Sửa nhanh

Mở `index.html`, tìm mục `CẤU HÌNH` ở đầu phần `<script>`:

- `hotline`, `zalo`: số điện thoại và Zalo của trung tâm
- `endpoint`: link nhận form (Google Apps Script). Để trống thì phụ huynh gửi thông tin qua Zalo
- `ga4`, `metaPixel`: mã Google Analytics và Facebook Pixel
- `heroWords`: các câu chạy ở tiêu đề đầu trang
- `routes`: tên từng năm học của Coding, Robotics, Art

Ảnh lớp học lấy từ bản Nuxt cũ, đã thu nhỏ để trang tải nhanh. Bản Nuxt cũ vẫn còn trong lịch sử Git, ở commit `ffd4e18` ("update ui").
