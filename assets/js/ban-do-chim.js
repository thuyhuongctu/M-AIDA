/* ============================================================
   BẢN ĐỒ VIỆT NAM IN CHÌM, có quần đảo Hoàng Sa và quần đảo Trường Sa - bản cho các ứng dụng (01/01/2027)
   (Faint map of Viet Nam with the Hoang Sa and Truong Sa archipelagos, drawn over the page; decorative only.)
   Hình giống hệt bản đồ trên jemappellehuong.com (assets/js/ban-do-chim.js) và bizonland.com (js/site-vnmap.js). Tệp này
   chép giống nhau ở mọi kho ứng dụng; phần riêng của từng ứng dụng khai bằng thuộc tính trên thẻ <script>, đừng sửa ở đây.

   Bản đồ phủ mờ TRÊN nội dung như hình chìm trên giấy: chỉ có nét viền nên chữ bên dưới vẫn đọc được; không nhận chuột,
   trình đọc màn hình bỏ qua, không in ra giấy; nằm dưới hộp thoại (z-index 49). Không gọi mạng, không lưu gì.

   <script src="…/ban-do-chim.js" defer
     data-mau / data-mau-toi   màu nét khi nền sáng / nền tối (nhận cả var(--…))
     data-goc                  phần tử mang màu nền thật của trang, nếu không phải <body>
     data-canh                 trang là cảnh 3D hay bàn chơi: nét xanh đậm có quầng sáng, đèn biển đứng yên, nằm trên màn chào
     data-do-dam               độ đậm chung, 0 tới 1 (mặc định 1)
     data-nhat                 bộ chọn CSS: có phần tử này thì bản đồ nhạt đi (màn làm bài)
     data-nhuong               bộ chọn CSS: phần tử này đang hiện trên màn rộng hơn 760 px thì bản đồ nhường chỗ (trang có bản đồ riêng)
     data-an                   bộ chọn CSS: bản đồ nền cũ cần ẩn đi để không thành hai bản
   ></script>

   Đất liền và đảo ven bờ: Natural Earth 1:10m (phạm vi công cộng), giản lược. Hoàng Sa và Trường Sa ở đúng kinh vĩ độ, có
   ghi tên; đừng bỏ.
   ============================================================ */
