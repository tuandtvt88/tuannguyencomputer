/* ==================================================================
   Tuân Nguyễn Computer – tương tác giao diện
   ------------------------------------------------------------------
   1. Menu mobile + menu con "Dịch vụ"
   2. Chấm sao đánh giá (tô từ trái sang phải, ghi nhớ lựa chọn)
   3. Kiểm tra form liên hệ
   4. Tìm kiếm phía trình duyệt cho trang tim-kiem.html
   5. Nút về đầu trang
   ================================================================== */
(function () {
  'use strict';

  var doc = document;
  var ARROW =
    '<svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';

  /* ----------------------------------------------------------------
   * 1. Menu
   * ---------------------------------------------------------------- */
  var navToggle = doc.querySelector('.nav-toggle');
  var navList = doc.getElementById('nav-menu');

  function closeMobileNav() {
    if (navList) navList.classList.remove('is-open');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle && navList) {
    navToggle.addEventListener('click', function () {
      var open = navList.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var subToggles = doc.querySelectorAll('.nav-link--toggle');
  Array.prototype.forEach.call(subToggles, function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var parent = btn.closest('.has-sub');
      if (!parent) return;
      var open = parent.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });

  doc.addEventListener('click', function (e) {
    // Bấm ra ngoài menu con thì đóng lại
    if (!e.target.closest('.has-sub')) {
      Array.prototype.forEach.call(doc.querySelectorAll('.has-sub.is-open'), function (item) {
        item.classList.remove('is-open');
        var btn = item.querySelector('.nav-link--toggle');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }
    // Bấm ra ngoài thanh menu (trên mobile) thì đóng menu
    if (navList && navList.classList.contains('is-open') && !e.target.closest('.mainnav')) {
      closeMobileNav();
    }
  });

  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMobileNav();
      Array.prototype.forEach.call(doc.querySelectorAll('.has-sub.is-open'), function (item) {
        item.classList.remove('is-open');
      });
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 960) closeMobileNav();
  });

  /* ----------------------------------------------------------------
   * 2. Chấm sao
   *    Sao 1 → 5 xếp từ trái sang phải. JS bật .is-on cho các sao
   *    từ 1 đến sao được chọn nên luôn tô đúng chiều trái ➜ phải.
   * ---------------------------------------------------------------- */
  var rating = doc.querySelector('[data-rating]');

  if (rating) {
    var ratingText = rating.querySelector('[data-rating-text]');
    var LABELS = {
      1: 'Rất không hài lòng',
      2: 'Không hài lòng',
      3: 'Bình thường',
      4: 'Hài lòng',
      5: 'Rất hài lòng'
    };

    var showRating = function (value) {
      if (!ratingText) return;
      var n = Number(value);
      ratingText.textContent = n + '/5 sao – ' + LABELS[n];
      ratingText.classList.add('is-active');
    };

    var starLabels = Array.prototype.slice.call(rating.querySelectorAll('.rating__stars label'));
    var starBox = rating.querySelector('.rating__stars');
    var current = 0;

    var paint = function (n) {
      var value = Math.max(0, Math.min(5, Number(n) || 0));
      starLabels.forEach(function (label, i) {
        label.classList.toggle('is-on', i < value);
      });
    };

    var selectStar = function (input) {
      current = Number(input.value);
      paint(current);
      showRating(current);
      try {
        localStorage.setItem('tnc-rating', String(current));
      } catch (err) { /* trình duyệt chặn localStorage */ }
    };

    var ratingInputs = rating.querySelectorAll('input[name="rating"]');

    Array.prototype.forEach.call(ratingInputs, function (input) {
      input.addEventListener('change', function () {
        if (input.checked) selectStar(input);
      });
    });

    // Rê chuột để xem trước: vẫn tô từ trái sang phải
    if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      starLabels.forEach(function (label, i) {
        label.addEventListener('mouseenter', function () { paint(i + 1); });
      });
      if (starBox) {
        starBox.addEventListener('mouseleave', function () { paint(current); });
      }
    }

    try {
      var saved = localStorage.getItem('tnc-rating');
      if (saved) {
        var savedInput = rating.querySelector('#star-' + saved);
        if (savedInput) {
          savedInput.checked = true;
          selectStar(savedInput);
        }
      }
    } catch (err) { /* bỏ qua */ }
  }

  /* ----------------------------------------------------------------
   * 3. Form liên hệ
   * ---------------------------------------------------------------- */
  var forms = doc.querySelectorAll('[data-contact-form]');

  Array.prototype.forEach.call(forms, function (form) {
    var status = form.querySelector('[data-form-status]');
    var fields = form.querySelectorAll('input, select, textarea');

    form.setAttribute('novalidate', 'novalidate');

    var setStatus = function (message, type) {
      if (!status) return;
      status.textContent = message;
      status.className = 'form-status' + (type ? ' is-' + type : '');
    };

    var fieldOf = function (el) {
      return el.closest('.field') || el.parentNode;
    };

    var checkField = function (el) {
      var value = (el.value || '').trim();
      var valid = true;

      if (el.hasAttribute('required') && !value) {
        valid = false;
      }

      if (valid && el.type === 'tel' && value) {
        var digits = value.replace(/[^\d+]/g, '');
        valid = digits.length >= 9 && digits.length <= 13;
      }

      if (valid && el.type === 'email' && value) {
        valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
      }

      var box = fieldOf(el);
      if (box && box.classList) box.classList.toggle('is-invalid', !valid);
      return valid;
    };

    Array.prototype.forEach.call(fields, function (el) {
      el.addEventListener('input', function () {
        if (fieldOf(el).classList.contains('is-invalid')) checkField(el);
        if (status && status.textContent) setStatus('', '');
      });
      el.addEventListener('blur', function () {
        if (el.hasAttribute('required')) checkField(el);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var firstInvalid = null;
      Array.prototype.forEach.call(fields, function (el) {
        if (el.hasAttribute('required') || el.type === 'tel' || el.type === 'email') {
          if (!checkField(el) && !firstInvalid) firstInvalid = el;
        }
      });

      if (firstInvalid) {
        setStatus('Vui lòng kiểm tra lại các ô được đánh dấu đỏ.', 'error');
        firstInvalid.focus();
        return;
      }

      form.reset();
      Array.prototype.forEach.call(fields, function (el) {
        var box = fieldOf(el);
        if (box && box.classList) box.classList.remove('is-invalid');
      });
      setStatus(
        'Cảm ơn bạn đã điền thông tin. Vui lòng gọi hotline hoặc nhắn Zalo để xác nhận lịch nhanh nhất.',
        'success'
      );
    });
  });

  /* ----------------------------------------------------------------
   * 4. Tìm kiếm
   * ---------------------------------------------------------------- */
  var resultsBox = doc.querySelector('[data-search-results]');

  if (resultsBox) {
    var INDEX = [
      {
        t: 'Máy tính bàn – PC văn phòng, đồng bộ',
        u: 'may-tinh-ban.html',
        i: 'image/maytinh6.jpg',
        d: 'Lắp ráp PC theo nhu cầu, máy tính đồng bộ cho văn phòng, học tập, kế toán.',
        k: 'may tinh ban pc desktop dong bo van phong lap rap cau hinh'
      },
      {
        t: 'Sửa chữa máy tính – Laptop',
        u: 'sua-chua-may-tinh-laptop.html',
        i: 'image/anh-sua-may-tinh-1.jpg',
        d: 'Xử lý máy không lên nguồn, màn hình xanh, chậm, treo, mất dữ liệu, thay linh kiện.',
        k: 'sua chua may tinh laptop man hinh nguon mainboard ban phim treo cham'
      },
      {
        t: 'Sửa chữa máy in',
        u: 'may-in.html',
        i: 'image/sua chua may in 2.jpg',
        d: 'Máy in kẹt giấy, mờ, không nhận lệnh in, sửa máy in laser, kim, phun màu.',
        k: 'sua chua may in laser kim phun ket giay mo khong in duoc'
      },
      {
        t: 'Nạp mực máy in tại nhà',
        u: 'nap-muc-may-in.html',
        i: 'image/nap muc may in tai nha.jpg',
        d: 'Nạp mực, bơm mực, thay cartridge, vệ sinh máy in tận nơi trong ngày.',
        k: 'nap muc bom muc cartridge thay muc may in tai nha'
      },
      {
        t: 'Lắp đặt camera giám sát',
        u: 'camera.html',
        i: 'image/lap-dat-camera-quan-sat-cho-cua-hang.jpg',
        d: 'Camera wifi, camera IP cho nhà ở, cửa hàng, quán cafe, công ty; xem qua điện thoại.',
        k: 'camera giam sat wifi ip lap dat quan sat cua hang nha rieng'
      },
      {
        t: 'Dịch vụ sửa chữa tại nhà',
        u: 'dich-vu-tai-nha.html',
        i: 'image/cai dat win tai nha.jpg',
        d: 'Kỹ thuật viên đến tận nhà, cửa hàng, văn phòng; có mặt sau khoảng 30 phút.',
        k: 'dich vu tai nha tan noi cai dat win van phong cua hang'
      },
      {
        t: 'Bảng giá dịch vụ',
        u: 'bao-gia.html',
        i: 'image/tu van lien he.jpg',
        d: 'Giá tham khảo cho sửa chữa, nạp mực, lắp camera, vệ sinh và nâng cấp máy.',
        k: 'bang gia bao gia chi phi dich vu sua chua'
      },
      {
        t: 'Thanh lý máy tính, linh kiện',
        u: 'thanh-ly.html',
        i: 'image/maytinh2.jpg',
        d: 'Thu mua, thanh lý máy tính cũ, linh kiện, máy in, thiết bị văn phòng.',
        k: 'thanh ly thu mua may tinh cu linh kien may in'
      },
      {
        t: 'Nâng cấp laptop – SSD, RAM',
        u: 'sua-chua-may-tinh-laptop.html',
        i: 'image/Nang-cap-laptop-1.png',
        d: 'Nâng cấp ổ cứng SSD, RAM giúp máy khởi động nhanh, chạy mượt hơn.',
        k: 'nang cap laptop ssd ram o cung toc do'
      },
      {
        t: 'Thay màn hình laptop',
        u: 'sua-chua-may-tinh-laptop.html',
        i: 'image/thay man hinh laptop.jpg',
        d: 'Thay màn hình nứt, sọc, mất màu, màn hình tối với linh kiện có bảo hành.',
        k: 'thay man hinh laptop nut soc mat mau'
      },
      {
        t: 'Cài đặt Windows và phần mềm',
        u: 'dich-vu-tai-nha.html',
        i: 'image/cai ung dung may tinh.jpg',
        d: 'Cài Windows, Office, driver, phần mềm văn phòng, sao lưu dữ liệu an toàn.',
        k: 'cai dat win windows office driver phan mem van phong'
      },
      {
        t: 'Diệt virus, bảo mật máy tính',
        u: 'sua-chua-may-tinh-laptop.html',
        i: 'image/phong chong virut may tinh.jpg',
        d: 'Quét và xử lý virus, mã độc, bảo vệ dữ liệu, tư vấn sao lưu định kỳ.',
        k: 'diet virus ma doc bao mat du lieu'
      },
      {
        t: 'Giới thiệu về Tuân Nguyễn Computer',
        u: 'gioi-thieu.html',
        i: 'image/anh-sua-may-tinh-2.jpg',
        d: 'Kinh nghiệm sửa chữa máy tính, máy in, camera tại Tuy Phước Bắc, Gia Lai.',
        k: 'gioi thieu ve chung toi kinh nghiem dia chi'
      },
      {
        t: 'Tin tức – kinh nghiệm sử dụng',
        u: 'tin-tuc.html',
        i: 'image/computer science 1.webp',
        d: 'Bài viết hướng dẫn, mẹo sử dụng máy tính, máy in và camera an toàn.',
        k: 'tin tuc bai viet huong dan meo kinh nghiem'
      },
      {
        t: 'Liên hệ và đặt lịch',
        u: 'lien-he.html',
        i: 'image/tu van lien he.jpg',
        d: 'Gọi hotline, nhắn Zalo hoặc gửi thông tin để được hẹn lịch sửa chữa.',
        k: 'lien he dat lich hotline zalo dia chi gio lam viec'
      }
    ];

    var summary = doc.querySelector('[data-search-summary]');
    var empty = doc.querySelector('[data-search-empty]');
    var pageInput = doc.getElementById('q-page');

    var norm = function (s) {
      return String(s)
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd')
        .replace(/\s+/g, ' ')
        .trim();
    };

    var esc = function (s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    };

    var cardHtml = function (item) {
      return (
        '<a class="svc-card" href="' + esc(item.u) + '">' +
        '<div class="svc-card__thumb"><img src="' + esc(item.i) + '" alt="' + esc(item.t) +
        '" loading="lazy" width="480" height="300"></div>' +
        '<div class="svc-card__body"><h3>' + esc(item.t) + '</h3>' +
        '<p>' + esc(item.d) + '</p>' +
        '<span class="svc-card__more">Xem chi tiết' + ARROW + '</span></div></a>'
      );
    };

    var render = function (items) {
      resultsBox.innerHTML = items.map(cardHtml).join('');
    };

    var params = new URLSearchParams(window.location.search);
    var query = (params.get('q') || '').trim();

    if (pageInput) pageInput.value = query;

    if (!query) {
      render(INDEX);
      if (summary) {
        summary.innerHTML = 'Gợi ý <strong>' + INDEX.length + '</strong> dịch vụ – nhập từ khóa để tìm nhanh hơn.';
      }
      if (empty) empty.hidden = true;
    } else {
      var q = norm(query);
      var words = q.split(' ').filter(Boolean);

      var found = INDEX.filter(function (item) {
        var haystack = norm(item.t + ' ' + item.d + ' ' + item.k);
        return words.every(function (w) {
          return haystack.indexOf(w) !== -1;
        });
      });

      render(found);

      if (summary) {
        summary.innerHTML = found.length
          ? 'Tìm thấy <strong>' + found.length + '</strong> kết quả cho “' + esc(query) + '”.'
          : 'Không có kết quả cho “' + esc(query) + '”.';
      }
      if (empty) empty.hidden = found.length > 0;
    }
  }

  /* ----------------------------------------------------------------
   * 5. Về đầu trang
   * ---------------------------------------------------------------- */
  var toTop = doc.querySelector('.to-top');

  if (toTop) {
    var onScroll = function () {
      toTop.classList.toggle('is-visible', window.pageYOffset > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
