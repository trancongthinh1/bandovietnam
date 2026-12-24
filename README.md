# Bản đồ biển Việt Nam

Trang web bản đồ độ sâu Biển Đông và đất liền Việt Nam cho điện thoại: xem độ sâu, định vị GPS, lưu điểm khảo sát, xuất CSV / MapInfo / GeoJSON, dùng được khi mất sóng.

**Không dùng để đi biển.** Độ sâu dựng từ lưới ô khoảng 450 m, phần lớn suy từ vệ tinh; sát bờ và quanh đảo là ước tính.

## Đưa lên GitHub Pages

1. Trên GitHub, tạo kho mới (New repository), chọn **Public**. Gói miễn phí chỉ mở trang web cho kho Public.
2. Giải nén file zip. Trong kho, bấm **Add file → Upload files → choose your files**. Mỗi lượt chọn khoảng 20-40 MB, chờ tải xong rồi bấm **Commit changes**, lặp lại đến hết.
3. Mọi file nằm chung một chỗ ở ngoài cùng của kho, không có thư mục con.
4. Vào **Settings → Pages**. Ở **Source** chọn **Deploy from a branch**, Branch chọn **main** và **/ (root)**, bấm **Save**.
5. Chờ vài phút. Trang có địa chỉ `https://<tên-tài-khoản>.github.io/<tên-kho>/`.

## Dùng trên iPhone

1. Mở địa chỉ trên bằng Safari, bấm Chia sẻ, chọn **Thêm vào MH chính**.
2. Mở từ biểu tượng mới. Bấm nút mũi tên và cho phép vị trí.
3. Trước khi ra biển: bấm nút Lớp, chọn **Tải bản đồ về máy** (khoảng 120 MB).

Điểm khảo sát chỉ lưu trên máy của người dùng, không gửi lên GitHub hay nơi nào khác. Xuất CSV thường xuyên để giữ bản sao.

## Cập nhật

Khi sửa `index.html`, `app6.js` hoặc `app6.css`, chỉ cần tải file mới đè lên. Khi thay dữ liệu, đổi số phiên bản `b6-` trong tên file, trong `app6.js` (`BAN`) và trong `sw.js`, để máy người xem không dùng lại file cũ.

## Các file

| File | Nội dung |
|---|---|
| `index.html`, `app6.js`, `app6.css` | Trang web |
| `sw.js`, `manifest.webmanifest`, `icon-*.png` | Chạy như ứng dụng, dùng khi mất sóng |
| `b6-t*.bin` | Mảnh bản đồ (đường đẳng sâu, ranh giới, tên) |
| `b6-v*.bin` | Lưới độ sâu mịn ven bờ |
| `n*.bin` | Đường, sông hồ, đường sắt, sân bay, cảng, tên đảo nhỏ |
| `b6-m*.bin` | Lưới độ sâu và độ cao |
| `b6-nen.webp`, `places2.json` | Nền đáy biển, danh sách địa danh |

## Nguồn và giấy phép

- Độ sâu, độ cao: GEBCO Compilation Group (2026) GEBCO 2026 Grid, doi:10.5285/4f68d5c7-45eb-f999-e063-7086abc036fa. Đã xử lý lại.
- Độ sâu vùng nông, rạn: HHU24SWDSCS, doi:10.5281/zenodo.13852568, CC BY 4.0. Đã xử lý lại.
- Đường bờ, đường giao thông, sông hồ, đường sắt, sân bay, cảng, tên đảo nhỏ: © OpenStreetMap contributors, ODbL 1.0 (dữ liệu 23/12/2026, tải từ Geofabrik). Các lớp dẫn xuất này cũng theo ODbL.
- Đảo, rạn Hoàng Sa, Trường Sa: Contains modified Copernicus Sentinel data 2026.
- Ranh giới tỉnh, xã đến 20/9/2026: [vietnamese-provinces-database](https://github.com/ThangLeQuoc/vietnamese-provinces-database), MIT, Copyright (c) 2021 Thang Le Quoc.
- MapLibre GL JS: BSD-3-Clause (`MAPLIBRE_LICENSE.txt`). Phông Be Vietnam Pro và Inter: SIL Open Font License 1.1.
