// ================== DỮ LIỆU CỬA HÀNG TIỆM NHÀ HAALYY ==================
// Thêm sản phẩm mới: copy 1 dòng trong SAN_PHAM, đổi id (không trùng) và thông tin.
// Ảnh sản phẩm để trong img/sp/ đặt tên theo id (vd: 31.jpg)

const DANH_MUC = [
  { ma: "xach-tay", ten: "Túi xách tay",  trang: "xach-tay.html",  banner: "img/banner/doc-1.jpg", gioiThieu: "Túi xách tay đi làm, đi tiệc – form đứng, da đẹp, giá mềm." },
  { ma: "deo-cheo", ten: "Túi đeo chéo",  trang: "deo-cheo.html",  banner: "img/banner/doc-2.jpg", gioiThieu: "Nhỏ gọn, rảnh tay, đựng vừa điện thoại – ví – son. Đi đâu cũng tiện." },
  { ma: "tote",     ten: "Túi tote",      trang: "tote.html",      banner: "img/banner/doc-3.jpg", gioiThieu: "Tote da, tote vải canvas đựng vừa laptop, sách vở, đồ đi chợ." },
  { ma: "balo",     ten: "Balo",          trang: "balo.html",      banner: "img/banner/doc-4.jpg", gioiThieu: "Balo da, balo mini thời trang cho đi học, đi làm, đi du lịch." },
  { ma: "vi",       ten: "Ví & Clutch",   trang: "vi-clutch.html", banner: "img/banner/doc-5.jpg", gioiThieu: "Ví nam, ví nữ, clutch dự tiệc – món quà nhỏ mà ý nghĩa." }
];

// Bảng màu: nhom dùng cho bộ lọc màu ở trang danh mục
const MAU = {
  "Đen":        { hex: "#222222", nhom: "den" },
  "Nâu bò":     { hex: "#9a5a2e", nhom: "nau" },
  "Nâu đậm":    { hex: "#4e2e1c", nhom: "nau" },
  "Nâu sáp":    { hex: "#b5651d", nhom: "nau" },
  "Bò":         { hex: "#c08a5a", nhom: "nau" },
  "Kem":        { hex: "#efe3cf", nhom: "sang" },
  "Trắng":      { hex: "#f7f7f5", nhom: "sang" },
  "Be":         { hex: "#d9c3a5", nhom: "sang" },
  "Xám":        { hex: "#8b8d8f", nhom: "sang" },
  "Hồng":       { hex: "#e8a1ad", nhom: "hong" },
  "Đỏ":         { hex: "#c0242f", nhom: "hong" },
  "Đỏ mận":     { hex: "#7c3a33", nhom: "hong" },
  "Xanh cổ vịt":{ hex: "#1f6f7a", nhom: "xanh" },
  "Xanh navy":  { hex: "#24345c", nhom: "xanh" },
  "Xanh rêu":   { hex: "#3d4a38", nhom: "xanh" },
  "Vàng":       { hex: "#e3b220", nhom: "vang" }
};
const NHOM_MAU = [["den", "Đen", "#222"], ["nau", "Nâu", "#9a5a2e"], ["sang", "Trắng / Kem", "#efe3cf"],
                  ["hong", "Hồng / Đỏ", "#d9536a"], ["xanh", "Xanh", "#1f6f7a"], ["vang", "Vàng", "#e3b220"]];

