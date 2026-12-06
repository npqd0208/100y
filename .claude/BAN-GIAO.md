# Bàn giao bối cảnh dự án (từ các phiên Claude chat, cập nhật 06/12/2026)

Tệp này tóm tắt những gì đã làm và cách làm, để phiên Claude Code mới nắm được ngay mà không phải đọc lại lịch sử chat.
Quy tắc commit, deploy, hai người cùng làm: xem `CLAUDE.md` (luôn ưu tiên tệp đó).

## Người dùng
- Chủ repo viết tiếng Việt, muốn trả lời bằng tiếng Việt, trung thực, chi tiết; ưu tiên giao diện "cực kỳ dễ hiểu, dễ đọc".
- Lệnh thường trực: trước mỗi lần deploy tạo 2 bản lưu liền kề (`index-ban-luu-1.html`, `index-ban-luu-2.html`, ghi trong `BAN-LUU.md`)
  để còn khôi phục; xong thì cứ đẩy lên web. Kiểm tra kỹ trước khi đẩy, chất lượng quan trọng hơn tốc độ.
- Sau mỗi đợt sửa: cập nhật thư mục xem thử `~/Documents/9. Quy hoạch TPHCM/100y-xem-thu` (chép `index.html`, `sw.js`,
  dữ liệu mới…) để chủ repo bấm F5 xem. Không xóa file trong thư mục đó khi chưa hỏi.

## Sản phẩm
E-map Quy hoạch tổng thể TP.HCM 2025–2050 (QĐ 7308/QĐ-UBND), https://100y.pages.dev, Cloudflare Pages. Mô tả đầy đủ: `README.md`.

## Kiến trúc `index.html`
- Một tệp HTML lớn: CSS + một khối `<script>` chính. Hàm khai báo bằng `function` là toàn cục; `const`/`let` (SC, SL, HT, MIR…) không gắn vào `window`.
- MapLibre GL 4.7.1. Sau khi sửa, tách khối script ra và chạy `node --check` để bắt lỗi cú pháp.
- 22 cảnh (thẻ ở thanh dưới, đánh số theo chương 1.1 … 5.4): `card()`, `setScene(i,noFly)` → `apply()` → `legend()`, rồi `s.go()`.
  `setScene` gọi `ovAutoOff()` và `htOff()`.
- Khung trái: tab Chú giải `#legend` do `legend()` dựng theo cờ `VIS`; `setDockTab('legend')`.
- Bấm bản đồ: `interact()` → nhãn thông minh (`slAt`) → `htClick(e)` → các lớp khác. Bấm lại phường/tỉnh đang nâng thì hạ xuống (`selW`, `selP`).
- Nhãn thông minh: `slFrame`/`slCollect` trên canvas (gom mỗi 160 ms, 520 ms khi đang di chuyển); cờ `MOVING` tạm dừng hiệu ứng khi kéo bản đồ.
- Module hạ tầng kỹ thuật (HT, trước `function waterCard(){`):
  - `HTK` loại điểm `[bản vẽ, tên, màu, hình o/s/d/t, cỡ, có trạng thái]`; `HTL` loại tuyến `[bản vẽ, tên, màu, nét, id lớp]`; `HTOFF0=['tt_bc']` tắt sẵn.
  - Biểu tượng vẽ canvas `HT_<loại>` (đặc = hiện trạng) và `HT_<loại>_q` (rỗng = quy hoạch).
  - `htShow(['d12'])` / `htOff()` / `htSync()` (ẩn hiện, lọc, làm mờ khi `HT.foc`) / `htLegendDock()` (chú giải ở khung trái: làm nổi một loại, công tắc từng loại, Bật hết / Tắt hết).
  - Cảnh 5.1 → d12, 5.2 → d13 + d14, 5.3 → d10 + d11.
- Bảng "Hiện tại ↔ Tương lai": `openMir`, `mirSet(hz,dur)`, `mirCount`, `mirObs` (hàng hiện dần khi cuộn, KHÔNG chạy số); số chỉ chạy khi bấm tab năm. Mặc định mở ở 2050.
- Sơ đồ tổng quan (hub): `hbIntro` vòng quét, các nhánh hiện lần lượt; bong bóng cao cố định 80px để rê chuột không làm nhảy bố cục.
- Phông: Inter (nội dung, số) + Playfair Display (tiêu đề lớn: `.info .hd>h3`, `.mir-tt h2`, `.hb-ttl h3`…), tải từ Google Fonts.
- `sw.js`: tăng `const V` (hiện `v22`) mỗi lần deploy để trình duyệt lấy bản mới; danh sách precache gồm `gis/d5/d10–d14.geojson`.

## Dữ liệu
- `gis/d5/`: hạ tầng số hóa. `d10` năng lượng, `d11` hạ tầng số, `d12` thoát nước mưa, `d13` nước thải (49/50 trạm; Phú Giáo 02 không rõ vị trí),
  `d14` chất thải rắn và nghĩa trang. Thuộc tính chính: `k` loại, `t` loại nhà máy, `st` trạng thái (ht/qh/dd/dh), `n` tên, `cap`, `area`, `elev`, `approx`.
