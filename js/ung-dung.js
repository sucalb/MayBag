/* ================== TÚI NHÀ CAM – XỬ LÝ CHÍNH (jQuery) ==================
   - Giỏ hàng, mã giảm giá, sản phẩm vừa xem: lưu bằng localStorage
   - Mỗi trang có <main id="noiDung" data-trang="..."> để biết đang ở trang nào
   ===================================================================== */

// ---------- Hàm tiện ích ----------
const tien = n => n.toLocaleString("vi-VN") + " ₫";
const thamSo = k => new URLSearchParams(location.search).get(k);
const timSP = id => SAN_PHAM.find(s => s.id === +id);
const timDM = ma => DANH_MUC.find(d => d.ma === ma);
const phanTramGiam = s => s.giaGoc ? Math.round(100 - s.gia * 100 / s.giaGoc) : 0;
const boDau = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
const daBan = n => n >= 1000 ? (n / 1000).toFixed(1).replace(".0", "") + "k" : n;
const sao = d => "★".repeat(Math.round(d)) + "☆".repeat(5 - Math.round(d));

const kho = {
  doc(k, macDinh) { try { return JSON.parse(localStorage.getItem(k)) ?? macDinh; } catch (e) { return macDinh; } },
  ghi(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};

function baoNhanh(html) {
  let $b = $(".bao");
  if (!$b.length) $b = $('<div class="bao"></div>').appendTo("body");
  $b.html(html).addClass("hien");
  clearTimeout($b.data("t"));
  $b.data("t", setTimeout(() => $b.removeClass("hien"), 2600));
}

// ---------- Giỏ hàng ----------
const GIO = "tuinhacam_giohang";
const layGio = () => kho.doc(GIO, []);
function luuGio(g) { kho.ghi(GIO, g); capNhatSoGio(); }
function capNhatSoGio() {
  const n = layGio().reduce((t, d) => t + d.sl, 0);
  $("#demGio").text(n).removeClass("nay");
  setTimeout(() => $("#demGio").addClass("nay"), 10);
}
function themVaoGio(id, sl = 1, mau = null) {
  const sp = timSP(id); mau = mau || sp.mau[0];
  const g = layGio();
  const dong = g.find(d => d.id === sp.id && d.mau === mau);
  if (dong) dong.sl += sl; else g.push({ id: sp.id, mau, sl });
  luuGio(g);
  baoNhanh(`<img src="${sp.anh || anh(sp)}" alt=""><div>Đã thêm vào giỏ hàng<br><b>${sp.ten}</b> – ${mau}</div>`);
}
const anh = sp => `img/sp/${sp.id}.jpg`;

function tinhTien(g = layGio(), phiGiao = 30000) {
  let tam = 0;
  g.forEach(d => { const s = timSP(d.id); if (s) tam += s.gia * d.sl; });
  const maDung = kho.doc("tuinhacam_ma", "");
  let giam = 0, ship = tam === 0 ? 0 : (tam >= 499000 ? 0 : phiGiao), loiMa = "";
  const m = MA_GIAM[maDung];
  if (m) {
    if (tam < m.donToiThieu) loiMa = `Mã ${maDung} cần đơn từ ${tien(m.donToiThieu)}`;
    else if (m.kieu === "ship") ship = 0;
    else if (m.kieu === "tien") giam = m.giaTri;
    else {
      let goc = tam;
      if (m.dm) goc = g.filter(d => m.dm.includes(timSP(d.id).dm)).reduce((t, d) => t + timSP(d.id).gia * d.sl, 0);
      if (goc === 0) loiMa = `Mã ${maDung} chỉ áp dụng cho túi đeo chéo và túi tote`;
      giam = Math.min(Math.round(goc * m.giaTri / 100), m.toiDa);
    }
  }
  if (loiMa) giam = 0;
  return { tam, giam, ship, tong: Math.max(0, tam - giam + ship), maDung: m && !loiMa ? maDung : "", loiMa };
}

// ---------- Thẻ sản phẩm ----------
function theSP(s, flash) {
  const g = phanTramGiam(s);
  const nhan = s.nhan ? `<span class="the-nhan${s.nhan === "Da thật" ? " da-that" : ""}">${s.nhan}</span>` : "";
  const cuoi = flash
    ? `<div class="thanh-ban"><i style="width:${40 + s.daBan % 50}%"></i><span>Đã bán ${daBan(s.daBan)}</span></div>`
    : `<div class="the-phu"><span class="cham-mau">${s.mau.map(m => `<i style="background:${MAU[m].hex}" title="${m}"></i>`).join("")}</span><span>Đã bán ${daBan(s.daBan)}</span></div>`;
  const nut = s.mau.length > 1
    ? `<a class="the-nut" href="sanpham.html?id=${s.id}">Chọn màu (${s.mau.length})</a>`
    : `<button class="the-nut" data-them="${s.id}">Thêm vào giỏ</button>`;
  return `<div class="the-sp">${nhan}${g ? `<span class="the-giam">-${g}%</span>` : ""}
    <a class="the-anh" href="sanpham.html?id=${s.id}"><img src="${anh(s)}" alt="${s.ten}" loading="lazy"></a>
    <div class="the-than"><span class="the-hieu">${s.hieu}</span>
      <a class="the-ten" href="sanpham.html?id=${s.id}">${s.ten}</a>
      <div class="the-gia"><b>${tien(s.gia)}</b>${s.giaGoc ? `<s>${tien(s.giaGoc)}</s>` : ""}</div>
      ${cuoi}${nut}</div></div>`;
}
const veLuoi = ($el, ds, flash) => $el.html(ds.length ? ds.map(s => theSP(s, flash)).join("") : '<div class="trong">Chưa có sản phẩm phù hợp.</div>');
function sapXep(ds, kieu) {
  ds = ds.slice();
  const cach = { banchay: (a, b) => b.daBan - a.daBan, giam: (a, b) => phanTramGiam(b) - phanTramGiam(a),
                 tang: (a, b) => a.gia - b.gia, giamdan: (a, b) => b.gia - a.gia };
  return cach[kieu] ? ds.sort(cach[kieu]) : ds.sort((a, b) => b.id - a.id);
}

// ---------- Phần chung mọi trang ----------
function khoiTaoChung() {
  capNhatSoGio();
  // Đánh dấu menu đang xem
  const file = location.pathname.split("/").pop() || "index.html";
  $(".menu-ngang a").each(function () { if ($(this).attr("href") === file) $(this).addClass("dang-xem"); });
  // Thêm vào giỏ từ thẻ sản phẩm
  $(document).on("click", "[data-them]", function () { themVaoGio($(this).data("them")); });
  // Gợi ý tìm kiếm khi gõ
  const $o = $("#oTim").val(thamSo("tu") || "");
  $o.on("input focus", function () {
    const tu = boDau($(this).val().trim());
    if (tu.length < 2) return $("#goiY").hide();
    const kq = SAN_PHAM.filter(s => boDau(s.ten + " " + s.hieu).includes(tu)).slice(0, 6);
    $("#goiY").html(kq.length ? kq.map(s => `<a href="sanpham.html?id=${s.id}"><img src="${anh(s)}" alt=""><span>${s.ten}</span><b>${tien(s.gia)}</b></a>`).join("")
      : '<div class="het">Không có gợi ý, nhấn Enter để tìm.</div>').show();
  });
  $(document).on("click", e => { if (!$(e.target).closest(".o-tim").length) $("#goiY").hide(); });
  // Menu điện thoại
  $(".nut-menu").on("click", () => $(".menu-dd").addClass("mo"));
  $(".menu-dd-nen").on("click", () => $(".menu-dd").removeClass("mo"));
  // Nút lên đầu trang
  $(window).on("scroll", () => $(".len-dau").toggle(window.scrollY > 500));
  $(".len-dau").on("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  $(".dang-ky").on("submit", function () { baoNhanh("Cảm ơn bạn! Nhà Cam sẽ gửi mã giảm giá qua email."); this.reset(); });
}

// ---------- TRANG CHỦ ----------
function trangChu() {
  // Danh mục dọc
  $("#dsDanhMuc").html(DANH_MUC.map(d => {
    const sp = SAN_PHAM.find(s => s.dm === d.ma);
    return `<li><a href="${d.trang}"><img src="${anh(sp)}" alt="">${d.ten}<small>${SAN_PHAM.filter(s => s.dm === d.ma).length}</small></a></li>`;
  }).join("") + '<li><a class="noi" href="timkiem.html?loc=giam">Đang giảm giá</a></li><li><a href="timkiem.html">Tất cả sản phẩm</a></li>');

  // Trình chiếu banner
  const $anh = $(".anh-chieu"); let dang = 0;
  $anh.each(i => $(".cham-chieu").append(`<button aria-label="Ảnh ${i + 1}"></button>`));
  const den = i => { dang = (i + $anh.length) % $anh.length; $anh.removeClass("hien").eq(dang).addClass("hien");
    $(".cham-chieu button").removeClass("on").eq(dang).addClass("on"); };
  $(".cham-chieu").on("click", "button", function () { den($(this).index()); });
  $(".mui-ten.trai").on("click", () => den(dang - 1));
  $(".mui-ten.phai").on("click", () => den(dang + 1));
  den(0); setInterval(() => den(dang + 1), 5000);

  // Mã giảm giá
  $("#dsMa").html(Object.entries(MA_GIAM).map(([ma, m]) => {
    const trai = m.kieu === "ship" ? "FREE<small>SHIP</small>" : m.kieu === "tien" ? `${m.giaTri / 1000}K<small>GIẢM</small>` : `${m.giaTri}%<small>GIẢM</small>`;
    return `<div class="ma"><div class="ma-trai">${trai}</div><div class="ma-phai"><b>${m.moTa.split(" cho ")[0]}</b>${m.moTa.includes(" cho ") ? "Cho " + m.moTa.split(" cho ")[1] : ""}
      <div class="ma-chan"><code>${ma}</code><button class="nut-chep" data-ma="${ma}">Sao chép</button></div></div></div>`;
  }).join(""));
  $("#dsMa").on("click", ".nut-chep", function () {
    const ma = $(this).data("ma");
    navigator.clipboard?.writeText(ma).catch(() => {});
    $(this).text("Đã chép").addClass("da");
    baoNhanh(`Đã sao chép mã <b>${ma}</b> – dán vào ô mã giảm giá ở giỏ hàng nhé`);
  });

  // Flash sale + đếm ngược đến 24h
  veLuoi($("#flashRay"), sapXep(SAN_PHAM.filter(s => s.giaGoc), "giam").slice(0, 10), true);
  $(".flash-nut button").on("click", function () {
    const $r = $("#flashRay"); $r[0].scrollBy({ left: $(this).data("huong") * $r.width(), behavior: "smooth" });
  });
  const dem = () => {
    const con = Math.floor((new Date().setHours(24, 0, 0, 0) - Date.now()) / 1000);
    const hai = n => String(n).padStart(2, "0");
    $("#dnGio").text(hai(Math.floor(con / 3600))); $("#dnPhut").text(hai(Math.floor(con % 3600 / 60))); $("#dnGiay").text(hai(con % 60));
  };
  dem(); setInterval(dem, 1000);

  // Khối sản phẩm theo danh mục có tab lọc
  $(".khoi-dm").each(function () {
    const $k = $(this), ma = $k.data("dm");
    const ve = loc => {
      let ds = SAN_PHAM.filter(s => s.dm === ma);
      if (loc === "giam") ds = ds.filter(s => s.giaGoc);
      veLuoi($k.find(".luoi"), sapXep(ds, loc || "").slice(0, 6));
    };
    $k.find(".tab-loc button").on("click", function () { $(this).addClass("on").siblings().removeClass("on"); ve($(this).data("loc")); });
    ve("");
  });

  // Sản phẩm nổi bật
  const nb = timSP(13);
  $("#spNoiBat").html(`<img src="${anh(nb)}" alt="${nb.ten}">
    <div><span class="nb-nhan">SẢN PHẨM CỦA THÁNG</span><h2>${nb.ten}</h2><p>${nb.moTa}</p>
    <ul>${nb.dacDiem.map(d => `<li>${d}</li>`).join("")}</ul>
    <div class="nb-gia">${tien(nb.gia)}<s>${tien(nb.giaGoc)}</s></div>
    <button class="nut nut-do" data-them="${nb.id}">Thêm vào giỏ</button> <a class="nut nut-vien" href="sanpham.html?id=${nb.id}">Xem chi tiết</a></div>`);
}

// ---------- TRANG DANH MỤC ----------
function trangDanhMuc() {
  const ma = $("#noiDung").data("dm"), dm = timDM(ma);
  const tatCa = SAN_PHAM.filter(s => s.dm === ma);
  $("#dmGioiThieu").text(dm.gioiThieu);
  const coMau = NHOM_MAU.filter(([n]) => tatCa.some(s => s.mau.some(m => MAU[m].nhom === n)));
  $("#locMau").html(coMau.map(([n, ten, hex]) => `<button class="chip-mau" data-mau="${n}" title="${ten}" style="background:${hex}"></button>`).join(""));
  const loc = { gia: [0, 99999999], mau: "" };
  const ve = () => {
    let ds = tatCa.filter(s => s.gia >= loc.gia[0] && s.gia <= loc.gia[1] && (!loc.mau || s.mau.some(m => MAU[m].nhom === loc.mau)));
    ds = sapXep(ds, $("#sapXep").val());
    $("#dmDem").text(`Hiển thị ${ds.length} / ${tatCa.length} sản phẩm`);
    veLuoi($("#luoiDanhMuc"), ds);
  };
  $("[data-gia]").on("click", function () { $(this).addClass("on").siblings(".chip").removeClass("on"); loc.gia = $(this).data("gia").split("-").map(Number); ve(); });
  $("#locMau").on("click", ".chip-mau", function () {
    const bat = !$(this).hasClass("on");
    $(".chip-mau").removeClass("on"); if (bat) $(this).addClass("on");
    loc.mau = bat ? $(this).data("mau") : ""; ve();
  });
  $("#sapXep").on("change", ve);
  $("#dmKhac").html(DANH_MUC.filter(d => d.ma !== ma).map(d => `<a href="${d.trang}"><img src="${anh(SAN_PHAM.find(s => s.dm === d.ma))}" alt="">${d.ten}</a>`).join(""));
  ve();
}

// ---------- TRANG CHI TIẾT SẢN PHẨM ----------
function trangSanPham() {
  const s = timSP(thamSo("id")) || SAN_PHAM[0], dm = timDM(s.dm), g = phanTramGiam(s);
  document.title = s.ten + " – Túi Nhà Cam";
  $("#duongDan").html(`<li><a href="index.html">Trang chủ</a></li><li><a href="${dm.trang}">${dm.ten}</a></li><li>${s.ten}</li>`);
  const svg = d => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  $("#ctSanPham").html(`
    <div class="ct-anh"><img src="${anh(s)}" alt="${s.ten}" id="anhLon"></div>
    <div>
      <div class="ct-hieu">Thương hiệu: <a href="timkiem.html?tu=${encodeURIComponent(s.hieu)}">${s.hieu}</a> &nbsp;|&nbsp; Mã SP: NC${String(s.id).padStart(3, "0")}</div>
      <h1 class="ct-ten">${s.ten}</h1>
      <div class="ct-sao"><span><span class="sao">${sao(s.sao)}</span> ${s.sao}</span><span>${Math.round(s.daBan / 9)} đánh giá</span><span>Đã bán ${daBan(s.daBan)}</span></div>
      <div class="ct-gia"><b>${tien(s.gia)}</b>${s.giaGoc ? `<s>${tien(s.giaGoc)}</s><em>-${g}%</em>` : ""}</div>
      <div class="ct-dong"><span>Mã giảm giá</span><div class="ct-ma">${Object.keys(MA_GIAM).map(m => `<span>${m}</span>`).join("")}</div></div>
      <div class="ct-dong"><span>Màu sắc</span><div class="chon-mau">${s.mau.map((m, i) => `<button type="button" class="${i ? "" : "on"}" data-mau="${m}"><i style="background:${MAU[m].hex}"></i>${m}</button>`).join("")}</div></div>
      <div class="ct-dong"><span>Kích thước</span><div style="padding-top:6px">${s.kichThuoc}</div></div>
      <div class="ct-dong"><span>Số lượng</span><div class="so-luong"><button type="button" data-doi="-1">−</button><input id="soLuong" type="number" value="1" min="1"><button type="button" data-doi="1">+</button></div></div>
      <div class="ct-mua">
        <button class="nut nut-vien" id="nutThem">Thêm vào giỏ hàng</button>
        <button class="nut nut-do" id="nutMua">Mua ngay<small>Giao tận nơi, xem hàng trước</small></button>
      </div>
      <p class="ct-goi">Gọi đặt mua: <b>0912 868 247</b> (8h – 22h, cả thứ 7 & CN)</p>
    </div>
    <div class="ct-phai"><h4>Nhà Cam cam kết</h4><ul>
      <li>${svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>')}Ảnh chụp thật – hàng có sẵn tại shop</li>
      <li>${svg('<rect x="1" y="3" width="15" height="13"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>')}Freeship đơn từ 499K, Hà Nội giao trong ngày</li>
      <li>${svg('<path d="M1 4v6h6"/><path d="M3.5 15a9 9 0 1 0 2.1-9.4L1 10"/>')}Đổi mẫu, đổi màu trong 7 ngày</li>
      <li>${svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')}Bảo hành đường may, khóa kéo 12 tháng</li>
    </ul></div>`);

  let mau = s.mau[0];
  $(".chon-mau").on("click", "button", function () { $(this).addClass("on").siblings().removeClass("on"); mau = $(this).data("mau"); });
  const $sl = $("#soLuong");
  $("[data-doi]").on("click", function () { $sl.val(Math.max(1, (+$sl.val() || 1) + $(this).data("doi"))); });
  $("#nutThem").on("click", () => themVaoGio(s.id, Math.max(1, +$sl.val() || 1), mau));
  $("#nutMua").on("click", () => { themVaoGio(s.id, Math.max(1, +$sl.val() || 1), mau); location.href = "giohang.html"; });
  // Phóng to ảnh theo vị trí chuột
  $(".ct-anh").on("mousemove", function (e) {
    const o = $(this).offset();
    $("#anhLon").css("transform-origin", `${(e.pageX - o.left) / $(this).width() * 100}% ${(e.pageY - o.top) / $(this).height() * 100}%`);
  });

  // Tab mô tả / thông số / đánh giá
  $("#moTa").html(`<p>${s.moTa}</p><p><b>Điểm nổi bật:</b></p><ul>${s.dacDiem.map(d => `<li>${d}</li>`).join("")}</ul>
    <p style="margin-top:12px"><b>Bảo quản:</b> nhồi giấy giữ form khi không dùng, tránh nắng gắt và nơi ẩm. Túi da thật nên lau khăn mềm, dưỡng da 2–3 tháng/lần.</p>
    <p><i>Lưu ý: màu thực tế có thể đậm/nhạt hơn ảnh khoảng 5% do ánh sáng.</i></p>`);
  $("#thongSo").html(`<table class="bang-ts">
    <tr><td>Mã sản phẩm</td><td>NC${String(s.id).padStart(3, "0")}</td></tr><tr><td>Thương hiệu</td><td>${s.hieu}</td></tr>
    <tr><td>Chất liệu</td><td>${s.chatLieu}</td></tr><tr><td>Kích thước</td><td>${s.kichThuoc}</td></tr>
    <tr><td>Màu sắc</td><td>${s.mau.join(", ")}</td></tr><tr><td>Danh mục</td><td>${dm.ten}</td></tr></table>`);
  const KHACH = [["Ngọc Ánh", 5, "Túi đẹp y hình, đường may chắc chắn. Shop đóng gói cẩn thận, có cả giấy chống ẩm."],
                 ["Hoàng Long", 5, "Mua tặng bạn gái, bạn ấy rất thích. Giao nhanh, shipper cho kiểm tra hàng."],
                 ["Thu Thảo", 4, "Màu ngoài thực tế hơi đậm hơn ảnh một chút nhưng vẫn đẹp. Sẽ ủng hộ tiếp."]];
  $(".tab-dau button[data-tab=danhGia]").text(`Đánh giá (${Math.round(s.daBan / 9)})`);
  $("#danhGia").html(`<div class="dg-tong"><strong>${s.sao}</strong><div><span class="sao">${sao(s.sao)}</span><br><small>${Math.round(s.daBan / 9)} đánh giá</small></div></div>` +
    KHACH.map(([t, d, nd], i) => `<div class="danh-gia"><b>${t}</b><span class="sao">${sao(d)}</span> <small>${i + 2} ngày trước · Màu: ${s.mau[i % s.mau.length]}</small><p>${nd}</p></div>`).join(""));
  $(".tab-dau").on("click", "button", function () {
    $(this).addClass("on").siblings().removeClass("on");
    $(".tab-than").removeClass("on"); $("#" + $(this).data("tab")).addClass("on");
  });

  veLuoi($("#spCungLoai"), SAN_PHAM.filter(x => x.dm === s.dm && x.id !== s.id).slice(0, 5));
  // Sản phẩm vừa xem
  let vx = kho.doc("tuinhacam_vuaxem", []).filter(id => id !== s.id);
  const ds = vx.map(timSP).filter(Boolean).slice(0, 5);
  if (ds.length) veLuoi($("#spVuaXem"), ds); else $("#khoiVuaXem").hide();
  kho.ghi("tuinhacam_vuaxem", [s.id, ...vx].slice(0, 10));
}

// ---------- TRANG TÌM KIẾM ----------
function trangTimKiem() {
  const tu = (thamSo("tu") || "").trim(), loc = thamSo("loc");
  const cum = boDau(tu).split(/\s+/).filter(Boolean);
  let kq = SAN_PHAM.filter(s => {
    const chu = boDau([s.ten, s.hieu, s.chatLieu, timDM(s.dm).ten, s.moTa, s.mau.join(" ")].join(" "));
    return cum.every(c => chu.includes(c));
  });
  if (loc === "giam") kq = kq.filter(s => s.giaGoc);
  $("#tkTieuDe").text(tu ? `Kết quả cho “${tu}”` : loc === "giam" ? "Sản phẩm đang giảm giá" : "Tất cả sản phẩm");
  const ve = () => {
    const ds = sapXep(kq, $("#sapXep").val() || (loc === "giam" ? "giam" : ""));
    $("#tkDem").text(`Tìm thấy ${ds.length} sản phẩm`);
    if (ds.length) veLuoi($("#luoiTimKiem"), ds); else { $("#luoiTimKiem").empty(); $("#tkTrong").show(); }
  };
  $("#sapXep").on("change", ve); ve();
}

// ---------- TRANG GIỎ HÀNG ----------
function trangGioHang() {
  const g = layGio();
  if (!g.length) {
    $("#khungGio").html(`<div class="hop gio-trong"><img src="img/sp/7.jpg" alt="" style="border-radius:50%">
      <p>Giỏ hàng của bạn đang trống.</p><a class="nut nut-do" href="index.html">Tiếp tục mua sắm</a></div>`);
    return;
  }
  const t = tinhTien(g);
  const conThieu = 499000 - t.tam;
  $("#khungGio").html(`<div class="gio-luoi">
    <div class="hop">
      <div class="mien-phi">${conThieu > 0 ? `Mua thêm <b>${tien(conThieu)}</b> để được <b>miễn phí vận chuyển</b>` : "Đơn hàng của bạn đã được <b>miễn phí vận chuyển</b>"}
        <div><i style="width:${Math.min(100, t.tam / 4990)}%"></i></div></div>
      ${g.map((d, i) => { const s = timSP(d.id); return `<div class="gio-dong">
        <a href="sanpham.html?id=${s.id}"><img src="${anh(s)}" alt=""></a>
        <div><a href="sanpham.html?id=${s.id}">${s.ten}</a><small>Màu: ${d.mau} · ${tien(s.gia)}</small></div>
        <div class="so-luong"><button data-dong="${i}" data-doi="-1">−</button><input value="${d.sl}" data-dong="${i}" type="number" min="1"><button data-dong="${i}" data-doi="1">+</button></div>
        <div class="gio-tien">${tien(s.gia * d.sl)}</div>
        <button class="xoa" data-xoa="${i}" title="Xóa">×</button></div>`; }).join("")}
      <p style="margin-top:12px"><a href="index.html" style="color:#d6334a">‹ Tiếp tục mua sắm</a></p>
    </div>
    <div class="hop tom-tat">
      <h3>Mã giảm giá</h3>
      <div class="nhap-ma"><input id="oMa" placeholder="Nhập mã" value="${kho.doc("tuinhacam_ma", "")}"><button id="apMa">Áp dụng</button></div>
      <div class="goi-y-ma">${Object.keys(MA_GIAM).map(m => `<button data-goiy="${m}">${m}</button>`).join("")}</div>
      <div class="thong-diep ${t.loiMa ? "sai" : "ok"}">${t.loiMa || (t.maDung ? "✓ Đã áp dụng mã " + t.maDung + ": " + MA_GIAM[t.maDung].moTa : "")}</div>
      <div class="dong-tien"><span>Tạm tính (${g.reduce((a, d) => a + d.sl, 0)} sản phẩm)</span><span>${tien(t.tam)}</span></div>
      ${t.giam ? `<div class="dong-tien giam"><span>Giảm giá</span><span>−${tien(t.giam)}</span></div>` : ""}
      <div class="dong-tien"><span>Phí vận chuyển</span><span>${t.ship ? "từ " + tien(t.ship) : "Miễn phí"}</span></div>
      <div class="dong-tien tong"><span>Tổng cộng</span><span>${tien(t.tong)}</span></div>
      <a class="nut nut-do nut-rong" href="thanhtoan.html" style="margin-top:12px">Tiến hành đặt hàng</a>
    </div></div>`);
}
function suaGio(i, sl) { const g = layGio(); if (sl < 1) return; g[i].sl = sl; luuGio(g); trangGioHang(); }
function ganSuKienGio() {
  $("#khungGio")
    .on("click", "[data-doi]", function () { const i = $(this).data("dong"); suaGio(i, layGio()[i].sl + $(this).data("doi")); })
    .on("change", "input[data-dong]", function () { suaGio($(this).data("dong"), Math.max(1, parseInt(this.value) || 1)); })
    .on("click", "[data-xoa]", function () {
      if (!confirm("Bỏ sản phẩm này khỏi giỏ hàng?")) return;
      const g = layGio(); g.splice($(this).data("xoa"), 1); luuGio(g); trangGioHang();
    })
    .on("click", "[data-goiy]", function () { $("#oMa").val($(this).data("goiy")); $("#apMa").trigger("click"); })
    .on("click", "#apMa", function () {
      const ma = $("#oMa").val().trim().toUpperCase();
      if (ma && !MA_GIAM[ma]) { $(".thong-diep").attr("class", "thong-diep sai").text("Mã giảm giá không đúng hoặc đã hết hạn"); return; }
      kho.ghi("tuinhacam_ma", ma); trangGioHang();
    });
}

// ---------- TRANG THANH TOÁN ----------
function trangThanhToan() {
  const g = layGio();
  if (!g.length) { $("#khungTT").html('<div class="hop gio-trong"><p>Chưa có sản phẩm nào để thanh toán.</p><a class="nut nut-do" href="index.html">Mua sắm ngay</a></div>'); return; }
  const veTong = () => {
    const t = tinhTien(g, +$("[name=giao]:checked").val());
    $("#ttTong").html(`<div class="dong-tien"><span>Tạm tính</span><span>${tien(t.tam)}</span></div>
      ${t.giam ? `<div class="dong-tien giam"><span>Giảm giá (${t.maDung})</span><span>−${tien(t.giam)}</span></div>` : ""}
      <div class="dong-tien"><span>Phí vận chuyển</span><span>${t.ship ? tien(t.ship) : "Miễn phí"}</span></div>
      <div class="dong-tien tong"><span>Tổng thanh toán</span><span>${tien(t.tong)}</span></div>`);
    return t;
  };
  $("#ttSoLuong").text(`(${g.reduce((a, d) => a + d.sl, 0)} sản phẩm)`);
  $("#ttDanhSach").html(g.map(d => { const s = timSP(d.id); return `<div class="tt-sp"><div><img src="${anh(s)}" alt=""><em>${d.sl}</em></div><span>${s.ten}<small>${d.mau}</small></span><b>${tien(s.gia * d.sl)}</b></div>`; }).join(""));
  veTong();
  $("[name=giao]").on("change", veTong);
  $("[name=tra]").on("change", () => $("#tkNganHang").toggle($("[name=tra]:checked").val() === "Chuyển khoản"));

  const KT = {
    hoTen: v => v.length >= 2 || "Vui lòng nhập họ tên người nhận",
    sdt: v => /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(v.replace(/\s/g, "")) || "Số điện thoại không hợp lệ (VD: 0987654321)",
    email: v => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Email chưa đúng định dạng",
    tinh: v => !!v || "Chọn tỉnh / thành phố",
    quan: v => v.length >= 2 || "Nhập quận / huyện",
    diaChi: v => v.length >= 5 || "Nhập địa chỉ cụ thể (số nhà, đường...)"
  };
  const kiemTra = ten => {
    const v = $.trim($("#" + ten).val()), kq = KT[ten](v), $o = $("#" + ten).closest(".o-nhap");
    $o.toggleClass("sai", kq !== true).find(".loi").text(kq === true ? "" : kq);
    return kq === true;
  };
  Object.keys(KT).forEach(ten => $("#" + ten).on("blur change", () => kiemTra(ten)));

  $("#formTT").on("submit", function (e) {
    e.preventDefault();
    const hopLe = Object.keys(KT).map(kiemTra).every(Boolean);
    if (!hopLe) { $("html,body").animate({ scrollTop: $(".o-nhap.sai").first().offset().top - 120 }, 300); return; }
    const t = veTong(), d = new Date();
    const maDon = "NC" + String(d.getDate()).padStart(2, "0") + String(d.getMonth() + 1).padStart(2, "0") + String(Date.now()).slice(-4);
    luuGio([]); kho.ghi("tuinhacam_ma", "");
    $("#buocTT .cac-buoc li").attr("class", "xong").last().attr("class", "dang");
    $("#khungTT").html(`<div class="hop xong-don"><div class="dau-tich">✓</div><h2>ĐẶT HÀNG THÀNH CÔNG</h2>
      <p>Cảm ơn <b>${$("<i>").text($("#hoTen").val()).html()}</b>! Nhà Cam sẽ gọi xác nhận đơn trong vòng 30 phút.</p>
      <table><tr><td>Mã đơn hàng</td><td><b style="color:#d6334a">${maDon}</b></td></tr>
      <tr><td>Người nhận</td><td>${$("<i>").text($("#hoTen").val() + " – " + $("#sdt").val()).html()}</td></tr>
      <tr><td>Giao đến</td><td>${$("<i>").text([$("#diaChi").val(), $("#quan").val(), $("#tinh").val()].join(", ")).html()}</td></tr>
      <tr><td>Thanh toán</td><td>${$("[name=tra]:checked").val()}</td></tr>
      <tr><td>Tổng tiền</td><td><b>${tien(t.tong)}</b></td></tr></table>
      <a class="nut nut-do" href="index.html">Tiếp tục mua sắm</a></div>`);
    window.scrollTo(0, 0);
  });
}

// ---------- Khởi động ----------
$(function () {
  khoiTaoChung();
  const trang = $("#noiDung").data("trang");
  if (trang === "trangchu") trangChu();
  if (trang === "danhmuc") trangDanhMuc();
  if (trang === "sanpham") trangSanPham();
  if (trang === "timkiem") trangTimKiem();
  if (trang === "giohang") { trangGioHang(); ganSuKienGio(); }
  if (trang === "thanhtoan") trangThanhToan();
});
