'use strict';

const S = require('./shell');

const P = {
  phone: S.SITE.phone,
  phoneDisplay: S.SITE.phoneDisplay,
  zalo: S.SITE.zalo
};

/* ==================================================================
 *  TRANG CHỦ
 * ================================================================== */

function ratingWidget() {
  const stars = [1, 2, 3, 4, 5].map(function (n) {
    return (
      '<input type="radio" name="rating" id="star-' + n + '" value="' + n + '">' +
      '<label for="star-' + n + '" title="' + n + ' sao"><span aria-hidden="true">★</span><span class="sr-only">' + n + ' sao</span></label>'
    );
  }).join('');

  return (
    '<div class="rating" data-rating>' +
    '<fieldset class="rating__stars">' +
    '<legend class="sr-only">Chấm điểm dịch vụ từ 1 đến 5 sao</legend>' + stars +
    '</fieldset>' +
    '<p class="rating__text" aria-live="polite" data-rating-text>Chạm vào ngôi sao để chấm điểm</p>' +
    '</div>'
  );
}

function newsCard(post) {
  return (
    '<article class="news-card">' +
    '<a class="news-card__thumb" href="tin-tuc.html#' + post.id + '">' +
    '<img src="' + post.img + '" alt="' + post.title + '" loading="lazy" width="480" height="270">' +
    '</a>' +
    '<div class="news-card__body">' +
    '<span class="news-card__date">' + post.date + '</span>' +
    '<h3><a href="tin-tuc.html#' + post.id + '">' + post.title + '</a></h3>' +
    '<p>' + post.excerpt + '</p>' +
    '<a class="news-card__more" href="tin-tuc.html#' + post.id + '">Đọc tiếp' + S.icon('arrow', 'icon--sm') + '</a>' +
    '</div>' +
    '</article>'
  );
}

const POSTS = [
  {
    id: 'phong-chong-virus',
    title: 'Cách phòng chống virus cho máy tính',
    date: '10/12/2026',
    img: 'image/phong chong virut may tinh.jpg',
    excerpt: 'Cập nhật hệ điều hành, dùng phần mềm diệt virus, hạn chế tải file lạ và sao lưu dữ liệu định kỳ là bốn bước cơ bản để bảo vệ máy tính.',
    body: [
      'Virus và mã độc thường lây qua file tải từ internet, USB lạ hoặc email đính kèm. Bước đầu tiên là giữ hệ điều hành và trình duyệt luôn ở phiên bản mới nhất, vì các bản cập nhật vá những lỗ hổng đã biết.',
      'Nên dùng một phần mềm diệt virus có bản quyền và bật chế độ bảo vệ theo thời gian thực. Không mở file .exe, .scr hoặc file nén nhận từ người lạ nếu chưa kiểm tra.',
      'Sao lưu dữ liệu quan trọng ra ổ cứng ngoài hoặc dịch vụ lưu trữ đám mây định kỳ. Khi máy có dấu hiệu chậm bất thường, tự bật quảng cáo hoặc mất file, nên kiểm tra ngay thay vì tiếp tục sử dụng.'
    ]
  },
  {
    id: 'bao-mat-facebook',
    title: 'Tăng cường bảo mật cho Facebook',
    date: '06/12/2026',
    img: 'image/bao mat facebook.png',
    excerpt: 'Bật xác thực hai lớp, kiểm tra thiết bị đang đăng nhập và đặt lại mật khẩu định kỳ giúp tài khoản Facebook an toàn hơn.',
    body: [
      'Trong phần Cài đặt và quyền riêng tư, mục Bảo mật, bạn nên bật xác thực hai lớp bằng ứng dụng tạo mã hoặc SMS. Đây là lớp bảo vệ quan trọng nhất khi mật khẩu bị lộ.',
      'Kiểm tra danh sách thiết bị đang đăng nhập, đăng xuất khỏi những thiết bị lạ. Nếu từng nhấp vào đường link đáng ngờ, hãy đổi mật khẩu ngay và thoát khỏi tất cả thiết bị.',
      'Không dùng chung mật khẩu với các dịch vụ khác, không nhập mật khẩu vào trang không phải facebook.com. Với trang bán hàng hoặc fanpage, nên phân quyền quản trị viên cho từng người thay vì dùng chung một tài khoản.'
    ]
  },
  {
    id: 'bao-mat-gmail',
    title: 'Tăng cường bảo mật cho Gmail',
    date: '02/12/2026',
    img: 'image/bao-mat-gmail.png',
    excerpt: 'Gmail có sẵn xác thực hai lớp, cảnh báo đăng nhập và kiểm tra hoạt động bảo mật. Bật đầy đủ các mục này để tránh mất tài khoản.',
    body: [
      'Mở myaccount.google.com, vào mục Bảo mật, bật xác thực hai lớp và thêm số điện thoại khôi phục. Gmail sẽ cảnh báo khi có đăng nhập lạ từ thiết bị hoặc vị trí mới.',
      'Nên kiểm tra định kỳ mục Thiết bị của bạn và Các sự kiện bảo mật gần đây. Nếu thấy hoạt động không phải của mình, đổi mật khẩu và đăng xuất khỏi mọi thiết bị.',
      'Cảnh giác với email yêu cầu cung cấp mật khẩu hoặc mã xác thực. Gmail không bao giờ hỏi mật khẩu qua email. Với tài khoản dùng cho công việc, nên tách riêng tài khoản và bật xác thực hai lớp cho tất cả.'
    ]
  },
  {
    id: 'lich-tat-mo-may-tinh',
    title: 'Lên lịch tắt mở máy tính tự động',
    date: '28/11/2026',
    img: 'image/tat mo tu dong may tinh.jpg',
    excerpt: 'Windows có sẵn Task Scheduler để hẹn giờ tắt, mở máy hoặc chạy sao lưu mà không cần phần mềm ngoài.',
    body: [
      'Mở Task Scheduler, chọn Create Basic Task, đặt tên và thời điểm chạy. Với tác vụ tắt máy, chọn Start a program và nhập shutdown, phần tham số thêm /s /t 60 để máy tắt sau 60 giây.',
      'Muốn hẹn giờ mở máy, cần bật tính năng đánh thức trong BIOS/UEFI (RTC Wake hoặc Wake on RTC). Không phải bo mạch nào cũng hỗ trợ, nên kiểm tra tài liệu của mainboard trước.',
      'Với máy dùng để sao lưu hoặc tải dữ liệu ban đêm, nên đặt lịch vào khung giờ ít sử dụng và kiểm tra lại sau vài ngày để chắc tác vụ chạy đúng.'
    ]
  }
];