- Bản vẽ 10–14 được trích bằng script Python/OpenCV (mặt nạ màu → nhận nét đứt → nối chuỗi → khung xương → gộp tuyến), nắn tọa độ bằng `geo.py px2ll`.
  Bộ script nằm trong `emap-cong-cu-trich-xuat.tar.gz` ở thư mục `9. Quy hoạch TPHCM` trên Mac (không có ảnh quét 300 dpi; cần thì quét lại từ PDF bản vẽ).
- Không dùng dữ liệu từ repo bên thứ ba `drthienlongfacs-hub/tphcm-100-nam-gis` khi chưa được chủ repo cho phép.

## Kiểm thử
- Chạy server tĩnh: `python3 -m http.server 8766` trong thư mục repo.
- Đã dùng puppeteer với bản giả lập maplibre (stub hỗ trợ addImage, hasImage, setFilter, setPaintProperty) để kiểm tra logic không cần GPU;
  sau deploy kiểm tra trang thật bằng trình duyệt (fetch `index.html` và `sw.js` với `cache:'no-store'`).

## Lịch sử gần đây (main)
- `e44d313`, `c0cf7d0`: vẽ lại hạ tầng từ bản vẽ 10–14; tối ưu độ mượt; thẻ cảnh con hiện đủ chữ.
- `1af5c47`: mỗi loại hạ tầng một hình, một màu, có chú giải.
- `448e2aa`: chú giải chuyển sang khung trái (làm nổi, bật hết / tắt hết); bảng so sánh chỉ chạy số khi bấm năm; phông Inter + Playfair Display.
- `3ef029b`: cập nhật README.
- Đợt sửa lỗi 06/12/2026 (trước hạn nộp): `htSync` nhân độ dày nét bằng `['*',1.6,interpolate(zoom)]` làm MapLibre báo lỗi
  khi làm nổi một loại tuyến ở chú giải; nay nhân thẳng các mức trong `interpolate`. Thêm chốt `if(!MMR)return` cho `mmSetMode`, `mmSearch`.
  Đã kiểm tra tự động bằng Playwright + MapLibre thật (WebGL phần mềm): 22 cảnh, chú giải, khung thông tin, 209 bảng (168 phường xã,
  5 tỉnh, 36 điểm), so sánh, sơ đồ tư duy 4 chế độ, bản vẽ, câu chuyện, tìm kiếm, máy tính và điện thoại, `classic.html`: không còn lỗi JS.
  Lưu ý khi tự kiểm thử: khối script chính nằm trong `{…}` nên `const` như `SC`, `map` không truy cập được từ ngoài; đặt `window.__EMAP_DEV=1` để qua lớp chống sao chép.
- Sửa tiếp: bảng Hiện tại ↔ Tương lai mở từ Sơ đồ tư duy, bấm "Trên bản đồ" / "Xem ngay trên bản đồ" bị sơ đồ che; nay `mirMap()` đóng sơ đồ rồi mới `cmpOn`.
- Làm nổi theo chú giải (mọi cảnh): `LGI` (loại biểu tượng điểm), `lgfSet(spec)`, `lgfBind(L)`, `lgfCount()`. Mục chú giải có `data-lgi` (biểu tượng `pts` theo thuộc tính `i`),
  `data-lgu` (loại đô thị, lớp `urb`), `data-lgk` (`poles`/`sats`), `data-lgl` (lớp GL: `nd-n`, `nd-b`, `cr`, `lc0`, `lc1`). Biểu tượng điểm vẽ trên canvas nhãn thông minh,
  nên làm nổi qua `SL.lgf` trong `slDraw` (vòng sáng, to lên, loại khác mờ .3) và `SL.lgfv` trong chữ ký vẽ lại. `lgfCount` chạy sau `moveend`: ẩn loại không có trong khung nhìn
  (bỏ phần bị khung trái, khung thông tin, thanh thẻ cảnh che), ghi số lượng. `legend()` gọi `lgfSet(null,1)` để bỏ làm nổi mỗi lần dựng lại.
- Cảnh 3.3 Kiến trúc cảnh quan: hồ sơ không có bản đồ ranh giới cho "8 phân vùng" (chỉ là lời văn QĐ; bản vẽ 17 vẽ 10 vùng). Cảnh hiện `zones` + `road`, thẻ có ghi chú nói rõ. Không tự vẽ ranh giới 8 phân vùng.
- Bản lưu hiện tại: bản lưu 1 = `1aafb97`, bản lưu 2 = `448e2aa`.

## Việc còn mở / cần để ý
- Độ mượt trên máy thật: đã bỏ blur và tạm dừng hiệu ứng khi kéo bản đồ; nếu chủ repo còn thấy giật thì đo bằng DevTools Performance trên máy họ.
- Nếu chủ repo thấy tiêu đề chữ có chân không hợp, đổi lại Inter đậm ở khối CSS "chữ: Inter cho nội dung…".
