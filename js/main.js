/* =========================================================
   MÂY BAG – XỬ LÝ JAVASCRIPT
   - Header, menu, footer nằm trong Dreamweaver Template (Templates/mau-trang.dwt)
   - Mỗi trang khai báo loại trang bằng <div id="page-info" data-page="..." data-cat="...">
   - Giỏ hàng lưu trong localStorage của trình duyệt
   ========================================================= */

/* ---------- Tiện ích ---------- */
function formatPrice(n) { return n.toLocaleString("vi-VN") + " ₫"; }
function getParam(name) { return new URLSearchParams(window.location.search).get(name); }
function findProduct(id) { for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i]; return null; }
function findCategory(id) { for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].id === id) return CATEGORIES[i]; return null; }
function escapeHtml(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
// Bỏ dấu tiếng Việt: gõ "tui da" vẫn tìm được "Túi da"
function noAccent(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d"); }
function stars(r) { var full = Math.round(r); return "★★★★★".slice(0, full) + "☆☆☆☆☆".slice(0, 5 - full); }
function discount(p) { return p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0; }
function soldText(n) { return n >= 1000 ? (n / 1000).toFixed(1).replace(".0", "") + "k" : n; }
function pageInfo(attr) { var el = document.getElementById("page-info"); return el ? el.getAttribute(attr) : null; }

/* ---------- Giỏ hàng (localStorage) ---------- */
var CART_KEY = "maybag_cart";
var memoryCart = [];
function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return memoryCart; }
}
function saveCart(cart) {
  memoryCart = cart;
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
  updateCartCount();
}
// Mỗi dòng giỏ hàng = 1 sản phẩm + 1 màu (cùng túi khác màu là 2 dòng)
function addToCart(id, qty, color) {
  qty = qty || 1;
  var p = findProduct(id);
  color = color || p.colors[0][0];
  var cart = getCart(), found = false;
  cart.forEach(function (it) { if (it.id === id && it.color === color) { it.qty += qty; found = true; } });
  if (!found) cart.push({ id: id, qty: qty, color: color });
  saveCart(cart);
  showToast('<img src="' + p.img + '" alt=""><div>Đã thêm vào giỏ<br><b>' + p.name + '</b><br><small>Màu: ' + color + ' · SL: ' + qty + '</small> <a href="gio-hang.html">Xem giỏ ›</a></div>');
}
function updateQty(index, qty) {
  var cart = getCart();
  if (cart[index]) cart[index].qty = Math.max(1, qty);
  saveCart(cart);
}
function removeFromCart(index) { var cart = getCart(); cart.splice(index, 1); saveCart(cart); }
function cartTotals() {
  var count = 0, sub = 0;
  getCart().forEach(function (it) { var p = findProduct(it.id); if (p) { count += it.qty; sub += p.price * it.qty; } });
  var ship = (sub === 0 || sub >= 500000) ? 0 : 30000;
  return { count: count, sub: sub, ship: ship, total: sub + ship };
}
function updateCartCount() {
  var el = document.getElementById("cartCount");
  if (el) el.textContent = cartTotals().count;
}
function showToast(html) {
  var t = document.getElementById("toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; document.body.appendChild(t); }
  t.innerHTML = html; t.classList.add("show");
  clearTimeout(t._timer); t._timer = setTimeout(function () { t.classList.remove("show"); }, 3000);
}

/* ---------- Header / Menu ---------- */
function renderLayout() {
  var cat = pageInfo("data-cat");
  var current = cat ? cat + ".html" : (pageInfo("data-page") === "home" ? "index.html" : "");
  document.querySelectorAll(".nav ul a").forEach(function (a) {
    if (current && a.getAttribute("href") === current) a.classList.add("active");
  });
  var q = getParam("q"), input = document.querySelector(".search-form input[name=q]");
  if (q && input) input.value = q;
  updateCartCount();
}

/* ---------- Thẻ sản phẩm ---------- */
function productCard(p, withSoldBar) {
  var d = discount(p);
  var bar = "";
  if (withSoldBar) {
    var pct = 35 + (p.sold % 55); // mô phỏng % suất ưu đãi đã bán
    bar = '<div class="sold-bar"><i style="width:' + pct + '%"></i><span>Đã bán ' + soldText(p.sold) + '</span></div>';
  }
  return '<div class="product-card">' +
    (d ? '<span class="badge">-' + d + '%</span>' : "") +
    '<a class="thumb" href="chi-tiet.html?id=' + p.id + '"><img src="' + p.img + '" alt="' + escapeHtml(p.name) + '" loading="lazy"></a>' +
    (p.sold > 1000 ? '<span class="tag-hot">Bán chạy</span>' : (p.material.indexOf("Da bò") === 0 ? '<span class="tag-hot tag-leather">Da thật</span>' : "")) +
    '<div class="info">' +
      '<div class="price-row"><span class="price">' + formatPrice(p.price) + '</span>' + (p.oldPrice ? '<span class="old-price">' + formatPrice(p.oldPrice) + '</span>' : "") + '</div>' +
      '<h3><a href="chi-tiet.html?id=' + p.id + '">' + p.name + '</a></h3>' +
      '<div class="swatches">' + p.colors.map(function (c) { return '<i title="' + c[0] + '" style="background:' + c[1] + '"></i>'; }).join("") + '<small>' + p.colors.length + ' màu</small></div>' +
      (withSoldBar ? bar : '<div class="meta"><span><span class="stars">' + stars(p.rating) + '</span> (' + Math.round(p.sold / 7) + ')</span><span>Đã bán ' + soldText(p.sold) + '</span></div>') +
      '<button class="add-btn" onclick="addToCart(\'' + p.id + '\')">+ Thêm vào giỏ</button>' +
    '</div></div>';
}
function renderGrid(el, list, withSoldBar) {
  el.innerHTML = list.length ? list.map(function (p) { return productCard(p, withSoldBar); }).join("")
    : '<div class="empty"><p>Không tìm thấy sản phẩm phù hợp.</p><a href="index.html" class="btn">Về trang chủ</a></div>';
}
function sortList(list, mode) {
  list = list.slice();
  if (mode === "price-asc") list.sort(function (a, b) { return a.price - b.price; });
  if (mode === "price-desc") list.sort(function (a, b) { return b.price - a.price; });
  if (mode === "best") list.sort(function (a, b) { return b.sold - a.sold; });
  if (mode === "rating") list.sort(function (a, b) { return b.rating - a.rating; });
  if (mode === "sale") list.sort(function (a, b) { return discount(b) - discount(a); });
  return list;
}

/* ---------- TRANG CHỦ ---------- */
function initHome() {
  // Slider banner tự chuyển
  var slides = document.querySelectorAll(".slide"), dots = document.getElementById("dots"), cur = 0;
  slides.forEach(function (s, i) {
    var b = document.createElement("button");
    b.onclick = function () { go(i); };
    dots.appendChild(b);
  });
  function go(i) {
    slides[cur].classList.remove("show"); dots.children[cur].classList.remove("on");
    cur = i; slides[cur].classList.add("show"); dots.children[cur].classList.add("on");
  }
  go(0);
  setInterval(function () { go((cur + 1) % slides.length); }, 4500);

  // Đồng hồ đếm ngược flash sale (đến hết ngày)
  function tick() {
    var now = new Date(), end = new Date(); end.setHours(23, 59, 59, 999);
    var s = Math.floor((end - now) / 1000);
    var pad = function (n) { return (n < 10 ? "0" : "") + n; };
    document.getElementById("cdH").textContent = pad(Math.floor(s / 3600));
    document.getElementById("cdM").textContent = pad(Math.floor(s % 3600 / 60));
    document.getElementById("cdS").textContent = pad(s % 60);
  }
  tick(); setInterval(tick, 1000);

  document.getElementById("catRow").innerHTML = CATEGORIES.map(function (c) {
    var n = PRODUCTS.filter(function (p) { return p.cat === c.id; }).length;
    return '<a class="cat-item" href="' + c.page + '"><img src="images/cat-' + c.id + '.jpg" alt="' + c.name + '"><span><b>' + c.name + '</b><small>' + n + ' mẫu · Xem ngay ›</small></span></a>';
  }).join("");
  renderGrid(document.getElementById("flashGrid"), sortList(PRODUCTS.filter(function (p) { return p.oldPrice; }), "sale").slice(0, 5), true);
  renderGrid(document.getElementById("bestGrid"), sortList(PRODUCTS, "best").slice(0, 10));
  renderGrid(document.getElementById("newGrid"), ["sp20", "sp16", "sp12", "sp07", "sp03"].map(findProduct));
}

/* ---------- TRANG DANH MỤC ---------- */
function initCategory() {
  var catId = pageInfo("data-cat");
  var cat = findCategory(catId);
  document.getElementById("catDesc").textContent = cat.desc;
  var all = PRODUCTS.filter(function (p) { return p.cat === catId; });

  document.getElementById("sideCats").innerHTML = CATEGORIES.map(function (c) {
    return '<li><a href="' + c.page + '"' + (c.id === catId ? ' class="active"' : "") + '>' + c.name + '</a></li>';
  }).join("");
  var brands = [];
  all.forEach(function (p) { if (brands.indexOf(p.brand) < 0) brands.push(p.brand); });
  document.getElementById("sideBrands").innerHTML = brands.map(function (b) {
    return '<li><label><input type="checkbox" class="f-brand" value="' + b + '"> ' + b + '</label></li>';
  }).join("");

  function apply() {
    var checked = [].slice.call(document.querySelectorAll(".f-brand:checked")).map(function (x) { return x.value; });
    var range = document.querySelector("input[name=price]:checked").value.split("-");
    var list = all.filter(function (p) {
      return (checked.length === 0 || checked.indexOf(p.brand) >= 0) && p.price >= +range[0] && p.price <= +range[1];
    });
    list = sortList(list, document.getElementById("sortSelect").value);
    document.getElementById("countText").innerHTML = "Có <b>" + list.length + "</b> sản phẩm";
    renderGrid(document.getElementById("catGrid"), list);
  }
  document.querySelectorAll(".f-brand, input[name=price]").forEach(function (el) { el.addEventListener("change", apply); });
  document.getElementById("sortSelect").addEventListener("change", apply);
  apply();
}

/* ---------- TRANG CHI TIẾT SẢN PHẨM ---------- */
function initDetail() {
  var p = findProduct(getParam("id")) || PRODUCTS[0];
  var cat = findCategory(p.cat);
  var d = discount(p);
  document.title = p.name + " – Mây Bag";
  document.getElementById("crumb").innerHTML =
    '<a href="index.html">Trang chủ</a> › <a href="' + cat.page + '">' + cat.name + '</a> › ' + p.name;

  document.getElementById("detail").innerHTML =
    '<div class="detail-img"><img src="' + p.img + '" alt="' + escapeHtml(p.name) + '"></div>' +
    '<div class="detail-info">' +
      '<span class="brand">' + p.brand + '</span>' +
      '<h1>' + p.name + '</h1>' +
      '<div class="meta"><span><span class="stars">' + stars(p.rating) + '</span> ' + p.rating + '</span><span>' + Math.round(p.sold / 7) + ' đánh giá</span><span>Đã bán ' + soldText(p.sold) + '</span></div>' +
      '<div class="price-box"><span class="price">' + formatPrice(p.price) + '</span> ' +
        (p.oldPrice ? '<span class="old-price">' + formatPrice(p.oldPrice) + '</span> <span class="save">-' + d + '%</span>' : "") +
        '<div class="note">(Đã bao gồm VAT)</div></div>' +
      '<div class="color-pick"><div class="lbl">Màu sắc: <b id="colorName">' + p.colors[0][0] + '</b></div>' +
        p.colors.map(function (c, i) { return '<button type="button" class="color-opt' + (i === 0 ? ' on' : '') + '" data-name="' + c[0] + '"><i style="background:' + c[1] + '"></i>' + c[0] + '</button>'; }).join("") + '</div>' +
      '<table class="spec"><tr><td>Thương hiệu</td><td><b>' + p.brand + '</b></td></tr>' +
        '<tr><td>Chất liệu</td><td>' + p.material + '</td></tr>' +
        '<tr><td>Kích thước</td><td>' + p.size + ' <small class="note">(dài × cao × rộng)</small></td></tr>' +
        '<tr><td>Danh mục</td><td><a href="' + cat.page + '" class="link">' + cat.name + '</a></td></tr>' +
        '<tr><td>Tình trạng</td><td class="instock">● Còn hàng</td></tr></table>' +
      '<p style="margin-top:12px;color:#444">' + p.short + '</p>' +
      '<div class="buy-row">' +
        '<div class="qty"><button type="button" id="minus">−</button><input id="qty" type="number" value="1" min="1"><button type="button" id="plus">+</button></div>' +
        '<button class="btn btn-outline" id="addBtn">Thêm vào giỏ</button>' +
        '<button class="btn btn-accent" id="buyNow">Mua ngay</button>' +
      '</div>' +
    '</div>' +
    '<aside class="policy"><h4>Mua ở Mây Bag yên tâm vì</h4><ul>' +
      '<li><b>👀</b> Được mở hộp, kiểm tra túi trước khi thanh toán</li>' +
      '<li><b>🚚</b> Freeship đơn từ 500.000 ₫, nội thành Hà Nội nhận trong ngày</li>' +
      '<li><b>↺</b> Đổi màu, đổi mẫu trong 7 ngày nếu chưa sử dụng</li>' +
      '<li><b>🧵</b> Bảo hành đường may, khóa kéo 12 tháng</li>' +
      '<li><b>☎</b> Cần tư vấn? Gọi 0988 123 456 (8h–22h)</li></ul></aside>';

  document.getElementById("descBox").innerHTML =
    '<h2>Mô tả sản phẩm</h2><p>' + p.desc + '</p><h2>Gợi ý sử dụng & phối đồ</h2><p>' + p.usage + '</p>' +
    '<h2>Bảo quản túi</h2><p>Để túi nơi khô ráo, nhồi giấy bên trong để giữ form và cất trong túi vải đi kèm. Tránh để túi dưới nắng gắt hoặc gần nguồn nhiệt. Với túi da thật, nên lau bằng khăn mềm và dưỡng da 2–3 tháng một lần.</p>' +
    '<h2>Lưu ý về màu sắc</h2><p>Ảnh sản phẩm được chụp thật tại shop, màu thực tế có thể chênh lệch nhẹ (khoảng 5%) do ánh sáng và màn hình.</p>';

  var qty = document.getElementById("qty");
  function getQty() { return Math.max(1, parseInt(qty.value, 10) || 1); }
  document.getElementById("minus").onclick = function () { qty.value = Math.max(1, getQty() - 1); };
  document.getElementById("plus").onclick = function () { qty.value = getQty() + 1; };
  var color = p.colors[0][0];
  document.querySelectorAll(".color-opt").forEach(function (b) {
    b.onclick = function () {
      document.querySelectorAll(".color-opt").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on"); color = b.getAttribute("data-name");
      document.getElementById("colorName").textContent = color;
    };
  });
  document.getElementById("addBtn").onclick = function () { addToCart(p.id, getQty(), color); };
  document.getElementById("buyNow").onclick = function () { addToCart(p.id, getQty(), color); window.location.href = "gio-hang.html"; };

  renderGrid(document.getElementById("relatedGrid"),
    PRODUCTS.filter(function (x) { return x.cat === p.cat && x.id !== p.id; })
      .concat(sortList(PRODUCTS, "best").filter(function (x) { return x.cat !== p.cat; })).slice(0, 5));
}

/* ---------- TRANG TÌM KIẾM ---------- */
function initSearch() {
  var q = (getParam("q") || "").trim();
  var words = noAccent(q).split(/\s+/).filter(Boolean);
  var list = PRODUCTS.filter(function (p) {
    var text = noAccent(p.name + " " + p.brand + " " + p.material + " " + findCategory(p.cat).name + " " + p.short + " " + p.desc + " " + p.colors.map(function (c) { return c[0]; }).join(" "));
    return words.every(function (w) { return text.indexOf(w) >= 0; });
  });
  document.getElementById("searchTitle").textContent = q ? 'Kết quả tìm kiếm cho "' + q + '"' : "Tất cả sản phẩm";
  function apply() {
    var sorted = sortList(list, document.getElementById("sortSelect").value);
    document.getElementById("countText").innerHTML = "Tìm thấy <b>" + sorted.length + "</b> sản phẩm";
    renderGrid(document.getElementById("searchGrid"), sorted);
  }
  document.getElementById("sortSelect").addEventListener("change", apply);
  apply();
}

/* ---------- TRANG GIỎ HÀNG ---------- */
function initCart() {
  var box = document.getElementById("cartBox");
  var cart = getCart();
  if (cart.length === 0) {
    box.innerHTML = '<div class="box empty"><p style="font-size:56px">👜</p><p>Giỏ hàng đang trống – chọn cho mình một chiếc túi xinh nhé!</p><a href="index.html" class="btn">Tiếp tục mua sắm</a></div>';
    return;
  }
  var rows = cart.map(function (it, i) {
    var p = findProduct(it.id); if (!p) return "";
    return '<tr>' +
      '<td><div class="cart-item"><img src="' + p.img + '" alt=""><div><span class="brand">' + p.brand + '</span><br><a href="chi-tiet.html?id=' + p.id + '">' + p.name + '</a><br><small class="note">Màu: ' + (it.color || p.colors[0][0]) + ' · ' + p.size + '</small></div></div></td>' +
      '<td>' + formatPrice(p.price) + '</td>' +
      '<td><div class="qty"><button onclick="changeQty(' + i + ',' + (it.qty - 1) + ')">−</button><input type="number" min="1" value="' + it.qty + '" onchange="changeQty(' + i + ',this.value)"><button onclick="changeQty(' + i + ',' + (it.qty + 1) + ')">+</button></div></td>' +
      '<td><b class="price-sm">' + formatPrice(p.price * it.qty) + '</b></td>' +
      '<td><button class="remove" onclick="removeItem(' + i + ')">✕ Xóa</button></td>' +
    '</tr>';
  }).join("");
  var t = cartTotals();
  box.innerHTML =
    '<div class="cart-layout"><div class="box" style="margin-top:0">' +
      '<table class="cart-table"><thead><tr><th>Sản phẩm (' + t.count + ')</th><th>Đơn giá</th><th>Số lượng</th><th>Thành tiền</th><th></th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p style="margin-top:14px"><a href="index.html" class="link">← Tiếp tục mua sắm</a></p>' +
    '</div>' +
    '<div class="summary"><h3>Tóm tắt đơn hàng</h3>' +
      '<div class="row"><span>Tạm tính</span><span>' + formatPrice(t.sub) + '</span></div>' +
      '<div class="row"><span>Phí vận chuyển</span><span>' + (t.ship ? formatPrice(t.ship) : "Miễn phí") + '</span></div>' +
      (t.ship ? '<p class="note">Mua thêm ' + formatPrice(500000 - t.sub) + ' để được miễn phí vận chuyển</p>' : "") +
      '<div class="row total"><span>Tổng cộng</span><span>' + formatPrice(t.total) + '</span></div>' +
      '<a href="thanh-toan.html" class="btn btn-accent btn-block" style="margin-top:14px">Tiến hành đặt hàng</a>' +
    '</div></div>';
}
function changeQty(i, q) { updateQty(i, parseInt(q, 10) || 1); initCart(); }
function removeItem(i) { if (confirm("Xóa sản phẩm này khỏi giỏ hàng?")) { removeFromCart(i); initCart(); } }

/* ---------- TRANG THANH TOÁN ---------- */
function initCheckout() {
  var cart = getCart();
  if (cart.length === 0) {
    document.getElementById("checkoutBox").innerHTML = '<div class="box empty"><p>Giỏ hàng trống, chưa thể thanh toán.</p><a href="index.html" class="btn">Mua sắm ngay</a></div>';
    return;
  }
  var t = cartTotals();
  document.getElementById("orderItems").innerHTML = cart.map(function (it) {
    var p = findProduct(it.id);
    return '<div class="mini-item"><img src="' + p.img + '" alt=""><span>' + p.name + ' <small class="note">(' + (it.color || p.colors[0][0]) + ')</small> <b>× ' + it.qty + '</b></span><span>' + formatPrice(p.price * it.qty) + '</span></div>';
  }).join("") +
    '<div class="row"><span>Tạm tính</span><span>' + formatPrice(t.sub) + '</span></div>' +
    '<div class="row"><span>Phí vận chuyển</span><span>' + (t.ship ? formatPrice(t.ship) : "Miễn phí") + '</span></div>' +
    '<div class="row total"><span>Tổng cộng</span><span>' + formatPrice(t.total) + '</span></div>';

  document.getElementById("checkoutForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = this, ok = true;
    function check(name, valid) {
      document.getElementById("err-" + name).style.display = valid ? "none" : "block";
      if (!valid) ok = false;
    }
    check("name", f.fullname.value.trim().length >= 2);
    check("phone", /^0\d{9}$/.test(f.phone.value.trim()));
    check("email", f.email.value.trim() === "" || /^\S+@\S+\.\S+$/.test(f.email.value.trim()));
    check("city", f.city.value !== "");
    check("address", f.address.value.trim().length >= 5);
    if (!ok) return;

    var code = "MB" + Date.now().toString().slice(-6);
    var pay = { cod: "Thanh toán khi nhận hàng (COD)", bank: "Chuyển khoản ngân hàng", momo: "Ví điện tử MoMo" }[f.payment.value];
    saveCart([]);
    document.getElementById("checkoutBox").innerHTML =
      '<div class="box success"><div class="icon">✓</div><h2>Đặt hàng thành công!</h2>' +
      '<p>Cảm ơn <b>' + escapeHtml(f.fullname.value) + '</b> đã mua sắm tại Mây Bag. Shop sẽ gọi xác nhận đơn trong 15 phút.</p>' +
      '<p>Mã đơn hàng: <b class="price-sm">' + code + '</b> · Tổng tiền: <b>' + formatPrice(t.total) + '</b></p>' +
      '<p>Hình thức thanh toán: ' + pay + '</p>' +
      '<p>Giao đến: ' + escapeHtml(f.address.value) + ', ' + escapeHtml(f.city.value) + '</p>' +
      '<p style="margin-top:20px"><a href="index.html" class="btn">Tiếp tục mua sắm</a></p></div>';
    window.scrollTo(0, 0);
  });
}

/* ---------- Khởi động theo từng trang ---------- */
document.addEventListener("DOMContentLoaded", function () {
  renderLayout();
  var page = pageInfo("data-page");
  if (page === "home") initHome();
  if (page === "category") initCategory();
  if (page === "detail") initDetail();
  if (page === "search") initSearch();
  if (page === "cart") initCart();
  if (page === "checkout") initCheckout();
});
