# Bản lưu để khôi phục

Hai tệp nằm cạnh `index.html` là hai phiên bản đang chạy liền trước lần cập nhật gần nhất (vẽ lại mạng đường, sửa giao diện sáng):

| Tệp | Phiên bản | Commit trên `main` |
|---|---|---|
| `index-ban-luu-1.html` | Bản ngay trước (màn mở đầu mượt hơn) | `a8c3083` |
| `index-ban-luu-2.html` | Bản trước đó nữa (sơ đồ Toàn cảnh dạng bánh xe, màn mở đầu cũ) | `d20a71d` |

Lần cập nhật này còn thay dữ liệu đường trong `gis/d5/` (đường chính, đường đô thị, đường thủy, đường sắt, trục liên kết).
Muốn trả cả dữ liệu đường về như cũ thì chạy thêm `git checkout a8c3083 -- gis/d5/` trong các lệnh bên dưới.

## Cách khôi phục

**Nhanh nhất (không cần lệnh):** vào Cloudflare Pages → dự án `100y` → Deployments → chọn bản cũ → **Rollback to this deployment**.

**Thay tệp:** đổi tên `index-ban-luu-1.html` thành `index.html` (ghi đè), rồi đẩy lên `main`.

**Bằng git:**

```bash
git checkout main
git checkout a8c3083 -- index.html sw.js gis/d5/
git commit -m "Khôi phục bản lưu 1"
git push origin main
```

Ảnh biểu trưng cũ (`img/emblem.*`, `img/logo.*`) được giữ nguyên để hai bản lưu hiện đúng như trước; bản mới dùng ảnh đã xóa nền trong `img/brand/`.

Trên web, hai tệp bản lưu và tệp hướng dẫn này bị chặn truy cập công khai (xem `_redirects`).
