# Bản lưu để khôi phục

Hai tệp nằm cạnh `index.html` là hai phiên bản đang chạy liền trước đợt cập nhật đêm 06/12/2026 (màn mở đầu "mở cửa" mượt, sửa giao diện sáng của sơ đồ, ô chương, gói dùng khi không có mạng có nút xóa):

| Tệp | Phiên bản | Commit trên `main` |
|---|---|---|
| `index-ban-luu-1.html` | Bản ngay trước (sơ đồ 3 tầng, Hiện tại ↔ Tương lai, cảnh Không gian biển, logo xóa nền) | `0182273` |
| `index-ban-luu-2.html` | Bản trước đó nữa (5 chương, tóm tắt dễ hiểu, biểu trưng mới) | `51d536e` |

## Cách khôi phục

**Nhanh nhất (không cần lệnh):** vào Cloudflare Pages → dự án `100y` → Deployments → chọn bản cũ → **Rollback to this deployment**.

**Thay tệp:** đổi tên `index-ban-luu-1.html` thành `index.html` (ghi đè), rồi đẩy lên `main`.

**Bằng git:**

```bash
git checkout main
git checkout 0182273 -- index.html sw.js
git commit -m "Khôi phục bản lưu 1"
git push origin main
```

Ảnh biểu trưng cũ (`img/emblem.*`, `img/logo.*`) được giữ nguyên để hai bản lưu hiện đúng như trước; bản mới dùng ảnh đã xóa nền trong `img/brand/`.

Trên web, hai tệp bản lưu và tệp hướng dẫn này bị chặn truy cập công khai (xem `_redirects`).