function homeBody() {
  function miniItem(c, href) {
    return (
      '<a class="mini" href="' + href + '">' +
      '<img src="' + c.img + '" alt="' + c.t + '" loading="lazy" width="168" height="128">' +
      '<div class="mini__body"><h4>' + c.t + '</h4><p>' + c.d + '</p></div>' +
      '</a>'
    );
  }

  const featured = [
    { t: 'Sửa máy in tận nơi', d: 'Kẹt giấy, mờ bản in, lỗi bo mạch – xử lý trong ngày.', img: 'image/sua-may-in-1-1.jpg', href: 'may-in.html' },
    { t: 'Lắp camera cho quán Cafe', d: 'Tư vấn vị trí, số lượng camera tối ưu chi phí.', img: 'image/lap-dat-camera-quan-sat-cho-quan-cafe.jpg', href: 'camera.html' },
    { t: 'Lắp camera cho công ty', d: 'Giám sát kho xưởng, văn phòng, xem từ xa trên điện thoại.', img: 'image/lap-dat-camera-cho-cong-ty.jpg', href: 'camera.html' },
    { t: 'Thay bàn phím Laptop', d: 'Khắc phục liệt phím, mất chữ, phím bấm kém.', img: 'image/ban-phim-laptop-macbook.jpg', href: 'sua-chua-may-tinh-laptop.html' },
    { t: 'Thay pin Laptop', d: 'Pin chính hãng, thời lượng ổn định, an toàn khi sạc.', img: 'image/thay pin may tinh.jpg', href: 'sua-chua-may-tinh-laptop.html' },
    { t: 'Thay ổ cứng máy tính', d: 'Nâng cấp SSD, tăng tốc khởi động và mở ứng dụng.', img: 'image/thay o cung may tinh.jpg', href: 'may-tinh-ban.html' }
  ].map(function (c) {
    return S.card({ title: c.t, text: c.d, img: c.img, href: c.href });
  }).join('');

  const atHome = [
    { t: 'Cài đặt máy tính tại nhà', d: 'Windows, Office, driver, phần mềm cơ bản.', img: 'image/cai dat win tai nha.jpg' },
    { t: 'Nạp mực máy in tại nhà', d: 'Đổ mực đúng loại, vệ sinh trống, in thử trước khi giao.', img: 'image/nap muc may in tai nha.jpg' },
    { t: 'Sửa chữa camera tại nhà', d: 'Mất hình, mất kết nối, hỏng nguồn, lỗi đầu ghi.', img: 'image/sua chua camera tai nha.jpg' }
  ].map(function (c) {
    return S.card({ title: c.t, text: c.d, img: c.img });
  }).join('');

  const cameras = [
    { t: 'Lắp đặt camera cho cửa hàng', d: 'Theo dõi ra vào, bảo vệ tài sản 24/7.', img: 'image/lap-dat-camera-quan-sat-cho-cua-hang.jpg' },
    { t: 'Lắp đặt camera tại nhà', d: 'Bảo vệ gia đình, xem lại mọi lúc trên điện thoại.', img: 'image/lap dat camera tai nha.jpg' },
    { t: 'Lắp đặt camera wifi', d: 'Không cần đi dây mạng phức tạp, lắp nhanh gọn.', img: 'image/lap dat camera wifi.jpg' }
  ].map(function (c) {
    return S.card({ title: c.t, text: c.d, img: c.img, href: 'camera.html' });
  }).join('');

  const desktops = [
    { t: 'Thay nguồn máy tính', d: 'Nguồn chính hãng, công suất phù hợp cấu hình.', img: 'image/thay nguon may tinh ban.jpg' },
    { t: 'Thay main máy tính bàn', d: 'Chẩn đoán đúng lỗi, thay bo mạch tương thích.', img: 'image/thay main may tinh ban.webp' },
    { t: 'Nâng cấp máy tính', d: 'RAM, SSD, card màn hình – chạy nhanh hơn rõ rệt.', img: 'image/nang cap may tinh.png' }
  ].map(function (c) {
    return miniItem(c, 'may-tinh-ban.html');
  }).join('');

  const laptops = [
    { t: 'Nâng cấp RAM - Ổ cứng', d: 'Tăng tốc xử lý, mở nhiều ứng dụng cùng lúc.', img: 'image/nang-cap-ram-laptop-o cung laptop.webp' },
    { t: 'Thay màn hình Laptop', d: 'Màn hình đa dạng dòng máy, hiển thị sắc nét.', img: 'image/thay man hinh laptop.jpg' },
    { t: 'Thay bàn phím Laptop', d: 'Thay cả cụm hoặc từng phím theo tình trạng máy.', img: 'image/thay-ban-phim-laptop 2.jpg' }
  ].map(function (c) {
    return miniItem(c, 'sua-chua-may-tinh-laptop.html');
  }).join('');

  const steps = [
    { t: 'Gọi điện hoặc Zalo', d: 'Mô tả tình trạng máy, đặt lịch theo thời gian bạn chọn.' },
    { t: 'Kiểm tra &amp; báo giá', d: 'Kỹ thuật viên kiểm tra tại nhà, báo chi phí trước khi sửa.' },
    { t: 'Sửa chữa', d: 'Xử lý tại chỗ hoặc mang về cửa hàng với trường hợp phức tạp.' },
    { t: 'Bàn giao &amp; bảo hành', d: 'Chạy thử cùng khách, ghi phiếu bảo hành rõ ràng.' }
  ].map(function (item, i) {
    return (
      '<li class="step">' +
      '<span class="step__num">0' + (i + 1) + '</span>' +
      '<h3>' + item.t + '</h3>' +
      '<p>' + item.d + '</p>' +
      '</li>'
    );
  }).join('');

  const highlights = [
    { icon: 'zap', t: '30 phút có mặt', d: 'Trong khu vực Tuy Phước Bắc và lân cận' },
    { icon: 'shield', t: 'Báo giá trước', d: 'Không phát sinh chi phí ngoài thỏa thuận' },
    { icon: 'tool', t: 'Kiểm tra miễn phí', d: 'Tư vấn đúng lỗi, đúng giải pháp' },
    { icon: 'clock', t: 'Hỗ trợ 7:00 – 20:00', d: 'Hotline trực cả Chủ nhật' }
  ].map(function (h) {
    return (
      '<div class="highlight">' +
      '<span class="highlight__icon">' + S.icon(h.icon) + '</span>' +
      '<div><strong>' + h.t + '</strong><span>' + h.d + '</span></div>' +
      '</div>'
    );
  }).join('');

  return (
    /* Hero */
    '<section class="hero">' +
    '<div class="wrap hero__grid">' +
    '<div class="hero__copy">' +
    '<span class="eyebrow eyebrow--light">Tuân Nguyễn Computer · Tuy Phước Bắc, Gia Lai</span>' +
    '<h1>Sửa chữa <span class="hl">máy tính</span>, máy in &amp; camera <span class="hl">tận nhà sau 30 phút</span></h1>' +
    '<p class="hero__lead">Kiểm tra miễn phí – báo giá trước khi sửa – bảo hành theo linh kiện. Phục vụ tại nhà, cửa hàng và văn phòng trong khu vực Tuy Phước Bắc và lân cận.</p>' +
    '<div class="hero__actions">' +
    '<a class="btn btn--accent btn--lg" href="tel:' + P.phone + '">' + S.icon('phone') + 'Gọi ' + P.phoneDisplay + '</a>' +
    '<a class="btn btn--ghost btn--lg" href="#dich-vu">Xem dịch vụ</a>' +
    '</div>' +
    '<ul class="hero__points">' +
    '<li>' + S.icon('check') + 'Kiểm tra miễn phí</li>' +
    '<li>' + S.icon('check') + 'Có mặt sau 30 phút</li>' +
    '<li>' + S.icon('check') + 'Bảo hành rõ ràng</li>' +
    '</ul>' +
    '</div>' +
    '<div class="hero__media">' +
    '<img class="hero__img" src="image/maytinh8.jpg" alt="Kỹ thuật viên Tuân Nguyễn Computer sửa chữa máy tính tại nhà" width="720" height="540" fetchpriority="high">' +
    '<div class="hero__badge">' +
    '<span class="hero__badge-icon">' + S.icon('clock') + '</span>' +
    '<span><strong>30 phút</strong><small>có mặt tại nhà</small></span>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '</section>' +

    /* Highlights */
    '<section class="highlights"><div class="wrap highlights__grid">' + highlights + '</div></section>' +

    /* Dich vu noi bat */
    S.section({
      id: 'dich-vu',
      head: S.sectionHead({
        eyebrow: 'Dịch vụ',
        title: 'Dịch vụ nổi bật',
        sub: 'Các hạng mục khách hàng gọi nhiều nhất: máy in, camera, laptop và máy tính bàn.',
        link: { href: 'bao-gia.html', label: 'Xem báo giá' }
      }),
      body: '<div class="card-grid card-grid--3">' + featured + '</div>'
    }) +

    /* Dich vu tai nha + aside */
    '<section class="section section--alt">' +
    '<div class="wrap split">' +
    '<div class="split__main">' +
    S.sectionHead({
      eyebrow: 'Tại nhà',
      title: 'Dịch vụ tại nhà',
      sub: 'Không cần mang máy ra cửa hàng, kỹ thuật viên đến tận nơi xử lý.'
    }) +
    '<div class="card-grid card-grid--3">' + atHome + '</div>' +
    '</div>' +
    '<aside class="split__aside">' +
    '<div class="aside-card">' +
    '<span class="eyebrow">Tư vấn miễn phí</span>' +
    '<h2>Gọi Mr. Tuân</h2>' +
    '<p>Mô tả tình trạng máy, chúng tôi tư vấn hướng xử lý và báo giá trước khi đến.</p>' +
    '<a class="aside-card__phone" href="tel:' + P.phone + '">' + S.icon('phone') + P.phoneDisplay + '</a>' +
    '<a class="btn btn--accent btn--block" href="lien-he.html">Đặt lịch tại nhà</a>' +
    '<ul class="aside-card__list">' +
    '<li>' + S.icon('check') + 'Có mặt sau 30 phút</li>' +
    '<li>' + S.icon('check') + 'Làm việc 7:00 – 20:00</li>' +
    '<li>' + S.icon('check') + 'Nhận sửa cho cơ quan, cửa hàng</li>' +
    '</ul>' +
    '</div>' +
    '</aside>' +
    '</div>' +
    '</section>' +

    /* Camera */
    S.section({
      head: S.sectionHead({
        eyebrow: 'Camera',
        title: 'Dịch vụ camera giám sát',
        sub: 'Khảo sát, tư vấn vị trí và lắp đặt camera cho nhà ở, cửa hàng, quán cafe, công ty.',
        link: { href: 'camera.html', label: 'Chi tiết camera' }
      }),
      body: '<div class="card-grid card-grid--3">' + cameras + '</div>'
    }) +

    /* May tinh ban & laptop */
    '<section class="section section--alt">' +
    '<div class="wrap">' +
    S.sectionHead({
      eyebrow: 'Máy tính',
      title: 'Máy tính bàn &amp; Laptop',
      sub: 'Sửa chữa, nâng cấp và thay thế linh kiện cho cả máy để bàn và laptop.'
    }) +
    '<div class="two-col">' +
    '<div class="two-col__col">' +
    '<div class="two-col__head"><h3>Máy tính bàn</h3><a href="may-tinh-ban.html">Xem tất cả' + S.icon('arrow', 'icon--sm') + '</a></div>' +
    '<div class="mini-list">' + desktops + '</div>' +
    '</div>' +
    '<div class="two-col__col">' +
    '<div class="two-col__head"><h3>Laptop</h3><a href="sua-chua-may-tinh-laptop.html">Xem tất cả' + S.icon('arrow', 'icon--sm') + '</a></div>' +
    '<div class="mini-list">' + laptops + '</div>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '</section>' +

    /* Quy trinh */
    S.section({
      modifier: 'section--process',
      head: S.sectionHead({
        eyebrow: 'Quy trình',
        title: 'Chỉ 4 bước, không phức tạp',
        sub: 'Bạn chỉ cần gọi điện, phần còn lại chúng tôi lo.'
      }),
      body: '<ol class="steps">' + steps + '</ol>'
    }) +

    /* Danh gia */
    '<section class="section section--rating" id="danh-gia">' +
    '<div class="wrap">' +
    '<div class="rating-card">' +
    '<span class="eyebrow">Đánh giá khách hàng</span>' +
    '<h2>Bạn thấy dịch vụ của chúng tôi thế nào?</h2>' +
    '<p class="rating-card__sub">Chấm điểm bằng cách chạm vào ngôi sao. Ý kiến của bạn giúp chúng tôi phục vụ tốt hơn.</p>' +
    ratingWidget() +
    '</div>' +
    '</div>' +
    '</section>' +

    /* Tin tuc */
    S.section({
      head: S.sectionHead({
        eyebrow: 'Tin tức',
        title: 'Mẹo hay cho máy tính của bạn',
        sub: 'Những hướng dẫn ngắn, dễ làm tại nhà.',
        link: { href: 'tin-tuc.html', label: 'Xem tất cả' }
      }),
      body: '<div class="news-grid">' + POSTS.slice(0, 3).map(newsCard).join('') + '</div>'
    }) +

    S.ctaBand({})
  );
}

