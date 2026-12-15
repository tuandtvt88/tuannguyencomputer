'use strict';

/* ------------------------------------------------------------------
 *  Cấu hình chung của website
 * ------------------------------------------------------------------ */
const SITE = {
  name: 'Tuân Nguyễn Computer',
  shortName: 'Tuân Nguyễn',
  owner: 'Nguyễn Công Tuân',
  phone: '0795083864',
  phoneDisplay: '079.5083.864',
  email: 'TUANDTVT88@GMAIL.COM',
  emailLower: 'tuandtvt88@gmail.com',
  address: 'Tuy Phước Bắc, Gia Lai',
  zalo: 'https://zalo.me/0795083864',
  area: 'Tuy Phước Bắc, Gia Lai'
};

/* ------------------------------------------------------------------
 *  Menu: đầy đủ tất cả các trang, không còn tab "chết"
 * ------------------------------------------------------------------ */
const SERVICES = [
  { href: 'may-tinh-ban.html', label: 'Máy tính bàn', icon: 'monitor' },
  { href: 'sua-chua-may-tinh-laptop.html', label: 'Sửa chữa máy tính - Laptop', icon: 'tool' },
  { href: 'may-in.html', label: 'Sửa chữa máy in', icon: 'printer' },
  { href: 'nap-muc-may-in.html', label: 'Nạp mực máy in', icon: 'drop' },
  { href: 'camera.html', label: 'Camera giám sát', icon: 'camera' },
  { href: 'dich-vu-tai-nha.html', label: 'Dịch vụ tại nhà', icon: 'truck' }
];

const NAV = [
  { href: 'index.html', label: 'TRANG CHỦ' },
  { href: 'gioi-thieu.html', label: 'GIỚI THIỆU' },
  { label: 'DỊCH VỤ', children: SERVICES },
  { href: 'bao-gia.html', label: 'BÁO GIÁ' },
  { href: 'thanh-ly.html', label: 'THANH LÝ' },
  { href: 'tin-tuc.html', label: 'TIN TỨC' },
  { href: 'lien-he.html', label: 'LIÊN HỆ' }
];

/* ------------------------------------------------------------------
 *  Icon nội tuyến (không phụ thuộc CDN)
 * ------------------------------------------------------------------ */
const ICONS = {
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  search: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
  menu: '<line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>',
  close: '<line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>',
  send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  chevron: '<polyline points="6 9 12 15 18 9"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
  printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  truck: '<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  drop: '<path d="M12 2s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  card: '<rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/>',
  tag: '<path d="M20.6 13.4 12 22l-9-9V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  wifi: '<path d="M5 12.55a11 11 0 0 1 14 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z"/>'
};

function icon(name, cls) {
  const path = ICONS[name] || ICONS.check;
  return (
    '<svg class="icon' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    path +
    '</svg>'
  );
}

/* ------------------------------------------------------------------
 *  Các khối dùng lại
 * ------------------------------------------------------------------ */
function brand(href, modifier) {
  return (
    '<a class="brand' + (modifier ? ' ' + modifier : '') + '" href="' + href + '">' +
    '<img class="brand__logo" src="image/logo.png" alt="Logo ' + SITE.name + '" width="56" height="56">' +
    '<span class="brand__text"><strong>TUÂN NGUYỄN</strong><small>COMPUTER</small></span>' +
    '</a>'
  );
}

function topbar() {
  return (
    '<div class="topbar">' +
    '<div class="wrap topbar__inner">' +
    '<p class="topbar__note">' + icon('zap') +
    '<span>Sửa chữa &amp; lắp đặt tại nhà sau 30 phút – ' + SITE.area + '</span></p>' +
    '<div class="topbar__links">' +
    '<a href="mailto:' + SITE.emailLower + '">' + icon('mail') + '<span>' + SITE.email + '</span></a>' +
    '<span class="topbar__sep" aria-hidden="true"></span>' +
    '<a href="tel:' + SITE.phone + '">' + icon('phone') + '<span>' + SITE.phoneDisplay + '</span></a>' +
    '</div>' +
    '</div>' +
    '</div>'
  );
}

