# E-map quy hoạch tổng thể TP.HCM 2025–2050, tầm nhìn 100 năm

Bản đồ tương tác (canvas, 60 fps) thể hiện 10 vùng quản trị, 5 cực động lực, 5 trung tâm vệ tinh, 5 hệ liên kết chiến lược, cửa ngõ, giao thông, dự án và các chỉ tiêu theo mốc 2030 → 2125.

## Cấu trúc

```
index.html         E-map mới (MapLibre 2D/3D, 12 thẻ cảnh, 168 phường xã bấm được)
gis/wards.geojson  Ranh 168 phường, xã, đặc khu (kèm vùng quy hoạch, thành phần sáp nhập)
gis/zones.geojson  10 vùng quản trị, ghép từ ranh phường xã
gis/city.geojson   Ranh TP.HCM
img/               Ảnh phối cảnh, ảnh hiện trạng trích từ hồ sơ quy hoạch (bản vẽ 03, 05, 08, 20, 22)
classic.html       Bản canvas trước đó (dùng geo.json, d3.min.js)
_headers           Cấu hình cache cho Cloudflare
data/              Dữ liệu mở để tái sử dụng (WGS84 / EPSG:4326)
  zones.geojson    10 vùng quản trị (vùng 3 chia 3A/3B theo bản vẽ 17)
  city.geojson     Ranh thành phố phần đất liền
  water.geojson    Sông, hồ, biển
  condao.geojson   Hình dạng Côn Đảo
  points.geojson   Cực, vệ tinh, cửa ngõ, ga, dự án (kèm nguồn trích dẫn)
  plan.json        Thuộc tính vùng, hệ liên kết, hệ thống đô thị, chỉ tiêu theo năm
```

## Triển khai lên Cloudflare Pages

1. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git → chọn repo `100y`.
2. Framework preset: **None**. Build command: để trống. Build output directory: để trống hoặc **`/`** (trang nằm ở thư mục gốc).
3. Deploy. Mỗi lần push lên `main` sẽ tự triển khai lại.

Hoặc bằng CLI: `npx wrangler pages deploy . --project-name=100y`

Chạy thử tại máy: `python3 -m http.server 8000` rồi mở http://localhost:8000 (cần chạy qua server vì trang tải `geo.json` bằng `fetch`).

## Nguồn và độ chính xác

