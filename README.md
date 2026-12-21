# Thiệp cưới Hồng Sơn & Bảo Thi

Bản dựng lại giao diện và toàn bộ hiệu ứng của thiệp mẫu https://quocanhdiepkhanh.gloweb.site/ :
máy in ảnh ở trang bìa, cuộn phim vuốt ngang, trò ghép hình mở khóa phần thông tin, lịch đếm ngược,
chương trình tiệc thả tim, dresscode lật hình, RSVP và lời cảm ơn.

HTML + CSS + JavaScript thuần, Vite để chạy local và build.

## Chạy

Cần Node ≥ 22.12 (máy này: `nvm use 22`).

```bash
npm ci
npm run dev        # http://127.0.0.1:5173
npm run test:ui    # kiểm tra bằng Playwright
```

Trên Windows: nhấp đúp `start.cmd`.

## Chỉnh nội dung

- `src/config.js`: tên, ngày giờ, gia đình, các buổi tiệc (`venues`), chương trình, chữ trong RSVP, nhạc nền, `sheetEndpoint` để nhận RSVP qua Google Apps Script (code và cách cài ở `scripts/rsvp-apps-script.gs`).
- `src/style.css`: giao diện (giữ nguyên thông số của mẫu).
- `src/main.js`: dựng các phần và xử lý hiệu ứng, tương tác.
- `public/photos/`: ảnh cưới. Đổi ảnh: sửa bảng `PHOTOS` (và `PUZZLE` cho trò ghép hình) trong `scripts/prepare-photos.py`, rồi chạy
  `python3 scripts/prepare-photos.py "/thư/mục/ảnh"` (mặc định `~/Pictures/hongson-baothi`). Ảnh nào chưa có trong thư mục thì được bỏ qua.
- `public/art/`: hình vẽ trang trí, nền sọc và font lấy từ thiệp mẫu.

Thông tin lấy từ thiệp cinelove của hai bạn (https://cinelove.me/s/276547e1-0e67-4a3b-bb29-7bf8fd9c6c9b):
tiệc cưới 16:00 Thứ Bảy 02.01.2027 và lễ thành hôn 11:00 Chủ Nhật 03.01.2027 tại tư gia nhà trai (xóm Mới, xã Phú Cát, Hà Nội);
tư gia nhà gái ở thôn Om Làng, xã Cao Dương, Phú Thọ. Ảnh gộp từ thư mục Google Drive của hai bạn và ảnh trên cinelove.
Nhạc nền `public/music/nhac-nen.mp3` (Bài Này Không Để Đi Diễn) lấy từ thiệp cinelove. Lời cảm ơn dùng hai ảnh tròn của chú rể, cô dâu.

## Deploy

Push lên `main` thì GitHub Actions (`.github/workflows/deploy.yml`) tự build và đăng lên GitHub Pages tại tên miền phụ
**https://hongson-baothi.amptb.online/** (khai báo trong `public/CNAME` và Settings → Pages → Custom domain;
DNS của amptb.online: bản ghi CNAME `hongson-baothi` → `longan2000.github.io`).
RSVP hiện chỉ lưu trong trình duyệt khách (`sheetEndpoint` để trống); muốn nhận qua Google Sheet thì làm theo `scripts/rsvp-apps-script.gs`.