function header(active) {
  return (
    '<header class="site-header">' +
    '<div class="wrap site-header__inner">' +
    brand('index.html') +
    '<form class="search" role="search" action="tim-kiem.html" method="get">' +
    '<label class="sr-only" for="q">Tìm kiếm dịch vụ</label>' +
    '<input class="search__input" id="q" type="search" name="q" placeholder="Tìm dịch vụ, sản phẩm..." autocomplete="off">' +
    '<button class="search__btn" type="submit" aria-label="Tìm kiếm">' + icon('search') + '</button>' +
    '</form>' +
    '<div class="header-actions">' +
    '<a class="hotline" href="tel:' + SITE.phone + '">' +
    '<span class="hotline__icon">' + icon('phone') + '</span>' +
    '<span class="hotline__text"><small>Hotline 24/7</small><strong>' + SITE.phoneDisplay + '</strong></span>' +
    '</a>' +
    '<a class="btn btn--accent btn--sm header-actions__cta" href="lien-he.html">Đặt lịch</a>' +
    '</div>' +
    '</div>' +
    '</header>' +
    nav(active)
  );
}

function nav(active) {
  const isService = SERVICES.some(function (s) { return s.href === active; });

  const items = NAV.map(function (item) {
    if (item.children) {
      const sub = item.children.map(function (child) {
        return (
          '<li><a class="nav-sub__link' + (active === child.href ? ' is-active' : '') + '" href="' + child.href + '">' +
          icon(child.icon) + '<span>' + child.label + '</span></a></li>'
        );
      }).join('');

      return (
        '<li class="nav-item has-sub' + (isService ? ' is-active' : '') + '">' +
        '<button class="nav-link nav-link--toggle" type="button" aria-expanded="false" aria-haspopup="true">' +
        '<span>DỊCH VỤ</span>' + icon('chevron', 'icon--sm') +
        '</button>' +
        '<ul class="nav-sub">' + sub + '</ul>' +
        '</li>'
      );
    }

    return (
      '<li class="nav-item">' +
      '<a class="nav-link' + (active === item.href ? ' is-active' : '') + '" href="' + item.href + '">' + item.label + '</a>' +
      '</li>'
    );
  }).join('');

  return (
    '<nav class="mainnav" aria-label="Menu chính">' +
    '<div class="wrap mainnav__inner">' +
    '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu">' +
    '<span class="nav-toggle__icon">' + icon('menu') + '</span>' +
    '<span class="nav-toggle__icon nav-toggle__icon--close">' + icon('close') + '</span>' +
    '<span>Danh mục</span>' +
    '</button>' +
    '<ul class="nav-list" id="nav-menu">' + items + '</ul>' +
    '<a class="mainnav__call" href="tel:' + SITE.phone + '">' + icon('phone') + '<span>' + SITE.phoneDisplay + '</span></a>' +
    '</div>' +
    '</nav>'
  );
}

const FOOTER_SERVICES = [
  'may-tinh-ban.html', 'sua-chua-may-tinh-laptop.html', 'may-in.html',
  'nap-muc-may-in.html', 'camera.html', 'dich-vu-tai-nha.html'
];

