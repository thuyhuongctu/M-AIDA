/* ============================================================
   TUYẾT RƠI (16/12/2026, chị: «Làm tuyết rơi cho cả hai trang… Vẫn cho ẩn tuyết rơi như google»).
   Phỏng theo hiệu ứng mùa đông của Google Stitch: tuyết rơi nhẹ, đọng thành lớp mỏng ở đáy màn hình và trên đầu
   các nút tròn nổi; có nút «Ẩn tuyết ×». Trong kho M-AIDA tệp nằm ở assets/js/tuyet-roi.js (trang GitHub Pages
   maida.jemappellehuong.com), chép nguyên văn từ jemappellehuong.com (assets/js/tuyet-roi.js): sửa bên ấy rồi chép sang.

   - Chỉ chạy trong mùa: 1/12 đến hết 25/12 (giờ Việt Nam). Thử ngoài mùa: thêm ?tuyet=1; tắt hẳn: ?tuyet=0.
     31/12/2026 (chị: «Tắt tuyết ở tất cả các trang ứng dụng và thay bằng chúc mừng năm mới»): mùa tuyết vốn kéo tới
     10/1, nay dừng sau 25/12 như hai trang mẹ; từ 26/12 tới hết 3/1 tệp này nạp phao-hoa.js (cùng thư mục) thay vào.
   - Khách bấm «Ẩn tuyết»: nhớ theo mùa (khóa localStorage 'tuyet_an' = mã mùa, ví dụ '2026-27'), mùa sau lại rơi.
   - Không chạy khi khách bật «giảm chuyển động». Canvas không nhận chuột, không đổi bố cục trang; bắt đầu sau khi trang tải xong.
   - Thuộc tính trên thẻ <script>: data-dong="<bộ chọn CSS>" các nút để tuyết đọng lên (nút tròn thì đọng theo vòm),
     data-vi-tri="trai|phai" chỗ đặt nút «Ẩn tuyết» (mặc định trai), data-cach-day="<px>" cách đáy (mặc định 14).
   - Nền trang sáng: bông tuyết có viền xanh xám để vẫn thấy.
   ============================================================ */
