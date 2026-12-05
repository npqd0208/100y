## Quy tắc commit và deploy (Cloudflare Pages, gói Free 500 build/tháng)

Mục tiêu: không tốn lượt build cho những thay đổi chưa cần lên web.

1. Làm việc trên branch `dev`. Chưa có thì tạo từ `main`.
2. Mọi commit trên `dev` bắt đầu bằng `[CF-Pages-Skip]`.
   Ví dụ: `[CF-Pages-Skip] sửa form đăng nhập`
3. Không commit thẳng hoặc push lên `main` khi tôi chưa yêu cầu.
4. Gom các thay đổi liên quan thành một đợt, chạy thử ở máy trước khi push.
5. Khi tôi nói "deploy":
   - Chạy build ở máy, lỗi thì sửa trước.
   - Cho tôi xem danh sách thay đổi và chờ tôi đồng ý.
   - Merge `dev` vào `main` bằng `git merge --no-ff`, message của merge commit
     KHÔNG có flag skip.
   - Push `main` một lần.
6. Thay đổi chỉ gồm tài liệu mà phải đưa lên `main` thì thêm `[CF-Pages-Skip]`.
7. Không ghi mật khẩu, API key, token vào code hoặc commit.

### Ngoại lệ đã được chủ repo chấp thuận
- Khóa CARTO (nền bản đồ) là khóa công khai dùng phía trình duyệt, được giữ trong `index.html`
  theo quyết định của chủ repo. Khóa được giới hạn tên miền `100y.pages.dev` tại trang quản lý của CARTO.
  Không thêm khóa, token hay mật khẩu nào khác vào code.

### Cấu hình Cloudflare Pages hiện tại (đã chỉnh trên dashboard)
- Production branch: `main` (tự build khi push).
- Preview branch: chỉ `redesign` được build. Push lên `dev` hay branch khác KHÔNG tốn lượt build.
- Build watch paths: include `*`, exclude `*.md`, `LICENSE`. Push chỉ sửa tài liệu không build.
- Vì vậy: commit và push `dev` thoải mái để lưu; mỗi lần "deploy" (merge vào `main`) tốn 1 lượt.
  Muốn xem thử trước khi lên `main` thì đẩy lên `redesign` (thêm 1 lượt), chỉ làm khi tôi yêu cầu.

### Xem thử trên máy (localhost), không tốn lượt build
- Thư mục xem thử trên Mac của chủ repo: `Documents/9. Quy hoạch TPHCM/100y-xem-thu` (bản chép, không phải repo git).
  Gồm bản site và `Xem thu.command`, `Cap nhat.command`, `server.py`, `HUONG DAN.txt`, `emap-local-key.js`.
- `emap-local-key.js` là khóa riêng của chủ repo, đã nằm trong `.gitignore`. Lớp chống sao chép chỉ cho chạy ở
  localhost khi khóa này khớp mã băm ghi trong `index.html` và `classic.html`. Tuyệt đối không commit khóa.
  Mất khóa thì tạo khóa mới và thay mã băm ở cả hai trang.
- Sau mỗi đợt sửa: commit và push `dev`, rồi cập nhật thư mục xem thử để tôi bấm F5 xem.

### Có người commit thẳng lên `main`
- Sếp có thể commit thẳng lên `main` từ máy công ty.
- Khi bắt đầu một đợt sửa, khi tôi nói "đồng bộ", và trước mỗi lần "deploy": `git fetch`, rồi merge `origin/main`
  vào `dev` (message bắt đầu bằng `[CF-Pages-Skip]`), không rebase, không force push. Có xung đột thì giữ thay đổi
  của cả hai bên; chỗ nào phải chọn một trong hai thì hỏi tôi. Sau đó cập nhật thư mục xem thử.