/* ==================================================================
 *  Trang dịch vụ
 * ================================================================== */

function servicePage(cfg) {
  const cards = cfg.cards.map(function (c) {
    return S.card({ title: c.t, text: c.d, img: c.img, href: c.href, badge: c.badge });
  }).join('');

  const intro = cfg.intro
    ? '<div class="prose">' + cfg.intro.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>'
    : '';

  const listBlock = cfg.list
    ? '<div class="feature-list">' +
      cfg.list.map(function (item) { return '<div class="feature-list__item">' + S.icon('check') + '<span>' + item + '</span></div>'; }).join('') +
      '</div>'
    : '';

  return (
    S.pageHead({ title: cfg.title, lead: cfg.lead, crumbs: [{ label: cfg.crumb }] }) +
    '<section class="section section--tight">' +
    '<div class="wrap">' +
    intro +
    (cfg.cards.length ? S.cardGrid(cards) : '') +
    (listBlock ? '<div class="panel">' + listBlock + '</div>' : '') +
    '</div>' +
    '</section>' +
    (cfg.faq ? S.section({ modifier: 'section--alt', head: S.sectionHead({ eyebrow: 'Hỏi đáp', title: 'Câu hỏi thường gặp' }), body: S.faqBlock(cfg.faq) }) : '') +
    S.ctaBand({ title: cfg.ctaTitle, text: cfg.ctaText })
  );
}

