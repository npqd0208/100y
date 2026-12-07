# Bản lưu để khôi phục

Hai tệp nằm cạnh `index.html` là hai phiên bản đang chạy liền trước lần cập nhật gần nhất (chú giải biểu tượng chỉ hiện loại có trên bản đồ, bấm để làm nổi; cảnh Kiến trúc cảnh quan có lớp bản đồ; nút "Trên bản đồ" của bảng Hiện tại ↔ Tương lai không còn bị Sơ đồ tư duy che):

| Tệp | Phiên bản | Commit trên `main` |
|---|---|---|
| `index-ban-luu-1.html` | Bản ngay trước (sửa lỗi làm nổi tuyến hạ tầng ở chú giải; chốt chặn sơ đồ tư duy) | `1aafb97` |
| `index-ban-luu-2.html` | Bản trước đó nữa (chú giải hạ tầng ở khung trái, làm nổi từng loại, bật hết / tắt hết; phông Inter + Playfair Display) | `448e2aa` |

Lần cập nhật này không đổi dữ liệu trong `gis/d5/`.

## Cách khôi phục

**Nhanh nhất (không cần lệnh):** vào Cloudflare Pages → dự án `100y` → Deployments → chọn bản cũ → **Rollback to this deployment**.

**Thay tệp:** đổi tên `index-ban-luu-1.html` thành `index.html` (ghi đè), rồi đẩy lên `main`.

**Bằng git:**

```bash
git checkout main
git checkout 1aafb97 -- index.html sw.js
git commit -m "Khôi phục bản lưu 1"
git push origin main
```

Ảnh biểu trưng cũ (`img/emblem.*`, `img/logo.*`) được giữ nguyên để hai bản lưu hiện đúng như trước; bản mới dùng ảnh đã xóa nền trong `img/brand/`.

Trên web, hai tệp bản lưu và tệp hướng dẫn này bị chặn truy cập công khai (xem `_redirects`).
