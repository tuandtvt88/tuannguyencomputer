# Tuân Nguyễn Computer

Website dịch vụ sửa chữa máy tính – laptop, máy in, nạp mực, lắp camera giám sát tại Tuy Phước Bắc, Gia Lai.

Trang tĩnh (HTML + CSS + JavaScript thuần), không dùng Bootstrap/jQuery. Toàn bộ giao diện được sinh từ một khung chung nên header, menu và footer giống nhau ở mọi trang.

## Cấu trúc

```
index.html                    Trang chủ
gioi-thieu.html               Giới thiệu
may-tinh-ban.html             Máy tính bàn
sua-chua-may-tinh-laptop.html Sửa chữa máy tính – Laptop
may-in.html                   Sửa chữa máy in
nap-muc-may-in.html           Nạp mực máy in
camera.html                   Camera giám sát
dich-vu-tai-nha.html          Dịch vụ tại nhà
bao-gia.html                  Báo giá
thanh-ly.html                 Thanh lý máy tính
tin-tuc.html                  Tin tức – hướng dẫn
lien-he.html                  Liên hệ
tim-kiem.html                 Tìm kiếm (?q=...)

style/
  index.scss                  File nhập các partial
  _base.scss                  Biến màu, typography, nút, tiện ích
  _header.scss                Topbar, header, menu chính + menu mobile
  _home.scss                  Hero, dải lợi ích, section, sidebar, quy trình
  _cards.scss                 Thẻ dịch vụ, thẻ tin, danh sách rút gọn
  _pages.scss                 Đầu trang con, bảng giá, FAQ, CTA, form liên hệ
  _rating.scss                Khối chấm sao
  _footer.scss                Footer, nút liên hệ nổi, về đầu trang
  _chat.scss                  Khung chat tư vấn tự động
  _snow.scss                  Lớp canvas phủ hiệu ứng tuyết rơi
  index.css                   CSS đã biên dịch (đừng sửa tay)

script/site.js                Menu, chấm sao, form, tìm kiếm, về đầu trang
script/chat.js                Chat tư vấn tự động: nhận diện câu hỏi, trả lời, gợi ý
script/snow.js                Hiệu ứng tuyết rơi (canvas, nhẹ, tôn trọng giảm chuyển động)

tools/
  shell.js                    Khung trang: head, topbar, header, menu, footer, icon
  pages.js                    Nội dung từng trang
  build.js                    Sinh các file .html ở thư mục gốc
```

## Sinh lại trang và CSS

Sau khi sửa nội dung trong `tools/pages.js` hoặc khung trong `tools/shell.js`:

```bash
node tools/build.js
```

Sau khi sửa file SCSS:

```bash
npx sass style/index.scss style/index.css --style=compressed --no-source-map
```

Không sửa trực tiếp các file `.html` ở thư mục gốc vì lần build sau sẽ ghi đè.

## Ghi chú

- Số điện thoại, Zalo, địa chỉ, giờ làm việc nằm trong `SITE` ở `tools/shell.js`.
- Menu nằm trong `NAV` và `SERVICES` ở `tools/shell.js`; thêm trang mới thì thêm vào đây rồi build lại.
- Chấm sao: sao 1 → 5 xếp từ trái sang phải, chọn bằng chuột, cảm ứng hoặc bàn phím (mũi tên trái/phải) đều tô đúng chiều; lựa chọn được ghi nhớ trong `localStorage`.
- Chat tư vấn: nút nền cam nằm trong cụm nổi góc phải dưới, cùng Zalo và Gọi ngay, hoạt động trên cả 13 trang. Bộ câu trả lời nằm trong mảng `KB` của `script/chat.js` (giá, sửa máy tính/laptop, máy in, nạp mực, camera, giờ làm việc, địa chỉ, bảo hành, đặt lịch…). Chat chạy hoàn toàn phía trình duyệt, không gửi nội dung đi đâu; hội thoại được giữ trong `sessionStorage` khi chuyển trang.
- Tuyết rơi: `script/snow.js` tự tạo canvas phủ toàn trang, không chặn click/cuộn, tự dừng khi ẩn tab và tự tắt khi hệ điều hành bật “giảm chuyển động”.
- Tìm kiếm chạy phía trình duyệt, dữ liệu nằm trong mảng `INDEX` của `script/site.js`.
- Form liên hệ kiểm tra dữ liệu nhập và hiển thị hướng dẫn gọi hotline/Zalo; website tĩnh chưa có máy chủ nhận form. Muốn nhận yêu cầu tự động cần nối Formspree/Google Apps Script hoặc backend riêng.
