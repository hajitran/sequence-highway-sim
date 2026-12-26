# Chuỗi Lộ Trình: Đừng Tụt Lại! (序列公路：不要掉队！)

Game mô phỏng sinh tồn hậu tận thế trên trình duyệt, lấy cảm hứng từ tiểu thuyết **《序列公路：不要掉队！》** (*Sơn Hải Hô Khiếu*) — bám sát cốt truyện tới **Chương 1787** và mở rộng theo đúng văn phong tác giả thẳng lên **Danh Sách 9 (Thành Thần) & bóng dáng Danh Sách 0**!

> **Chơi trực tuyến (GitHub Pages):** https://hajitran.github.io/sequence-highway-sim/

## Hai chế độ chơi
- **🎲 Random Con Đường:** Tự **đặt tên nhân vật** (hoặc bấm **🎲 Tên** gợi ý nhanh từ 12 tên; để trống sẽ tự đặt), sau đó quay ngẫu nhiên **46 Con Đường Siêu Phàm** theo đúng tỉ lệ nguyên tác (`Phổ Thông 46% · Hiếm 30% · Cực Hiếm 18% · Truyền Thuyết & Cấm Kỵ 6%`) **cùng 13 Đoàn Xe nguyên tác** (*Công Bằng, Quang Minh, Mục Dương Nhân, Hạnh Phúc Nhất Gia Nhân, Khô Lâu, Bạch Hùng, Rajdhani, Hí Ban Tận Thế, Hoạt Thi, Lang Quần, Dũng Giả, Cầu Hoạt · Thập Hoang Giả, Mạt Nhật Cuồng Tưởng Giả*). Hội thoại, sự kiện và kỹ năng tự động thích ứng theo tên nhân vật và con đường đã quay được.
- **🚬 Chơi Theo Trần Dã:** Khóa chính tuyến nguyên tác — nhân vật **Trần Dã**, con đường **Yên Chi Sứ Đồ** (`Yên Đồ → Vụ Chướng Sư` rồi rẽ 3 nhánh DS3: *Huyết Nguyệt Chi Chủ*, *Mê Vụ Chi Chủ*, *Yên Chi Sứ Đồ*), xuất phát cùng **Đoàn Xe Công Bằng** (`公平车队`).

