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

## Trợ lý AI (Gemini)

- Giao diện: nút robot góc phải dưới (cùng nút Zalo và nút gọi như evo.edu.vn), code trong `index.html` (mục "Trợ lý AI").
- Máy chủ: `api/chat.mjs` chạy trên Vercel, chứa kiến thức về EVO và quy tắc trả lời (không bịa học phí, lịch học; mời đăng ký học thử).
- Cài key: Vercel → dự án → **Settings → Environment Variables** → thêm `GEMINI_API_KEY` (bắt buộc) và `GEMINI_MODEL` (không bắt buộc, mặc định `gemini-3.6-flash`) → **Redeploy**.
- Sửa nội dung trợ lý biết: sửa phần `KIEN_THUC` và `LUAT` trong `api/chat.mjs`.
- Chống lạm dụng: chỉ nhận yêu cầu từ kids.evo.edu.vn và evo.edu.vn (evo.edu.vn dùng chung trợ lý này), tối đa 25 tin mỗi 10 phút mỗi IP, 30 câu mỗi phiên trình duyệt.

## Popup đăng ký học thử

Giống evo.edu.vn: tự hiện một lần mỗi phiên khi phụ huynh xem khoảng 22 giây, đọc quá nửa trang hoặc định rời trang (máy tính). Không hiện khi đã đăng ký, đang điền form hoặc đang chat. Nút "Học thử miễn phí" trên đầu trang cũng mở popup này.

## Ảnh lớp học

Ảnh thật nằm trong `anh/lop/` (mỗi ảnh 2 cỡ: `-s.jpg` để hiển thị, bản không `-s` để phóng to). Các chỗ dùng ảnh: dải ảnh chạy, thẻ 3 môn, mục Vì sao chọn EVO, mục Thi đấu (`#thi-dau`) và Thư viện ảnh (`#anh-lop`, lọc theo môn). Thêm ảnh: chép 2 cỡ vào `anh/lop/` rồi thêm một dòng `<figure data-nhom="code|robo|art|thi">` trong `#ggrid` giống các dòng sẵn có.