const SAN_PHAM = [
  // ---------- TÚI XÁCH TAY ----------
  { id: 1, dm: "xach-tay", ten: "Túi xách da bò Boston khóa đồng", hieu: "Hà Thành Leather", gia: 1290000, giaGoc: 1590000, mau: ["Nâu bò", "Đen"], chatLieu: "Da bò thật thuộc dầu", kichThuoc: "32 x 22 x 14 cm", daBan: 862, sao: 4.9, nhan: "Da thật",
    moTa: "Dáng Boston cổ điển, ngăn rộng để vừa iPad mini, có dây đeo vai tháo rời.",
    dacDiem: ["Da bò thật, càng dùng càng lên màu bóng đẹp", "1 ngăn khóa kéo + 2 ngăn nhỏ để điện thoại, thẻ", "Đáy có 4 đinh tán chống trầy", "Kèm dây đeo vai dài 120cm"] },
  { id: 2, dm: "xach-tay", ten: "Túi xách trần trám khóa giọt nước", hieu: "Lady Haalyy", gia: 459000, giaGoc: 590000, mau: ["Hồng", "Kem", "Đen"], chatLieu: "Da PU cao cấp", kichThuoc: "24 x 18 x 10 cm", daBan: 1320, sao: 4.7, nhan: "Hot",
    moTa: "Mặt túi trần trám nổi, khóa giọt nước mạ vàng – cầm tay hoặc đeo chéo đều xinh.",
    dacDiem: ["Khóa kim loại mạ vàng không gỉ", "Da PU mềm, chống nước nhẹ, dễ lau", "Lót vải dù, có ngăn nhỏ đựng son", "Tặng kèm dây đeo chéo"] },
  { id: 3, dm: "xach-tay", ten: "Túi công sở nắp gập khóa bấm", hieu: "Hà Thành Leather", gia: 890000, giaGoc: 0, mau: ["Xanh cổ vịt", "Nâu bò"], chatLieu: "Da bò vân hạt", kichThuoc: "28 x 21 x 11 cm", daBan: 410, sao: 4.8, nhan: "Da thật",
    moTa: "Nắp gập khóa bấm, hai quai cầm chắc tay, đựng vừa sổ A5 và ví dài.",
    dacDiem: ["Da bò vân hạt (pebble) chống trầy tốt", "Ngăn trong chia 3 khoang gọn gàng", "Màu xanh cổ vịt dễ phối đồ công sở"] },
  { id: 4, dm: "xach-tay", ten: "Túi xách phối màu đỏ – navy", hieu: "Moc Craft", gia: 690000, giaGoc: 850000, mau: ["Đỏ", "Be"], chatLieu: "Da PU Saffiano", kichThuoc: "30 x 22 x 12 cm", daBan: 580, sao: 4.6, nhan: "",
    moTa: "Phối màu nổi bật, hông xếp ly có thể nới rộng thêm 4cm khi cần đựng nhiều đồ.",
    dacDiem: ["Chất Saffiano vân chéo, giữ form tốt", "Khóa xoay kim loại chắc chắn", "Hông túi mở rộng linh hoạt"] },
  { id: 5, dm: "xach-tay", ten: "Túi xách hộp vân cá sấu vàng mù tạt", hieu: "Lady Haalyy", gia: 620000, giaGoc: 780000, mau: ["Vàng", "Đen", "Trắng"], chatLieu: "Da PU dập vân cá sấu", kichThuoc: "26 x 19 x 11 cm", daBan: 345, sao: 4.8, nhan: "Mới",
    moTa: "Màu vàng mù tạt cực nổi, dáng hộp cứng cáp – mẫu mới về tuần này.",
    dacDiem: ["Vân cá sấu dập nổi sắc nét", "Khóa cài kim loại bạc", "Có dây đeo chéo đi kèm", "Đứng form, không móp"] },
  { id: 6, dm: "xach-tay", ten: "Túi cặp satchel 2 khóa cài xám", hieu: "Moc Craft", gia: 560000, giaGoc: 0, mau: ["Xám", "Đen", "Nâu bò"], chatLieu: "Da PU vân hạt", kichThuoc: "29 x 22 x 9 cm", daBan: 228, sao: 4.6, nhan: "Mới",
    moTa: "Kiểu cặp satchel vintage, 2 khóa cài nam châm, hợp cả nam lẫn nữ.",
    dacDiem: ["Khóa cài nam châm đóng mở nhanh", "Đựng vừa iPad 11 inch", "Quai cầm + dây đeo vai"] },

  // ---------- TÚI ĐEO CHÉO ----------
  { id: 7, dm: "deo-cheo", ten: "Túi đeo chéo hộp mini 2 ngăn khóa kéo", hieu: "UrbanPack", gia: 390000, giaGoc: 490000, mau: ["Đen", "Nâu bò", "Trắng"], chatLieu: "Da PU", kichThuoc: "20 x 14 x 7 cm", daBan: 2140, sao: 4.8, nhan: "Bán chạy",
    moTa: "Mẫu bán chạy nhất shop – dáng hộp gọn, dây bản to đeo không hằn vai.",
    dacDiem: ["Ngăn trước để điện thoại lấy nhanh", "Dây bản 3,8cm chỉnh được độ dài", "Unisex – nam nữ đều đeo được"] },
  { id: 8, dm: "deo-cheo", ten: "Túi trống mini da bò sáp", hieu: "Hà Thành Leather", gia: 750000, giaGoc: 920000, mau: ["Nâu sáp", "Đen"], chatLieu: "Da bò sáp (crazy horse)", kichThuoc: "22 x 12 x 12 cm", daBan: 690, sao: 4.9, nhan: "Da thật",
    moTa: "Dáng trống tròn dễ thương, da sáp đổi màu khi miết tay – rất vintage.",
    dacDiem: ["Da bò sáp, mỗi chiếc một vân riêng", "Đường may chỉ sáp chắc chắn", "Dây da mảnh tháo rời được"] },
  { id: 9, dm: "deo-cheo", ten: "Túi đeo chéo kẻ sọc dây xích", hieu: "Lady Haalyy", gia: 420000, giaGoc: 0, mau: ["Đen"], chatLieu: "Vải dệt phối da", kichThuoc: "21 x 14 x 6 cm", daBan: 870, sao: 4.6, nhan: "",
    moTa: "Sọc trắng đen trẻ trung, dây xích phối da đeo êm vai.",
    dacDiem: ["Vải dệt dày phối viền da PU", "Dây xích mạ vàng có lót da", "Đựng vừa điện thoại 6.7 inch"] },
  { id: 10, dm: "deo-cheo", ten: "Túi đeo vai vân cá sấu nâu đỏ", hieu: "Moc Craft", gia: 560000, giaGoc: 690000, mau: ["Đỏ mận", "Đen"], chatLieu: "Da PU dập vân", kichThuoc: "23 x 17 x 8 cm", daBan: 530, sao: 4.7, nhan: "",
    moTa: "Vân cá sấu bóng nhẹ, nắp gập khóa bấm – nhìn sang mà giá vừa túi tiền.",
    dacDiem: ["Đeo vai hoặc đeo chéo đều được", "Nắp gập khóa bấm nam châm", "Hợp váy len, đầm suông"] },
  { id: 11, dm: "deo-cheo", ten: "Túi đeo chéo nam nữ dáng hộp nhỏ", hieu: "UrbanPack", gia: 320000, giaGoc: 390000, mau: ["Đen", "Xám"], chatLieu: "Da PU lì", kichThuoc: "19 x 13 x 6 cm", daBan: 1105, sao: 4.7, nhan: "Hot",
    moTa: "Kiểu dáng tối giản, dây mảnh dài – đeo chéo hay đeo hông đều đẹp.",
    dacDiem: ["Da PU lì không bám vân tay", "Khóa kéo kim loại trơn tru", "Có ngăn phụ phía sau"] },
  { id: 12, dm: "deo-cheo", ten: "Túi trống đeo chéo màu be sữa", hieu: "Lady Haalyy", gia: 450000, giaGoc: 0, mau: ["Be", "Kem", "Đen"], chatLieu: "Da PU mềm", kichThuoc: "24 x 13 x 13 cm", daBan: 312, sao: 4.8, nhan: "Mới",
    moTa: "Màu be sữa nhẹ nhàng, dáng trống mềm – đi cà phê, đi chơi rất hợp.",
    dacDiem: ["Da PU mềm, không nhăn", "Dây đeo bản vừa chỉnh độ dài", "Lòng túi rộng đựng vừa ví dài"] },

  // ---------- TÚI TOTE ----------
  { id: 13, dm: "tote", ten: "Túi tote da bò sáp đựng laptop 14 inch", hieu: "Hà Thành Leather", gia: 1150000, giaGoc: 1390000, mau: ["Nâu sáp", "Nâu đậm"], chatLieu: "Da bò sáp", kichThuoc: "38 x 34 x 10 cm", daBan: 470, sao: 4.9, nhan: "Da thật",
    moTa: "Tote da nguyên tấm, quai dài đeo vai thoải mái, đựng vừa laptop 14 inch.",
    dacDiem: ["Da bò sáp vân tự nhiên", "1 ngăn khóa kéo bên trong", "Quai da dày 2 lớp"] },
  { id: 14, dm: "tote", ten: "Túi tote canvas dày đáy vuông màu kraft", hieu: "Cotton Haalyy", gia: 189000, giaGoc: 230000, mau: ["Be", "Xám"], chatLieu: "Canvas 16oz", kichThuoc: "36 x 38 x 12 cm", daBan: 3050, sao: 4.7, nhan: "Bán chạy",
    moTa: "Vải canvas 16oz không xù lông, đáy vuông nên túi tự đứng khi đặt xuống.",
    dacDiem: ["Giặt máy chế độ nhẹ được", "Quai bản to, chịu tải tốt", "Thay túi nilon khi đi chợ"] },
  { id: 15, dm: "tote", ten: "Túi tote vải mộc basic giá sinh viên", hieu: "Cotton Haalyy", gia: 99000, giaGoc: 129000, mau: ["Kem", "Đen"], chatLieu: "Vải bố mộc", kichThuoc: "35 x 40 cm", daBan: 4210, sao: 4.6, nhan: "Bán chạy",
    moTa: "Nhẹ, gấp gọn bỏ balo được. Nhận in logo lớp, CLB từ 20 chiếc.",
    dacDiem: ["Vải bố mộc thân thiện môi trường", "Có thể in, vẽ, thêu tên", "Giá sinh viên"] },
  { id: 16, dm: "tote", ten: "Set tote công sở vân cá sấu kèm túi nhỏ", hieu: "Moc Craft", gia: 790000, giaGoc: 990000, mau: ["Xám", "Nâu bò", "Be"], chatLieu: "Da PU dập vân", kichThuoc: "34 x 28 x 12 cm", daBan: 640, sao: 4.8, nhan: "",
    moTa: "Set 2 túi: tote lớn đựng laptop, túi nhỏ đựng ví – đi ăn trưa rất tiện.",
    dacDiem: ["Tote lớn đựng vừa laptop 13 inch", "Túi nhỏ có dây đeo chéo riêng", "Da PU vân cá sấu dễ lau"] },
  { id: 17, dm: "tote", ten: "Túi tote canvas đen in hình line art", hieu: "Cotton Haalyy", gia: 149000, giaGoc: 0, mau: ["Đen", "Kem"], chatLieu: "Canvas 12oz", kichThuoc: "35 x 40 cm", daBan: 1560, sao: 4.7, nhan: "Hot",
    moTa: "Họa tiết line art tối giản, in lụa bền màu, không bong tróc khi giặt.",
    dacDiem: ["In lụa thủ công", "Có ngăn nhỏ bên trong", "Có khuy bấm miệng túi"] },
  { id: 18, dm: "tote", ten: "Túi tote trắng in chữ “But first, coffee”", hieu: "Cotton Haalyy", gia: 129000, giaGoc: 159000, mau: ["Trắng"], chatLieu: "Canvas 12oz", kichThuoc: "36 x 40 cm", daBan: 980, sao: 4.5, nhan: "",
    moTa: "Cho hội nghiện cà phê – đựng sách, laptop mỏng, đồ lặt vặt.",
    dacDiem: ["Canvas trắng dày dặn", "Quai dài đeo vai", "Giặt tay nước lạnh"] },

  // ---------- BALO ----------
  { id: 19, dm: "balo", ten: "Balo da nắp gập 2 khóa cài vintage", hieu: "Hà Thành Leather", gia: 1390000, giaGoc: 1690000, mau: ["Bò", "Nâu đậm"], chatLieu: "Da bò thật", kichThuoc: "38 x 28 x 13 cm", daBan: 380, sao: 4.9, nhan: "Da thật",
    moTa: "Balo da may thủ công, ngăn laptop 13 inch, quai có đệm êm vai.",
    dacDiem: ["Da bò thật nguyên tấm", "Ngăn chống trộm sau lưng", "Khóa cài đồng thau"] },
  { id: 20, dm: "balo", ten: "Balo da sáp dáng tròn màu đỏ mận", hieu: "UrbanPack", gia: 980000, giaGoc: 1190000, mau: ["Đỏ mận", "Nâu bò", "Đen"], chatLieu: "Da bò sáp", kichThuoc: "40 x 29 x 14 cm", daBan: 520, sao: 4.8, nhan: "",
    moTa: "Màu đỏ mận độc lạ, nhiều ngăn, đựng vừa laptop 15.6 inch.",
    dacDiem: ["2 ngăn hông đựng bình nước", "Ngăn trước đựng sạc, tai nghe", "Chịu tải đến 8kg"] },
  { id: 21, dm: "balo", ten: "Balo mini nữ nắp dài khóa nam châm", hieu: "Lady Haalyy", gia: 520000, giaGoc: 650000, mau: ["Đen", "Kem", "Bò"], chatLieu: "Da PU", kichThuoc: "28 x 24 x 11 cm", daBan: 1170, sao: 4.7, nhan: "Hot",
    moTa: "Nhỏ xinh, có thể chuyển thành túi đeo 1 bên vai.",
    dacDiem: ["Khóa nam châm đóng mở nhanh", "Đựng vừa iPad, ví, sổ tay", "Quai đeo điều chỉnh được"] },
  { id: 22, dm: "balo", ten: "Balo da xanh cổ vịt viền cam", hieu: "UrbanPack", gia: 1090000, giaGoc: 0, mau: ["Xanh cổ vịt", "Nâu bò"], chatLieu: "Da bò thật", kichThuoc: "40 x 30 x 14 cm", daBan: 290, sao: 4.8, nhan: "Da thật",
    moTa: "Phối màu cá tính, lưng có đệm thoáng khí, không bí lưng mùa hè.",
    dacDiem: ["Ngăn laptop riêng có đệm", "Khóa kéo YKK viền cam", "Đệm lưng thoáng khí"] },
  { id: 23, dm: "balo", ten: "Balo dây rút da mềm màu đen", hieu: "Lady Haalyy", gia: 590000, giaGoc: 720000, mau: ["Đen", "Nâu bò"], chatLieu: "Da PU mềm", kichThuoc: "32 x 26 x 13 cm", daBan: 455, sao: 4.6, nhan: "Mới",
    moTa: "Kiểu dây rút phối nắp gập, mềm và nhẹ – đi chơi, đi du lịch đều hợp.",
    dacDiem: ["Miệng dây rút + nắp gập 2 lớp", "Da PU mềm, nhẹ chỉ 600g", "Ngăn khóa kéo phía sau"] },
  { id: 24, dm: "balo", ten: "Balo canvas phối da du lịch xanh rêu", hieu: "UrbanPack", gia: 850000, giaGoc: 990000, mau: ["Xanh rêu", "Nâu đậm"], chatLieu: "Canvas sáp phối da bò", kichThuoc: "45 x 31 x 15 cm", daBan: 260, sao: 4.8, nhan: "Mới",
    moTa: "Canvas phủ sáp chống thấm nhẹ, phối da bò – đi phượt 2–3 ngày thoải mái.",
    dacDiem: ["Canvas sáp chống thấm nước nhẹ", "Đựng vừa laptop 15.6 inch", "Quai đeo có đệm dày"] },

  // ---------- VÍ & CLUTCH ----------
  { id: 25, dm: "vi", ten: "Clutch dự tiệc chần bông dây xích", hieu: "Lady Haalyy", gia: 480000, giaGoc: 620000, mau: ["Trắng", "Đen", "Hồng"], chatLieu: "Da PU chần bông", kichThuoc: "22 x 13 x 6 cm", daBan: 760, sao: 4.8, nhan: "",
    moTa: "Clutch chần ô vuông nổi, có dây xích để đeo vai khi cần.",
    dacDiem: ["Dây xích tháo rời được", "Đựng vừa điện thoại, son, phấn", "Có túi vải chống bụi đi kèm"] },
  { id: 26, dm: "vi", ten: "Ví nữ dáng dài vân cá sấu 12 ngăn thẻ", hieu: "Moc Craft", gia: 350000, giaGoc: 450000, mau: ["Hồng", "Đen", "Kem"], chatLieu: "Da PU dập vân", kichThuoc: "20 x 10 x 2,5 cm", daBan: 980, sao: 4.6, nhan: "",
    moTa: "12 khe thẻ, 2 ngăn tiền lớn, ngăn khóa kéo đựng tiền xu.",
    dacDiem: ["Có ngăn để điện thoại", "Có hộp đựng – hợp làm quà", "Bề mặt vân cá sấu bóng"] },
  { id: 27, dm: "vi", ten: "Ví nam da bò dáng đứng siêu mỏng", hieu: "Hà Thành Leather", gia: 390000, giaGoc: 0, mau: ["Đen", "Nâu bò"], chatLieu: "Da bò thật", kichThuoc: "11,5 x 9 x 1 cm", daBan: 1430, sao: 4.9, nhan: "Bán chạy",
    moTa: "Siêu mỏng 6 ngăn thẻ, bỏ túi quần không bị cộm. Khắc tên miễn phí.",
    dacDiem: ["Da bò nguyên tấm", "Bảo hành đường chỉ 12 tháng", "Khắc tên miễn phí"] },
  { id: 28, dm: "vi", ten: "Bao da hộ chiếu khâu tay", hieu: "Hà Thành Leather", gia: 320000, giaGoc: 390000, mau: ["Bò", "Nâu đậm"], chatLieu: "Da bò sáp", kichThuoc: "14 x 10 x 1 cm", daBan: 610, sao: 4.8, nhan: "Da thật",
    moTa: "Khâu tay từng mũi, đựng vừa hộ chiếu, vé máy bay và thẻ.",
    dacDiem: ["Khâu tay chỉ sáp", "Mép da mài và đánh sáp kỹ", "Món quà cho người hay đi công tác"] },
  { id: 29, dm: "vi", ten: "Ví cầm tay nắp gập màu hồng phấn", hieu: "Lady Haalyy", gia: 280000, giaGoc: 350000, mau: ["Hồng", "Kem", "Đen"], chatLieu: "Da PU mềm", kichThuoc: "19 x 10 x 3 cm", daBan: 840, sao: 4.7, nhan: "Hot",
    moTa: "Màu hồng phấn ngọt ngào, nắp gập nam châm, cầm tay đi tiệc nhẹ.",
    dacDiem: ["Ngăn chính đựng vừa điện thoại", "8 khe thẻ", "Khóa nam châm"] },
  { id: 30, dm: "vi", ten: "Ví đựng thẻ da bò có nút bấm", hieu: "Moc Craft", gia: 220000, giaGoc: 0, mau: ["Nâu bò", "Đen"], chatLieu: "Da bò thật", kichThuoc: "10,5 x 7,5 x 1,5 cm", daBan: 1260, sao: 4.8, nhan: "",
    moTa: "Nhỏ gọn đựng thẻ, tiền gấp và chìa khóa xe. Có nút bấm chắc chắn.",
    dacDiem: ["Da bò thật", "5 khe thẻ + 1 ngăn tiền", "Nút bấm kim loại"] }
];

// Mã giảm giá (dùng ở trang giỏ hàng)
const MA_GIAM = {
  HAALYY25:   { moTa: "Giảm 25% tối đa 100K cho túi đeo chéo & tote", kieu: "phantram", giaTri: 25, toiDa: 100000, dm: ["deo-cheo", "tote"], donToiThieu: 0 },
  FREESHIP: { moTa: "Miễn phí vận chuyển đơn từ 299K", kieu: "ship", giaTri: 0, donToiThieu: 299000 },
  HAALYY50:   { moTa: "Giảm 50K cho đơn từ 600K", kieu: "tien", giaTri: 50000, donToiThieu: 600000 },
  HAALYY10:   { moTa: "Giảm 10% cho đơn từ 1 triệu", kieu: "phantram", giaTri: 10, toiDa: 200000, donToiThieu: 1000000 }
};
