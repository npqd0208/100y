# Bản lưu để khôi phục

Hai tệp nằm cạnh `index.html` là hai phiên bản đang chạy liền trước lần cập nhật gần nhất (tối ưu điện thoại cho thanh viên thuốc, màn hình phủ, Mindmap và thẻ Lớp):

| Tệp | Phiên bản | Commit trên `main` |
|---|---|---|
| `index-ban-luu-1.html` | Bản ngay trước (giao diện thanh viên thuốc, chưa tối ưu điện thoại) | `a2601fa` |
| `index-ban-luu-2.html` | Bản trước đó nữa (giao diện tab dọc trước khi đổi thanh viên thuốc) | `b65ddbc` |

Lần cập nhật này thêm ảnh trong `vb/`, `dwg/` và cập nhật `gis/provinces.geojson`.

## Cách khôi phục

**Nhanh nhất (không cần lệnh):** vào Cloudflare Pages → dự án `100y` → Deployments → chọn bản cũ → **Rollback to this deployment**.

**Thay tệp:** đổi tên `index-ban-luu-1.html` thành `index.html` (ghi đè), rồi đẩy lên `main`.

**Bằng git:**

```bash
git checkout main
git checkout a2601fa -- index.html sw.js
git commit -m "Khôi phục bản lưu 1"
git push origin main
```

Ảnh biểu trưng cũ (`img/emblem.*`, `img/logo.*`) được giữ nguyên để hai bản lưu hiện đúng như trước; bản mới dùng ảnh đã xóa nền trong `img/brand/`.

Trên web, hai tệp bản lưu và tệp hướng dẫn này bị chặn truy cập công khai (xem `_redirects`).
