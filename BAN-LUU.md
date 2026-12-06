# Bản lưu để khôi phục

Hai tệp nằm cạnh `index.html` là hai phiên bản đang chạy liền trước lần cập nhật gần nhất (chú giải hạ tầng ở khung trái, làm nổi từng loại, bật hết / tắt hết; phông chữ mới Inter + Playfair Display):

| Tệp | Phiên bản | Commit trên `main` |
|---|---|---|
| `index-ban-luu-1.html` | Bản ngay trước (mỗi loại hạ tầng một hình, một màu, chú giải trong thẻ cảnh) | `1af5c47` |
| `index-ban-luu-2.html` | Bản trước đó nữa (tối ưu độ mượt, thẻ cảnh con hiện đủ chữ) | `c0cf7d0` |

Lần cập nhật này không đổi dữ liệu trong `gis/d5/`.

## Cách khôi phục

**Nhanh nhất (không cần lệnh):** vào Cloudflare Pages → dự án `100y` → Deployments → chọn bản cũ → **Rollback to this deployment**.

**Thay tệp:** đổi tên `index-ban-luu-1.html` thành `index.html` (ghi đè), rồi đẩy lên `main`.

**Bằng git:**

```bash
git checkout main
git checkout 1af5c47 -- index.html sw.js
git commit -m "Khôi phục bản lưu 1"
git push origin main
```

Ảnh biểu trưng cũ (`img/emblem.*`, `img/logo.*`) được giữ nguyên để hai bản lưu hiện đúng như trước; bản mới dùng ảnh đã xóa nền trong `img/brand/`.

Trên web, hai tệp bản lưu và tệp hướng dẫn này bị chặn truy cập công khai (xem `_redirects`).
