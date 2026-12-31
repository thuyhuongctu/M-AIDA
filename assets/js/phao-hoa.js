/* ============================================================
   PHÁO HOA ĐÓN NĂM MỚI (24/12/2026, chị: «Nhớ tắt hiệu ứng noel sau hết noel / Và đón tết dương lịch 2027»).
   Hết Noel thì tuyết và quà Noel tự tắt (tuyet-roi.js: mùa tuyết 1/12 – hết 25/12); từ 26/12 tới hết 3/1 (giờ Việt Nam)
   tuyet-roi.js nạp tệp này thay vào. Màn hình tối dịu đi một nhịp, nhân vật của trang bay ngang để lại vệt sáng, pháo hoa
   nổ theo màu của trang, rồi một chùm pháo kết thành số năm mới (2027) kèm lời chúc ba thứ tiếng; xong tự gỡ (~7,5 giây).
   - jemappellehuong.com: năm 2027 là Hương áo dài cầm cành mai và bé Mùi (dê đất sét ngậm hoa sen, linh vật năm Đinh Mùi);
     năm khác là Hương phi hành gia. Pháo màu đất sét (đất nung, hổ phách, xanh sông);
   - bizonland.com: năm 2027 là Tèo Soi, bé dê (linh vật năm Đinh Mùi) và bé rồng vàng bay cùng nhau; năm khác thì Tèo Soi
     bay một mình. Pháo màu BizOn (cam, xanh ngọc, vàng).
   Bản chép cho trang ứng dụng (31/12/2026) từ jemappellehuong.com (assets/js/phao-hoa.js): sửa thì sửa bên ấy trước rồi
   chép sang đây. Chỉ khác chỗ lấy ảnh: ảnh nhân vật nằm cạnh tệp này, và chỉ có ảnh năm 2027 (năm khác bắn pháo, không ảnh).

   - Chạy MỘT lần mỗi phiên, sau khi trang tải xong. Không chạy khi khách bật «giảm chuyển động».
     Thử: ?phao=1 (chạy cả ngoài mùa, kể cả đã xem trong phiên); tắt hẳn: ?phao=0.
   - Một canvas phủ màn hình, không nhận chuột, aria-hidden; khách chuyển thẻ thì dừng và gỡ ngay.
   - Số năm tính theo giờ Việt Nam: tháng 12 thì là năm sau, từ tháng 1 thì là năm đang chạy.
   - Tết Nguyên đán (tuyet-roi.js đặt data-dip="tet-am"; thử: ?phao=tet): cùng màn này, lời chúc Tết.
   ============================================================ */