function pageMayTinhBan() {
  return servicePage({
    title: 'Máy Tính Bàn',
    lead: 'Lắp ráp, nâng cấp và sửa chữa máy tính bàn theo đúng nhu cầu: văn phòng, học tập, gaming, đồ họa. Tư vấn cấu hình phù hợp ngân sách.',
    crumb: 'Máy tính bàn',
    intro: [
      'Máy tính bàn dễ nâng cấp và bền bỉ hơn laptop, nhưng cũng dễ gặp lỗi nguồn, mainboard hoặc ổ cứng sau thời gian dài sử dụng. Chúng tôi kiểm tra từng linh kiện để xác định đúng nguyên nhân thay vì thay thế dàn trải.'
    ],
    cards: [
      { t: 'Máy tính bàn Gaming', d: 'Cấu hình mạnh, tản nhiệt tốt, chơi mượt các tựa game nặng.', img: 'image/maytinh1.jpg' },
      { t: 'Máy tính bàn Văn phòng', d: 'Gọn nhẹ, tiết kiệm điện, đáp ứng tốt công việc hằng ngày.', img: 'image/maytinh2.jpg' },
      { t: 'Máy tính bàn Đồ họa', d: 'Cấu hình cho dựng phim, thiết kế, render ổn định.', img: 'image/maytinh3.jpg' },
      { t: 'Máy tính bàn Mini', d: 'Nhỏ gọn, phù hợp không gian làm việc hạn chế.', img: 'image/maytinh4.jpg' },
      { t: 'Nâng cấp cấu hình', d: 'Nâng RAM, SSD, card màn hình giúp máy chạy nhanh hơn.', img: 'image/nang cap may tinh.png' },
      { t: 'Thay main, nguồn', d: 'Chẩn đoán lỗi phần cứng, thay linh kiện tương thích.', img: 'image/thay main may tinh ban.webp' }
    ],
    list: [
      'Vệ sinh máy, tra keo tản nhiệt, xử lý máy nóng và tự tắt.',
      'Cài Windows, driver, phần mềm văn phòng tận nhà.',
      'Nâng cấp SSD giúp khởi động nhanh, mở ứng dụng mượt.',
      'Thay nguồn, mainboard, tản nhiệt khi linh kiện hỏng.'
    ],
    faq: S.FAQS,
    ctaTitle: 'Máy tính bàn của bạn đang gặp lỗi?',
    ctaText: 'Gọi để được kiểm tra miễn phí và báo giá trước khi sửa chữa.'
  });
}

function pageSuaChuaMayTinh() {
  return servicePage({
    title: 'Sửa Chữa Máy Tính – Laptop',
    lead: 'Sửa máy tính, laptop mọi lỗi: phần cứng, phần mềm, virus, màn hình, bàn phím, pin. Kiểm tra miễn phí, báo giá trước khi sửa.',
    crumb: 'Sửa chữa máy tính - Laptop',
    intro: [
      'Máy chậm, treo, không lên nguồn, mất tiếng, màn hình sọc hay bàn phím liệt phím đều có thể xử lý. Kỹ thuật viên kiểm tra trực tiếp, giải thích nguyên nhân và chỉ thay linh kiện khi thật sự cần thiết.'
    ],
    cards: [
      { t: 'Sửa lỗi phần cứng', d: 'Chẩn đoán chính xác, thay thế linh kiện chính hãng.', img: 'image/anh-sua-may-tinh-1.jpg' },
      { t: 'Thay màn hình Laptop', d: 'Màn hình đa dạng dòng máy, hiển thị sắc nét.', img: 'image/thay man hinh laptop.jpg' },
      { t: 'Thay bàn phím Laptop', d: 'Khắc phục liệt phím, mất chữ, phím bấm kém.', img: 'image/thay-ban-phim-laptop 2.jpg' },
      { t: 'Thay pin Laptop', d: 'Pin chính hãng, thời lượng ổn định, an toàn.', img: 'image/thay pin may tinh.jpg' },
      { t: 'Nâng cấp RAM - SSD', d: 'Tăng tốc xử lý, khởi động máy nhanh hơn rõ rệt.', img: 'image/nang-cap-ram-laptop-o cung laptop.webp' },
      { t: 'Cài Windows &amp; phần mềm', d: 'Cài hệ điều hành, driver, phần mềm cơ bản tận nhà.', img: 'image/cai dat win tai nha.jpg' }
    ],
    list: [
      'Máy không lên nguồn, tự tắt, tự khởi động lại.',
      'Máy chậm, treo, nóng, quạt kêu to.',
      'Màn hình sọc, mờ, chớp nháy hoặc không hiển thị.',
      'Bàn phím liệt phím, cảm ứng không nhận.',
      'Mất âm thanh, không nhận wifi, không nhận USB.',
      'Dính virus, quảng cáo tự bật, mất dữ liệu.'
    ],
    faq: S.FAQS,
    ctaTitle: 'Máy tính, laptop của bạn bị lỗi?',
    ctaText: 'Mô tả tình trạng qua điện thoại hoặc Zalo để được tư vấn nhanh nhất.'
  });
}

