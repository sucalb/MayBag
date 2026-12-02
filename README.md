# TIỆM NHÀ HAALYY – Website bán túi xách thời trang

BTL môn Thiết kế và triển khai website (TMĐT-EC21) – **Đề 2304: Thiết kế website kinh doanh túi xách thời trang**

- Thiết kế giao diện, logo, banner: **Adobe Photoshop** (file PSD trong thư mục `01. PHOTOSHOP`)
- Dựng trang: **Adobe Dreamweaver** – dùng Template `Templates/khung-trang.dwt`
- Xem online: https://sucalb.github.io/MayBag/

## Cách mở bằng Dreamweaver
1. Site → New Site → trỏ *Local Site Folder* vào thư mục này.
2. Sửa phần chung (thanh thông báo, logo, ô tìm kiếm, menu, chân trang) trong `Templates/khung-trang.dwt`, lưu lại → chọn **Update** để cập nhật tất cả trang.
3. Nội dung riêng từng trang nằm trong vùng sửa được **NoiDungChinh**.
4. Nhấn F12 để xem trên trình duyệt.

## Sơ đồ trang (4 mức)
| Mức | Trang | File |
|---|---|---|
| 1 | Trang chủ | `index.html` |
| 2 | Túi xách tay / Túi đeo chéo / Túi tote / Balo / Ví & Clutch | `xach-tay.html`, `deo-cheo.html`, `tote.html`, `balo.html`, `vi-clutch.html` |
| 3 | Chi tiết sản phẩm (30 sản phẩm) | `sanpham.html?id=1` … `?id=30` |
| 4 | Giỏ hàng → Thanh toán | `giohang.html` → `thanhtoan.html` |
| – | Tìm kiếm | `timkiem.html?tu=...` |

## Chức năng
- **Xem sản phẩm:** banner trượt, flash sale đếm ngược, khối sản phẩm theo danh mục có tab lọc (Tất cả / Bán chạy / Đang giảm giá), sản phẩm của tháng.
- **Tìm kiếm:** gợi ý ngay khi gõ, tìm không dấu (`vi da`, `balo`), sắp xếp kết quả.
- **Danh mục:** lọc theo khoảng giá, theo màu, sắp xếp.
- **Chi tiết:** chọn màu, số lượng, phóng to ảnh khi rê chuột, tab Mô tả / Thông số / Đánh giá, sản phẩm tương tự, sản phẩm đã xem.
- **Giỏ hàng:** sửa số lượng, xóa, thanh tiến độ freeship, mã giảm giá (HAALYY25, FREESHIP, HAALYY50, HAALYY10).
- **Thanh toán:** kiểm tra từng ô nhập, chọn hình thức giao và thanh toán, tạo mã đơn hàng.

## Thư mục
```
Templates/khung-trang.dwt   Template Dreamweaver
css/giao-dien.css           Giao diện + responsive
js/du-lieu.js               Danh mục, 30 sản phẩm, bảng màu, mã giảm giá
js/ung-dung.js              Xử lý (jQuery 3.7.1)
img/logo, img/banner        Logo & banner xuất từ Photoshop
img/sp                      Ảnh sản phẩm
```
Ảnh túi: ảnh chụp thật từ Unsplash (miễn phí). Tên shop, thương hiệu là giả định cho bài tập.
