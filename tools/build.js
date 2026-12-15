'use strict';

/*
 * Sinh toàn bộ trang HTML từ shell + nội dung trong tools/
 * Chạy: node tools/build.js
 */

const fs = require('fs');
const path = require('path');
const S = require('./shell');
const P = require('./pages');

const ROOT = path.resolve(__dirname, '..');

const pages = [
  {
    file: 'index.html',
    active: 'index.html',
    title: '',
    description: 'Sửa chữa máy tính, laptop, máy in, nạp mực máy in và lắp đặt camera giám sát tại Tuy Phước Bắc, Gia Lai. Có mặt sau 30 phút, kiểm tra miễn phí, báo giá trước khi sửa.',
    body: P.homeBody()
  },
  {
    file: 'gioi-thieu.html',
    active: 'gioi-thieu.html',
    title: 'Giới thiệu',
    description: 'Giới thiệu Tuân Nguyễn Computer – dịch vụ sửa chữa máy tính, laptop, máy in và lắp đặt camera tại Tuy Phước Bắc, Gia Lai.',
    body: P.pageGioiThieu()
  },
  {
    file: 'may-tinh-ban.html',
    active: 'may-tinh-ban.html',
    title: 'Máy tính bàn',
    description: 'Lắp ráp, nâng cấp và sửa chữa máy tính bàn tại Gia Lai: gaming, văn phòng, đồ họa, máy mini. Kiểm tra miễn phí, báo giá trước.',
    body: P.pageMayTinhBan()
  },
  {
    file: 'sua-chua-may-tinh-laptop.html',
    active: 'sua-chua-may-tinh-laptop.html',
    title: 'Sửa chữa máy tính - Laptop',
    description: 'Sửa chữa máy tính, laptop mọi lỗi: phần cứng, phần mềm, màn hình, bàn phím, pin, nâng cấp RAM SSD tại Tuy Phước Bắc, Gia Lai.',
    body: P.pageSuaChuaMayTinh()
  },
  {
    file: 'may-in.html',
    active: 'may-in.html',
    title: 'Sửa chữa máy in',
    description: 'Sửa máy in laser, phun màu tại cửa hàng và tận nơi: kẹt giấy, mờ bản in, lỗi bo mạch, thay linh kiện. Có mặt sau 30 phút.',
    body: P.pageMayIn()
  },
  {
    file: 'nap-muc-may-in.html',
    active: 'nap-muc-may-in.html',
    title: 'Nạp mực máy in',
    description: 'Nạp mực máy in tận nơi tại Tuy Phước Bắc, Gia Lai, đúng loại mực, vệ sinh trống, in thử trước khi giao. Có mặt sau 30 phút.',
    body: P.pageNapMuc()
  },
  {
    file: 'camera.html',
    active: 'camera.html',
    title: 'Lắp đặt camera',
    description: 'Lắp đặt camera giám sát cho nhà ở, cửa hàng, quán cafe, công ty tại Gia Lai. Khảo sát miễn phí, xem camera từ xa trên điện thoại.',
    body: P.pageCamera()
  },
  {
    file: 'dich-vu-tai-nha.html',
    active: 'dich-vu-tai-nha.html',
    title: 'Dịch vụ tại nhà',
    description: 'Dịch vụ sửa chữa máy tính, máy in, camera và nạp mực tại nhà tại Tuy Phước Bắc, Gia Lai. Có mặt sau 30 phút, không cần mang máy đi.',
    body: P.pageDichVuTaiNha()
  },
  {
    file: 'bao-gia.html',
    active: 'bao-gia.html',
    title: 'Báo giá dịch vụ',
    description: 'Bảng giá tham khảo dịch vụ sửa chữa máy tính, laptop, máy in, nạp mực và lắp đặt camera tại Tuân Nguyễn Computer.',
    body: P.pageBaoGia()
  },
  {
    file: 'thanh-ly.html',
    active: 'thanh-ly.html',
    title: 'Thanh lý máy tính',
    description: 'Thanh lý máy tính bàn, laptop, linh kiện và máy in đã kiểm tra kỹ thuật tại Tuy Phước Bắc, Gia Lai. Liên hệ để cập nhật giá mới nhất.',
    body: P.pageThanhLy()
  },
  {
    file: 'tin-tuc.html',
    active: 'tin-tuc.html',
    title: 'Tin tức & hướng dẫn',
    description: 'Mẹo sử dụng máy tính, bảo mật tài khoản Facebook, Gmail và xử lý sự cố thường gặp.',
    body: P.pageTinTuc()
  },
  {
    file: 'lien-he.html',
    active: 'lien-he.html',
    title: 'Liên hệ',
    description: 'Liên hệ Tuân Nguyễn Computer: 079.5083.864 – sửa chữa máy tính, máy in, camera tại Tuy Phước Bắc, Gia Lai.',
    body: P.pageLienHe()
  },
  {
    file: 'tim-kiem.html',
    active: 'tim-kiem.html',
    title: 'Tìm kiếm',
    description: 'Tìm kiếm dịch vụ, sản phẩm và bài viết trên website Tuân Nguyễn Computer.',
    body: P.pageTimKiem()
  }
];

pages.forEach(function (page) {
  const html = S.shell({
    title: page.title,
    description: page.description,
    active: page.active,
    body: page.body
  });

  fs.writeFileSync(path.join(ROOT, page.file), html, 'utf8');
  console.log('✓ ' + page.file + ' (' + Math.round(html.length / 1024) + ' KB)');
});

console.log('\nĐã tạo ' + pages.length + ' trang.');