function pageMayIn() {
  return servicePage({
    title: 'Sửa Chữa Máy In',
    lead: 'Sửa máy in laser, phun màu tại cửa hàng và tận nơi: kẹt giấy, mờ bản in, lỗi bo mạch, vệ sinh trống, thay linh kiện chính hãng.',
    crumb: 'Sửa chữa máy in',
    intro: [
      'Máy in là thiết bị dễ gặp sự cố sau một thời gian sử dụng: bản in mờ, kẹt giấy, in ra vệt đen hoặc báo lỗi liên tục. Chúng tôi nhận sửa tại cửa hàng và tận nơi cho hộ gia đình, cửa hàng, văn phòng.'
    ],
    cards: [
      { t: 'Sửa máy in tại cửa hàng', d: 'Kiểm tra, khắc phục lỗi nhanh với dụng cụ chuyên dụng.', img: 'image/sua-may-in-1-1.jpg' },
      { t: 'Sửa máy in tận nơi', d: 'Kỹ thuật viên đến tận nhà/cơ quan, xử lý trong ngày.', img: 'image/sua chua may in 2.jpg' },
      { t: 'Thay vỏ, linh kiện máy in', d: 'Linh kiện chính hãng, máy hoạt động bền bỉ.', img: 'image/thay vo may in.jpg' },
      { t: 'Nạp mực máy in', d: 'Đổ mực đúng loại, vệ sinh trống, in thử trước khi giao.', img: 'image/nap muc may in 2.jpg' }
    ],
    list: [
      'Bản in mờ, thiếu nét, in ra vệt đen hoặc sọc trắng.',
      'Máy kẹt giấy, báo lỗi giấy, không nhận giấy.',
      'Máy không kết nối được với máy tính.',
      'Đèn báo lỗi nhấp nháy, máy không chạy.',
      'Mực in nhanh hết, tràn mực ra ngoài.',
      'Máy in phun bị khô đầu phun, lệch màu.'
    ],
    faq: S.FAQS,
    ctaTitle: 'Máy in của bạn đang báo lỗi?',
    ctaText: 'Gọi để được tư vấn và báo giá sửa máy in nhanh chóng.'
  });
}

function pageNapMuc() {
  return servicePage({
    title: 'Nạp Mực Máy In',
    lead: 'Nạp mực máy in chính hãng, đổ mực tận nơi trong 30 phút, không lem, không kẹt giấy, đúng loại mực cho từng dòng máy.',
    crumb: 'Nạp mực máy in',
    intro: [
      'Nạp mực đúng loại giúp bản in sắc nét và kéo dài tuổi thọ trống, hộp mực. Với khách hàng ở xa, kỹ thuật viên mang thiết bị đến tận nơi để nạp ngay tại chỗ, không cần mang máy đi.'
    ],
    cards: [
      { t: 'Nạp mực tại nhà', d: 'Kỹ thuật viên mang thiết bị đến tận nơi, nạp ngay tại chỗ.', img: 'image/nap muc may in tai nha.jpg' },
      { t: 'Nạp mực tại cửa hàng', d: 'Đổ mực nhanh, vệ sinh trống, in thử trước khi giao.', img: 'image/nap muc may in 2.jpg' },
      { t: 'Vệ sinh &amp; kiểm tra trống', d: 'Xử lý lem mực, bản in mờ, kéo dài tuổi thọ hộp mực.', img: 'image/thay vo may in.jpg' }
    ],
    list: [
      'Nhận nạp mực cho máy in laser đen trắng và máy in màu.',
      'Dùng mực đúng chủng loại theo từng dòng máy.',
      'Vệ sinh trống, gạt mực, kiểm tra bản in thử tại chỗ.',
      'Có mặt sau 30 phút trong khu vực Tuy Phước Bắc, Gia Lai.'
    ],
    faq: S.FAQS,
    ctaTitle: 'Máy in đã hết mực?',
    ctaText: 'Đặt lịch nạp mực tại nhà, kỹ thuật viên có mặt sau 30 phút.'
  });
}

function pageCamera() {
  return servicePage({
    title: 'Lắp Đặt Camera Giám Sát',
    lead: 'Khảo sát, tư vấn và lắp đặt camera quan sát cho nhà ở, cửa hàng, quán cafe, công ty. Hỗ trợ xem camera từ xa trên điện thoại.',
    crumb: 'Camera',
    intro: [
      'Một hệ thống camera hiệu quả không chỉ phụ thuộc vào số lượng camera mà còn ở vị trí lắp đặt, góc nhìn và cách đi dây. Chúng tôi khảo sát thực tế, tư vấn phương án phù hợp nhu cầu và ngân sách trước khi thi công.'
    ],
    cards: [
      { t: 'Camera cho công ty', d: 'Giải pháp giám sát toàn diện văn phòng, kho xưởng.', img: 'image/lap-dat-camera-cho-cong-ty.jpg' },
      { t: 'Camera cho quán Cafe', d: 'Giám sát khu vực kinh doanh, hạn chế thất thoát.', img: 'image/lap-dat-camera-quan-sat-cho-quan-cafe.jpg' },
      { t: 'Camera cho cửa hàng', d: 'Theo dõi ra vào, bảo vệ tài sản 24/7.', img: 'image/lap-dat-camera-quan-sat-cho-cua-hang.jpg' },
      { t: 'Camera tại nhà', d: 'Bảo vệ ngôi nhà, xem lại hình ảnh mọi lúc.', img: 'image/lap dat camera tai nha.jpg' },
      { t: 'Camera Wifi', d: 'Lắp nhanh, không cần đi dây mạng phức tạp.', img: 'image/lap dat camera wifi.jpg' },
      { t: 'Sửa chữa camera', d: 'Khắc phục lỗi mất hình, mất kết nối, hỏng nguồn.', img: 'image/sua chua camera tai nha.jpg' }
    ],
    list: [
      'Khảo sát miễn phí, tư vấn số lượng camera và vị trí tối ưu.',
      'Thi công gọn gàng, đi dây an toàn, không ảnh hưởng thẩm mỹ.',
      'Cài đặt xem camera từ xa trên điện thoại, máy tính.',
      'Hỗ trợ xử lý sự cố mất hình, mất kết nối sau lắp đặt.'
    ],
    faq: S.FAQS,
    ctaTitle: 'Cần lắp camera cho nhà, cửa hàng?',
    ctaText: 'Liên hệ để được khảo sát miễn phí và tư vấn phương án phù hợp.'
  });
}