function footer() {
  const serviceLinks = FOOTER_SERVICES.map(function (href) {
    const s = SERVICES.find(function (x) { return x.href === href; });
    return '<li><a href="' + href + '">' + s.label + '</a></li>';
  }).join('');

  return (
    '<footer class="site-footer">' +
    '<div class="wrap footer__grid">' +
    '<div class="footer__brand">' +
    brand('index.html', 'brand--footer') +
    '<p>Chuyên sửa chữa, lắp đặt máy tính – laptop, máy in, camera giám sát và nạp mực máy in tại Tuy Phước Bắc, Gia Lai.</p>' +
    '<div class="footer__badges">' +
    '<a href="tel:' + SITE.phone + '">' + icon('phone') + 'Gọi ngay</a>' +
    '<a href="' + SITE.zalo + '" target="_blank" rel="noopener">Zalo</a>' +
    '<a href="mailto:' + SITE.emailLower + '">' + icon('mail') + 'Email</a>' +
    '</div>' +
    '</div>' +
    '<div class="footer__col">' +
    '<h2>Dịch vụ</h2><ul>' + serviceLinks + '</ul>' +
    '</div>' +
    '<div class="footer__col">' +
    '<h2>Liên kết</h2><ul>' +
    '<li><a href="gioi-thieu.html">Giới thiệu</a></li>' +
    '<li><a href="bao-gia.html">Báo giá dịch vụ</a></li>' +
    '<li><a href="thanh-ly.html">Thanh lý máy tính</a></li>' +
    '<li><a href="tin-tuc.html">Tin tức</a></li>' +
    '<li><a href="lien-he.html">Liên hệ</a></li>' +
    '</ul>' +
    '</div>' +
    '<div class="footer__col footer__col--contact">' +
    '<h2>Thông tin liên hệ</h2>' +
    '<ul class="contact-list">' +
    '<li>' + icon('users') + '<span><strong>' + SITE.owner + '</strong></span></li>' +
    '<li>' + icon('phone') + '<a href="tel:' + SITE.phone + '">' + SITE.phoneDisplay + '</a></li>' +
    '<li>' + icon('pin') + '<span>' + SITE.address + '</span></li>' +
    '<li>' + icon('mail') + '<a href="mailto:' + SITE.emailLower + '">' + SITE.emailLower + '</a></li>' +
    '<li>' + icon('clock') + '<span>Thứ 2 – Chủ nhật: 7:00 – 20:00</span></li>' +
    '</ul>' +
    '</div>' +
    '</div>' +
    '<div class="footer__bottom">' +
    '<div class="wrap footer__bottom-inner">' +
    '<p>© 2026 ' + SITE.name + ' – Sửa chữa máy tính, máy in, camera tại Gia Lai.</p>' +
    '<p>Hotline: <a href="tel:' + SITE.phone + '">' + SITE.phoneDisplay + '</a></p>' +
    '</div>' +
    '</div>' +
    '</footer>'
  );
}

function floating() {
  return (
    '<div class="floating" aria-label="Liên hệ nhanh">' +
    '<button class="floating__btn floating__btn--chat" type="button" data-chat-toggle aria-expanded="false" aria-controls="chat-panel" aria-label="Mở khung chat tư vấn tự động">' +
    icon('chat') + '<span>Chat tư vấn</span>' +
    '<span class="chat__dot" data-chat-dot aria-hidden="true" hidden></span></button>' +
    '<a class="floating__btn floating__btn--zalo" href="' + SITE.zalo + '" target="_blank" rel="noopener" aria-label="Chat Zalo">' +
    icon('chat') + '<span>Zalo</span></a>' +
    '<a class="floating__btn floating__btn--phone" href="tel:' + SITE.phone + '" aria-label="Gọi điện thoại">' +
    icon('phone') + '<span>Gọi ngay</span></a>' +
    '</div>' +
    '<button class="to-top" type="button" aria-label="Về đầu trang">' +
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>' +
    '</button>'
  );
}

/* ------------------------------------------------------------------
 *  Khung chat tư vấn tự động
 * ------------------------------------------------------------------ */
function chatWidget() {
  const quick = [
    ['Bảng giá dịch vụ', 'Bảng giá'],
    ['Sửa máy tính laptop', 'Sửa máy tính'],
    ['Sửa máy in', 'Máy in'],
    ['Nạp mực máy in', 'Nạp mực'],
    ['Lắp camera', 'Camera'],
    ['Giờ làm việc', 'Giờ làm việc']
  ].map(function (q) {
    return '<button type="button" data-chat-quick="' + q[0] + '">' + q[1] + '</button>';
  }).join('');

  return (
    '<div class="chat" data-chat>' +
    '<section class="chat__panel" id="chat-panel" role="dialog" aria-modal="false" aria-labelledby="chat-title" data-chat-panel hidden>' +
    '<header class="chat__head">' +
    '<span class="chat__avatar" aria-hidden="true">' + icon('chat') + '</span>' +
    '<div class="chat__id"><strong id="chat-title">Trợ lý Tuân Nguyễn</strong>' +
    '<span><i class="chat__online" aria-hidden="true"></i>Trả lời tự động</span></div>' +
    '<button class="chat__close" type="button" data-chat-close aria-label="Đóng khung chat">' + icon('close') + '</button>' +
    '</header>' +
    '<div class="chat__body" data-chat-log role="log" aria-live="polite" aria-label="Nội dung hội thoại"></div>' +
    '<div class="chat__chips" aria-label="Câu hỏi gợi ý">' + quick + '</div>' +
    '<form class="chat__form" data-chat-form>' +
    '<label class="sr-only" for="chat-input">Nhập câu hỏi</label>' +
    '<input id="chat-input" data-chat-input type="text" name="message" placeholder="Nhập câu hỏi của bạn…" autocomplete="off" enterkeyhint="send" maxlength="300">' +
    '<button type="submit" aria-label="Gửi tin nhắn">' + icon('send') + '</button>' +
    '</form>' +
    '<p class="chat__note">Trợ lý tự động · Cần gặp kỹ thuật viên: <a href="tel:' + SITE.phone + '">' + SITE.phoneDisplay + '</a></p>' +
    '</section>' +
    '</div>'
  );
}