(function () {
  'use strict';
  if (window.__banDoChim) return;
  window.__banDoChim = true;
  // trang nhúng trong trang cùng nguồn đã có bản đồ: không vẽ thêm bản thứ hai
  try {
    if (window.self !== window.top && window.parent.document.querySelector('script[src*="ban-do-chim.js"]')) return;
  } catch (e) { }

  var root = document.documentElement, me = document.currentScript;
  function khai(ten) { return (me && me.getAttribute('data-' + ten)) || ''; }
  var CANH = !!(me && me.hasAttribute('data-canh')), GOC = khai('goc'), NHAT = khai('nhat'), NHUONG = khai('nhuong'), AN = khai('an');
  var DAT_LIEN = 'M169.1 284.3L168.3 281.4L170.2 278.9L167.1 274.8L171.1 273.8L173.2 267.4L168.2 261.1L164.9 260.7L158.8 252.3L159.8 249.8L165.1 248.0L166.8 243.5L162.9 243.6L157.6 237.6L153.4 236.4L150.3 229.7L147.4 232.9L145.4 232.3L144.6 228.0L141.8 225.8L141.3 216.0L138.2 215.8L134.6 207.1L131.9 208.0L118.9 195.5L111.8 180.3L108.9 181.2L103.3 176.6L100.9 172.2L103.5 167.3L101.9 164.9L90.6 161.9L74.9 150.3L66.5 146.9L73.3 141.3L70.8 135.4L77.2 134.7L87.9 137.6L93.3 132.2L92.6 128.7L97.3 126.0L96.2 120.7L89.1 119.6L89.8 115.7L80.8 112.8L88.0 106.6L73.4 97.1L64.8 100.6L61.7 106.3L55.1 101.5L46.0 99.9L39.7 89.2L37.3 88.4L42.1 78.8L41.4 73.9L38.6 74.9L37.4 71.0L35.9 75.6L33.1 76.3L31.4 69.0L18.2 54.2L21.0 53.8L27.3 43.2L38.1 48.1L40.1 51.8L43.6 53.2L51.5 42.5L56.9 48.7L60.9 42.2L69.7 50.9L73.2 42.4L77.5 41.4L77.4 43.9L80.3 45.5L86.3 41.0L90.3 41.6L93.8 38.4L93.1 33.6L95.1 31.3L104.3 28.5L107.4 25.2L114.1 34.4L118.0 34.8L122.6 39.0L130.4 36.9L133.8 40.5L140.3 38.4L148.7 42.2L145.7 48.8L142.8 48.3L141.4 52.9L145.2 59.4L144.9 67.0L147.0 65.8L154.9 68.3L154.7 71.8L162.2 74.5L164.3 78.1L166.5 76.5L168.6 78.6L176.3 76.4L182.3 81.5L180.6 82.8L180.0 80.2L176.0 80.4L176.6 82.3L171.1 87.2L166.2 86.1L165.1 95.2L160.5 96.2L160.1 97.9L156.4 97.2L158.8 94.8L155.3 95.0L154.7 97.4L150.5 96.2L153.0 98.7L151.1 97.9L150.9 99.5L148.3 97.3L149.0 95.3L144.6 95.4L147.8 97.8L146.2 99.5L149.2 105.6L143.1 106.1L144.1 108.1L141.2 109.7L142.9 109.5L141.2 112.8L143.3 112.5L143.2 117.7L140.6 116.7L142.6 119.0L137.3 119.6L131.6 126.1L127.4 125.9L120.8 137.8L121.3 147.4L119.3 152.6L116.7 153.9L116.5 158.5L119.7 162.2L119.7 165.9L120.6 163.4L121.8 168.0L129.3 178.0L134.2 179.7L136.3 184.0L138.8 182.1L141.3 187.2L138.9 189.3L140.6 194.4L134.6 192.6L140.8 195.2L148.0 205.6L157.7 213.0L160.3 218.1L158.6 219.6L160.7 218.4L172.4 228.0L167.0 226.2L173.2 229.1L178.1 234.2L176.9 234.0L177.3 236.2L179.7 237.3L180.6 235.0L183.7 235.2L184.1 238.5L188.3 239.1L186.5 241.1L188.9 242.9L188.1 245.4L189.8 245.3L189.4 240.7L191.8 240.9L190.0 242.4L190.4 245.7L201.6 260.0L200.1 261.9L202.0 260.8L204.2 265.7L205.7 262.7L209.1 268.0L206.6 270.9L212.9 284.0L212.2 288.6L219.1 309.1L219.0 312.6L217.5 308.7L216.7 311.2L218.7 319.5L216.4 316.5L220.0 321.4L219.1 323.2L217.4 320.8L217.0 323.6L219.1 324.8L217.7 326.4L218.7 328.3L219.4 326.7L219.1 331.4L223.5 337.9L220.8 340.6L223.7 345.6L223.1 348.2L221.8 344.7L220.1 345.5L220.5 341.4L216.2 345.9L216.2 348.8L217.5 347.7L220.2 353.4L218.8 354.8L214.7 352.1L217.3 356.1L215.4 357.0L215.6 359.4L218.7 369.1L216.8 368.9L215.1 361.9L216.3 366.0L214.2 370.3L216.2 369.2L217.3 373.2L214.3 378.1L211.1 376.2L210.7 384.9L206.0 385.3L202.9 389.7L197.4 390.6L190.9 397.8L185.5 397.6L182.5 404.2L177.6 404.4L162.2 413.7L159.5 410.8L154.4 410.7L154.2 404.2L155.4 408.8L154.4 406.4L153.6 411.1L153.0 407.1L147.5 404.9L147.2 409.4L142.9 411.5L147.4 411.1L148.8 416.6L138.5 415.6L148.8 420.2L147.3 423.4L146.1 422.6L144.8 425.8L143.2 425.7L134.8 417.2L139.6 424.0L146.1 428.2L145.4 429.8L143.1 430.4L129.8 418.1L142.7 432.9L141.8 437.5L137.4 438.6L121.6 424.9L132.2 438.8L132.1 443.9L113.8 451.1L101.5 465.9L94.7 468.0L91.0 466.9L97.7 463.4L94.6 463.6L96.5 460.7L93.6 461.8L92.4 460.4L94.7 432.9L95.7 429.5L100.2 427.1L101.9 429.3L101.7 426.5L92.3 418.3L87.9 420.7L85.5 412.5L83.4 412.5L86.6 409.3L94.7 409.2L100.6 403.7L99.0 398.7L100.9 396.8L107.6 400.0L110.2 396.3L119.7 394.7L123.3 400.3L124.8 398.3L131.6 402.2L130.1 397.4L131.9 395.9L131.1 393.6L122.3 386.5L123.1 381.9L121.2 376.5L124.8 375.9L127.1 372.1L138.6 375.3L137.7 366.2L146.3 366.1L148.2 363.3L153.3 362.8L160.5 356.1L163.6 355.4L166.2 357.6L169.0 355.0L170.4 347.1L167.5 334.7L171.5 320.4L167.0 311.9L166.7 305.9L164.5 305.3L163.6 301.8ZM156.9 102.0L155.9 104.8L152.2 100.9L153.4 99.7ZM151.1 411.3L149.6 411.1L150.1 413.0L148.2 411.2L148.6 407.1L147.7 405.2L150.4 406.7ZM170.8 89.7L165.0 94.2L167.3 87.7ZM152.1 409.2L150.5 406.2L152.6 407.2ZM73.1 414.0L72.2 424.9L69.6 418.1L66.5 414.0L68.9 414.1L70.9 411.6ZM132.6 436.4L134.8 438.2L133.5 439.0L132.2 436.8L129.3 432.2Z';
  var HOANG_SA = [[287.8,219],[299.2,225],[307.8,220.5],[319.2,231],[299.2,237],[290.7,229.5],[312.1,240]];
  var TRUONG_SA = [[296.4,384],[322,402],[350.5,393],[364.8,414],[339.2,432],[313.5,438],[379,429],[353.4,462],[324.9,474],[367.7,489],[290.7,420],[393.3,447]];

  var CSS = [
    '#ban-do-chim{position:fixed;top:54%;right:1.5%;transform:translateY(-50%);width:min(21vw,300px);z-index:49;',
    'pointer-events:none;opacity:' + (parseFloat(khai('do-dam')) || 1) + ';color:' + (khai('mau') || '#a54d31') + ';transition:opacity .3s}',
    '#ban-do-chim svg{width:100%;height:auto;display:block}',
    '#ban-do-chim .vm-bo{opacity:.2}#ban-do-chim .vm-dao{opacity:.55}#ban-do-chim .vm-moc{opacity:.36}#ban-do-chim .vm-ten{opacity:.5}',
    '#ban-do-chim.toi{color:' + (khai('mau-toi') || '#f0b9a4') + '}',
    '#ban-do-chim.toi .vm-bo{opacity:.3}#ban-do-chim.toi .vm-dao{opacity:.7}#ban-do-chim.toi .vm-moc{opacity:.5}#ban-do-chim.toi .vm-ten{opacity:.6}',
    // cảnh ban ngày rất sáng, ban đêm lại tối: nét xanh đậm kèm quầng sáng mảnh để lúc nào cũng thấy
    '#ban-do-chim.canh{color:#0f4f58;z-index:61;filter:drop-shadow(0 0 1px rgba(255,255,255,.75))}',
    '#ban-do-chim.canh .vm-bo{opacity:.32}#ban-do-chim.canh .vm-dao{opacity:.62}#ban-do-chim.canh .vm-ten{opacity:.55}',
    'body:has(>#cong)>#ban-do-chim.canh{z-index:91}',
    '@media (max-width:1150px){#ban-do-chim{right:50%;transform:translate(50%,-50%);width:min(84vw,400px)}',
    '#ban-do-chim .vm-dao{opacity:.42}#ban-do-chim.toi .vm-dao{opacity:.55}}',
    NHAT ? 'body:has(' + NHAT + ')>#ban-do-chim{opacity:.6}' : '',
    AN ? AN + '{display:none!important}' : '',
    '#ban-do-chim.nhuong{opacity:0}',
    '#ban-do-chim .lh-halo{opacity:0}',
    '@media (prefers-reduced-motion:no-preference){#ban-do-chim:not(.canh) .lh-light{animation:bdc-nhay 1.9s ease-in-out infinite}',
    '#ban-do-chim:not(.canh) .lh-halo{animation:bdc-quang 1.9s ease-in-out infinite}',
    '#ban-do-chim .lh2 *{animation-delay:.48s!important}#ban-do-chim .lh3 *{animation-delay:.96s!important}#ban-do-chim .lh4 *{animation-delay:1.44s!important}}',
    '@keyframes bdc-nhay{0%,100%{opacity:.35}50%{opacity:1}}@keyframes bdc-quang{0%,100%{opacity:0}50%{opacity:.7}}',
    '@media print{#ban-do-chim{display:none}}'
  ].join('');

  var LH = '<path d="M-2.4 0 L-1.4 -7 H1.4 L2.4 0 Z" fill="none" stroke="currentColor" stroke-width="1"/>' +
    '<line x1="-2.6" y1="0" x2="2.6" y2="0" stroke="currentColor" stroke-width="1"/>' +
    '<rect x="-1.7" y="-9.2" width="3.4" height="2.2" rx="0.6" fill="none" stroke="currentColor" stroke-width="1"/>' +
    '<circle class="lh-light" cx="0" cy="-8.1" r="1.3" fill="#e8483f"/>' +
    '<circle class="lh-halo" cx="0" cy="-8.1" r="4.2" fill="none" stroke="#e8483f" stroke-width="1"/>';

  function cham(r, ds) {
    return ds.map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + r + '"/>'; }).join('');
  }
  function svg() {
    var vi = (root.getAttribute('lang') || 'en').slice(0, 2).toLowerCase() === 'vi';
    return '<svg viewBox="8 -8 492 512" xmlns="http://www.w3.org/2000/svg" overflow="visible">' +
      '<g class="vm-bo"><path d="' + DAT_LIEN + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<circle cx="145.3" cy="465.6" r="1.8" fill="currentColor"/></g>' +
      '<g class="vm-dao"><g fill="currentColor"><g class="vm-hoang-sa">' + cham(2.1, HOANG_SA) + '</g>' +
        '<g class="vm-truong-sa">' + cham(2, TRUONG_SA) + '</g></g>' +
        '<g class="lh" transform="translate(302.1,228)">' + LH + '</g><g class="lh lh2" transform="translate(344.8,435)">' + LH + '</g>' +
        '<g class="lh lh3" transform="translate(71.2,419.4)">' + LH + '</g><g class="lh lh4" transform="translate(145.3,465.6)">' + LH + '</g></g>' +
      '<g class="vm-ten" fill="currentColor" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif" font-size="15" font-style="italic">' +
        '<text x="330" y="222">' + (vi ? 'Hoàng Sa' : 'Hoang Sa') + '</text>' +
        '<text x="404" y="440">' + (vi ? 'Trường Sa' : 'Truong Sa') + '</text></g>' +
      '<g class="vm-moc"><g transform="translate(108.9,25.2)"><line x1="0" y1="0" x2="0" y2="-22" stroke="#8a6a4f" stroke-width="1.6"/>' +
        '<rect x="0.8" y="-22" width="17" height="11" rx="1.2" fill="#da251d"/>' +
        '<path fill="#ffce00" d="M9.3 -19.9 10.3 -17.2 13.1 -17.2 10.8 -15.5 11.7 -12.8 9.3 -14.5 6.9 -12.8 7.8 -15.5 5.5 -17.2 8.3 -17.2Z"/></g>' +
        '<g transform="translate(122,425.1)"><path fill="#b8842c" d="M0 -7 1.9 -2.2 7 -2.2 2.9 0.9 4.4 5.8 0 2.8 -4.4 5.8 -2.9 0.9 -7 -2.2 -1.9 -2.2Z"/></g></g>' +
      '</svg>';
  }

  // Nền đang tối? Đọc màu nền thật của trang (vẽ một điểm ảnh để đổi mọi kiểu ghi màu về số); nền không có màu đặc thì theo
  // data-theme, không có nữa thì theo máy khách.
  var diem = null;
  function toi() {
    var ds = [GOC && document.querySelector(GOC), document.body, root];
    for (var i = 0; i < ds.length; i++) {
      if (!ds[i]) continue;
      var mau = getComputedStyle(ds[i]).backgroundColor;
      if (!mau || mau === 'transparent' || mau === 'rgba(0, 0, 0, 0)') continue;
      if (!diem) { var c = document.createElement('canvas'); c.width = c.height = 1; diem = c.getContext('2d', { willReadFrequently: true }); }
      if (!diem) break;
      diem.clearRect(0, 0, 1, 1); diem.fillStyle = mau; diem.fillRect(0, 0, 1, 1);
      var p = diem.getImageData(0, 0, 1, 1).data;
      if (p[3] > 127) return 0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2] < 128;
    }
    var th = root.getAttribute('data-theme');
    if (th) return th !== 'light';
    return !!(window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function dung() {
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
    var d = document.createElement('div');
    d.id = 'ban-do-chim';
    d.setAttribute('aria-hidden', 'true');
    d.innerHTML = svg();
    if (CANH) d.classList.add('canh');
    document.body.appendChild(d);

    function doMau() { if (!CANH) d.classList.toggle('toi', toi()); }
    // đo lại một nhịp sau: nền trang thường chuyển màu dần
    function mauLai() { doMau(); setTimeout(doMau, 600); }
    addEventListener('load', function () { setTimeout(mauLai, 1200); });   // ứng dụng React dựng khung sau tệp này
    mauLai();
    if (window.MutationObserver) {
      new MutationObserver(function (ds) {
        if (ds.some(function (m) { return m.attributeName === 'lang' && m.target === root; })) d.innerHTML = svg();
        if (ds.some(function (m) { return m.attributeName !== 'lang'; })) mauLai();
      }).observe(root, { subtree: true, attributes: true, attributeFilter: ['lang', 'data-theme', 'data-mode'] });
    }
    var mm = window.matchMedia && matchMedia('(prefers-color-scheme: dark)');
    if (mm && mm.addEventListener) mm.addEventListener('change', mauLai);

    if (NHUONG) {
      var cho = 0;
      var xem = function () {
        cho = 0;
        var e = document.querySelector(NHUONG), r = e && e.getBoundingClientRect();
        d.classList.toggle('nhuong', !!(r && r.width && innerWidth > 760 && r.bottom > innerHeight * 0.3 && r.top < innerHeight * 0.7));
      };
      var hen = function () { if (!cho) cho = requestAnimationFrame(xem); };
      xem();
      addEventListener('scroll', hen, { passive: true, capture: true });
      addEventListener('resize', hen);
      if (window.MutationObserver) new MutationObserver(hen).observe(document.body, { subtree: true, childList: true });
    }
  }
  if (document.body) dung(); else document.addEventListener('DOMContentLoaded', dung);
})();