function pageDichVuTaiNha() {
  return servicePage({
    title: 'Dịch Vụ Tại Nhà',
    lead: 'Sửa chữa máy tính, máy in, camera và nạp mực ngay tại nhà, cửa hàng, văn phòng. Có mặt sau 30 phút, không cần mang máy ra tiệm.',
    crumb: 'Dịch vụ tại nhà',
    intro: [
      'Nhiều sự cố chỉ cần xử lý tại chỗ: cài lại Windows, nạp mực, vệ sinh máy, chỉnh camera mất kết nối. Đội kỹ thuật mang theo dụng cụ và linh kiện thông dụng để xử lý nhanh trong một lần đến.'
    ],
    cards: [
      { t: 'Cài đặt máy tính tại nhà', d: 'Windows, Office, driver, phần mềm cơ bản.', img: 'image/cai dat win tai nha.jpg' },
      { t: 'Nạp mực máy in tại nhà', d: 'Đổ mực đúng loại, vệ sinh trống, in thử tại chỗ.', img: 'image/nap muc may in tai nha.jpg' },
      { t: 'Sửa chữa camera tại nhà', d: 'Mất hình, mất kết nối, hỏng nguồn, lỗi đầu ghi.', img: 'image/sua chua camera tai nha.jpg' },
      { t: 'Vệ sinh máy tính, laptop', d: 'Tra keo tản nhiệt, xử lý máy nóng, quạt kêu to.', img: 'image/Nang-cap-laptop-1.png' }
    ],
    list: [
      'Có mặt sau khoảng 30 phút trong khu vực Tuy Phước Bắc và lân cận.',
      'Làm việc 7:00 – 20:00, kể cả Chủ nhật.',
      'Kiểm tra miễn phí, báo giá trước khi sửa.',
      'Nhận sửa cho hộ gia đình, cửa hàng, văn phòng, công ty.'
    ],
    faq: S.FAQS,
    ctaTitle: 'Đặt lịch kỹ thuật viên đến nhà',
    ctaText: 'Chọn giờ bạn rảnh, chúng tôi có mặt đúng hẹn.'
  });
}

function pageBaoGia() {
  const rows = [
    ['Vệ sinh, bảo trì máy tính / laptop', 'Liên hệ'],
    ['Cài đặt Windows, Office, driver', 'Liên hệ'],
    ['Nâng cấp RAM / ổ cứng SSD', 'Liên hệ'],
    ['Sửa lỗi phần cứng máy tính / laptop', 'Liên hệ'],
    ['Thay màn hình / bàn phím / pin laptop', 'Liên hệ'],
    ['Sửa chữa máy in', 'Liên hệ'],
    ['Nạp mực máy in tại nhà', 'Liên hệ'],
    ['Lắp đặt camera giám sát (theo số lượng)', 'Liên hệ']
  ].map(function (r) {
    return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td></tr>';
  }).join('');

  return (
    S.pageHead({
      title: 'Báo Giá Dịch Vụ',
      lead: 'Chi phí sửa chữa, lắp đặt phụ thuộc vào tình trạng máy và linh kiện thay thế. Liên hệ hotline để được kiểm tra và báo giá chính xác, miễn phí.',
      crumbs: [{ label: 'Báo giá' }]
    }) +
    '<section class="section section--tight">' +
    '<div class="wrap">' +
    '<div class="price-table">' +
    '<table><caption>Bảng giá tham khảo dịch vụ</caption>' +
    '<thead><tr><th scope="col">Hạng mục dịch vụ</th><th scope="col">Chi phí</th></tr></thead>' +
    '<tbody>' + rows + '</tbody>' +
    '</table>' +
    '</div>' +
    '<div class="note-box">' + S.icon('shield') + '<p><strong>Lưu ý:</strong> bảng giá chỉ mang tính tham khảo. Chi phí thực tế phụ thuộc vào tình trạng máy và linh kiện thay thế. Chúng tôi báo giá trước khi sửa, không phát sinh ngoài thỏa thuận.</p></div>' +
    '<div class="info-grid">' +
    '<div class="info-card">' + S.icon('search') + '<h3>Kiểm tra miễn phí</h3><p>Kỹ thuật viên kiểm tra, xác định đúng lỗi trước khi báo giá.</p></div>' +
    '<div class="info-card">' + S.icon('card') + '<h3>Báo giá trước</h3><p>Bạn quyết định sửa hay không, không mất phí kiểm tra.</p></div>' +
    '<div class="info-card">' + S.icon('shield') + '<h3>Bảo hành rõ ràng</h3><p>Thời gian bảo hành ghi trên phiếu giao máy.</p></div>' +
    '</div>' +
    '</div>' +
    '</section>' +
    S.section({
      modifier: 'section--alt',
      head: S.sectionHead({ eyebrow: 'Hỏi đáp', title: 'Câu hỏi thường gặp về báo giá' }),
      body: S.faqBlock(S.FAQS)
    }) +
    S.ctaBand({ title: 'Cần báo giá chính xác?', text: 'Gọi ngay để được tư vấn trong 5 phút, không mất phí kiểm tra.' })
  );
}

function pageThanhLy() {
  return servicePage({
    title: 'Thanh Lý Máy Tính – Linh Kiện',
    lead: 'Danh mục hàng thanh lý (máy tính, laptop, linh kiện) được cập nhật thường xuyên. Liên hệ để biết số lượng, tình trạng và giá hiện có.',
    crumb: 'Thanh lý',
    intro: [
      'Hàng thanh lý đã được kiểm tra kỹ thuật trước khi bán. Số lượng và cấu hình thay đổi theo từng đợt, vì vậy hãy gọi điện để cập nhật danh sách mới nhất thay vì chờ đăng tải.'
    ],
    cards: [
      { t: 'Máy tính bàn thanh lý', d: 'Cấu hình đa dạng, đã kiểm tra kỹ thuật, giá tốt.', img: 'image/maytinh5.jpg' },
      { t: 'Laptop thanh lý', d: 'Máy cũ giữ gìn tốt, phù hợp học tập - văn phòng.', img: 'image/computer science 2.jpg' },
      { t: 'Linh kiện thanh lý', d: 'RAM, ổ cứng, màn hình... còn tốt, đã qua kiểm tra.', img: 'image/computer science 3.jpg' },
      { t: 'Máy in thanh lý', d: 'Máy in còn hoạt động, phù hợp văn phòng nhỏ.', img: 'image/sua chua may in 2.jpg' }
    ],
    list: [
      'Kiểm tra tình trạng máy trước khi bán, nói rõ lỗi (nếu có).',
      'Giá cập nhật theo từng đợt hàng, liên hệ để biết giá hiện tại.',
      'Hỗ trợ cài đặt, vệ sinh máy trước khi giao cho khách.',
      'Có thể thu cũ đổi mới khi bạn nâng cấp máy.'
    ],
    faq: S.FAQS,
    ctaTitle: 'Cần xem hàng thanh lý?',
    ctaText: 'Gọi để được cập nhật danh sách và giá mới nhất trong ngày.'
  });
}

