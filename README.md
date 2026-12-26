# Chuỗi Lộ Trình: Đừng Tụt Lại! (序列公路：不要掉队！)

Game mô phỏng sinh tồn hậu tận thế trên trình duyệt, lấy cảm hứng từ tiểu thuyết **《序列公路：不要掉队！》** (*Sơn Hải Hô Khiếu*) — bám sát cốt truyện tới **Chương 1786** và mở rộng theo đúng văn phong tác giả thẳng lên **Danh Sách 9 (Thành Thần) & bóng dáng Danh Sách 0**!

> **Chơi trực tuyến (GitHub Pages):** https://hajitran.github.io/sequence-highway-sim/

## Tính năng nổi bật
- **15 khu vực · 4.500 km:** Từ *Ngoại Ô Giang Thành* → *Thị Trấn Hạnh Hoa* → *Thôn Trường Thọ* → *Sa Mạc Phong Sa* → *Ốc Đảo Truyền Thuyết* → *Bách Quỷ Chi Lộ* → *Vân Trung & Rừng Thi Đầu Người* → *Khu Giam Thiên Thủ Giám Ngục* → *Thành Phố Cơ Giới* → *Phù Đô · Quỷ Dị Triều Tịch* → *Kho Dị Thường & Vô Hạn Quỷ Vực* → *Thập Bát Tầng Địa Ngục (Tầng 5)* → *Thu & Đông Quỷ Thần Điện* → *Trùng Động #00002* → *Thế Giới Chân Thật · Thần Vị Chi Môn*.
- **Con Đường Siêu Phàm · Sơ Đồ SVG Tương Tác (đúng tên nguyên tác, đi thẳng lên Danh Sách 9 → ???):**
  - **Cây Nhánh (3 nhánh từ `DS1: Yên Đồ → DS2: Vụ Chướng Sư`):**
    - **`Huyết Nguyệt Chi Chủ` (chính tuyến Trần Dã):** *Phi Chú* → *Khủng Cụ* → *Phệ Thần* → *Kiếp Nguyệt* → *Tai Ách* → *Vĩnh Dạ* → **Huyết Nguyệt Chi Chủ (DS9)**.
    - **`Mê Vụ Chi Chủ`:** *Mê Vụ Chi Chủ* → *Vụ Hải Hành Giả* → *Ẩn Vụ Chi Ảnh* → *Vô Giới Mê Chướng* → *Vụ Vực Chủ Tể* → *Vạn Vụ Quy Nhất* → **Mê Vụ Chi Thần (DS9)**.
    - **`Yên Chi Sứ Đồ` (phá vỡ chuỗi tàn khuyết DS4):** *Tịch Yên Sứ* → *Phần Yên Giả* → *Hôi Tẫn Hành Giả* → *Tân Hỏa Sứ Đồ* → *Vĩnh Hằng Phần Lô* → *Tẫn Diệt Chi Chủ* → **Thái Sơ Hôi Tẫn (DS9)**.
  - **4 Đường Thành Thần (song song):** *Huyết Nguyệt Chi Chủ* (Trần Dã), *Lĩnh Lộ Giả* (Chử Triệt: *Cảm Nguy Giả → Thần Ẩn Giả → Huyết Kính Tế Tự → Tí Hộ Đại Quan → Phá Cục Giả → ...*), *Kiếm Tiên* (Tôn Thiến Thiến / Na Na: *Khai Phong → Ngự Khí → Ngưng Cương → Lôi Âm → ...*), và *Huyết Nhục Thái Thản* (Thiết Sư: *Huyết Nhục Học Đồ → Song Lô Cự Nhân → Tồi Thành Cự Nhân → ...*).
  - Kỹ năng tối thượng **`Thần Vực` (`G`)** mở khóa ở Danh Sách 7+.
- **13 Kỳ Vật đánh số liên kết chặt với cốt truyện:** *#00001 Hắc Vô Thường*, *#00002 Mảnh Thần Cách*, *#00049 Hắc Tâm*, *#00088 Bách Quỷ Thực (Thí Thần Đao)*, *#00199 Quái Vật Bán Tải*, *#00213 Chấp Niệm 0213*, *#00988 Radio Nghe Lén*, *#01956 Ngạ Quỷ Đạo*, *#01986 Tăng Ác* (có thể hiến tế đúc *Bách Quỷ Thực* nhận buff vĩnh viễn *Tàn Hồn Tăng Ác +15% KP*!), *#02750 Đèn Lồng Tị Vụ*, *#02929 Kẹp Tóc Bướm*, *#03200 Bật Lửa*, *#15988 Kính Râm*.
- **56 sự kiện (25 cốt truyện chính + 31 sự kiện ngẫu nhiên)** gắn kết trực tiếp với Kỳ Vật, nhánh Siêu Phàm, cờ vỏ bọc *Thợ Cơ Khí Giả* và **7 nhân vật đồng hành** (kích hoạt **6 Phúc Lợi Đồng Minh** ở +45 thiện cảm).
- **Giao diện Tactical CRT Cockpit:** Bầu không khí đổi theo *Huyết Nguyệt* / *Sương Mù* / *Vực Thẳm* / *Chân Trời Thần Vị*, canvas 2D parallax + xúc tu bóng tối + hào quang Thành Thần, Web Audio API, lưu tự động qua `localStorage` (tự động migrate save v1/v2 → v3).

## Phím tắt nhanh
| Phím | Chức năng |
| --- | --- |
| `Space` | Tạm dừng / Tiếp tục |
| `1` – `4` | Cắm Trại / Tiết Kiệm / Theo Đoàn / Tăng Tốc |
| `E` | Sưu tầm ven đường |
| `C` | Hút thuốc hồi tinh thần |
| `V` | Kỹ năng *Yên Ẩn* |
| `X` | Kỹ năng *Yên Trảm* |
| `G` | Kỹ năng tối thượng *Thần Vực* (DS7+) |
| `H` | Dùng thuốc men |
| `Esc` | Đóng cẩm nang |

## Chạy & kiểm thử trên máy tính
- Mở trực tiếp `index.html` (hoặc `start-game.bat`).
- Chạy server nội bộ: `node server.js` → http://localhost:3888
- Chạy kiểm thử tự động: `node tests/verify.js`