(function () {
  'use strict';
  if (window.__tuyetRoi) return;
  window.__tuyetRoi = true;
  var sc = document.currentScript;
  var DONG = (sc && sc.getAttribute('data-dong')) || '';
  var VI_TRI = (sc && sc.getAttribute('data-vi-tri')) === 'phai' ? 'phai' : 'trai';
  var CACH_DAY = parseInt((sc && sc.getAttribute('data-cach-day')) || '14', 10) || 14;   // khoảng cách nút «Ẩn tuyết» tới đáy (px)

  // ---- mùa tuyết, theo giờ Việt Nam ----
  var bay = new Date(Date.now() + 7 * 3600e3);                 // giờ VN đọc bằng các hàm UTC
  var thang = bay.getUTCMonth() + 1, ngay = bay.getUTCDate(), nam = bay.getUTCFullYear();
  var trongMua = thang === 12 && ngay <= 25;
  var trongTet = (thang === 12 && ngay >= 26) || (thang === 1 && ngay <= 3);   // Tết Dương lịch: pháo hoa (phao-hoa.js)
  var MUA = thang === 12 ? nam + '-' + String(nam + 1).slice(2) : (nam - 1) + '-' + String(nam).slice(2);
  var q = location.search, ep = /[?&]tuyet=1\b/.test(q), cam = /[?&]tuyet=0\b/.test(q);
  function doc(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function ghi(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { } }
  if (ep) ghi('tuyet_an', null);
  if ((trongTet && !ep) || /[?&]phao=1\b/.test(q)) napPhao();
  if (cam || (!trongMua && !ep) || doc('tuyet_an') === MUA) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function ng() { var l = (document.documentElement.lang || 'vi').slice(0, 2); return l === 'en' || l === 'fr' ? l : 'vi'; }
  function chuNut() { return { vi: 'Ẩn tuyết', en: 'Hide snow', fr: 'Masquer la neige' }[ng()]; }

  function batDau() {
    var cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:65;transition:opacity .6s ease';
    document.body.appendChild(cv);
    var x = cv.getContext('2d');
    if (!x) { cv.remove(); return; }

    var nut = document.createElement('button');
    nut.type = 'button';
    nut.className = 'tuyet-an';
    nut.style.cssText = 'position:fixed;' + (VI_TRI === 'phai' ? 'right' : 'left') + ':14px;bottom:calc(' + CACH_DAY + 'px + env(safe-area-inset-bottom,0px));z-index:66;' +
      'display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 12px 0 10px;border-radius:999px;cursor:pointer;' +
      'font:600 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif;color:#eef3f8;background:rgba(18,24,38,.78);' +
      'border:1px solid rgba(255,255,255,.22);box-shadow:0 6px 18px rgba(0,0,0,.25);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)';
    function veNut() { nut.innerHTML = '<span aria-hidden="true">❄</span><span>' + chuNut() + '</span><span aria-hidden="true" style="opacity:.75;font-size:15px">×</span>'; }
    veNut();
    document.body.appendChild(nut);
    new MutationObserver(veNut).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    var W = 0, H = 0, R = 1, BUOC = 3, nen = [], bong = [], muc = [], raf = 0, chay = true, tTruoc = 0, demKhung = 0;
    // nền trang sáng hay tối (đo lại mỗi 60 khung vì khách có thể đổi giao diện): nền sáng thì bông tuyết có viền
    var sang = false;
    function doNen() {
      var els = [document.body, document.documentElement];
      for (var i = 0; i < els.length; i++) {
        var m = (getComputedStyle(els[i]).backgroundColor || '').match(/\d+(\.\d+)?/g);
        if (m && (m.length < 4 || +m[3] > 0.5)) { sang = (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) > 150; return; }
      }
      sang = false;
    }
    function doKhung() {
      R = Math.min(window.devicePixelRatio || 1, 1.5);
      W = innerWidth; H = innerHeight;
      cv.width = Math.round(W * R); cv.height = Math.round(H * R);
      x.setTransform(R, 0, 0, R, 0, 0);
      var cu = nen; nen = new Array(Math.ceil(W / BUOC) + 1);
      // có sẵn một lớp mỏng ngay từ đầu (như ô nhập chữ của Google Stitch), gợn nhẹ cho tự nhiên
      for (var i = 0; i < nen.length; i++) nen[i] = cu[i] || (3.2 + Math.sin(i * 0.37) * 1.1 + Math.sin(i * 0.11) * 0.9);
      var can = Math.max(28, Math.min(90, Math.round(W * H / 17000)));
      while (bong.length < can) bong.push(moi(true));
      bong.length = can;
    }
    function moi(dau) {
      var r = 0.8 + Math.random() * 1.9;
      return { x: Math.random() * W, y: dau ? Math.random() * H : -6, r: r, vy: 0.35 + r * 0.32 + Math.random() * 0.25,
        pha: Math.random() * 6.28, lac: 0.3 + Math.random() * 0.6, a: 0.55 + Math.random() * 0.4 };
    }
    // Nút để tuyết đọng: đo lại vị trí mỗi 15 khung; nút tròn (bo góc ≥ nửa cạnh) đọng theo vòm
    function doMuc() {
      if (!DONG) return;
      var ds = document.querySelectorAll(DONG), moiMuc = [];
      for (var i = 0; i < ds.length && i < 4; i++) {
        var el = ds[i], r = el.getBoundingClientRect();
        if (r.width < 20 || r.height < 16 || r.bottom < 0 || r.top > H || getComputedStyle(el).visibility === 'hidden') continue;
        var cu = null; for (var j = 0; j < muc.length; j++) if (muc[j].el === el) cu = muc[j];
        var tron = parseFloat(getComputedStyle(el).borderTopLeftRadius) >= Math.min(r.width, r.height) / 2 - 1;
        var n = Math.ceil(r.width / BUOC) + 1, day = cu && cu.day.length === n ? cu.day : null;
        if (!day) { day = []; for (var q2 = 0; q2 < n; q2++) day.push(2.6 + Math.sin(q2 * 0.9) * 0.6); }   // mũ tuyết sẵn có
        moiMuc.push({ el: el, l: r.left, t: r.top, w: r.width, h: r.height, tron: tron, day: day });
      }
      muc = moiMuc;
    }
    function mat(m, px) {   // độ cao mặt trên của nút tại hoành độ px (nút tròn: theo vòm)
      if (!m.tron) return m.t;
      var rr = Math.min(m.w, m.h) / 2, cx = m.l + m.w / 2, dx = px - cx;
      return Math.abs(dx) >= rr * 0.85 ? null : m.t + rr - Math.sqrt(rr * rr - dx * dx);
    }
    function ve(now) {
      raf = 0;
      if (!chay) return;
      var dt = tTruoc ? Math.min(3, (now - tTruoc) / 16.7) : 1; tTruoc = now;
      if (demKhung % 60 === 0) doNen();
      if (demKhung++ % 15 === 0) doMuc();
      x.clearRect(0, 0, W, H);
      var t = now / 1000;
      // bông tuyết: trắng, viền xám-xanh rất nhạt để vẫn thấy trên nền sáng
      for (var i = 0; i < bong.length; i++) {
        var b = bong[i];
        b.y += b.vy * dt; b.x += Math.sin(t * b.lac + b.pha) * 0.35 * dt;
        if (b.x < -4) b.x = W + 4; else if (b.x > W + 4) b.x = -4;
        var roi = false;
        for (var k = 0; k < muc.length && !roi; k++) {
          var m = muc[k];
          if (b.x < m.l || b.x > m.l + m.w) continue;
          var ci = Math.round((b.x - m.l) / BUOC), y0 = mat(m, b.x);
          if (y0 === null) continue;
          if (b.y >= y0 - m.day[ci] && b.y <= y0 + 6) {
            for (var d = -1; d <= 1; d++) { var cj = ci + d; if (cj >= 0 && cj < m.day.length) m.day[cj] = Math.min(m.tron ? 6 : 7, m.day[cj] + (d ? 0.35 : 0.7) * b.r / 2); }
            roi = true;
          }
        }
        var c = Math.round(b.x / BUOC);
        if (!roi && c >= 0 && c < nen.length && b.y >= H - nen[c]) {
          for (var e = -2; e <= 2; e++) { var cc = c + e; if (cc >= 0 && cc < nen.length) nen[cc] = Math.min(11, nen[cc] + (e ? 0.18 : 0.45) * b.r / 2); }
          roi = true;
        }
        if (roi) { bong[i] = moi(false); continue; }
        x.beginPath(); x.arc(b.x, b.y, b.r, 0, 6.283);
        x.fillStyle = 'rgba(255,255,255,' + b.a + ')'; x.fill();
        if (sang) { x.lineWidth = 0.9; x.strokeStyle = 'rgba(70,105,135,.55)'; x.stroke(); }
        else if (b.r > 1.4) { x.lineWidth = 0.6; x.strokeStyle = 'rgba(110,140,165,.35)'; x.stroke(); }
      }
      // lớp tuyết ở đáy màn hình: tan rất chậm, có bóng nhẹ phía trên
      x.beginPath(); x.moveTo(0, H);
      for (var n = 0; n < nen.length; n++) { nen[n] = Math.max(0, nen[n] - 0.0025 * dt); x.lineTo(n * BUOC, H - nen[n]); }
      x.lineTo(W, H); x.closePath();
      x.fillStyle = 'rgba(255,255,255,.92)'; x.shadowColor = sang ? 'rgba(60,90,120,.6)' : 'rgba(90,120,150,.35)'; x.shadowBlur = sang ? 6 : 4; x.fill(); x.shadowBlur = 0;
      // tuyết đọng trên nút
      for (var p = 0; p < muc.length; p++) {
        var mm = muc[p], co = false;
        x.beginPath();
        for (var s = 0; s < mm.day.length; s++) {
          var px = mm.l + s * BUOC, yy = mat(mm, Math.min(px, mm.l + mm.w));
          mm.day[s] = Math.max(0, mm.day[s] - 0.0015 * dt);
          if (yy === null || mm.day[s] < 0.2) { co = false; continue; }
          if (!co) { x.moveTo(px, yy + 1); co = true; }
          x.lineTo(px, yy - mm.day[s]);
        }
        for (var s2 = mm.day.length - 1; s2 >= 0; s2--) {
          var px2 = mm.l + s2 * BUOC, y2 = mat(mm, Math.min(px2, mm.l + mm.w));
          if (y2 !== null && mm.day[s2] >= 0.2) x.lineTo(px2, y2 + 1);
        }
        x.fillStyle = 'rgba(255,255,255,.95)'; x.fill();
      }
      raf = requestAnimationFrame(ve);
    }
    function batTat() {
      var nen2 = document.hidden;
      if (nen2 && raf) { cancelAnimationFrame(raf); raf = 0; }
      else if (!nen2 && chay && !raf) { tTruoc = 0; raf = requestAnimationFrame(ve); }
    }
    nut.addEventListener('click', function () {
      chay = false; ghi('tuyet_an', MUA);
      cv.style.opacity = '0'; nut.remove();
      setTimeout(function () { if (raf) cancelAnimationFrame(raf); cv.remove(); }, 700);
    });
    addEventListener('resize', doKhung);
    document.addEventListener('visibilitychange', batTat);
    doKhung(); doMuc();
    raf = requestAnimationFrame(ve);
    window.__tuyetRoi = { mua: MUA, an: function () { nut.click(); } };
  }
  // Pháo hoa đón năm mới (phao-hoa.js, cùng thư mục): nạp trong dịp Tết Dương lịch hay khi thử bằng ?phao=1.
  function napPhao() {
    if (window.__phaoHoa || document.querySelector('script[src*="phao-hoa.js"]') || !sc || !sc.src) return;
    var s = document.createElement('script');
    s.src = sc.src.replace(/tuyet-roi\.js(\?.*)?$/, 'phao-hoa.js');
    s.setAttribute('data-bo', 'jmh');
    s.async = true; document.head.appendChild(s);
  }
  // Chỉ bắt đầu sau khi trang tải xong và đứng yên một nhịp: vòng vẽ chạy sớm làm lộ khung hình dở dang của trang
  // (đo trên AIBIS: CLS 0,003 → 0,12 khi tuyết chạy ngay lúc DOMContentLoaded).
  function hen() { setTimeout(batDau, 800); }
  if (document.readyState === 'complete') hen(); else addEventListener('load', hen, { once: true });
})();
