# Bản lưu để khôi phục

Hai tệp nằm cạnh `index.html` là hai phiên bản đang chạy liền trước lần cập nhật gần nhất (sửa lỗi trước hạn nộp: làm nổi tuyến hạ tầng ở chú giải bị lỗi biểu thức độ dày nét; chốt chặn cho sơ đồ tư duy):

| Tệp | Phiên bản | Commit trên `main` |
|---|---|---|
| `index-ban-luu-1.html` | Bản ngay trước (chú giải hạ tầng ở khung trái, làm nổi từng loại, bật hết / tắt hết; phông Inter + Playfair Display) | `448e2aa` |
| `index-ban-luu-2.html` | Bản trước đó nữa (mỗi loại hạ tầng một hình, một màu, chú giải trong thẻ cảnh) | `1af5c47` |

Lần cập nhật này không đổi dữ liệu trong `gis/d5/`.

## Cách khôi phục

**Nhanh nhất (không cần lệnh):** vào Cloudflare Pages → dự án `100y` → Deployments → chọn bản cũ → **Rollback to this deployment**.

**Thay tệp:** đổi tên `index-ban-luu-1.html` thành `index.html` (ghi đè), rồi đẩy lên `main`.

**Bằng git:**

```bash
git checkout main
git checkout 448e2aa -- index.html sw.js
git commit -m "Khôi phục bản lưu 1"
git push origin main
```

Ảnh biểu trưng cũ (`img/emblem.*`, `img/logo.*`) được giữ nguyên để hai bản lưu hiện đúng như trước; bản mới dùng ảnh đã xóa nền trong `img/brand/`.

Trên web, hai tệp bản lưu và tệp hướng dẫn này bị chặn truy cập công khai (xem `_redirects`).