/* ==================================================================
 *  Giới thiệu
 * ================================================================== */

function pageGioiThieu() {
  const values = [
    { icon: 'zap', t: 'Nhanh chóng', d: 'Có mặt sau 30 phút trong khu vực, xử lý gọn trong một lần đến.' },
    { icon: 'shield', t: 'Minh bạch', d: 'Báo giá trước khi sửa, nói rõ linh kiện thay thế và thời gian bảo hành.' },
    { icon: 'tool', t: 'Đúng bệnh', d: 'Kiểm tra từng linh kiện để xử lý đúng nguyên nhân, không thay thế dàn trải.' },
    { icon: 'users', t: 'Tận tâm', d: 'Hỗ trợ cả sau khi sửa, tư vấn cách dùng máy bền và an toàn hơn.' }
  ].map(function (v) {
    return '<div class="info-card">' + S.icon(v.icon) + '<h3>' + v.t + '</h3><p>' + v.d + '</p></div>';
  }).join('');

  const stats = [
    { n: '30 phút', l: 'Thời gian có mặt' },
    { n: '7:00 – 20:00', l: 'Làm việc hằng ngày' },
    { n: 'Tại nhà', l: 'Không cần mang máy đi' },
    { n: '24/7', l: 'Hotline tiếp nhận' }
  ].map(function (s) {
    return '<div class="stat"><strong>' + s.n + '</strong><span>' + s.l + '</span></div>';
  }).join('');

  return (
    S.pageHead({
      title: 'Giới Thiệu Tuân Nguyễn Computer',
      lead: 'Sửa chữa máy tính, laptop, máy in và lắp đặt camera giám sát tại Tuy Phước Bắc, Gia Lai. Làm việc tận tâm, báo giá rõ ràng, hỗ trợ nhanh khi khách cần.',
      crumbs: [{ label: 'Giới thiệu' }]
    }) +
    '<section class="section section--tight"><div class="wrap split split--about">' +
    '<div class="split__main prose">' +
    '<p>Tuân Nguyễn Computer do anh <strong>Nguyễn Công Tuân</strong> phụ trách, chuyên sửa chữa máy tính – laptop, máy in, nạp mực máy in và lắp đặt camera giám sát cho hộ gia đình, cửa hàng, quán cafe và công ty trên địa bàn Tuy Phước Bắc, Gia Lai.</p>' +
    '<p>Công việc chủ yếu được thực hiện tại nhà khách hàng. Kỹ thuật viên mang theo dụng cụ và linh kiện thông dụng để xử lý nhanh, hạn chế việc phải mang máy đi lại nhiều lần.</p>' +
    '<p>Trước khi sửa, khách hàng được kiểm tra miễn phí và báo giá cụ thể. Những hạng mục cần thay linh kiện sẽ được giải thích rõ lý do, loại linh kiện và thời gian bảo hành.</p>' +
    '</div>' +
    '<div class="split__aside">' +
    '<div class="aside-card aside-card--photo">' +
    '<img src="image/anh-sua-may-tinh-1.jpg" alt="Sửa chữa máy tính tại nhà khách hàng" loading="lazy" width="560" height="380">' +
    '<div class="aside-card__body">' +
    '<h3>Làm việc trực tiếp</h3>' +
    '<p>Không qua trung gian, anh Tuân trực tiếp kiểm tra và xử lý máy cho khách.</p>' +
    '</div>' +
    '</div>' +
    '</div>' +
    '</div></section>' +
    '<section class="section section--alt"><div class="wrap">' +
    S.sectionHead({ eyebrow: 'Giá trị', title: 'Chúng tôi làm việc thế nào', sub: 'Bốn nguyên tắc giữ khách hàng quay lại.' }) +
    '<div class="info-grid">' + values + '</div>' +
    '<div class="stats">' + stats + '</div>' +
    '</div></section>' +
    S.section({
      head: S.sectionHead({ eyebrow: 'Quy trình', title: 'Một lần đến, xử lý gọn' }),
      body: '<ol class="steps">' +
        '<li class="step"><span class="step__num">01</span><h3>Tiếp nhận</h3><p>Gọi điện hoặc Zalo, mô tả tình trạng máy.</p></li>' +
        '<li class="step"><span class="step__num">02</span><h3>Kiểm tra</h3><p>Kỹ thuật viên đến tận nơi, kiểm tra miễn phí.</p></li>' +
        '<li class="step"><span class="step__num">03</span><h3>Báo giá</h3><p>Nêu rõ hạng mục, linh kiện và chi phí trước khi sửa.</p></li>' +
        '<li class="step"><span class="step__num">04</span><h3>Bảo hành</h3><p>Bàn giao, chạy thử và ghi phiếu bảo hành.</p></li>' +
        '</ol>'
    }) +
    S.ctaBand({ title: 'Cần kỹ thuật viên đến nhà?', text: 'Gọi ngay, chúng tôi có mặt sau khoảng 30 phút.' })
  );
}

/* ==================================================================
 *  Tin tức
 * ================================================================== */

function pageTinTuc() {
  const articles = POSTS.map(function (post) {
    return (
      '<article class="post" id="' + post.id + '">' +
      '<img class="post__thumb" src="' + post.img + '" alt="' + post.title + '" loading="lazy" width="640" height="360">' +
      '<div class="post__body">' +
      '<span class="news-card__date">' + post.date + '</span>' +
      '<h2>' + post.title + '</h2>' +
      post.body.map(function (p) { return '<p>' + p + '</p>'; }).join('') +
      '</div>' +
      '</article>'
    );
  }).join('');

  return (
    S.pageHead({
      title: 'Tin Tức &amp; Hướng Dẫn',
      lead: 'Mẹo sử dụng máy tính, bảo mật tài khoản và xử lý sự cố thường gặp – viết ngắn gọn, dễ áp dụng tại nhà.',
      crumbs: [{ label: 'Tin tức' }]
    }) +
    '<section class="section section--tight"><div class="wrap"><div class="posts">' + articles + '</div></div></section>' +
    S.ctaBand({ title: 'Máy gặp sự cố khó xử lý?', text: 'Gọi để được kỹ thuật viên kiểm tra trực tiếp.' })
  );
}