/* ------------------------------------------------------------------
 *  Trang hoàn chỉnh
 * ------------------------------------------------------------------ */
function shell(opts) {
  const title = opts.title
    ? opts.title + ' | ' + SITE.name
    : SITE.name + ' – Sửa chữa máy tính, máy in, camera tại Gia Lai';

  return (
    '<!DOCTYPE html>\n' +
    '<html lang="vi">\n' +
    '<head>\n' +
    '<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<title>' + title + '</title>\n' +
    '<meta name="description" content="' + (opts.description || 'Dịch vụ sửa chữa máy tính, laptop, máy in, nạp mực máy in và lắp đặt camera giám sát tại Tuy Phước Bắc, Gia Lai. Có mặt sau 30 phút, kiểm tra miễn phí, báo giá trước khi sửa.') + '">\n' +
    '<meta name="theme-color" content="#0b6fc2">\n' +
    '<link rel="icon" type="image/png" href="image/logo.png">\n' +
    '<link rel="preconnect" href="https://fonts.googleapis.com">\n' +
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n' +
    '<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap" rel="stylesheet">\n' +
    '<link rel="stylesheet" href="style/index.css">\n' +
    '</head>\n' +
    '<body>\n' +
    '<a class="skip-link" href="#main">Bỏ qua điều hướng</a>\n' +
    topbar() + '\n' + header(opts.active) + '\n' +
    '<main id="main">\n' + opts.body + '\n</main>\n' +
    footer() + '\n' + floating() + '\n' + chatWidget() + '\n' +
    '<script src="script/site.js" defer></script>\n' +
    '<script src="script/chat.js" defer></script>\n' +
    '<script src="script/snow.js" defer></script>\n' +
    '</body>\n' +
    '</html>\n'
  );
}

/* ------------------------------------------------------------------
 *  Helper dựng nội dung
 * ------------------------------------------------------------------ */
function pageHead(opts) {
  const crumbs = ['<a href="index.html">Trang chủ</a>']
    .concat((opts.crumbs || []).map(function (c) {
      return c.href ? '<a href="' + c.href + '">' + c.label + '</a>' : '<span aria-current="page">' + c.label + '</span>';
    }))
    .join('<span class="crumbs__sep" aria-hidden="true">/</span>');

  return (
    '<section class="page-head">' +
    '<div class="wrap">' +
    '<nav class="crumbs" aria-label="Breadcrumb">' + crumbs + '</nav>' +
    '<h1>' + opts.title + '</h1>' +
    (opts.lead ? '<p class="page-head__lead">' + opts.lead + '</p>' : '') +
    '</div>' +
    '</section>'
  );
}

function sectionHead(opts) {
  return (
    '<div class="section__head">' +
    (opts.eyebrow ? '<span class="eyebrow">' + opts.eyebrow + '</span>' : '') +
    '<h2 class="section__title">' + opts.title + '</h2>' +
    (opts.sub ? '<p class="section__sub">' + opts.sub + '</p>' : '') +
    (opts.link ? '<a class="section__link" href="' + opts.link.href + '">' + opts.link.label + icon('arrow') + '</a>' : '') +
    '</div>'
  );
}