- **Ranh phường, xã:** Bản đồ đơn vị hành chính sau sắp xếp (sapnhap.bando.com.vn, NXB Tài nguyên – Môi trường và Bản đồ Việt Nam), bản ngày 11/3/2026, lấy qua dự án mã nguồn mở [vietnamese-provinces-database](https://github.com/ThangLeQuoc/vietnamese-provinces-database) (MIT). Đã đơn giản hóa hình học khoảng 13 m.
- **Gán vùng quy hoạch:** mỗi phường, xã được xếp vào vùng chiếm phần lớn diện tích của nó trên bản vẽ 17. Tổng diện tích từng vùng khớp số trong QĐ 7308.
- **Nền bản đồ:** CARTO Dark Matter (© CARTO, © OpenStreetMap contributors), dự phòng OpenFreeMap.

- Quyết định 7308/QĐ-UBND (31/10/2026), Nghị quyết 123/NQ-HĐND (30/10/2026), Kế hoạch 643/KH-UBND (16/11/2026), bộ bản vẽ 01–26 của hồ sơ quy hoạch.
- Hình học được **số hóa từ ảnh bản vẽ** (bản vẽ 17 và 08) và định vị bằng điểm khống chế: sai số khoảng 0,3 km ở trung tâm, 1–2 km ở vùng ven. **Không phải dữ liệu GIS chính thức.** Khi Sở Quy hoạch – Kiến trúc công bố bộ HoSoGIS, nên thay `geo.json` bằng dữ liệu đó.
- Các đường hệ liên kết và vành đai là **sơ đồ hướng tuyến**, không phải tim tuyến.
- Mốc 2075 và 2125 chỉ có định hướng/tầm nhìn; trang không tự đặt chỉ tiêu định lượng cho các mốc này.
- Hồ sơ bản vẽ ghi "đang rà soát, hoàn thiện để đóng dấu xác nhận". Nên đối chiếu với bản chính thức trước khi dùng cho mục đích công bố.

Tệp PDF và ảnh bản vẽ gốc **không** được đưa vào repo.

## Cập nhật lớn (12/2026)
- **Hiểu nhanh**: 9 chương ngắn giải thích ý nghĩa quy hoạch 100 năm, mỗi chương mở đúng lớp bản đồ.
- **Tab Hạ tầng**: mọi cực, vệ tinh, sân bay, cảng, cửa ngõ, ga, dự án, hệ liên kết đều có ảnh hoặc trích bản vẽ (03, 07, 11, 18, 19, 20, 21, 26) kèm một dòng giải thích.
- **5 tỉnh lân cận** (`gis/provinces.geojson`, rút gọn từ cùng nguồn ranh giới): diện tích, dân số theo NQ 202/2025/QH15; GRDP ước 2025 theo Cục Thống kê và UBND tỉnh.
- **Nơi này trong quy hoạch**: chọn một phường, xã để xem khoảng cách tới cực động lực, vệ tinh, hai sân bay, metro, ga, cảng (vẽ trực tiếp trên bản đồ).
- Lăn chuột dọc để cuộn ngang các dải thẻ; kéo bằng chuột; liên kết chia sẻ `#w=<mã phường>`, `#p=<tỉnh>`, `#m=<điểm>`.

## Cập nhật (12/2026, đợt 2)
- **Thư viện 25 bản vẽ gốc** (`dwg/NN.jpg` 4000 px, `dwg/NNs.jpg` ảnh nhỏ): phóng to, kéo, chụm hai ngón. Chú thích ảnh có "bản vẽ NN" đều có nút mở bản vẽ đó.
- **Nhãn độ tin cậy**: mỗi điểm ghi rõ "vị trí thực tế", "theo ký hiệu trên bản vẽ 08" hay "điểm đại diện"; mỗi ảnh ghi "ảnh hiện trạng", "phối cảnh minh họa" hay "trích bản vẽ". Thẻ "Nguồn & độ tin cậy" trong tab Lớp.
- **Ngoại tuyến**: `sw.js` + `manifest.webmanifest`. Nút "Dùng khi không có mạng" tải sẵn ~1.000 ô bản đồ nền khu vực, ảnh, bản vẽ (~25 MB).
- Ga Thủ Thiêm, An Bình, Tân Kiên, cảng Cần Giờ: tọa độ đọc lại từ ký hiệu trên bản vẽ 08.

## Sơ đồ tư duy (12/2026)
- Nút **Sơ đồ** trên thanh trên cùng, hoặc liên kết `#view=mm`.
- Cấu trúc theo sơ đồ tư duy của người dùng: 8 nhánh (① Phạm vi & quy mô → Điều 2 · Tổ chức thực hiện), công thức nhớ 1 · 3 · 5-5-5-10 · 27 · 8+5, chi tiết theo QĐ 7308 và KH 643.
- Dữ liệu ở hằng `MM` trong `index.html` (mỗi nút: `t` tên, `s` dòng phụ, `k` số liệu, `d` gạch đầu dòng, `tb` bảng, `go` hành động trên bản đồ, `dw` bản vẽ gốc).
- Hai chế độ: Sơ đồ (bung nhánh có hoạt ảnh, kéo, phóng to) và Danh sách (mặc định trên điện thoại). Có Kể chuyện tự động, Mở hết, Thu gọn, tìm kiếm.

## Cập nhật 04/12/2026 (chiều) – Hạ tầng số hóa & chế độ Thẻ
- `gis/road07.geojson`: cao tốc, vành đai (dải xanh viền đỏ; nét liền = hiện trạng/cải tạo, nét đứt = xây mới), quốc lộ – số hóa từ bản vẽ 07, gắn mã CT.01…CT.41, VĐ2…VĐ5, 51C.
- `gis/rail08.geojson`, `gis/stations08.geojson`: 16 nhóm màu MRT, 14 LRT, đường sắt quốc gia quy hoạch/hiện trạng, 849 điểm ga – số hóa từ bản vẽ 08.
- Khớp tọa độ: đa thức bậc 2 theo bờ biển, ranh giới, sông (rms ~0,36 km); kiểm tra Tân Sơn Nhất lệch < 0,4 km.
- Thêm sân bay Côn Đảo (thực tế), Đất Đỏ, Gò Găng, Dầu Tiếng (gần đúng), hầm vượt biển Cần Giờ – Vũng Tàu.
- Sơ đồ tư duy có chế độ **Thẻ** (mặc định): mỗi lần một tầng, breadcrumb, ← → chuyển ý, vuốt trên điện thoại.

## Cập nhật 04/12/2026 (tối) – Hạ tầng dễ đọc hơn
- Mỗi vành đai một màu (VĐ2 vàng, VĐ3 cam, VĐ4 đỏ, VĐ5 tím), cao tốc hướng tâm màu xanh, tuyến nghiên cứu xám mảnh. Nhánh nối, quốc lộ, LRT, nhà ga, nút giao chỉ hiện khi phóng to.
- Bấm một tuyến: tuyến đó nổi lên, các tuyến khác mờ đi.
- Lớp mới: Đường sắt quốc gia, Quốc lộ (có số hiệu), Đường thủy nội địa cấp 1–6 (`gis/water08.geojson`), Nút giao & bến xe (`gis/nodes07.geojson`).
- `ov/NN/{z}/{x}/{y}.webp`: 7 bản vẽ gốc (07, 08, 10–14) nắn theo tọa độ, cắt theo ranh TP, chọn trong tab Lớp → "Bản vẽ gốc chồng lên bản đồ".
- Bỏ hai trục metro vẽ tay (Thủ Thiêm – Long Thành, trục vùng Bình Dương – BR-VT) vì đã có mạng số hóa từ bản vẽ 08.

## Cập nhật 04/12/2026 (16h) – Bổ sung các phần còn thiếu
- MRT/LRT khu trung tâm vẽ lại từ bản vẽ 08 ở độ phân giải 400dpi (nối qua ký hiệu ga), LRT tăng từ ~204 lên ~281 km; tuyến 2 tách khỏi tuyến 11 theo hành lang Bến Thành – Tham Lương.
- `gis/nodes07.geojson`: 27/28 bến xe có tên (đọc từ chú thích "BX." trên bản vẽ 07).
- 13 ga Metro số 1 có tên (vị trí gần đúng).
- `gis/local07.geojson`: ~3.100 km đường tỉnh + đường cấp đô thị (chỉ hiện khi phóng to).
- `gis/cross.geojson`: 83 điểm vượt sông (cầu/hầm) suy ra từ chỗ cao tốc, vành đai, quốc lộ, MRT, đường sắt cắt sông rộng.

## Cập nhật 04/12/2026 (17h) – Nối các chỗ nét đứt
- ~350 chỗ hở (193 đoạn đường bộ, 159 đoạn đường sắt) trên vành đai, cao tốc, quốc lộ, MRT, đường sắt được nối bằng cách tìm đường đi theo đúng màu nét trên bản vẽ 07/08 (vượt qua vòng nút giao, nhãn tên, ký hiệu ga). Đoạn nối có thuộc tính `fill:1`.
- Lớp "Chỗ nét còn đứt" còn 5 chỗ trong ranh TP (QL13, QL13B, Vành đai 5).

## Cập nhật 04/12/2026 (21h) – Vẽ tay chỗ còn thiếu, bấm đâu cũng hiện tuyến
- Vẽ tay (chấm từng điểm trên ảnh gốc 300 dpi) 21 đoạn: Vành đai 4 phía Đông (Tân Uyên → Long Thành → Phú Mỹ), Vành đai 5 (Tân Hải), QL13, QL13B (4 đoạn), QL13C, QL22, QL22C, QL51, QL56, QL56B, MRT số 2 (Bến Thành – Tham Lương), MRT số 5, đường sắt quốc gia qua Tân Kiên. Thuộc tính `fill:2`.
- Bấm ga Metro số 1, ga MRT (chấm trắng), nút giao, bến xe, điểm vượt sông, tuyến metro: luôn làm nổi tuyến liên quan (mỗi tuyến đúng màu của nó).
- Nối 71 đoạn LRT/MRT vùng ven (Củ Chi, Hóc Môn, Bình Dương, Cần Giờ…) bằng cách dò theo màu tuyến giữa các ký hiệu ga liền kề (`fill:3`).
- Ẩn 238 ký hiệu "ga" không nằm gần tuyến nào (đa số là ký hiệu khác bị nhận nhầm); còn 611 ga, ga nào bấm vào cũng làm nổi tuyến đi qua.
- Kiểm tra tự động (MapLibre giả lập): bấm thử toàn bộ 102 nút giao, 28 bến xe, 110 điểm vượt sông, 300 ga → chỉ 1 nút giao không tìm được tuyến gần.
