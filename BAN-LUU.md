# Bản lưu để khôi phục

Hai tệp nằm cạnh `index.html` là hai phiên bản đang chạy liền trước lần cập nhật gần nhất (tải nhanh hơn, mở màn chỉ chờ bản đồ vẽ xong):

| Tệp | Phiên bản | Commit trên `main` |
|---|---|---|
| `index-ban-luu-1.html` | Bản ngay trước (màn mở đầu "mở cửa", sửa giao diện sáng, nút xóa dữ liệu ngoại tuyến) | `ea5c1fa` |
| `index-ban-luu-2.html` | Bản trước đó nữa (sơ đồ 3 tầng, Hiện tại ↔ Tương lai, cảnh Không gian biển) | `0182273` |

## Cách khôi phục

**Nhanh nhất (không cần lệnh):** vào Cloudflare Pages → dự án `100y` → Deployments → chọn bản cũ → **Rollback to this deployment**.

**Thay tệp:** đổi tên `index-ban-luu-1.html` thành `index.html` (ghi đè), rồi đẩy lên `main`.

**Bằng git:**

```bash
git checkout main
git checkout ea5c1fa -- index.html sw.js
git commit -m "Khôi phục bản lưu 1"
git push origin main
```

Ảnh biểu trưng cũ (`img/emblem.*`, `img/logo.*`) được giữ nguyên để hai bản lưu hiện đúng như trước; bản mới dùng ảnh đã xóa nền trong `img/brand/`.

Trên web, hai tệp bản lưu và tệp hướng dẫn này bị chặn truy cập công khai (xem `_redirects`).