function card(opts) {
  const tag = opts.href ? 'a' : 'div';
  return (
    '<' + tag + ' class="svc-card' + (opts.className ? ' ' + opts.className : '') + '"' +
    (opts.href ? ' href="' + opts.href + '"' : '') + '>' +
    '<div class="svc-card__thumb"><img src="' + opts.img + '" alt="' + (opts.alt || opts.title) + '" loading="lazy" width="480" height="300">' +
    (opts.badge ? '<span class="svc-card__badge">' + opts.badge + '</span>' : '') +
    '</div>' +
    '<div class="svc-card__body">' +
    '<h3>' + opts.title + '</h3>' +
    (opts.text ? '<p>' + opts.text + '</p>' : '') +
    (opts.href ? '<span class="svc-card__more">Xem chi tiết' + icon('arrow', 'icon--sm') + '</span>' : '') +
    '</div>' +
    '</' + tag + '>'
  );
}

function cardGrid(cards) {
  const inner = Array.isArray(cards) ? cards.join('') : cards;
  return '<div class="card-grid">' + inner + '</div>';
}

function section(opts) {
  return (
    '<section class="section' + (opts.modifier ? ' ' + opts.modifier : '') + '"' + (opts.id ? ' id="' + opts.id + '"' : '') + '>' +
    '<div class="wrap">' +
    (opts.head ? opts.head : '') +
    opts.body +
    '</div>' +
    '</section>'
  );
}

function ctaBand(opts) {
  const o = opts || {};
  return (
    '<section class="cta-band">' +
    '<div class="wrap cta-band__inner">' +
    '<div class="cta-band__text">' +
    '<h2>' + (o.title || 'Cần tư vấn nhanh?') + '</h2>' +
    '<p>' + (o.text || 'Gọi ngay để được kiểm tra miễn phí và báo giá trước khi sửa chữa.') + '</p>' +
    '</div>' +
    '<div class="cta-band__actions">' +
    '<a class="btn btn--accent btn--lg" href="tel:' + SITE.phone + '">' + icon('phone') + 'Gọi ' + SITE.phoneDisplay + '</a>' +
    '<a class="btn btn--ghost btn--lg" href="' + (o.link || 'lien-he.html') + '">' + (o.linkLabel || 'Đặt lịch') + '</a>' +
    '</div>' +
    '</div>' +
    '</section>'
  );
}

const FAQS = [
  {
    q: 'Thời gian có mặt tại nhà là bao lâu?',
    a: 'Với khu vực Tuy Phước Bắc (Gia Lai) và lân cận, kỹ thuật viên thường có mặt sau khoảng 30 phút kể từ khi xác nhận lịch. Trường hợp ngoài giờ hoặc khu vực xa, chúng tôi sẽ báo thời gian cụ thể qua điện thoại.'
  },
  {
    q: 'Có mất phí kiểm tra không?',
    a: 'Kiểm tra và tư vấn ban đầu miễn phí. Chi phí sửa chữa, thay thế linh kiện sẽ được báo trước để bạn quyết định, không phát sinh ngoài thỏa thuận.'
  },
  {
    q: 'Bảo hành như thế nào?',
    a: 'Mỗi hạng mục có thời gian bảo hành khác nhau tùy theo linh kiện và dịch vụ. Thời gian bảo hành được ghi rõ trên phiếu giao máy khi hoàn tất.'
  },
  {
    q: 'Có nhận sửa tại nhà cho cơ quan, cửa hàng không?',
    a: 'Có. Chúng tôi nhận sửa chữa, bảo trì tại nhà, cửa hàng, văn phòng, công ty trong khu vực Tuy Phước Bắc và lân cận, có xuất hóa đơn khi khách hàng yêu cầu.'
  }
];

function faqBlock(items) {
  return (
    '<div class="faq">' +
    items.map(function (item) {
      return (
        '<details class="faq__item">' +
        '<summary class="faq__q">' + item.q + icon('chevron') + '</summary>' +
        '<div class="faq__a"><p>' + item.a + '</p></div>' +
        '</details>'
      );
    }).join('') +
    '</div>'
  );
}

module.exports = {
  SITE: SITE,
  NAV: NAV,
  SERVICES: SERVICES,
  icon: icon,
  shell: shell,
  pageHead: pageHead,
  sectionHead: sectionHead,
  section: section,
  card: card,
  cardGrid: cardGrid,
  ctaBand: ctaBand,
  faqBlock: faqBlock,
  FAQS: FAQS,
  brand: brand
};
