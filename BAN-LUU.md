# Bản lưu để khôi phục

Hai tệp nằm cạnh `index.html` là hai phiên bản đang chạy liền trước lần cập nhật gần nhất (vẽ lại hạ tầng kỹ thuật từ bản vẽ 10–14, bảng Hiện tại ↔ Tương lai có số đếm, sơ đồ có vòng quét, thẻ cảnh đánh số theo chương):

| Tệp | Phiên bản | Commit trên `main` |
|---|---|---|
| `index-ban-luu-1.html` | Bản ngay trước (mạng đường vẽ lại liền nét, sửa nền tối ở giao diện sáng) | `347c48b` |
| `index-ban-luu-2.html` | Bản trước đó nữa (màn mở đầu mượt hơn) | `a8c3083` |

Lần cập nhật này thêm 5 tệp dữ liệu mới trong `gis/d5/` (`d10`…`d14.geojson`); bản lưu 1 không dùng đến chúng nên để nguyên cũng không sao.

## Cách khôi phục

**Nhanh nhất (không cần lệnh):** vào Cloudflare Pages → dự án `100y` → Deployments → chọn bản cũ → **Rollback to this deployment**.

**Thay tệp:** đổi tên `index-ban-luu-1.html` thành `index.html` (ghi đè), rồi đẩy lên `main`.

**Bằng git:**

```bash
git checkout main
git checkout 347c48b -- index.html sw.js
git commit -m "Khôi phục bản lưu 1"
git push origin main
```

Ảnh biểu trưng cũ (`img/emblem.*`, `img/logo.*`) được giữ nguyên để hai bản lưu hiện đúng như trước; bản mới dùng ảnh đã xóa nền trong `img/brand/`.

Trên web, hai tệp bản lưu và tệp hướng dẫn này bị chặn truy cập công khai (xem `_redirects`).
