# Chuỗi Lộ Trình: Đừng Tụt Lại! (序列公路：不要掉队！)

Game mô phỏng sinh tồn hậu tận thế trên trình duyệt, lấy cảm hứng từ tiểu thuyết **《序列公路：不要掉队！》** (*Sơn Hải Hô Khiếu*) — bám sát cốt truyện tới **Chương 1786**.

> **Chơi trực tuyến (GitHub Pages):** https://hajitran.github.io/sequence-highway-sim/

## Tính năng nổi bật
- **12 khu vực · 3.000 km:** Từ *Ngoại Ô Giang Thành* → *Thị Trấn Hạnh Hoa* → *Thôn Trường Thọ* → *Sa Mạc Phong Sa* → *Ốc Đảo Truyền Thuyết* → *Bách Quỷ Chi Lộ* → *Vân Trung & Rừng Thi Đầu Người* → *Khu Giam Thiên Thủ Giám Ngục* → *Thành Phố Cơ Giới* → *Phù Đô · Quỷ Dị Triều Tịch* → *Kho Dị Thường & Vô Hạn Quỷ Vực* → *Thập Bát Tầng Địa Ngục*.
- **Hai Thiết Luật sinh tồn:**
  - *Thiết Luật 1:* **Đừng tụt lại!** Nếu khoảng cách tụt lại chạm 100%, sương mù quỷ dị sẽ nuốt chửng bạn.
  - *Thiết Luật 2:* Tích trữ vật tư, nâng cấp *Xe Đạp Thồ Nhị Bát* → *Quái Vật Bán Tải Tối Thượng (#00785)* cùng 6 mô-đun nâng cấp.
- **Con Đường Siêu Phàm · Yên Chi Sứ Đồ (Chuỗi 1 → 6):** *Yên Đồ* → *Vụ Chướng Sư* → *Mê Vụ Chi Chủ · Huyết Đồng* → *Khủng Cụ Sứ Giả* → *Phá Hư Dị Giả* → *Phá Cục Giả*.
- **12 Kỳ Vật đánh số (Ch.1 → Ch.1786):** *#00001 Hắc Vô Thường*, *#00049 Hắc Tâm*, *#00213 Chấp Niệm 0213*, *#00777 Bách Quỷ Thực*, *#00785 Quái Vật Bán Tải*, *#01257 Radio Nghe Lén*, *#01956 Ngạ Quỷ Đạo*, *#01986 Tăng Ác*, *#02750 Đèn Lồng Tị Vụ*, *#02929 Kẹp Tóc Bướm*, *#03200 Bật Lửa*, *#15988 Kính Râm*.
- **45 sự kiện (18 cốt truyện chính + 27 sự kiện ngẫu nhiên)** & **7 nhân vật đồng hành**.
- **Giao diện Tactical CRT Cockpit:** Bầu không khí đổi theo *Huyết Nguyệt* / *Sương Mù* / *Vực Thẳm*, hiệu ứng canvas 2D parallax + xúc tu bóng tối, âm thanh Web Audio API, lưu tiến trình tự động qua `localStorage`.
- **100% tĩnh & offline-ready:** Không phụ thuộc thư viện hay server ngoài.

## Phím tắt nhanh
| Phím | Chức năng |
| --- | --- |
| `Space` | Tạm dừng / Tiếp tục |
| `1` – `4` | Cắm Trại / Tiết Kiệm / Theo Đoàn / Tăng Tốc |
| `E` | Sưu tầm ven đường |
| `C` | Hút thuốc hồi tinh thần |
| `V` | Kỹ năng *Yên Ẩn* |
| `X` | Kỹ năng *Yên Trảm* |
| `H` | Dùng thuốc men |
| `Esc` | Đóng cẩm nang |

## Chạy & kiểm thử trên máy tính
- Mở trực tiếp `index.html` (hoặc `start-game.bat`).
- Chạy server nội bộ: `node server.js` → http://localhost:3888
- Chạy kiểm thử tự động: `node tests/verify.js`