(function () {
  'use strict';
  if (window.__phaoHoa) return;
  var sc = document.currentScript;
  var BO = (sc && sc.getAttribute('data-bo')) === 'bizon' ? 'bizon' : 'jmh';
  var SRC = (sc && sc.src) || '';
  var q = location.search;
  if (/[?&]phao=0\b/.test(q)) return;
  var ep = /[?&]phao=(1|tet)\b/.test(q);
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function docP(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function ghiP(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { } }
  if (!ep && docP('phao_da_xem')) return;
  window.__phaoHoa = { bo: BO };

  var gio = new Date(Date.now() + 7 * 3600e3);   // giờ VN đọc bằng các hàm UTC
  var NAM = gio.getUTCMonth() === 11 ? gio.getUTCFullYear() + 1 : gio.getUTCFullYear();
  var TET_AM = /[?&]phao=tet\b/.test(q) || (sc && sc.getAttribute('data-dip')) === 'tet-am';
  var LOP = parseInt((sc && sc.getAttribute('data-lop')) || '66', 10) || 66;   // lớp hiển thị, trang có màn chào phủ kín thì đặt cao hơn
  var GOC = SRC.replace(/phao-hoa\.js(\?.*)?$/, '');
  var CAU_HINH = {
    // 26/12/2026 (chị: «Ok và lấy ảnh cho jemappellehuong.com»): Hương và bé Mùi; ảnh rộng gấp rưỡi cao nên để cao hơn phi hành gia
    jmh: { bay: NAM === 2027 ? 'huong-be-mui-don-xuan-2027-v1.webp' : '', bayCao: NAM === 2027 ? 0.24 : 0.17,
      mau: ['#ffb38a', '#ffd98a', '#8fd4c6', '#fff3d6', '#f2a9bd', '#e08055'] },
    // 26/12/2026 (chị: «Rồng xanh bạn lấy ảnh tèo soi mới nhất / Ảnh bay ngang màn hình trang chủ đổi rồng mới»): Tèo Soi tạo hình mới
    // 26/12/2026 (chị: «Bạn cho 2 bé rồng với Linh vật đó»): bé dê chỉ đúng năm Đinh Mùi 2027, sang 2028 là linh vật khác
    bizon: { bay: NAM === 2027 ? 'ba-be-don-xuan-2027-v1.webp' : '', bayCao: 0.2,
      mau: ['#ffb070', '#8fd4ea', '#ffe08a', '#ffffff', '#ff8fa3', '#e8762d'] }
  }[BO];
  var CHUC = TET_AM ? { vi: NAM === 2027 ? 'Mừng xuân Đinh Mùi' : 'Chúc mừng năm mới', en: 'Happy Lunar New Year', fr: 'Bonne année lunaire' }
    : { vi: 'Chúc mừng năm mới', en: 'Happy New Year', fr: 'Bonne année' };
  function ng() { var l = (document.documentElement.lang || 'vi').slice(0, 2); return l === 'en' || l === 'fr' ? l : 'vi'; }

  var T_HET = 7.4;                                       // giây: hết màn
  var LUC_PHAO = [0.35, 0.9, 1.45, 2.0, 3.4, 4.1, 4.8];  // giờ bắn từng quả pháo thường
  var LUC_SO = 2.5, LUC_ROI = 5.7;                       // pháo kết số: bắn, tụ thành số, rồi rơi
  var D = null;

  function chay(anh) {
    var cv = document.createElement('canvas');
    cv.className = 'phao-hoa'; cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:' + LOP;
    document.body.appendChild(cv);
    D = { cv: cv, x: cv.getContext('2d'), t: 0, truoc: 0, raf: 0, hat: [], so: null, da: 0, lp: 0, anh: anh, vet: 0 };
    co(); addEventListener('resize', co); document.addEventListener('visibilitychange', an);
    D.raf = requestAnimationFrame(ve);
  }
  function co() {
    if (!D) return;
    D.dpr = Math.min(window.devicePixelRatio || 1, 2); D.W = innerWidth; D.H = innerHeight; D.nho = D.W < 600;
    D.cv.width = Math.round(D.W * D.dpr); D.cv.height = Math.round(D.H * D.dpr);
  }
  function an() { if (document.hidden) xong(); }
  function xong() {
    if (!D) return;
    cancelAnimationFrame(D.raf); removeEventListener('resize', co); document.removeEventListener('visibilitychange', an);
    D.cv.remove(); D = null;
  }
  function mau(i) { return CAU_HINH.mau[i % CAU_HINH.mau.length]; }

  // Một quả pháo: tia bay lên (hat.len) rồi nổ thành vòng hạt có trọng lực.
  function ban(px, dinh) { D.hat.push({ len: true, x: px, y: D.H + 10, ty: dinh, vy: -(D.H + 10 - dinh) / 0.75, mau: mau(D.da++), tuoi: 0 }); }
  function no(px, py, m) {
    var n = D.nho ? 42 : 64, v = Math.min(D.W, D.H) * (D.nho ? 0.32 : 0.28);
    for (var i = 0; i < n; i++) {
      var g = (i / n) * 6.283 + Math.random() * 0.2, s = v * (0.55 + Math.random() * 0.5);
      D.hat.push({ x: px, y: py, vx: Math.cos(g) * s, vy: Math.sin(g) * s, mau: Math.random() < 0.25 ? '#fff6e0' : m,
        r: 1.3 + Math.random() * 1.4, song: 1.1 + Math.random() * 0.6, tuoi: 0 });
    }
  }
  // Pháo kết số: lấy điểm của chữ số năm vẽ ngầm, hạt nổ từ một điểm rồi tụ dần về đúng chỗ.
  function ketSo() {
    var W = D.W, H = D.H, c = document.createElement('canvas'), cx = c.getContext('2d');
    var fs = Math.round(Math.min(W * (D.nho ? 0.3 : 0.22), H * 0.26)), buoc = Math.max(3, Math.round(fs / (D.nho ? 17 : 22)));
    c.width = W; c.height = Math.round(fs * 1.3);
    cx.font = '800 ' + fs + 'px system-ui,-apple-system,"Segoe UI",sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle';
    cx.fillText(String(NAM), W / 2, c.height / 2);
    var du = cx.getImageData(0, 0, c.width, c.height).data, diem = [], y0 = H * 0.4 - c.height / 2;
    for (var y = 0; y < c.height; y += buoc) for (var x = 0; x < W; x += buoc) if (du[(y * W + x) * 4 + 3] > 128) diem.push([x, y0 + y]);
    var gx = W / 2, gy = H * 0.42;
    D.so = { hat: diem.map(function (d, i) {
      var g = Math.random() * 6.283, s = Math.random() * Math.min(W, H) * 0.22;
      return { sx: gx + Math.cos(g) * s, sy: gy + Math.sin(g) * s, tx: d[0], ty: d[1], x: gx, y: gy, vx: 0, vy: 0,
        mau: mau(i), pha: Math.random() * 6.283 };
    }), fs: fs, day: y0 + c.height, giua: y0 + c.height / 2 };
    no(gx, gy, '#fff6e0');
  }

  function ve(now) {
    if (!D) return;
    if (!D.W || !D.H) { xong(); return; }   // khung vừa bị ẩn giữa chừng
    if (!D.truoc) D.truoc = now;
    var dt = Math.min(0.05, (now - D.truoc) / 1000), x = D.x, W = D.W, H = D.H, t; D.truoc = now;
    t = D.t += dt; window.__phaoHoa.t = t;   // thời điểm đang vẽ (giây), cho test và ảnh chụp đọc
    x.setTransform(D.dpr, 0, 0, D.dpr, 0, 0); x.clearRect(0, 0, W, H);
    // màn đêm dịu xuống cho pháo sáng lên, rồi tan
    var toi = Math.max(0, Math.min(1, t / 0.7, (T_HET - t) / 1.1)) * 0.84;   // trang ứng dụng nhiều chữ nền sáng: 0,68 thì chữ của trang còn lẫn vào lời chúc
    var gr = x.createRadialGradient(W / 2, H * 0.4, 0, W / 2, H * 0.4, Math.max(W, H) * 0.75);
    gr.addColorStop(0, 'rgba(18,14,34,' + toi + ')'); gr.addColorStop(1, 'rgba(10,8,20,' + (toi * 0.75) + ')');
    x.fillStyle = gr; x.fillRect(0, 0, W, H);

    while (D.lp < LUC_PHAO.length && t >= LUC_PHAO[D.lp]) {
      var kx = D.lp % 2 ? 0.62 + Math.random() * 0.26 : 0.12 + Math.random() * 0.26;
      ban(W * kx, H * (0.16 + Math.random() * 0.2)); D.lp++;
    }
    if (!D.so && t >= LUC_SO) ketSo();

    // nhân vật bay ngang, để lại vệt sáng
    var im = D.anh, T_BAY = D.nho ? 2.8 : 3.4;
    if (im && t < 0.3 + T_BAY) {
      var bh = Math.max(90, Math.min(200, H * CAU_HINH.bayCao)), bw = bh * im.naturalWidth / im.naturalHeight;
      var p = Math.max(0, t - 0.3) / T_BAY, bx = -bw + p * (W + bw * 2), by = H * 0.13 + Math.sin(t * 2.6) * H * 0.02;
      D.vet += dt;
      while (D.vet > 0.025) {
        D.vet -= 0.025;
        D.hat.push({ x: bx - bw * 0.1 + Math.random() * bw * 0.2, y: by + bh * (0.45 + Math.random() * 0.3), vx: -30 + Math.random() * 20,
          vy: 10 + Math.random() * 30, mau: mau(D.da++), r: 1 + Math.random() * 1.6, song: 0.9, tuoi: 0 });
      }
      x.drawImage(im, bx - bw / 2, by, bw, bh);
    }

    // hạt pháo thường và tia đang lên
    x.globalCompositeOperation = 'lighter';
    for (var i = D.hat.length - 1; i >= 0; i--) {
      var h = D.hat[i];
      h.tuoi += dt;
      if (h.len) {
        h.y += h.vy * dt;
        x.fillStyle = h.mau; x.fillRect(h.x - 1, h.y, 2, 9);
        if (h.y <= h.ty) { D.hat.splice(i, 1); no(h.x, h.y, h.mau); }
        continue;
      }
      if (h.tuoi > h.song) { D.hat.splice(i, 1); continue; }
      h.vx *= 1 - 1.6 * dt; h.vy = h.vy * (1 - 1.6 * dt) + 120 * dt; h.x += h.vx * dt; h.y += h.vy * dt;
      x.globalAlpha = Math.max(0, 1 - h.tuoi / h.song);
      x.fillStyle = h.mau; x.beginPath(); x.arc(h.x, h.y, h.r, 0, 6.283); x.fill();
    }
    // số năm mới
    var S = D.so;
    if (S) {
      var ts0 = t - LUC_SO, hien = Math.max(0, Math.min(1, (ts0 - 1.0) / 0.4)) * (t < LUC_ROI ? 1 : Math.max(0, 1 - (t - LUC_ROI) / 0.5));
      if (hien > 0) {   // chữ số đặc mờ phát sáng phía sau hạt: hạt rời rạc thì mắt khó nhận ra hình số
        x.globalCompositeOperation = 'source-over'; x.globalAlpha = hien * 0.5;
        x.font = '800 ' + S.fs + 'px system-ui,-apple-system,"Segoe UI",sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
        x.shadowColor = CAU_HINH.mau[0]; x.shadowBlur = 28; x.fillStyle = 'rgba(255,246,224,.55)';
        x.fillText(String(NAM), W / 2, S.giua); x.shadowBlur = 0; x.globalCompositeOperation = 'lighter';
      }
      var ts = t - LUC_SO, tu = Math.max(0, Math.min(1, (ts - 0.25) / 1.0)), e = 1 - Math.pow(1 - tu, 3);
      var mo = t < LUC_ROI ? 1 : Math.max(0, 1 - (t - LUC_ROI) / 1.3);
      for (var k = 0; k < S.hat.length; k++) {
        var s = S.hat[k];
        if (t < LUC_ROI) {   // nổ ra (0,25 giây đầu) rồi tụ về chỗ của chữ số, lấp lánh khi đứng yên
          var no1 = Math.min(1, ts / 0.25);
          var ox = s.sx, oy = s.sy;
          s.x = ts < 0.25 ? W / 2 + (ox - W / 2) * no1 : ox + (s.tx - ox) * e;
          s.y = ts < 0.25 ? H * 0.42 + (oy - H * 0.42) * no1 : oy + (s.ty - oy) * e;
        } else {
          if (!s.roi) { s.roi = true; s.vx = (Math.random() - 0.5) * 50; s.vy = -Math.random() * 40; }
          s.vy += 160 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
        }
        x.globalAlpha = mo * (0.7 + 0.3 * Math.sin(t * 9 + s.pha));
        x.fillStyle = s.mau; x.beginPath(); x.arc(s.x, s.y, D.nho ? 2.1 : 2.8, 0, 6.283); x.fill();
      }
      x.globalCompositeOperation = 'source-over';
      // lời chúc dưới chữ số
      var chu = Math.max(0, Math.min(1, (t - LUC_SO - 0.9) / 0.6, (T_HET - 0.6 - t) / 0.8));
      if (chu > 0) {
        var fc = Math.round(Math.max(20, Math.min(44, W * 0.055)));
        x.globalAlpha = chu; x.font = '700 ' + fc + 'px system-ui,-apple-system,"Segoe UI",sans-serif';
        x.textAlign = 'center'; x.textBaseline = 'top';
        // nền viên thuốc sau lời chúc, để chữ của trang bên dưới không lẫn vào
        var rc = x.measureText(CHUC[ng()]).width + fc * 1.6, cc = fc * 1.9, lx = W / 2 - rc / 2, ly = S.day + fc * 0.3 - (cc - fc) / 2, bk = cc / 2;
        x.fillStyle = 'rgba(20,14,36,.86)'; x.beginPath(); x.moveTo(lx + bk, ly); x.arcTo(lx + rc, ly, lx + rc, ly + cc, bk);
        x.arcTo(lx + rc, ly + cc, lx, ly + cc, bk); x.arcTo(lx, ly + cc, lx, ly, bk); x.arcTo(lx, ly, lx + rc, ly, bk); x.closePath(); x.fill();
        x.shadowColor = 'rgba(0,0,0,.55)'; x.shadowBlur = 10; x.fillStyle = '#fff6e0';
        x.fillText(CHUC[ng()], W / 2, S.day + fc * 0.3); x.shadowBlur = 0;
      }
    }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    if (t >= T_HET) { xong(); return; }
    D.raf = requestAnimationFrame(ve);
  }

  function batDau() {
    ghiP('phao_da_xem', '1');
    if (!CAU_HINH.bay) { chay(null); return; }
    var im = new Image();
    im.onload = function () { chay(im); };
    im.onerror = function () { chay(null); };   // thiếu ảnh nhân vật thì vẫn bắn pháo
    im.src = GOC + CAU_HINH.bay;
  }
  // 27/12/2026: khung ẩn (iframe rộng 0, như engine của Bến Phù Sa bản gọn) thì không bắn, không ghi «đã xem»
  function cho() { setTimeout(function () { if (!document.hidden && innerWidth && innerHeight) batDau(); }, 700); }
  if (document.readyState === 'complete') cho(); else addEventListener('load', cho, { once: true });
})();
