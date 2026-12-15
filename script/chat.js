/* ==================================================================
   Chat tư vấn tự động – Tuân Nguyễn Computer
   Trả lời theo bộ câu hỏi thường gặp, chạy hoàn toàn phía trình duyệt.
   Không gửi dữ liệu đi đâu; khách cần gặp người thì gọi/Zalo hotline.
   ================================================================== */
(function () {
  'use strict';

  var root = document.querySelector('[data-chat]');
  if (!root) return;

  var panel = root.querySelector('[data-chat-panel]');
  var toggle = document.querySelector('[data-chat-toggle]');
  var closeBtn = root.querySelector('[data-chat-close]');
  var log = root.querySelector('[data-chat-log]');
  var form = root.querySelector('[data-chat-form]');
  var input = root.querySelector('[data-chat-input]');
  var dot = toggle ? toggle.querySelector('[data-chat-dot]') : null;
  var chips = root.querySelectorAll('[data-chat-quick]');

  if (!toggle || !panel) return;

  var PHONE = '0795083864';
  var PHONE_DISPLAY = '079.5083.864';
  var ZALO = 'https://zalo.me/0795083864';
  var STORE_KEY = 'tnc-chat-v1';
  var MAX_MESSAGES = 40;

  var state = {
    messages: [],
    open: false,
    greeted: false,
    opened: false,
    queue: Promise.resolve()
  };

  /* ----------------------------------------------------------------
   *  Tiện ích
   * ---------------------------------------------------------------- */
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function nowLabel() {
    var d = new Date();
    var h = String(d.getHours());
    var m = String(d.getMinutes());
    if (h.length < 2) h = '0' + h;
    if (m.length < 2) m = '0' + m;
    return h + ':' + m;
  }

  function normalize(s) {
    return String(s)
      .toLowerCase()
      .replace(/đ/g, 'd')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function link(href, label) {
    var external = /^https?:/i.test(href);
    return '<a href="' + href + '"' + (external ? ' target="_blank" rel="noopener"' : '') + '>' + label + '</a>';
  }

  function save() {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify({
        messages: state.messages.slice(-MAX_MESSAGES),
        greeted: state.greeted,
        opened: state.opened
      }));
    } catch (e) { /* trình duyệt chặn storage thì bỏ qua */ }
  }

  function load() {
    try {
      var raw = sessionStorage.getItem(STORE_KEY);
      if (!raw) return;
      var data = JSON.parse(raw);
      if (data && Array.isArray(data.messages)) state.messages = data.messages.slice(-MAX_MESSAGES);
      state.greeted = !!(data && data.greeted);
      state.opened = !!(data && data.opened);
    } catch (e) { /* dữ liệu hỏng thì bắt đầu lại */ }
  }

  /* ----------------------------------------------------------------
   *  Bộ câu trả lời
   * ---------------------------------------------------------------- */
  var CALL = { label: 'Gọi ' + PHONE_DISPLAY, href: 'tel:' + PHONE };
  var ZALO_ACTION = { label: 'Nhắn Zalo', href: ZALO };

  var KB = [
    {
      id: 'thanks',
      k: ['cam on', 'thank you', 'thanks', 'thank', 'ok cam on', 'da cam on'],
      text: 'Dạ, không có gì ạ 😊 Bạn cần hỏi thêm về sửa máy tính, máy in, nạp mực hay camera thì cứ nhắn mình nhé.',
      actions: []
    },
    {
      id: 'bye',
      k: ['tam biet', 'bye', 'hen gap', 'chao nhe', 'di nhe'],
      text: 'Dạ, chúc bạn một ngày tốt lành! Khi cần, bạn gọi ' + PHONE_DISPLAY + ' hoặc nhắn Zalo để được hỗ trợ nhanh nhất.',
      actions: [CALL, ZALO_ACTION]
    },
    {
      id: 'greeting',
      k: ['xin chao', 'chao ban', 'chao shop', 'hello', 'hi', 'alo', 'co ai khong', 'chao'],
      text: 'Chào bạn 👋 Mình là trợ lý tự động của Tuân Nguyễn Computer. Bạn cần sửa máy tính, máy in, nạp mực, lắp camera hay xem bảng giá?',
      actions: []
    },
    {
      id: 'price',
      k: ['bang gia', 'bao gia', 'gia ca', 'chi phi', 'bao nhieu tien', 'gia bao nhieu', 'gia', 'phi', 'gia sao', 'bao nhieu'],
      text: 'Giá phụ thuộc tình trạng máy và linh kiện thay thế nên mình chưa thể báo chính xác ngay. Shop <strong>kiểm tra miễn phí, báo giá trước khi sửa</strong> và không phát sinh ngoài thỏa thuận. Bạn xem bảng giá tham khảo hoặc gọi hotline để được tư vấn nhanh.',
      actions: [{ label: 'Xem bảng giá', href: 'bao-gia.html' }, CALL]
    },
    {
      id: 'ink',
      k: ['nap muc', 'do muc', 'muc in', 'thay muc', 'muc may in', 'het muc', 'in mo'],
      text: 'Shop nạp mực tận nơi, đúng loại mực, vệ sinh trống và in thử trước khi giao. Bạn cho mình biết <strong>model máy in</strong> (ví dụ HP 1020, Canon 2900) để tư vấn loại mực phù hợp nhé.',
      actions: [{ label: 'Nạp mực máy in', href: 'nap-muc-may-in.html' }, CALL]
    },
    {
      id: 'printer',
      k: ['may in', 'sua may in', 'in an', 'ket giay', 'loi may in', 'may photocopy', 'may scan', 'dau in', 'khong in duoc'],
      text: 'Shop sửa máy in tại nhà: kẹt giấy, in mờ, in bị sọc, không nhận lệnh in, lỗi kết nối mạng, hỏng đầu in… Kỹ thuật viên kiểm tra và báo giá trước khi sửa.',
      actions: [{ label: 'Dịch vụ máy in', href: 'may-in.html' }, CALL]
    },
    {
      id: 'pc',
      k: ['may tinh', 'may tinh ban', 'laptop', 'sua may tinh', 'sua laptop', 'cai win', 'cai windows', 'office', 'driver', 'ram', 'ssd', 'man hinh', 'ban phim', 'pin laptop', 've sinh may', 'nang cap', 'may cham', 'may khoi dong'],
      text: 'Shop nhận sửa máy tính bàn và laptop tại nhà: lỗi phần cứng/phần mềm, cài Windows – Office – driver, nâng RAM/SSD, thay màn hình – bàn phím – pin, vệ sinh tản nhiệt. Kiểm tra miễn phí, có mặt sau khoảng 30 phút ở Tuy Phước Bắc và lân cận.',
      actions: [{ label: 'Sửa máy tính – Laptop', href: 'sua-chua-may-tinh-laptop.html' }, { label: 'Máy tính bàn', href: 'may-tinh-ban.html' }]
    },
    {
      id: 'security',
      k: ['virus', 'bao mat', 'mat du lieu', 'du lieu', 'bi hack', 'facebook', 'tai khoan'],
      text: 'Với lỗi virus, máy chạy chậm hoặc nghi mất dữ liệu: shop kiểm tra, xử lý virus và cài lại Windows khi cần. Bạn nên sao lưu dữ liệu quan trọng trước; kỹ thuật viên sẽ tư vấn cách giữ lại dữ liệu an toàn.',
      actions: [{ label: 'Sửa máy tính – Laptop', href: 'sua-chua-may-tinh-laptop.html' }, CALL]
    },
    {
      id: 'camera',
      k: ['camera', 'lap dat camera', 'giam sat', 'camera quan sat', 'dau ghi', 'xem tu xa'],
      text: 'Shop lắp camera giám sát cho nhà ở, cửa hàng, quán cafe, văn phòng. Khảo sát miễn phí, báo giá theo số camera và nhu cầu lưu trữ; hỗ trợ xem từ xa trên điện thoại.',
      actions: [{ label: 'Lắp camera', href: 'camera.html' }, CALL]
    },
    {
      id: 'onsite',
      k: ['tai nha', 'den nha', 'tan noi', 'co mat', 'bao lau', '30 phut', 'di lai', 'khu vuc'],
      text: 'Shop phục vụ tận nhà, cửa hàng và văn phòng trong khu vực <strong>Tuy Phước Bắc, Gia Lai</strong> và lân cận. Có mặt sau khoảng <strong>30 phút</strong>, làm việc 7:00 – 20:00 kể cả Chủ nhật.',
      actions: [{ label: 'Dịch vụ tại nhà', href: 'dich-vu-tai-nha.html' }, CALL]
    },
    {
      id: 'hours',
      k: ['gio lam viec', 'gio lam', 'mo cua', 'lam viec', 'may gio', 'gio nao', 'chu nhat', 'dong cua', 'ngoai gio'],
      text: 'Shop làm việc <strong>7:00 – 20:00 hằng ngày, kể cả Chủ nhật</strong>. Bạn gọi trước để kỹ thuật viên tới đúng giờ và không phải chờ.',
      actions: [CALL, ZALO_ACTION]
    },
    {
      id: 'address',
      k: ['dia chi', 'o dau', 'dia diem', 'tuy phuoc bac', 'tuy phuoc', 'gia lai', 'chi duong'],
      text: 'Địa chỉ: <strong>Tuy Phước Bắc, Gia Lai</strong>. Kỹ thuật viên cũng đến tận nhà trong khu vực và lân cận; bạn xem thông tin liên hệ và bản đồ ở trang Liên hệ.',
      actions: [{ label: 'Trang liên hệ', href: 'lien-he.html' }, CALL]
    },
    {
      id: 'warranty',
      k: ['bao hanh', 'bao tri', 'chinh hang', 'linh kien', 'thay the'],
      text: 'Thời gian bảo hành theo từng linh kiện/thay thế và được ghi rõ trên phiếu giao máy. Trước khi sửa, shop luôn báo giá và thời gian bảo hành để bạn quyết định.',
      actions: [{ label: 'Bảng giá dịch vụ', href: 'bao-gia.html' }, CALL]
    },
    {
      id: 'buy',
      k: ['mua may', 'mua laptop', 'mua may tinh', 'ban may', 'lap rap', 'build pc', 'cau hinh', 'tu van mua', 'may moi'],
      text: 'Shop tư vấn và lắp ráp máy tính bàn, bán laptop/linh kiện đã kiểm tra kỹ thuật. Bạn cho mình biết nhu cầu (học tập, văn phòng, gaming) và ngân sách để được gợi ý cấu hình phù hợp.',
      actions: [{ label: 'Máy tính bàn', href: 'may-tinh-ban.html' }, CALL]
    },
    {
      id: 'recycle',
      k: ['thanh ly', 'thu mua', 'mua lai', 'ban xac', 'do cu', 'may cu'],
      text: 'Shop thu mua – thanh lý máy tính, laptop, máy in và linh kiện. Bạn gửi ảnh kèm cấu hình/tình trạng qua Zalo để được báo giá nhanh.',
      actions: [{ label: 'Hàng thanh lý', href: 'thanh-ly.html' }, ZALO_ACTION]
    },
    {
      id: 'booking',
      k: ['dat lich', 'hen', 'dat tho', 'goi tho', 'tho den', 'khi nao den', 'lien he tho'],
      text: 'Để đặt lịch, bạn gọi hoặc nhắn Zalo <strong>' + PHONE_DISPLAY + '</strong>, hoặc điền form ở trang Liên hệ. Shop sẽ gọi lại xác nhận thời gian; nếu trong khu vực, kỹ thuật viên có mặt sau khoảng 30 phút.',
      actions: [CALL, ZALO_ACTION, { label: 'Trang liên hệ', href: 'lien-he.html' }]
    },
    {
      id: 'contact',
      k: ['gap nguoi', 'nhan vien', 'tu van vien', 'goi dien', 'hotline', 'so dien thoai', 'zalo', 'lien he', 'tong dai'],
      text: 'Bạn gọi hoặc nhắn Zalo <strong>' + PHONE_DISPLAY + '</strong> (anh Tuân). Trong giờ 7:00 – 20:00 shop phản hồi ngay; ngoài giờ vui lòng gọi lại sau 7:00 sáng.',
      actions: [CALL, ZALO_ACTION, { label: 'Trang liên hệ', href: 'lien-he.html' }]
    }
  ];

  var FALLBACK = {
    text: 'Mình chưa chắc về câu này. Bạn thử hỏi về <strong>sửa máy tính, máy in, nạp mực, lắp camera, bảng giá</strong> hoặc <strong>giờ làm việc</strong>. Cần gặp kỹ thuật viên trực tiếp, bạn gọi hotline nhé.',
    actions: [CALL, ZALO_ACTION, { label: 'Trang liên hệ', href: 'lien-he.html' }]
  };

  var WELCOME = {
    text: 'Chào bạn 👋 Mình là <strong>trợ lý tự động</strong> của Tuân Nguyễn Computer. Bạn cần hỗ trợ gì hôm nay?',
    actions: [
      { label: 'Bảng giá', href: 'bao-gia.html' },
      { label: 'Sửa máy in', href: 'may-in.html' },
      { label: 'Lắp camera', href: 'camera.html' }
    ]
  };

  function findAnswer(text) {
    var q = normalize(text);
    if (!q) return FALLBACK;

    var padded = ' ' + q + ' ';
    var best = null;
    var bestScore = 0;

    for (var i = 0; i < KB.length; i++) {
      var item = KB[i];
      var score = 0;
      for (var j = 0; j < item.k.length; j++) {
        var kw = item.k[j];
        if (padded.indexOf(' ' + kw + ' ') !== -1) {
          score += kw.split(' ').length * 2 + kw.length * 0.1;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        best = item;
      }
    }

    return best || FALLBACK;
  }

  /* ----------------------------------------------------------------
   *  Hiển thị tin nhắn
   * ---------------------------------------------------------------- */
  function scrollDown() {
    log.scrollTop = log.scrollHeight;
  }

  function renderMessage(msg) {
    var wrap = document.createElement('div');
    wrap.className = 'chat__msg chat__msg--' + msg.from;

    var bubble = document.createElement('div');
    bubble.className = 'chat__bubble';

    if (msg.from === 'bot') {
      bubble.innerHTML = msg.html;
    } else {
      bubble.innerHTML = escapeHtml(msg.text).replace(/\n/g, '<br>');
    }

    if (msg.actions && msg.actions.length) {
      var actions = document.createElement('div');
      actions.className = 'chat__actions';
      msg.actions.forEach(function (a) {
        var el = document.createElement('a');
        el.href = a.href;
        el.textContent = a.label;
        if (/^https?:/i.test(a.href)) {
          el.target = '_blank';
          el.rel = 'noopener';
        }
        actions.appendChild(el);
      });
      bubble.appendChild(actions);
    }

    var time = document.createElement('span');
    time.className = 'chat__time';
    time.textContent = msg.time || nowLabel();
    bubble.appendChild(time);

    wrap.appendChild(bubble);
    log.appendChild(wrap);
    scrollDown();
  }

  function addMessage(msg) {
    state.messages.push(msg);
    if (state.messages.length > MAX_MESSAGES) {
      state.messages = state.messages.slice(-MAX_MESSAGES);
    }
    save();
  }

  function userSay(text) {
    var msg = { from: 'user', text: text, time: nowLabel() };
    renderMessage(msg);
    addMessage(msg);
  }

  function botSay(payload) {
    var msg = {
      from: 'bot',
      html: payload.text,
      actions: payload.actions || [],
      time: nowLabel()
    };
    renderMessage(msg);
    addMessage(msg);
  }

  function showTyping() {
    var el = document.createElement('div');
    el.className = 'chat__msg chat__msg--bot chat__typing';
    el.setAttribute('data-chat-typing', '');
    el.innerHTML = '<div class="chat__bubble"><span class="chat__typing-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="sr-only">Trợ lý đang trả lời</span></div>';
    log.appendChild(el);
    scrollDown();
    return el;
  }

  function respond(text) {
    return new Promise(function (resolve) {
      var typing = showTyping();
      var answer = findAnswer(text);
      var delay = Math.min(1100, 420 + String(answer.text).length * 4);
      setTimeout(function () {
        if (typing.parentNode) typing.parentNode.removeChild(typing);
        botSay(answer);
        resolve();
      }, delay);
    });
  }

  /* ----------------------------------------------------------------
   *  Mở / đóng
   * ---------------------------------------------------------------- */
  function openChat() {
    if (state.open) return;
    state.open = true;
    state.opened = true;
    if (dot) dot.hidden = true;

    panel.hidden = false;
    /* đợi một nhịp để transition chạy */
    requestAnimationFrame(function () {
      panel.classList.add('is-open');
    });

    toggle.setAttribute('aria-expanded', 'true');
    root.classList.add('is-open');
    document.body.classList.add('chat-open');

    if (!state.messages.length) {
      setTimeout(function () {
        if (!state.messages.length) {
          botSay(WELCOME);
          state.greeted = true;
          save();
        }
      }, 250);
    }

    /* Trên mobile không tự bật bàn phím để khung chat không bị che */
    if (window.matchMedia('(min-width: 561px)').matches) {
      setTimeout(function () {
        try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
      }, 220);
    }

    save();
  }

  function closeChat() {
    if (!state.open) return;
    state.open = false;
    panel.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    root.classList.remove('is-open');
    document.body.classList.remove('chat-open');
    toggle.focus({ preventScroll: true });

    setTimeout(function () {
      if (!state.open) panel.hidden = true;
    }, 220);
  }

  toggle.addEventListener('click', function () {
    if (state.open) closeChat();
    else openChat();
  });

  closeBtn.addEventListener('click', closeChat);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.open) closeChat();
  });

  /* ----------------------------------------------------------------
   *  Gửi tin nhắn
   * ---------------------------------------------------------------- */
  function send(text) {
    text = String(text || '').trim();
    if (!text) return;

    if (!state.open) openChat();

    userSay(text);
    input.value = '';

    state.queue = state.queue.then(function () {
      return respond(text);
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    send(input.value);
  });

  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      send(chip.getAttribute('data-chat-quick') || chip.textContent);
    });
  });

  /* ----------------------------------------------------------------
   *  Khởi động
   * ---------------------------------------------------------------- */
  load();

  if (state.messages.length) {
    state.messages.forEach(renderMessage);
    scrollDown();
  }

  /* Chấm nhắc nhẹ nếu khách chưa từng mở chat */
  if (!state.opened) {
    setTimeout(function () {
      if (!state.opened && dot) dot.hidden = false;
    }, 7000);
  }
})();
