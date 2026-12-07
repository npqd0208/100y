# Bản lưu để khôi phục

Hai tệp nằm cạnh `index.html` là hai phiên bản đang chạy liền trước lần cập nhật gần nhất (giao diện mới: thanh viên thuốc E-map / Mindmap / Tài liệu gốc, thẻ Lớp ở rìa phải, Key Takeaways, 26 bản vẽ gốc, đọc văn bản gốc ngay trong trang):

| Tệp | Phiên bản | Commit trên `main` |
|---|---|---|
| `index-ban-luu-1.html` | Bản ngay trước (giao diện tab dọc trước khi đổi thanh viên thuốc) | `b65ddbc` |
| `index-ban-luu-2.html` | Bản trước đó nữa (sửa lỗi làm nổi tuyến hạ tầng ở chú giải; chốt chặn sơ đồ tư duy) | `1aafb97` |

Lần cập nhật này thêm ảnh trong `vb/`, `dwg/` và cập nhật `gis/provinces.geojson`.

## Cách khôi phục

**Nhanh nhất (không cần lệnh):** vào Cloudflare Pages → dự án `100y` → Deployments → chọn bản cũ → **Rollback to this deployment**.

**Thay tệp:** đổi tên `index-ban-luu-1.html` thành `index.html` (ghi đè), rồi đẩy lên `main`.

**Bằng git:**

```bash
git checkout main
git checkout b65ddbc -- index.html sw.js
git commit -m "Khôi phục bản lưu 1"
git push origin main
```

Ảnh biểu trưng cũ (`img/emblem.*`, `img/logo.*`) được giữ nguyên để hai bản lưu hiện đúng như trước; bản mới dùng ảnh đã xóa nền trong `img/brand/`.

Trên web, hai tệp bản lưu và tệp hướng dẫn này bị chặn truy cập công khai (xem `_redirects`).
