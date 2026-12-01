# Mây Bag – Website kinh doanh túi xách thời trang

Bài tập lớn môn **Thiết kế và triển khai website** (TMĐT-EC21) – Đề số 2304.
Công nghệ: **Photoshop** (thiết kế giao diện, logo, banner) và **Dreamweaver** (dựng trang HTML/CSS/JS bằng Template).

Xem trực tuyến: https://sucalb.github.io/MayBag/

## Mở bằng Dreamweaver
1. Site › New Site › chọn thư mục này làm *Local Site Folder*.
2. Mở `Templates/mau-trang.dwt` để sửa phần dùng chung (header, menu, footer). Lưu lại, Dreamweaver sẽ hỏi cập nhật các trang dùng template → chọn **Update**.
3. Nội dung riêng của từng trang nằm trong vùng sửa được (Editable Region) tên `noidung`.
4. Xem trước: F12 (Preview in Browser).

## Sơ đồ website (độ sâu 4 mức)
```
Mức 1  Trang chủ ............................ index.html
Mức 2  ├─ Túi xách tay ...................... tui-xach-tay.html
       ├─ Túi đeo chéo ...................... tui-deo-cheo.html
       ├─ Túi tote .......................... tui-tote.html
       ├─ Balo thời trang ................... balo.html
       └─ Ví & Clutch ....................... vi-clutch.html
Mức 3       └─ Chi tiết sản phẩm ............ chi-tiet.html?id=sp01 … sp20
Mức 4            └─ Giỏ hàng ................ gio-hang.html
                      └─ Thanh toán ......... thanh-toan.html
Trang phụ: Tìm kiếm ......................... tim-kiem.html?q=...
```

## Chức năng mua hàng
| Nghiệp vụ | Mô tả |
|---|---|
| Xem sản phẩm | Trang chủ (banner trượt, sale có đếm ngược, bán chạy, hàng mới, đánh giá khách), trang danh mục, trang chi tiết |
| Chọn màu | Mỗi túi có 1–3 màu, chọn màu ở trang chi tiết; cùng mẫu khác màu là 2 dòng riêng trong giỏ |
| Tìm kiếm | Ô tìm kiếm trên header, gõ có dấu hoặc không dấu (VD: `tui da`, `balo do`) |
| Lọc, sắp xếp | Lọc theo thương hiệu, khoảng giá; sắp xếp theo giá, bán chạy, giảm giá, đánh giá |
| Giỏ hàng | Thêm, tăng/giảm số lượng, xóa; tự tính tạm tính và phí ship (miễn phí từ 500.000 ₫) |
| Thanh toán | Form giao hàng có kiểm tra dữ liệu, chọn COD / chuyển khoản / MoMo, sinh mã đơn hàng |

## Cấu trúc thư mục
```
├─ Templates/mau-trang.dwt   Dreamweaver Template (header, menu, footer)
├─ index.html … thanh-toan.html   10 trang dùng template
├─ css/style.css             Giao diện + responsive điện thoại
├─ js/data.js                Dữ liệu 5 danh mục, 20 sản phẩm
├─ js/main.js                Giỏ hàng, chọn màu, tìm kiếm, lọc, thanh toán
└─ images/                   Logo (xuất từ PSD), banner, ảnh sản phẩm
```

Ảnh sản phẩm và banner: ảnh chụp túi thật từ Unsplash (giấy phép Unsplash, dùng miễn phí). Tên cửa hàng, thương hiệu và sản phẩm là giả định phục vụ bài tập.