/* ==================================================================
 *  Liên hệ
 * ================================================================== */

function pageLienHe() {
  return (
    S.pageHead({
      title: 'Liên Hệ',
      lead: 'Gọi điện, Zalo hoặc gửi yêu cầu bên dưới. Chúng tôi phản hồi trong thời gian sớm nhất trong giờ làm việc 7:00 – 20:00.',
      crumbs: [{ label: 'Liên hệ' }]
    }) +
    '<section class="section section--tight"><div class="wrap contact-layout">' +
    '<div class="contact-info">' +
    '<div class="info-card info-card--contact">' + S.icon('phone') + '<h3>Điện thoại / Zalo</h3><a href="tel:' + P.phone + '">' + P.phoneDisplay + '</a><p>Nguyễn Công Tuân</p></div>' +
    '<div class="info-card info-card--contact">' + S.icon('mail') + '<h3>Email</h3><a href="mailto:' + S.SITE.emailLower + '">' + S.SITE.emailLower + '</a><p>Gửi yêu cầu, hình ảnh lỗi máy</p></div>' +
    '<div class="info-card info-card--contact">' + S.icon('pin') + '<h3>Địa chỉ</h3><span>' + S.SITE.address + '</span><p>Phục vụ tại nhà trong khu vực</p></div>' +
    '<div class="info-card info-card--contact">' + S.icon('clock') + '<h3>Giờ làm việc</h3><span>7:00 – 20:00</span><p>Thứ 2 đến Chủ nhật</p></div>' +
    '</div>' +
    '<div class="contact-form-wrap">' +
    '<form class="contact-form" data-contact-form novalidate>' +
    '<h2>Gửi yêu cầu tư vấn</h2>' +
    '<p class="contact-form__sub">Điền thông tin, chúng tôi sẽ gọi lại để xác nhận lịch.</p>' +
    '<div class="form-row">' +
    '<div class="field"><label for="name">Họ và tên <span>*</span></label><input id="name" name="name" type="text" autocomplete="name" placeholder="Nguyễn Văn A" required></div>' +
    '<div class="field"><label for="phone">Số điện thoại <span>*</span></label><input id="phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="0795 083 864" required></div>' +
    '</div>' +
    '<div class="field"><label for="service">Dịch vụ cần tư vấn</label>' +
    '<select id="service" name="service">' +
    '<option value="">Chọn dịch vụ</option>' +
    '<option>Sửa chữa máy tính - Laptop</option>' +
    '<option>Máy tính bàn</option>' +
    '<option>Sửa chữa máy in</option>' +
    '<option>Nạp mực máy in</option>' +
    '<option>Lắp đặt camera</option>' +
    '<option>Dịch vụ tại nhà khác</option>' +
    '</select></div>' +
    '<div class="field"><label for="message">Mô tả tình trạng <span>*</span></label><textarea id="message" name="message" rows="4" placeholder="Ví dụ: Laptop không lên nguồn, đèn sạc vẫn sáng..." required></textarea></div>' +
    '<button class="btn btn--accent btn--lg btn--block" type="submit">' + S.icon('mail') + 'Gửi yêu cầu</button>' +
    '<p class="form-status" data-form-status role="status" aria-live="polite"></p>' +
    '<p class="contact-form__note">Hoặc gọi trực tiếp <a href="tel:' + P.phone + '">' + P.phoneDisplay + '</a> để được hỗ trợ ngay.</p>' +
    '</form>' +
    '</div>' +
    '</div></section>' +
    '<section class="section section--alt"><div class="wrap">' +
    S.sectionHead({ eyebrow: 'Hỏi đáp', title: 'Câu hỏi thường gặp' }) +
    S.faqBlock(S.FAQS) +
    '</div></section>' +
    S.ctaBand({ title: 'Cần gấp? Gọi ngay', text: 'Hotline tiếp nhận 7:00 – 20:00 hằng ngày, kể cả Chủ nhật.' })
  );
}

/* ==================================================================
 *  Tìm kiếm (client-side, đọc ?q=)
 * ================================================================== */

function pageTimKiem() {
  return (
    S.pageHead({
      title: 'Tìm Kiếm',
      lead: 'Nhập từ khóa để tìm dịch vụ, sản phẩm hoặc bài viết trên website.',
      crumbs: [{ label: 'Tìm kiếm' }]
    }) +
    '<section class="section section--tight"><div class="wrap">' +
    '<form class="search search--page" role="search" action="tim-kiem.html" method="get">' +
    '<label class="sr-only" for="q-page">Tìm kiếm</label>' +
    '<input class="search__input" id="q-page" type="search" name="q" placeholder="Ví dụ: nạp mực, camera, laptop..." autocomplete="off">' +
    '<button class="search__btn" type="submit" aria-label="Tìm kiếm">' + S.icon('search') + '</button>' +
    '</form>' +
    '<p class="search-summary" data-search-summary></p>' +
    '<div class="card-grid card-grid--3" data-search-results></div>' +
    '<div class="empty-state" data-search-empty hidden>' +
    S.icon('search') +
    '<h3>Không tìm thấy kết quả</h3>' +
    '<p>Thử từ khóa khác hoặc gọi <a href="tel:' + P.phone + '">' + P.phoneDisplay + '</a> để được tư vấn trực tiếp.</p>' +
    '</div>' +
    '</div></section>' +
    S.ctaBand({ title: 'Không tìm thấy dịch vụ cần tìm?', text: 'Gọi điện để được tư vấn trực tiếp, miễn phí.' })
  );
}

module.exports = {
  homeBody: homeBody,
  pageMayTinhBan: pageMayTinhBan,
  pageSuaChuaMayTinh: pageSuaChuaMayTinh,
  pageMayIn: pageMayIn,
  pageNapMuc: pageNapMuc,
  pageCamera: pageCamera,
  pageDichVuTaiNha: pageDichVuTaiNha,
  pageBaoGia: pageBaoGia,
  pageThanhLy: pageThanhLy,
  pageGioiThieu: pageGioiThieu,
  pageTinTuc: pageTinTuc,
  pageLienHe: pageLienHe,
  pageTimKiem: pageTimKiem,
  POSTS: POSTS
};
