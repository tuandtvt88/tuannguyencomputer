/* ==================================================================
   Hiệu ứng tuyết rơi – Tuân Nguyễn Computer
   Canvas phủ toàn trang, pointer-events: none, tự dừng khi ẩn tab,
   tự tắt nếu người dùng bật chế độ giảm chuyển động.
   ================================================================== */
(function () {
  'use strict';

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  if (motionQuery && motionQuery.matches) return;

  var canvas = document.createElement('canvas');
  canvas.className = 'snow';
  canvas.setAttribute('aria-hidden', 'true');

  var ctx = canvas.getContext ? canvas.getContext('2d') : null;
  if (!ctx) return;

  document.body.appendChild(canvas);

  var TAU = Math.PI * 2;
  var W = 0;
  var H = 0;
  var dpr = 1;
  var flakes = [];
  var running = false;
  var raf = 0;
  var last = 0;
  var clock = 0;
  var resizeTimer = 0;

  function targetCount() {
    var n = Math.round((W * H) / 20000);
    if (n < 26) n = 26;
    if (n > 80) n = 80;
    return n;
  }

  function makeFlake(randomY) {
    var r = 0.7 + Math.random() * 2.5;
    return {
      x: Math.random() * W,
      y: randomY ? Math.random() * H : -r,
      r: r,
      vy: 0.4 + r * 0.26 + Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.35,
      alpha: 0.35 + Math.random() * 0.5,
      depth: 0.55 + Math.random() * 0.75,
      phase: Math.random() * TAU,
      sway: 0.5 + Math.random() * 0.9
    };
  }

  function syncCount() {
    var target = targetCount();
    while (flakes.length < target) flakes.push(makeFlake(true));
    if (flakes.length > target) flakes.length = target;
  }

  function resize() {
    var newW = document.documentElement.clientWidth || window.innerWidth || 1;
    var newH = window.innerHeight || 1;
    var oldW = W || newW;
    var oldH = H || newH;

    W = newW;
    H = newH;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    for (var i = 0; i < flakes.length; i++) {
      flakes[i].x = flakes[i].x / oldW * W;
      flakes[i].y = flakes[i].y / oldH * H;
    }
    syncCount();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, TAU);
      ctx.fillStyle = 'rgba(255, 255, 255, ' + f.alpha.toFixed(3) + ')';
      ctx.fill();

      /* viền xanh rất nhạt để bông tuyết vẫn nhìn thấy trên nền trắng */
      if (f.r >= 1) {
        ctx.lineWidth = 0.7;
        ctx.strokeStyle = 'rgba(70, 120, 175, ' + (0.16 + f.alpha * 0.16).toFixed(3) + ')';
        ctx.stroke();
      }
    }
  }

  function frame(now) {
    if (!running) return;

    if (!last) last = now;
    var dt = now - last;
    last = now;
    if (dt > 50) dt = 50;

    var k = dt / 16.667;
    clock += 0.012 * k;

    var wind = Math.sin(clock * 0.9) * 0.5 + Math.sin(clock * 0.37 + 1.3) * 0.28;

    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.vy * k;
      f.x += (f.vx + wind * f.depth * 0.85 + Math.sin(clock * f.sway + f.phase) * 0.32 * f.depth) * k;

      if (f.y - f.r > H) {
        f.y = -f.r;
        f.x = Math.random() * W;
      }
      if (f.x < -12) f.x = W + 12;
      else if (f.x > W + 12) f.x = -12;
    }

    draw();
    raf = requestAnimationFrame(frame);
  }

  function start() {
    if (running || document.hidden) return;
    if (motionQuery && motionQuery.matches) return;
    running = true;
    last = 0;
    raf = requestAnimationFrame(frame);
  }

  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function applyMotionPreference() {
    if (motionQuery && motionQuery.matches) {
      stop();
      canvas.style.display = 'none';
    } else {
      canvas.style.display = 'block';
      start();
    }
  }

  resize();
  draw();
  applyMotionPreference();

  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      resize();
      if (!running) draw();
    }, 120);
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else start();
  });

  if (motionQuery) {
    if (motionQuery.addEventListener) motionQuery.addEventListener('change', applyMotionPreference);
    else if (motionQuery.addListener) motionQuery.addListener(applyMotionPreference);
  }
})();