## Tính năng nổi bật (v5.5)
- **Sửa lỗi vỡ khung ngang & khóa tĩnh toàn bộ icon/nút (v5.5):** Khắc phục lỗi cột phải giãn rộng (~2.500px) do `.zone-strip` đẩy CSS Grid `1fr` (`minmax(0, 1fr)` + `min-width: 0` + `overflow: hidden`); đồng thời loại bỏ hoàn toàn các hiệu ứng rung/nhảy/xê dịch (`translateY`, `translateX`, `scale`), cố định kích thước đồng hồ HUD, chấm báo tab (dạng overlay tuyệt đối), nút cooldown và icon bottom-nav trên mobile.
- **Phủ 100% nguyên tác (v5.4 — 173 sự kiện · 43/43 nhánh · 18/18 dải chương):** Bổ sung nốt 10 nhánh phụ còn lại (**3 cốt truyện chính + 7 ngẫu nhiên**: *Kiếm Tiên Thiên Kiếp & Từ Lệ Na 30 tuổi*, *Thư Phòng Bách Quỷ / Vạn Siêu Vợ Giả / Đại Thanh Tra*, *Hỏa Chủng & Thiết Bị 1.0*, *Hồ Ly Trộm Cừu*, *Dịch Giáp & Tiền Đồng Trầm Mặc*, *Sự Kiện Bánh Chẻo*, *Tinh Hồng Thú Liệp & Nghĩa Trang*, *Quỷ Cổ Dài & Bạo Loạn*, *Tam Sửu Xấu Xí Truyền Nhiễm*, *Bão Cực Đoan & Cồn Cát Trăng Khuyết*).
- **Phủ kín 1.787 chương nguyên tác (v5.3 — 163 sự kiện):** Dò lại toàn bộ 18 dải chương từ Ch.1 → Ch.1787, bổ sung thêm **28 sự kiện kinh điển còn thiếu** (**14 cốt truyện chính + 14 ngẫu nhiên**): *Thế Giới Băng Giá / Vu Kiến Sơn / Thiết Luật 4*, *Cầu Vụ Giang 3 phút*, *Oán Long*, *Vĩnh Dạ 3 điều cấm*, *5 Giây Bóng Tối*, *Thượng Hỗ biến mất*, *Trần Dã “chết” & DS4 Khủng Cụ*, *Tịch Thị 13 cột trụ đỏ*, *Thiên Không Đấu Thú Trường*, *Đa Nha Vương & Đại Chiến Độ Giang*, *Ký Túc Xá 444 & Mê Cung*, *Áo Đen – Kiệu Trắng – Hồng Trang*, *Hội Nghị Bãi Miễn Chử Triệt*, *Trời Bốc Cháy & Nữ Hỏa Thần* cùng *Tai Nghe Tai Mèo*, *Suối Nước Nóng*, *“Chia tay đi Giang Nhu”*, *Tử La Sát*, *Biển Đầu Người*, *Tuyển Phu Hội*, *Cổ Tỉnh Thôn*, *Tân Nương Áo Đỏ*, *Tọa Xa Quỷ*, *Hắc Tâm Ngục Tốt VLOG*, *Quỷ Anh Chiếu Tương Cơ*, *Pháo Quỷ Khóc*.
- **Chuẩn hóa bộ font tiếng Việt (v5.2):** Thay `Georgia / Songti SC / SimSun / Cascadia Code` bằng bộ font hệ thống hỗ trợ đầy đủ dấu tiếng Việt chạy offline 100% (`Segoe UI / Roboto`, `Cambria / Times New Roman`, `Consolas`), hết lỗi nhảy dấu và lệch nét trên cả Desktop lẫn Mobile.
- **Cân bằng nhịp độ sự kiện (v5.1):** Thêm thời gian nghỉ giữa các sự kiện (`storyCooldownHours`, `randomEventCooldown`, và khóa nhịp thực tế `realEventLockSec` ≥ 6–7 giây ở cả `1x / 2x / 4x`), giảm xác suất gặp sự kiện ngẫu nhiên mỗi giờ và làm mượt các đêm cắm trại yên bình — cốt truyện vượt mốc vẫn xếp hàng đầy đủ, không bao giờ bị bỏ sót hay nhảy liên tục.
- **Bản cập nhật lớn v5.0 — Biến thể Kỳ Vật, 135 sự kiện & Rà soát bug toàn diện:**
  - **22 Kỳ Vật & Biến Thể tiến hóa** (tất cả có hiệu ứng thực chiến, thứ hạng giảm dần chuẩn nguyên tác): Bổ sung 9 Kỳ Vật mới (*#00006 Tự Động Thụ Hóa Cơ*, *#00009 Vảy Không Kình*, *#00141 Huyết Lệ Tử Thần / Thâm Uyên Huyết Đồng*, *#00333 Diệt Sinh Đao*, *#00499 Thi Tán*, *#00520 Thiếu Nữ Ác Ma Thủ Hộ*, *#00288 Hỏa Long Kiếm*, *#01313 Vô Thanh Đích Tiêu Thất*, *#01888 Thực Tủy Lục Đồng*) và mở rộng biến thể tối thượng cho các Kỳ Vật cũ (*#00019 Vĩnh Dạ Hắc Tâm*, *#00103 Tần Số 103.0*, *#00399 Phệ Thần Trọng Pháo*, *#00444 U Minh Tứ Tượng Đăng*, *#00688 Minh Điệp Trấn Hồn*, *#04040 Kính Râm Phá Ảo*).
  - **135 sự kiện nguyên tác (56 cốt truyện + 79 ngẫu nhiên):** Thêm 12 tình tiết kinh điển còn thiếu (*Hồng Y Nữ Nhân — Cám Dỗ Của Tử Thần*, *Tử Thần Đối Quyết Cự Nhân Dị Hình*, *Hành Lang Phòng 8222 → 8723*, *Tử Yếu Tiền & #00006*, *Trưởng Lão Lòe Loẹt Nghị Hội Trầm Mặc*, *Anh Linh Thương Khung*, *Đàn Tế Chó Đen*, *Kho Súng Dị Thường*, *Súng Vô Thanh*, *Vòng Tay Đỏ*, *Tôn Thiến Thiến 1v3*, *Thi Tán giữa mưa bùa trắng*).
  - **Sửa 10 bug & khóa cứng (zero-softlock):** Sửa ngược hạng `#07125 → #07152` của *Hỏa Khí*, thêm lựa chọn thoát hiểm không điều kiện cho cả 11 sự kiện dễ kẹt, thêm `req.bolts` cho *Bạch Y Tiễn Đao Nữ*, giữ nguyên lương thực dư khi sửa xe, tính đủ `%` giảm giá rèn của đoàn xe, chặn sự kiện `nightOnly` khi sưu tầm ban ngày, chống lặp & ưu tiên sự kiện đúng khu vực, sửa hiển thị nhánh cho 45 con đường ngoài *Yên Chi Sứ Đồ*, nâng cấp `adaptTextForPathway()` thay cả *Vụ Chướng Sư / Phi Chú*, và nâng save schema lên **v5** (tự migrate **v1–v4 → v5**).
- **15 khu vực · 4.500 km · Lịch ngày thật 13/10/2030:** Đi từ `Ch.1–25` (*Ngoại Ô Giang Thành*) → *Thị Trấn Hạnh Hoa* → *Thôn Trường Thọ* → *Sa Mạc Phong Sa* → *Ốc Đảo Truyền Thuyết* → *Bách Quỷ Chi Lộ* → *Vân Trung & Rừng Thi Đầu Người* → *Khu Giam Thiên Thủ Giám Ngục* → *Thành Phố Cơ Giới* → *Phù Đô · Quỷ Dị Triều Tịch* → *Kho Dị Thường & Vô Hạn Quỷ Vực* → *Thập Bát Tầng Địa Ngục (Tầng 5 · Thị Trấn Hương Xuyên, Ch.1716–1787)* → *Thu & Đông Quỷ Thần Điện (DS7)* → *Trùng Động #00002 (DS8)* → *Thế Giới Chân Thật · Thần Vị Chi Môn (DS9)*.
- **46 Con Đường Siêu Phàm (DS1 → DS9 → DS0) & Từ Điển tìm kiếm:**
  - **Phổ Thông (46% · 10 con đường):** Thợ Cơ Khí, Vận Động Viên, Quyền Sư, Huyết Nhục Thái Thản, Thợ Săn, Kiến Trúc Gia, Thực Vật Gia, Người Chăn Nuôi, Thủ Hộ Giả, Thú Nhân.
  - **Hiếm (30% · 12 con đường):** Cổ Võ Giả, Ma Đao Nhân, Y Sư / Vu Y, Dược Tề Sư, Luyện Kim Thuật Sĩ, Dưỡng Trùng Nhân, Ca Cơ, Ma Thuật Sư, Nhiếp Ảnh Gia, Phù Văn Sư, Khế Ước Giả, Phật Đà.
  - **Cực Hiếm (18% · 19 con đường):** Lĩnh Lộ Giả, Cộng Sinh Giả, Ngữ Lục, Bách Hí, Ác Ma, Bái Thần Giả, Thiên Sư, Trận Pháp Sư, Nguyên Tố Thao Khống Giả, Linh Năng Giả, Đại Mộng, Dưỡng Thi Nhân, Trớ Chú Giả, Ma Nữ, Dị Tưởng Gia, Du Tiên, Thỉnh Thần, Ma Nhân, Đọa Lạc Giả.
  - **Truyền Thuyết & Cấm Kỵ (6% · 5 con đường):** Yên Chi Sứ Đồ (Trần Dã), Kiếm Tiên, Đao Thần, Huyết Nguyệt Chi Tử, Toàn Tri Chân Thần.
  - Mỗi con đường có đủ 9 bậc DS1→DS9, nội tại gameplay riêng và 3 kỹ năng riêng (`V`, `X`, `G`).
  - **Sơ đồ SVG tương tác:** Cây 3 nhánh (khi chơi *Yên Chi Sứ Đồ*), Tháp dọc DS1→DS9 (với 45 con đường còn lại), **4 Đường Thành Thần** song song và **Từ Điển 46 Con Đường** có ô tìm kiếm & lọc theo độ hiếm.
- **173 sự kiện nguyên tác (73 cốt truyện chính + 100 ngẫu nhiên):** Phủ **100% (43/43 nhánh & 18/18 dải trăm chương)** từ **Ch.1 → Ch.1787** (từ *Siêu Thị Cây Liễu Lớn*, *Vu Kiến Sơn*, *Huyết Đồng*, *Hồng Y Nữ Nhân*, *Cầu Vụ Giang 3 phút*, *Đại Xà Hóa Long*, *Oán Long*, *Cuộc Đua Xe Ốc Đảo*, *Tử Thần vs Cự Nhân*, *5 Giây Bóng Tối*, *Hồ Yêu Tinh*, *Kiếm Tiên Thiên Kiếp*, *Hồ Ly Trộm Cừu*, *Dịch Giáp*, *Bánh Chẻo*, *Phòng 8723*, *Thượng Hỗ biến mất*, *Tam Sửu*, *Trần Dã “chết” & DS4 Khủng Cụ*, *Thư Phòng Bách Quỷ*, *Thiên Không Đấu Thú Trường*, *Đa Nha Vương & Đại Chiến Độ Giang*, *Hỏa Chủng*, *Máy Bán Hàng #00006*, *Ký Túc Xá 444*, *Cồn Cát Trăng Khuyết*, *Hắc Y Bạch Kiệu Hồng Trang*, *Bãi Miễn Chử Triệt*, *Trời Bốc Cháy & Nữ Hỏa Thần* tới *“Tiêu Tiêu Lạc”*, *Đàm Phán Từ Uyển*, *Thị Trấn Hương Xuyên*, *Lạc Diệp Cự Nhân*, *Chiêm Lỗi trăm sói*, *Lão Phạm “nhân vật chính”* và *Danh Sách 0*), kèm lựa chọn thưởng theo con đường, Kỳ Vật và **7 nhân vật đồng hành** (kích hoạt **6 Phúc Lợi Đồng Minh** ở +45 thiện cảm).
- **22 Kỳ Vật & Biến Thể đánh số liên kết chặt với cốt truyện:** *#00001 Hắc Vô Thường*, *#00002 Mảnh Thần Cách*, *#00006 Tự Động Thụ Hóa Cơ*, *#00009 Vảy Không Kình*, *#00019 Vĩnh Dạ Hắc Tâm*, *#00088 Bách Quỷ Thực (Thí Thần Đao)*, *#00103 Tần Số 103.0*, *#00141 Tử Thần Ngưng Thị*, *#00199 Quái Vật Bán Tải*, *#00213 Chấp Niệm 0213*, *#00288 Xích Viêm Long Đao*, *#00333 Diệt Sinh Song Nhận*, *#00399 Phệ Thần Trọng Pháo*, *#00444 U Minh Tứ Tượng Đăng*, *#00499 Bách Phù Cửu U Tán*, *#00520 Thâm Uyên Ác Ma Chi Ước*, *#00688 Minh Điệp Trấn Hồn*, *#01313 Ám Dạ Tất Sát Thương*, *#01888 Huyết Nhục Vô Hạn Thương*, *#01986 Tăng Ác* (hiến tế đúc *Bách Quỷ Thực* nhận *Tàn Hồn Tăng Ác +15% KP*), *#03200 Bật Lửa*, *#04040 Kính Râm Phá Ảo*.
- **6 cấp phương tiện & 6 mô-đun nâng cấp:** Tiến hóa từ *Xe Đạp Thồ Nhị Bát* tới *Quái Vật Bán Tải Tối Thượng (#00785 → #00199)*, hỗ trợ giảm giá bằng Linh Kiện Xe và khoản vay Hệ Thống.
- **Nhịp độ sát mạch truyện:** Tốc độ **`1x / 2x / 4x`**, tự tua đêm yên bình (`⏩`), tự cắm trại thông minh cùng đoàn ban đêm và thời gian nâng cấp rút gọn.
- **Giao diện & Canvas "Quốc Lộ Sương Mù · Đèn Hậu Huyết Nguyệt" (v4.9):**
  - **Nhị nguyên thị giác bám sát truyện:** Tông nhựa đường ẩm/sắt gỉ/hổ phách đèn đường + đỏ đèn hậu Huyết Nguyệt cho thế giới tận thế, đối lập với màu **xanh ngọc lạnh Hệ Thống** dành riêng cho KP, nâng cấp xe, mô-đun & tín dụng vay. Phủ hạt phim (SVG noise) chạy offline 100%, bộ font hỗ trợ đầy đủ tiếng Việt (`Segoe UI / Roboto`, `Cambria / Times New Roman`, `Consolas` cho mã `#00001–#15988`).
  - **HUD Quốc lộ G-4500 & Đài FM 103.0 · #01257:** Biển hiệu cao tốc `G-4500`, thanh tiến trình mặt đường có vạch kẻ tim đường & đèn hậu dẫn đường, thanh lộ trình **15 khu vực vuốt ngang tự căn giữa**, thẻ sự kiện kiểu hồ sơ Quỷ Dị (sọc cảnh báo đỏ-đen khi gặp dị thường, phương án đánh số `01`–`04`).
  - **Canvas 2D nâng cấp:** Giá long môn biển báo cao tốc đổi tên khu vực bằng tiếng Trung, cọc phản quang mắt mèo, đèn hậu đỏ rực kéo vệt trong sương mù, 3 lớp sương cuộn sống động, tàn lửa Huyết Nguyệt, tàn thuốc cam của *Yên Chi Sứ Đồ*, hào quang màu theo từng con đường và bóng người khổng lồ hé mắt tại *Thị Trấn Hương Xuyên (Ch.1787)*.
  - **Tối ưu Desktop & Mobile:** Bản mobile có thanh chỉ số thu gọn, bottom navigation 5 tab, menu nhanh slide-up (`☰`), modal tiêu đề ghim (sticky header) có thanh kéo bottom-sheet, canvas 2D tự co giãn khi xoay ngang, render theo tab đang mở (dirty-tab), tự lưu khi ẩn app/đổi tab và tự động migrate save **v1 / v2 / v3 / v4 → v5**.

## Phím tắt nhanh
| Phím | Chức năng |
| --- | --- |
| `Space` | Tạm dừng / Tiếp tục |
| `[` / `]` | Giảm / Tăng tốc độ mô phỏng (`1x ↔ 2x ↔ 4x`) |
| `1` – `4` | Cắm Trại / Tiết Kiệm / Theo Đoàn / Tăng Tốc |
| `E` | Sưu tầm ven đường |
| `C` | Hút thuốc hồi tinh thần |
| `V` | Kỹ năng ẩn thân / phòng hộ của con đường (mặc định: *Yên Ẩn*) |
| `X` | Kỹ năng công phạt của con đường (mặc định: *Yên Trảm*) |
| `G` | Kỹ năng tối thượng *Thần Vực* (DS7+) |
| `H` | Dùng thuốc men |
| `1` – `4` *(trong sự kiện)* | Chọn nhanh phương án `01` – `04` |
| `Enter` / `Space` *(kết quả)* | Đóng bảng kết quả sự kiện |
| `Esc` | Đóng modal đang mở (Từ Điển → Cẩm Nang → Menu nhanh) |

## Chạy & kiểm thử trên máy tính
- Mở trực tiếp `index.html` (hoặc `start-game.bat`) — chạy offline 100%, không cần CDN.
- Chạy server nội bộ: `node server.js` → http://localhost:3888
- Chạy kiểm thử tự động: `node tests/verify.js`
