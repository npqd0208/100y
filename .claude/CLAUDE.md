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
   - Sau đó đưa `dev` theo `main`, nhưng phải thêm một commit `[CF-Pages-Skip]` lên đầu `dev`
     (ví dụ `git commit --allow-empty -m "[CF-Pages-Skip] Đồng bộ dev sau deploy"`) rồi mới push `dev`.
     Không push `dev` khi commit trên cùng là merge commit không có cờ skip, vì Cloudflare sẽ build thêm bản xem trước.
6. Thay đổi chỉ gồm tài liệu mà phải đưa lên `main` thì thêm `[CF-Pages-Skip]`.
7. Không ghi mật khẩu, API key, token vào code hoặc commit.
8. Mọi commit ghi tác giả `npqd0208 <datnguyen.31231026641@st.ueh.edu.vn>` (git config user.name/user.email trong repo).
   Không thêm dòng `Co-Authored-By`, `Claude-Session` hay ghi chú công cụ nào vào commit, PR.

### Ngoại lệ đã được chủ repo chấp thuận
- Khóa CARTO (nền bản đồ) là khóa công khai dùng phía trình duyệt, được giữ trong `index.html`
  theo quyết định của chủ repo. Khóa được giới hạn tên miền `100y.pages.dev` tại trang quản lý của CARTO.
  Không thêm khóa, token hay mật khẩu nào khác vào code.

### Cấu hình Cloudflare Pages hiện tại (đã chỉnh trên dashboard)
- Production branch: `main` (tự build khi push).
- Preview branch: None (đã tắt từ 05/12/2026). Push lên `dev` hay bất kỳ branch nào khác `main` KHÔNG build.
- Build watch paths: include `*`, exclude `*.md`, `LICENSE` (giấy phép nay là `LICENSE.md`). Push chỉ sửa tài liệu không build.
- Vì vậy: commit và push `dev` thoải mái để lưu; mỗi lần "deploy" (merge vào `main`) tốn 1 lượt.
  Xem thử trước khi lên `main` bằng thư mục localhost trên Mac (mục dưới), không dùng bản xem trước của Cloudflare.

### Xem thử trên máy (localhost), không tốn lượt build
- Thư mục xem thử trên Mac của chủ repo: `Documents/9. Quy hoạch TPHCM/100y-xem-thu` (bản chép, không phải repo git).
  Gồm bản site và `Xem thu.command`, `Cap nhat.command`, `server.py`, `HUONG DAN.txt`, `emap-local-key.js`.
- `emap-local-key.js` là khóa riêng của chủ repo, đã nằm trong `.gitignore`. Lớp chống sao chép chỉ cho chạy ở
  localhost khi khóa này khớp mã băm ghi trong `index.html` và `classic.html`. Tuyệt đối không commit khóa.
  Mất khóa thì tạo khóa mới và thay mã băm ở cả hai trang.
- Sau mỗi đợt sửa: commit và push `dev`, rồi cập nhật thư mục xem thử để tôi bấm F5 xem.

### Hai người cùng làm: vòng tuần hoàn sếp ↔ chủ repo
Có hai người dùng Claude trên repo này, mỗi người một tài khoản:

**Sếp** (tự giới thiệu là sếp, hoặc memory của tài khoản đó ghi là sếp):
- Được commit và push thẳng lên `main`, không cần `[CF-Pages-Skip]`, không cần chờ "deploy". Web cập nhật ngay.
- Mỗi lần push `main` tốn 1 lượt build, nên gom các thay đổi của một buổi lại rồi push một lần.
- Trước khi sửa: `git pull` `main` để có bản mới nhất. Không force push, không xóa lịch sử.
- Không đụng branch `dev` và thư mục xem thử của chủ repo.

**Chủ repo** (tài khoản này) — tự động đồng bộ, không cần nhắc:
- Đầu mỗi cuộc trò chuyện về dự án, khi tôi nói "đồng bộ", và trước mỗi lần "deploy":
  1. `git fetch`, rồi merge `origin/main` vào `dev` (message bắt đầu bằng `[CF-Pages-Skip]`).
     Không rebase, không force push. Xung đột thì giữ thay đổi của cả hai bên; chỗ nào phải chọn một thì hỏi tôi.
  2. Push `dev` (không tốn lượt build).
  3. Cập nhật thư mục xem thử trên Mac để tôi tự làm tiếp trên localhost.
  4. Báo ngắn gọn sếp vừa đổi những gì.
- Các quy tắc 1–7 ở trên vẫn áp dụng cho tài khoản này.
