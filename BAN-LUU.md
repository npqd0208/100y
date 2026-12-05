# Bản lưu để khôi phục

Hai tệp nằm cạnh `index.html` là hai phiên bản đang chạy liền trước đợt cập nhật ngày 05/12/2026:

| Tệp | Phiên bản | Commit trên `main` | Thẻ git |
|---|---|---|---|
| `index-ban-luu-1.html` | Bản ngay trước đợt làm lại giao diện (6 cảnh mới, chạy mát máy) | `d82f9c1` | `ban-luu-1` |
| `index-ban-luu-2.html` | Bản trước đó nữa (bố cục co giãn mọi màn hình) | `a929a9c` | `ban-luu-2` |

## Cách khôi phục

**Nhanh nhất (không cần lệnh):** vào Cloudflare Pages → dự án `100y` → Deployments → chọn bản cũ → **Rollback to this deployment**.

**Thay tệp:** đổi tên `index-ban-luu-1.html` thành `index.html` (ghi đè), rồi đẩy lên `main`.

**Bằng git:**

```bash
git checkout main
git checkout ban-luu-1 -- index.html sw.js
git commit -m "Khôi phục bản lưu 1"
git push origin main
```

Trên web, hai tệp bản lưu và tệp hướng dẫn này bị chặn truy cập công khai (xem `_redirects`).
