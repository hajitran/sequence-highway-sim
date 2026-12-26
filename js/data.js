(function (root) {
  'use strict';

  const GOAL_KM = 3000;

  const ZONES = [
    {
      id: 'jiangcheng_outskirts',
      name: 'Ngoại Ô Giang Thành',
      cn: '江城外郊',
      startKm: 0,
      endKm: 150,
      convoyPace: 12,
      anomalyRate: 0.04,
      sandstormChance: 0.0,
      mistChance: 0.14,
      desc: 'Đoàn xe vừa thoát khỏi Giang Thành. Sóng radio cuối cùng vang lên cảnh báo về Thượng Hỗ.'
    },
    {
      id: 'xinghua_town',
      name: 'Thị Trấn Hạnh Hoa',
      cn: '杏花镇',
      startKm: 150,
      endKm: 320,
      convoyPace: 16,
      anomalyRate: 0.06,
      sandstormChance: 0.0,
      mistChance: 0.2,
      desc: 'Thị trấn hoang vắng với bảng hiệu đen chữ trắng. Ban ngày ánh nắng còn giữ được chút an toàn.'
    },
    {
      id: 'changshou_mist',
      name: 'Thôn Trường Thọ & Sương Mù',
      cn: '长寿村 · 迷雾公路',
      startKm: 320,
      endKm: 550,
      convoyPace: 22,
      anomalyRate: 0.08,
      sandstormChance: 0.04,
      mistChance: 0.34,
      desc: 'Ngôi làng không có người sống. Khôi lỗi lưng gù và sương mù dày đặc nuốt chửng kẻ chậm chân.'
    },
    {
      id: 'wind_desert',
      name: 'Sa Mạc Phong Sa',
      cn: '风沙荒漠',
      startKm: 550,
      endKm: 820,
      convoyPace: 28,
      anomalyRate: 0.09,
      sandstormChance: 0.38,
      mistChance: 0.12,
      desc: 'Bão cát mù trời, Bọ Cạp Mặt Người rình rập dưới cát đỏ. Những đoàn xe khác bắt đầu xuất hiện.'
    },
    {
      id: 'legend_oasis',
      name: 'Ốc Đảo Truyền Thuyết',
      cn: '传说绿洲',
      startKm: 820,
      endKm: 1120,
      convoyPace: 34,
      anomalyRate: 0.1,
      sandstormChance: 0.22,
      mistChance: 0.2,
      desc: 'Thành phố ốc đảo được che chở bởi kết giới Lĩnh Lộ Giả — nhưng còi báo động phòng không sớm vang lên.'
    },
    {
      id: 'baiguishi_road',
      name: 'Bách Quỷ Chi Lộ',
      cn: '百鬼喰之路',
      startKm: 1120,
      endKm: 1420,
      convoyPace: 40,
      anomalyRate: 0.11,
      sandstormChance: 0.12,
      mistChance: 0.3,
      desc: 'Tăng Ác vỡ nát, Bách Quỷ Thực ra đời. Quỷ dị trung và cao cấp tràn ngập hai bên quốc lộ.'
    },
    {
      id: 'cloud_corpse_forest',
      name: 'Vân Trung & Rừng Thi Đầu Người',
      cn: '云中 · 人头尸林',
      startKm: 1420,
      endKm: 1720,
      convoyPace: 46,
      anomalyRate: 0.12,
      sandstormChance: 0.08,
      mistChance: 0.38,
      desc: 'Bí văn Vân Trung và khu rừng đầu người treo lủng lẳng. Bù Nhìn Hát Ca lững thững giữa đêm.'
    },
    {
      id: 'prison_district',
      name: 'Khu Giam Thiên Thủ Giám Ngục',
      cn: '千手监狱长监区',
      startKm: 1720,
      endKm: 2020,
      convoyPace: 52,
      anomalyRate: 0.13,
      sandstormChance: 0.05,
      mistChance: 0.32,
      desc: 'Khu giam quỷ dị do Thiên Thủ Giám Ngục Trưởng thống trị. Nơi ẩn giấu dấu vết Kỳ Vật #00006.'
    },
    {
      id: 'mechanical_city',
      name: 'Thành Phố Cơ Giới',
      cn: '机械之城',
      startKm: 2020,
      endKm: 2320,
      convoyPace: 58,
      anomalyRate: 0.12,
      sandstormChance: 0.05,
      mistChance: 0.25,
      desc: 'Pháo đài sắt thép nơi Viện Nghiên Cứu giam giữ Hắc Vô Thường (#00001) và Nghị Hội Trầm Mặc ẩn mình.'
    },
    {
      id: 'fudu_tide',
      name: 'Phù Đô · Quỷ Dị Triều Tịch',
      cn: '浮都 · 诡异潮汐',
      startKm: 2320,
      endKm: 2600,
      convoyPace: 64,
      anomalyRate: 0.14,
      sandstormChance: 0.06,
      mistChance: 0.36,
      desc: 'Quỷ Dị Triều Tịch ập xuống nhân gian! Quỷ Vệ của Hạ Chi và Đông Chi Quỷ Thần cùng Người Ếch xuất hiện.'
    },
    {
      id: 'infinite_domain',
      name: 'Kho Dị Thường & Vô Hạn Quỷ Vực',
      cn: '编号002 · 无限诡域',
      startKm: 2600,
      endKm: 2820,
      convoyPace: 70,
      anomalyRate: 0.15,
      sandstormChance: 0.04,
      mistChance: 0.42,
      desc: 'Nơi cất giữ Chấp Niệm 0213, súng Ngạ Quỷ Đạo (#01956) và bí mật về #00002 Trùng Động Quỷ Dị & Thần Cách.'
    },
    {
      id: 'eighteen_hell',
      name: 'Thập Bát Tầng Địa Ngục',
      cn: '十八层地狱 · 真实世界',
      startKm: 2820,
      endKm: 3000,
      convoyPace: 74,
      anomalyRate: 0.16,
      sandstormChance: 0.0,
      mistChance: 0.45,
      desc: 'Đếm ngược đỏ rực! Xuyên qua tầng 13 → 12 → 11 → Tầng 5, đối mặt Đông Chi Quỷ Thần và khai chiến Thế Giới Chân Thật!'
    }
  ];

  const VEHICLES = [
    {
      tier: 0,
      name: 'Xe Đạp Thồ Nhị Bát',
      cn: '二八大杠',
      kpCost: 0,
      hours: 0,
      maxPartsDiscount: 0,
      speed: 14,
      cargo: 30,
      staminaCost: 2.4,
      powerCost: 0,
      defense: 0,
      mistImmune: false,
      grantOddity: null,
      promotePickupRank: null,
      desc: 'Chiếc xe đạp gỉ sét duy nhất còn lại trong nhà xe. Không tốn xăng, nhưng rất khó bám đoàn khi tăng tốc.'
    },
    {
      tier: 1,
      name: 'Xe Ba Gác Địa Hình Trợ Lực',
      cn: '省力越野三轮车',
      kpCost: 300,
      hours: 5,
      maxPartsDiscount: 0,
      speed: 21,
      cargo: 75,
      staminaCost: 1.1,
      powerCost: 0,
      defense: 1,
      mistImmune: false,
      grantOddity: null,
      promotePickupRank: null,
      desc: 'Ba bánh lốp địa hình rộng, thùng chở hàng lớn và bộ truyền động trợ lực siêu nhẹ.'
    },
    {
      tier: 2,
      name: 'Xe Ba Gác Điện Có Mui',
      cn: '棚装电动三轮车',
      kpCost: 1200,
      hours: 12,
      maxPartsDiscount: 3,
      speed: 33,
      cargo: 140,
      staminaCost: 0.3,
      powerCost: 1.5,
      defense: 3,
      mistImmune: false,
      grantOddity: null,
      promotePickupRank: null,
      desc: 'Có mái che nắng sương, đèn pha mạnh và mô-tơ điện lai cơ. Dùng Linh Kiện giảm tới 35% KP.'
    },
    {
      tier: 3,
      name: 'Bán Tải Tận Thế',
      cn: '末日皮卡 · 奇物2899',
      kpCost: 3200,
      hours: 18,
      maxPartsDiscount: 5,
      speed: 48,
      cargo: 250,
      staminaCost: 0.1,
      powerCost: 2.4,
      defense: 6,
      mistImmune: false,
      grantOddity: 'pickup',
      promotePickupRank: 0,
      desc: 'Lột xác thành chiến xa bán tải bọc thép, thức tỉnh linh tính Kỳ Vật #02899!'
    },
    {
      tier: 4,
      name: 'Quái Vật Bán Tải',
      cn: '怪物皮卡 · 编号0899',
      kpCost: 6800,
      hours: 28,
      maxPartsDiscount: 7,
      speed: 66,
      cargo: 400,
      staminaCost: 0,
      powerCost: 3.1,
      defense: 12,
      mistImmune: false,
      grantOddity: 'pickup',
      promotePickupRank: 1,
      desc: 'Quái vật bán tải sống động mọc xúc tu bóng tối! Thăng hạng Kỳ Vật lên #00899.'
    },
    {
      tier: 5,
      name: 'Quái Vật Bán Tải Tối Thượng',
      cn: '怪物皮卡 · 编号0785 神之触手',
      kpCost: 13500,
      hours: 40,
      maxPartsDiscount: 10,
      speed: 86,
      cargo: 600,
      staminaCost: 0,
      powerCost: 3.6,
      defense: 20,
      mistImmune: true,
      grantOddity: 'pickup',
      promotePickupRank: 4,
      desc: 'Đỉnh cao tiến hóa chương 1786: #00785 Thần Chi Xúc Tu! Miễn nhiễm sương mù quỷ dị bình thường.'
    }
  ];

  const MODULES = [
    {
      id: 'blanket',
      name: 'Chăn Giữ Nhiệt / Ma Thảm',
      cn: '毛毯 → 魔毯',
      icon: '🛏️',
      levels: [
        { name: 'Chăn Cũ Biệt Thự', kp: 0, hours: 0, parts: 0, effect: 'Chưa nâng cấp.' },
        { name: 'Chăn Hằng Nhiệt', kp: 150, hours: 3, parts: 0, effect: 'Giảm 35% mất Tinh Thần ban đêm.' },
        { name: 'Chăn Dệt Tị Hàn', kp: 550, hours: 6, parts: 1, effect: 'Giảm 60% mất Tinh Thần đêm, hồi thêm Sinh Lực khi cắm trại.' },
        { name: 'Ma Thảm Chống Quỷ', kp: 1500, hours: 10, parts: 2, effect: 'Giảm 85% áp lực đêm và chặn 1 phần ô nhiễm Huyết Nguyệt.' }
      ]
    },
    {
      id: 'canopy',
      name: 'Mái Che / Giáp Kết Giới',
      cn: '遮阳帘 → 结界装甲',
      icon: '🛡️',
      levels: [
        { name: 'Bạt Che Nắng Rách', kp: 0, hours: 0, parts: 0, effect: 'Chưa nâng cấp.' },
        { name: 'Mui Bạt Cách Âm', kp: 250, hours: 4, parts: 1, effect: 'Giảm 25% sát thương Bão Cát & Sương Mù.' },
        { name: 'Mái Vòm Cách Quỷ', kp: 850, hours: 8, parts: 2, effect: 'Giảm 50% sát thương thời tiết & Huyết Nguyệt.' },
        { name: 'Giáp Kết Giới', kp: 2400, hours: 14, parts: 3, effect: 'Giảm 75% sát thương Quỷ Dị môi trường, +4 Phòng Thủ.' }
      ]
    },
    {
      id: 'solar',
      name: 'Hệ Thống Điện Mặt Trời',
      cn: '太阳能电力系统',
      icon: '⚡',
      levels: [
        { name: 'Chưa Có Pin', kp: 0, hours: 0, parts: 0, effect: 'Chưa tự nạp điện.' },
        { name: 'Pin Mặt Trời Cũ', kp: 320, hours: 5, parts: 1, effect: 'Tự hồi +2.8 Điện/giờ ban ngày.' },
        { name: 'Dàn Pin Năng Lượng', kp: 1050, hours: 9, parts: 2, effect: 'Tự hồi +5.8 Điện/giờ ban ngày, +1.5 ban đêm.' },
        { name: 'Mạng Điện Vĩnh Trú', kp: 2600, hours: 14, parts: 3, effect: 'Tự hồi +10.0 Điện/giờ ngày & +4.0 đêm, tăng giới hạn Điện.' }
      ]
    },
    {
      id: 'ecofarm',
      name: 'Lọc Nước & Nông Trại Mini',
      cn: '自动净水 → 生态农场',
      icon: '🌱',
      levels: [
        { name: 'Bếp Cắm Trại & Nồi Cũ', kp: 0, hours: 0, parts: 0, effect: 'Chỉ nấu ăn thủ công.' },
        { name: 'Máy Lọc Nước Tự Động', kp: 450, hours: 6, parts: 1, effect: 'Tự tạo +6 Nước Sạch mỗi sáng.' },
        { name: 'Khoang Thủy Canh Mini', kp: 1300, hours: 10, parts: 2, effect: 'Tự tạo +11 Nước & +9 Lương Thực mỗi sáng.' },
        { name: 'Nông Trại Sinh Thái Mini', kp: 3100, hours: 16, parts: 3, effect: 'Tự tạo +18 Nước & +16 Lương Thực mỗi sáng, +5 Tinh Thần.' }
      ]
    },
    {
      id: 'weapon',
      name: 'Vũ Khí Phòng Thân / Hỏa Khí',
      cn: '手弩 → 奇物7125',
      icon: '🏹',
      levels: [
        { name: 'Nỏ Tay Thường', kp: 0, hours: 0, parts: 0, effect: 'Chỉ có tác dụng với người thường.' },
        { name: 'Nỏ Lực Cải Tiến', kp: 380, hours: 4, parts: 1, effect: '+35% hiệu quả chiến đấu với kẻ cướp, tiết kiệm nỏ tiễn.' },
        { name: 'Nỏ Lực Xuyên Giáp', kp: 1100, hours: 8, parts: 2, effect: '+75% chiến đấu, bắt đầu gây khựng nhẹ cho Quỷ Dị yếu.' },
        { name: 'Hỏa Khí Kỳ Vật #07125', kp: 2900, hours: 14, parts: 3, effect: 'Thức tỉnh Kỳ Vật #07125! Đả thương trực tiếp Quỷ Dị và kiếm nhiều KP.' }
      ]
    },
    {
      id: 'toolkit',
      name: 'Bộ Đồ Nghề Thợ Cơ Khí',
      cn: '维修工具 → 机械工坊',
      icon: '🔧',
      levels: [
        { name: 'Cờ Lê Rỉ Sét', kp: 0, hours: 0, parts: 0, effect: 'Sửa chữa cơ bản.' },
        { name: 'Bộ Đồ Nghề Cơ Khí', kp: 260, hours: 4, parts: 1, effect: 'Giảm 8% KP nâng cấp, +100% thưởng giả làm Thợ Cơ Khí.' },
        { name: 'Hòm Đồ Chế Tác', kp: 900, hours: 8, parts: 2, effect: 'Giảm 16% KP nâng cấp, tăng mạnh Linh Kiện khi sưu tầm.' },
        { name: 'Xưởng Chế Tác Di Động', kp: 2200, hours: 12, parts: 3, effect: 'Giảm 24% KP nâng cấp, mở khóa kiếm Vật Liệu Quỷ Dị hiếm.' }
      ]
    }
  ];

  // Con Đường Siêu Phàm · Yên Chi Sứ Đồ (Chuỗi 1 -> Chuỗi 6 Phá Cục Giả)
  const SEQUENCE_TIERS = [
    {
      lv: 0,
      name: 'Chưa Thức Tỉnh (Người Thường)',
      cn: '未觉醒',
      kpCost: 0,
      cigCost: 0,
      anomalyBonus: 0,
      kpBonus: 0,
      skill: 'Hút Thuốc (1 điếu): Bình ổn tinh thần (+12 Tinh Thần, +4 Thể Lực).',
      desc: 'Chỉ dựa vào Hệ Thống Nâng Cấp và vỏ bọc "Chuỗi Thợ Cơ Khí Giả".'
    },
    {
      lv: 1,
      name: 'Chuỗi 1: Yên Đồ',
      cn: '超凡途径 · 烟徒',
      kpCost: 450,
      cigCost: 5,
      anomalyBonus: 0.16,
      kpBonus: 0.12,
      skill: 'Mở khóa Yên Ẩn (2 điếu): Yên Khí Mê Vụ & Yên Khí Mô Phỏng che giấu sinh khí 8h.',
      desc: 'Con Đường Siêu Phàm · Yên Chi Sứ Đồ. Tác dụng phụ: thị lực mắt trái suy yếu dần.'
    },
    {
      lv: 2,
      name: 'Chuỗi 2: Vụ Chướng Sư',
      cn: '超凡途径 · 雾障师',
      kpCost: 1100,
      cigCost: 8,
      anomalyBonus: 0.3,
      kpBonus: 0.22,
      skill: 'Bị động: Tuyệt Đối Tức Bế, Yên Khí Phân Thân & Tam Nhật Nhất Khí · Quy Yên.',
      desc: 'Một hơi khói bao phủ trăm mét! Khả năng ẩn nấp và sinh tồn tăng vọt.'
    },
    {
      lv: 3,
      name: 'Chuỗi 3: Mê Vụ Chi Chủ · Huyết Đồng',
      cn: '分支序列 · 迷雾之主',
      kpCost: 2400,
      cigCost: 12,
      anomalyBonus: 0.45,
      kpBonus: 0.36,
      skill: 'Mở khóa Yên Trảm (3 điếu): Kết hợp Thâm Uyên Huyết Đồng chém tan Quỷ Dị, thu KP lớn!',
      desc: 'Đứng trước ba nhánh Chuỗi 3, bạn chọn Mê Vụ Chi Chủ kết hợp nhãn lực Thâm Uyên.'
    },
    {
      lv: 4,
      name: 'Chuỗi 4: Khủng Cụ Sứ Giả',
      cn: '序列四 · 恐惧之力',
      kpCost: 4800,
      cigCost: 16,
      anomalyBonus: 0.62,
      kpBonus: 0.52,
      skill: 'Bị động: Sức mạnh Khủng Cụ áp chế Quỷ Dị trung-cao cấp, kháng ô nhiễm +40%.',
      desc: 'Biến nỗi sợ của kẻ thù thành vũ khí. Danh hiệu "Hắc Tâm Trần" vang danh khắp Ốc Đảo.'
    },
    {
      lv: 5,
      name: 'Chuỗi 5: Phá Hư Dị Giả',
      cn: '序列五 · 破局前夜',
      kpCost: 9000,
      cigCost: 22,
      anomalyBonus: 0.8,
      kpBonus: 0.72,
      skill: 'Bị động: Đủ sức đối đầu Thiên Thủ Giám Ngục Trưởng & Quỷ Vệ của Quỷ Thần!',
      desc: 'Cường giả đứng đầu chiến tuyến nhân loại, chuẩn bị chạm ngưỡng Phá Cục Giả.'
    },
    {
      lv: 6,
      name: 'Chuỗi 6: Phá Cục Giả',
      cn: '序列六 · 破局者',
      kpCost: 16000,
      cigCost: 30,
      anomalyBonus: 1.0,
      kpBonus: 0.95,
      skill: 'Tối thượng (Ch.1786): Phá giải gia tốc thời gian của Đông Chi Quỷ Thần & cường hóa cực đại Yên Trảm!',
      desc: 'Cảnh giới tối thượng tính tới chương 1786! Đối đầu trực diện Thập Bát Tầng Địa Ngục.'
    }
  ];

  // 12 Canonical Numbered Oddities (sorted by rankVal when owned!)
  const ODDITIES = [
    {
      id: 'blackwuchang',
      name: 'Hắc Vô Thường (Phong Ấn)',
      cn: '黑无常 · 编号001',
      icon: '⛓️',
      forgeable: false,
      ranks: [
        { num: '#00001', rankVal: 1, label: 'Hắc Vô Thường (Phong Ấn)', kp: 0, mat: 0, kpBonus: 0.6, quote: '"Xiềng xích câu hồn rung chuyển... cả Quỷ Thần cũng phải kiêng kỵ!"' }
      ],
      effect: 'Át chủ bài Top #001 (Ch.1556)! +60% KP, chặn 1 đòn chí mạng & khắc chế Người Ếch / Quỷ Vệ.'
    },
    {
      id: 'blackheart',
      name: 'Hắc Tâm',
      cn: '黑心 · 编号049',
      icon: '🖤',
      forgeable: false,
      ranks: [
        { num: '#00049', rankVal: 49, label: 'Hắc Tâm', kp: 0, mat: 0, kpBonus: 0.45, quote: '"Trái tim đen kịt không biết sợ hãi là gì..."' }
      ],
      effect: 'Kỳ Vật Top 50 (Ch.1600+)! +45% Điểm Sát Lục và giảm 35% mất Tinh Thần do ô nhiễm.'
    },
    {
      id: 'obsession',
      name: 'Chấp Niệm 0213',
      cn: '执念0213',
      icon: '🧪',
      forgeable: false,
      ranks: [
        { num: '#00213', rankVal: 213, label: 'Chấp Niệm 0213', kp: 0, mat: 0, kpBonus: 0.25, quote: '"Thứ giúp nhân loại chạm tới Chuỗi Sáu...!"' },
        { num: '#00213+', rankVal: 210, label: 'Chấp Niệm 0213 (Thăng Hoa)', kp: 3600, mat: 3, kpBonus: 0.4, quote: '"Dị thường đã thuần hóa — con đường Phá Cục mở rộng!"' }
      ],
      effect: 'Dược tề dị thường then chốt (Ch.1712)! Giảm 35% KP đột phá Chuỗi 5–6 & +25~40% KP.'
    },
    {
      id: 'baiguishi',
      name: 'Bách Quỷ Thực',
      cn: '百鬼喰',
      icon: '🗡️',
      forgeable: true,
      ranks: [
        { num: '#04223', rankVal: 4223, label: 'Bách Quỷ Thực (Sơ Sinh)', kp: 1200, mat: 2, kpBonus: 0.25, quote: '"Mở hàm răng sắt... ta muốn nuốt quỷ dị!"' },
        { num: '#00932', rankVal: 932, label: 'Bách Quỷ Thực (Bách Quỷ Tù Lao)', kp: 2800, mat: 3, kpBonus: 0.4, quote: '"Đã tiến vào Top 1000! Chém đâu nuốt đó!"' },
        { num: '#00777', rankVal: 777, label: 'Bách Quỷ Thực (Nuốt Hắc Vô Thường)', kp: 5200, mat: 5, kpBonus: 0.55, quote: '"Bánh xe vận mệnh đã xoay... đao hạng #00777 thức tỉnh!"' }
      ],
      effect: 'Bảo đao tối thượng (Ch.595–1562)! Hiến tế quỷ dị tăng cấp cực nhanh và cày KP bùng nổ.'
    },
    {
      id: 'pickup',
      name: 'Bán Tải Tận Thế / Quái Vật',
      cn: '末日皮卡 → 怪物皮卡',
      icon: '🛻',
      forgeable: false,
      ranks: [
        { num: '#02899', rankVal: 2899, label: 'Bán Tải Tận Thế', kp: 0, mat: 0, kpBonus: 0, quote: '"Động cơ gầm vang, màn sương phải dạt ra hai bên."' },
        { num: '#00899', rankVal: 899, label: 'Quái Vật Bán Tải', kp: 2200, mat: 2, kpBonus: 0.1, quote: '"Xúc tu bóng tối bắt đầu trườn ra từ khe điều hòa..."' },
        { num: '#00852', rankVal: 852, label: 'Quái Vật (Kỳ Vật Chi Tâm)', kp: 3200, mat: 3, kpBonus: 0.18, quote: '"Tăng thêm 48 thứ hạng! Đừng hòng chạm vào xe ta!"' },
        { num: '#00800', rankVal: 800, label: 'Quái Vật (Học Tập Hắc Động)', kp: 4500, mat: 4, kpBonus: 0.25, quote: '"Bắt chước cả Hắc Động của Giám Ngục Trưởng!"' },
        { num: '#00785', rankVal: 785, label: 'Quái Vật (Thần Chi Xúc Tu)', kp: 6000, mat: 5, kpBonus: 0.35, quote: '"Thứ hạng #00785 — không còn là xe nữa, là Quái Vật!"' }
      ],
      effect: 'Mở khóa khi xe đạt Cấp 3; tự thăng hạng ở Cấp 4–5! Giảm tụt lại & tăng phòng thủ.'
    },
    {
      id: 'radio',
      name: 'Radio Nghe Lén',
      cn: '偷听收音机',
      icon: '📻',
      forgeable: false,
      ranks: [
        { num: '#01257', rankVal: 1257, label: 'Radio Nghe Lén', kp: 0, mat: 0, kpBonus: 0, quote: '"Zzz... ai đó ở xe phía trước đang giấu thuốc lá..."' },
        { num: '#00988', rankVal: 988, label: 'Radio Bắt Sóng Linh Giới', kp: 1800, mat: 2, kpBonus: 0.12, quote: '"Cảnh báo: phía trước 3km có thứ đang nhại giọng người chết."' }
      ],
      effect: 'Lộ rõ manh mối quy tắc Quỷ Dị & âm mưu trong đoàn xe.'
    },
    {
      id: 'crossbow',
      name: 'Hỏa Khí Săn Quỷ / Ngạ Quỷ Đạo',
      cn: '枪械类 → 饿鬼道',
      icon: '🔫',
      forgeable: false,
      ranks: [
        { num: '#07125', rankVal: 7125, label: 'Hỏa Khí Săn Quỷ', kp: 0, mat: 0, kpBonus: 0.15, quote: '"Mỗi viên đạn là một tiếng sấm xua tan bóng tối."' },
        { num: '#07152', rankVal: 7152, label: 'Chí Mệnh Chi Thư', kp: 1600, mat: 2, kpBonus: 0.25, quote: '"Ngắm chuẩn tử huyệt, một phát đoạt mệnh."' },
        { num: '#01956', rankVal: 1956, label: 'Súng Ngạ Quỷ Đạo', kp: 3800, mat: 3, kpBonus: 0.42, quote: '"Đói... đói quá! Cho ta nuốt sạch vạn vật!"' }
      ],
      effect: 'Mở khóa ở Vũ Khí Lv3 hoặc Kho Dị Thường! Phá giáp Quỷ Dị cấp cao.'
    },
    {
      id: 'cleaver',
      name: 'Huyết Oán Sài Đao / Tăng Ác',
      cn: '血怨柴刀 → 憎恶',
      icon: '🔪',
      forgeable: true,
      ranks: [
        { num: '#04879', rankVal: 4879, label: 'Huyết Oán Sài Đao', kp: 500, mat: 1, kpBonus: 0.18, quote: '"Chém đi... ta ngửi thấy mùi máu bẩn thỉu."' },
        { num: '#02001', rankVal: 2001, label: 'Tăng Ác (Sơ Sinh)', kp: 1200, mat: 2, kpBonus: 0.28, quote: '"Hạng 2001? Quá thấp! Cho ta ăn thêm đi!"' },
        { num: '#02000', rankVal: 2000, label: 'Tăng Ác (Tàng Phong)', kp: 1800, mat: 2, kpBonus: 0.34, quote: '"Kính thưa chủ nhân, #2000 chưa phải điểm cuối đâu!"' },
        { num: '#01997', rankVal: 1997, label: 'Tăng Ác (Vĩnh Chú)', kp: 2600, mat: 3, kpBonus: 0.4, quote: '"Vĩnh Chú khai mở — thứ hạng tiến vào Top 2000!"' },
        { num: '#01986', rankVal: 1986, label: 'Tăng Ác (Đỉnh Phong)', kp: 3400, mat: 3, kpBonus: 0.48, quote: '"Từ một con dao phay rỉ sét tới huyền thoại #1986!"' }
      ],
      effect: 'Đao đồng hành giai đoạn đầu-giữa, tính cách như Husky nhưng cực kỳ trung thành.'
    },
    {
      id: 'lantern',
      name: 'Đèn Lồng Tị Vụ',
      cn: '避雾灯笼',
      icon: '🏮',
      forgeable: true,
      ranks: [
        { num: '#06512', rankVal: 6512, label: 'Đèn Lồng Tị Vụ', kp: 450, mat: 1, kpBonus: 0, quote: '"Ánh đèn vàng nhạt đẩy lùi hơi lạnh sau lưng."' },
        { num: '#02750', rankVal: 2750, label: 'Đèn Lồng Dẫn Hồn', kp: 1900, mat: 2, kpBonus: 0.12, quote: '"Không có cái bóng nào dám lại gần trong bán kính ba mét."' }
      ],
      effect: 'Giảm 45% sát thương & mất Tinh Thần do Sương Mù và đêm Huyết Nguyệt.'
    },
    {
      id: 'butterfly',
      name: 'Kẹp Tóc Bướm Người Chết',
      cn: '死者的蝴蝶发卡',
      icon: '🦋',
      forgeable: true,
      ranks: [
        { num: '#02929', rankVal: 2929, label: 'Kẹp Tóc Bướm Người Chết', kp: 900, mat: 1, kpBonus: 0.08, quote: '"Cánh bướm xanh rung nhẹ, che chở tâm trí khỏi lời nguyền."' }
      ],
      effect: 'Giảm 25% mất Tinh Thần ban đêm/nguyền rủa & hồi thêm +1 HP/giờ khi cắm trại.'
    },
    {
      id: 'lighter',
      name: 'Bật Lửa Não Yêu Đương',
      cn: '恋爱脑打火机',
      icon: '🔥',
      forgeable: true,
      ranks: [
        { num: '#05172', rankVal: 5172, label: 'Bật Lửa Não Yêu Đương', kp: 400, mat: 1, kpBonus: 0.05, quote: '"Tách... Ngọn lửa hồng nhỏ giúp hơi khói thêm bền bỉ."' },
        { num: '#03200', rankVal: 3200, label: 'Tâm Hỏa Mê Tình', kp: 1500, mat: 2, kpBonus: 0.14, quote: '"Châm một điếu thuốc, cả bóng tối cũng phải dịu lại."' }
      ],
      effect: 'Cường hóa kỹ năng Thuốc Lá / Yên Ẩn / Yên Trảm (+5 Tinh Thần & +2h hiệu lực).'
    },
    {
      id: 'sunglasses',
      name: 'Kính Râm Chống Gió Ưa Sạch Sẽ',
      cn: '有洁癖的防风墨镜',
      icon: '🕶️',
      forgeable: true,
      ranks: [
        { num: '#15988', rankVal: 15988, label: 'Kính Râm Chống Gió', kp: 320, mat: 1, kpBonus: 0, quote: '"Hạt bụi nào dám bám lên mắt kính đều bị quét sạch!"' }
      ],
      effect: 'Miễn giảm 35% sát thương Bão Cát & lọc bớt ánh đỏ của Huyết Nguyệt.'
    }
  ];

  const CONVOY_NPCS = [
    {
      id: 'chuche',
      name: 'Đội Trưởng Chử Triệt',
      role: 'Lĩnh Lộ Giả (Chuỗi 1 → 4+)',
      cn: '褚澈',
      avatar: '🧭',
      initialAffinity: 30,
      desc: 'Lãnh đạo đoàn xe ngoài mặt chính nghĩa nhưng tính toán cực sâu. Sở hữu Bật Lửa #05172 và xe nghe trộm.'
    },
    {
      id: 'nana',
      name: 'Từ Lệ Na (Na Na)',
      role: 'Kiếm Tiên (Chuỗi 2 → Chuỗi 5 Lôi Âm Cảnh)',
      cn: '徐丽娜 / 娜娜',
      avatar: '⚔️',
      initialAffinity: 25,
      desc: 'Chiến lực kiếm đạo hàng đầu đoàn xe. Ít nói, trọng thực lực, vạn kiếm quy tông xé toạc bóng tối.'
    },
    {
      id: 'tieshi',
      name: 'Thiết Sư / Cuồng Sư',
      role: 'Cự Hán 2m Tiên Phong',
      cn: '铁狮',
      avatar: '🦁',
      initialAffinity: 20,
      desc: 'Thân hình khổng lồ dám liều mạng vây công Thiên Thủ Giám Ngục Trưởng.'
    },
    {
      id: 'pinkgirl',
      name: 'Thiếu Nữ Tóc Hồng',
      role: 'Ân Oán Rõ Ràng · Dị Giả Độc Hành',
      cn: '粉毛少女',
      avatar: '🌸',
      initialAffinity: 15,
      desc: 'Đồng minh đáng tin từ Sa Mạc Phong Sa đến tận chiến trường Thành Phố Cơ Giới.'
    },
    {
      id: 'qiangzi',
      name: 'Cường Tử & Giai Giai',
      role: 'Kẻ Cơ Hội Trong Đoàn',
      cn: '强子 & 佳佳',
      avatar: '🕶️',
      initialAffinity: -15,
      desc: 'Đôi nam nữ tham lam từng chèn cửa cướp xe ba gác của bạn ở Hạnh Hoa Trấn.'
    },
    {
      id: 'jiangrou',
      name: 'Giang Nhu',
      role: 'Chiến Thần Chuỗi 6 (Ch.1774)',
      cn: '江柔',
      avatar: '👊',
      initialAffinity: 10,
      desc: 'Điên cuồng và cực mạnh — một quyền Chuỗi 6 làm rung chuyển cả chiến trường Đông Chi Quỷ Thần!'
    },
    {
      id: 'xuwan_fan',
      name: 'Từ Uyển & Lão Phạm',
      role: 'Đồng Minh Thập Bát Tầng Địa Ngục',
      cn: '徐婉 & 范老头',
      avatar: '🧬',
      initialAffinity: 10,
      desc: 'Cơ thể lai giữa thực vật, quỷ dị và con người — nắm giữ chìa khóa giải mã Tứ Đại Quỷ Thần.'
    }
  ];

  const WEATHERS = {
    sunny: { id: 'sunny', name: 'Nắng Gắt', icon: '☀️', desc: 'Ánh sáng mặt trời giúp trấn áp Quỷ Dị. Thời điểm tốt để sưu tầm.' },
    overcast: { id: 'overcast', name: 'U Ám', icon: '☁️', desc: 'Bầu trời xám xịt, quỷ dị dễ trỗi dậy trong các góc tối.' },
    mist: { id: 'mist', name: 'Sương Mù Quỷ Dị', icon: '🌫️', desc: 'Tầm nhìn suy giảm, dễ tụt lại khỏi đoàn xe và gặp Quỷ Dị.' },
    bloodmoon: { id: 'bloodmoon', name: 'Huyết Nguyệt', icon: '🩸', desc: 'Ánh trăng đỏ rực! Đừng nhìn thẳng quá 3 giây. Tinh thần tụt mạnh nếu không có đồ bảo hộ.' },
    sandstorm: { id: 'sandstorm', name: 'Bão Cát', icon: '🌪️', desc: 'Cát đỏ quất rát mặt, tốc độ giảm và dễ hao mòn xe.' }
  };

  const RADIO_LINES = [
    'Zzz... Thượng Hỗ đã thất thủ trở thành vùng cấm! Tuyệt đối không đi về hướng đó!',
    'Thiết Luật Số 1 của đoàn xe: ĐỪNG TỤT LẠI! ĐỪNG TỤT LẠI! ĐỪNG TỤT LẠI!',
    'Cảnh báo: Không nhìn thẳng Huyết Nguyệt quá 3 giây. Không chào cái bóng dưới cột đèn đường.',
    'Cảnh báo mới: ĐỪNG TỚI ỐC ĐẢO TRUYỀN THUYẾT! Còi báo động phòng không đã vang lên!',
    '“Tất cả những ai quen biết ta đều không thể xuất hiện không phòng bị trước mắt ta!”',
    'Kỳ vật được đánh số càng gần 0, linh tính và uy lực càng khủng khiếp — #00001 Hắc Vô Thường!',
    'Báo động đỏ từ Phù Đô: Đệ Tam Ba Quỷ Dị Triều Tịch đã chính thức khai mở!',
    'Đông Chi Quỷ Thần có khả năng gia tốc thời gian kéo nhân loại xuống Thập Bát Tầng Địa Ngục!',
    'Chỉ có đột phá Chuỗi Sáu — Phá Cục Giả — mới tìm thấy đáp án của Thế Giới Chân Thật!',
    'Khoản vay của Nghị Hội Trầm Mặc chưa bao giờ là miễn phí... hãy luôn giữ cái đầu lạnh!'
  ];

  const BARTER_ITEMS = [
    {
      id: 'buy_food',
      label: 'Đổi 1 Thuốc Lá → +12 Lương Thực',
      cost: { cigarettes: 1 },
      gain: { food: 12 },
      desc: 'Mì gói, xúc xích và lương khô. Trong tận thế, thuốc lá là tiền tệ cứng.'
    },
    {
      id: 'buy_water',
      label: 'Đổi 1 Thuốc Lá → +12 Nước Sạch',
      cost: { cigarettes: 1 },
      gain: { water: 12 },
      desc: 'Nước khoáng đóng chai quý như vàng trước khi có Máy Lọc Nước.'
    },
    {
      id: 'buy_parts',
      label: 'Đổi 2 Thuốc Lá → +1 Linh Kiện Xe',
      cost: { cigarettes: 2 },
      gain: { parts: 1 },
      desc: 'Phụ tùng tháo từ xe bỏ hoang — giảm tới 35% Điểm Sát Lục nâng cấp xe!'
    },
    {
      id: 'buy_bolts',
      label: 'Đổi 1 Thuốc Lá → +8 Nỏ Tiễn',
      cost: { cigarettes: 1 },
      gain: { bolts: 8 },
      desc: 'Mũi tên thép đủ dùng để răn đe kẻ tham lam trong đoàn xe.'
    },
    {
      id: 'buy_meds',
      label: 'Đổi 2 Thuốc Lá → +1 Thuốc Men',
      cost: { cigarettes: 2 },
      gain: { meds: 1 },
      desc: 'Kháng sinh và băng gạc khử trùng.'
    },
    {
      id: 'sell_food_cig',
      label: 'Đổi 16 Lương Thực → +1 Thuốc Lá',
      cost: { food: 16 },
      gain: { cigarettes: 1 },
      desc: 'Khi đã có Nông Trại Mini, hãy gom thuốc lá để đột phá Chuỗi Yên Đồ!'
    },
    {
      id: 'buy_anomaly_mat',
      label: 'Đổi 5 Thuốc Lá → +1 Vật Liệu Quỷ Dị',
      cost: { cigarettes: 5 },
      gain: { anomalyMat: 1 },
      desc: 'Mảnh linh hạch sót lại từ thực thể dị thường — dùng rèn & thăng hạng Kỳ Vật!'
    }
  ];

  // 18 canonical Story Milestones spanning Chapter 1 -> Chapter 1786
  const STORY_EVENTS = [
    {
      id: 'story_radio_fall',
      category: 'story',
      trigger: { km: 0, day: 1 },
      title: 'Phát Thanh Cuối Cùng & Hệ Thống Thức Tỉnh',
      cn: '第1章 · 车队第一铁律',
      ruleHint: 'Hệ Thống cho phép vay trước 300 Điểm Sát Lục (hạn 30 ngày) — đủ nâng cấp Xe Đạp Nhị Bát thành Xe Ba Gác!',
      text: '“Zzz... Bây giờ là 10:23 ngày 13/10/2030. Thượng Hỗ đã thất thủ trở thành vùng cấm! Không nhìn thẳng Huyết Nguyệt quá 3 giây, đừng chào bóng dưới đèn đường...”\n\n【Hệ Thống Nâng Cấp Điểm Sát Lục đã kích hoạt!】\n【Lần đầu sử dụng: Có thể vay 300 Điểm Sát Lục, thời hạn 30 ngày!】',
      choices: [
        {
          label: 'Vay ngay 300 Điểm Sát Lục! Sống qua hôm nay đã!',
          sub: '+300 Điểm Sát Lục (Nợ 300 KP, hạn ngày 31)',
          effect: { borrowLoan: true, sanity: 6, kpLog: 'Đã vay thành công 300 Điểm Sát Lục từ Hệ Thống!' },
          result: 'Bạn bấm xác nhận ngay lập tức. Hãy mở tab Hệ Thống để nâng cấp Xe Đạp Nhị Bát (二八大杠) lên Xe Ba Gác Trợ Lực!'
        },
        {
          label: 'Tạm chưa vay, giữ tỉnh táo và tiết kiệm vật tư',
          sub: '+10 Tinh Thần, +2 Nỏ Tiễn, +1 Thuốc Lá (vẫn có thể vay sau)',
          effect: { sanity: 10, bolts: 2, cigarettes: 1 },
          result: 'Bạn vẫn có thể bấm nút Vay 300 Điểm Sát Lục bất cứ lúc nào khi cần.'
        }
      ]
    },
    {
      id: 'story_xinghua_town',
      category: 'story',
      trigger: { km: 155 },
      title: 'Thị Trấn Hạnh Hoa — Giấy Khóc Đồng',
      cn: '第3-6章 · 杏花镇',
      ruleHint: 'Giấy Khóc Đồng sợ ánh nắng mặt trời! Coi chừng Cường Tử và Giai Giai bên ngoài cửa tiệm!',
      text: 'Cổng chào loang lổ sơn đỏ: “Hạnh Hoa Trấn hoan nghênh quý khách”. Khi bạn vào tiệm thuốc lá ven đường vơ vét, hơi lạnh chết chóc áp sát sau gáy:\n\n“Nguyệt nương nương, chiếu quan sàng, A Đệ đợi kẹo khóc đứt ruột...”\n\nNgoài cửa kính, Cường Tử & Giai Giai đang định chèn gậy khóa cửa cướp xe bạn!',
      choices: [
        {
          label: 'Đá tung cửa kính lao vào ánh nắng & bắn hạ kẻ cướp xe',
          sub: '-2 Nỏ Tiễn | +850 KP, +16 Lương Thực, +4 Thuốc Lá, +10 Tàn Nhẫn',
          req: { bolts: 2 },
          effect: { bolts: -2, kp: 850, food: 16, cigarettes: 4, water: 6, ruthlessness: 10, npc: { qiangzi: -30 } },
          result: 'Ánh nắng xua tan hơi lạnh của Giấy Khóc Đồng. Bạn nã nỏ thẳng tay đoạt lại xe và chiến lợi phẩm!'
        },
        {
          label: 'Chạy vội ra nắng, bỏ qua đồ sâu trong tiệm',
          sub: 'An toàn: +6 Lương Thực, +2 Thuốc Lá, +160 KP',
          effect: { food: 6, cigarettes: 2, kp: 160, stamina: -8 },
          result: 'Bạn lăn ra ngoài vùng nắng gắt kịp lúc giữ lại mạng sống.'
        },
        {
          label: '[Hệ Thống] Mua phương án đối phó Giấy Khóc Đồng (300 KP)',
          sub: 'Chi 300 KP → Lãi +250 KP, +1 Vật Liệu Quỷ Dị, +5 Thuốc Lá',
          req: { kp: 300 },
          effect: { kp: 250, anomalyMat: 1, cigarettes: 5, food: 14, water: 10, sanity: 8 },
          result: 'Dùng kẹo ném ngược vào bóng tối rồi rút lui vào nắng — một mảnh giấy mặt quỷ rụng lại!'
        }
      ]
    },
    {
      id: 'story_mechanic_cover',
      category: 'story',
      trigger: { km: 245 },
      title: 'Thẩm Vấn Của Chử Triệt — Vỏ Bọc Thợ Cơ Khí',
      cn: '第10章 · 机械师序列',
      ruleHint: 'Tuyệt đối KHÔNG để lộ Hệ Thống! Đóng vai Chuỗi Thợ Cơ Khí Giả là kế sách hoàn hảo.',
      text: 'Đội trưởng Chử Triệt mời bạn lên chiếc SUV dẫn đầu: “Trần Dã, chiếc xe của cậu thay đổi kỳ lạ lắm... Phải chăng cậu đã thức tỉnh Chuỗi Thợ Cơ Khí?”',
      choices: [
        {
          label: 'Thuận nước đẩy thuyền: Nhận mình là Chuỗi Thợ Cơ Khí!',
          sub: '+25 Uy Tín, +1 Linh Kiện, +3 Thuốc Lá, +15 thiện cảm Chử Triệt',
          effect: { reputation: 25, parts: 1, cigarettes: 3, npc: { chuche: 15 }, flag: 'mechanicCover' },
          result: 'Từ hôm nay bạn có thể dùng việc sửa xe trong đoàn làm vỏ bọc kiếm thuốc lá và vật tư.'
        },
        {
          label: 'Khiêm tốn giấu nghề, chỉ nhận sửa nhỏ lẻ',
          sub: '+10 Uy Tín, +2 Thuốc Lá, +8 Tinh Thần',
          effect: { reputation: 10, cigarettes: 2, sanity: 8, npc: { chuche: 5 }, flag: 'mechanicCover' },
          result: 'Trong tận thế, biết giấu bài mới sống lâu.'
        }
      ]
    },
    {
      id: 'story_radio_01257',
      category: 'story',
      trigger: { km: 340 },
      title: 'Bí Mật Kỳ Vật #01257: Radio Nghe Lén',
      cn: '第19章 · 奇物01257',
      ruleHint: 'Radio #01257 giúp nhìn xuyên manh mối Quỷ Dị và mưu đồ trong đoàn xe.',
      text: 'Giữa đêm tĩnh mịch, bạn bắt được một chiếc radio cổ tự phát ra tiếng thì thầm từ các xe khác — bản cộng hưởng của Kỳ Vật #01257!',
      choices: [
        {
          label: 'Giấu kín và dùng Hệ Thống ổn định linh tính chiếc Radio',
          sub: 'Chi 350 KP → Sở hữu Kỳ Vật #01257 Radio Nghe Lén!',
          req: { kp: 350 },
          effect: { kp: -350, grantOddity: 'radio', sanity: -4, kpLog: 'Đã thu phục Kỳ Vật #01257 Radio Nghe Lén!' },
          result: '“Zzz... ta nghe thấy hết ý nghĩ xấu xa của kẻ quanh ngươi...”'
        },
        {
          label: 'Giao thông tin cho Chử Triệt đổi lấy hậu đãi',
          sub: '+25 Uy Tín, +5 Thuốc Lá, +2 Linh Kiện, +20 Chử Triệt',
          effect: { reputation: 25, cigarettes: 5, parts: 2, npc: { chuche: 20 } },
          result: 'Vị thế của bạn trong đoàn xe tăng vọt!'
        }
      ]
    },
    {
      id: 'story_changshou_village',
      category: 'story',
      trigger: { km: 440 },
      title: 'Thôn Trường Thọ — Đại Đào Sát',
      cn: '第29-34章 · 长寿村大逃杀',
      ruleHint: 'Ngôi làng này KHÔNG CÓ NGƯỜI SỐNG! Khôi lỗi lưng gù và thi khôi tấn công mọi kẻ chậm chân.',
      text: 'Những bà lão lưng gù vặn cổ 180 độ — tất cả đều là Thi Khôi! Hai chị em sống sót quỳ trước mũi xe bạn khóc nức nở xin cứu mạng.',
      choices: [
        {
          label: 'Lạnh lùng nhấn ga vượt vòng vây — Không tụt lại!',
          sub: '+15 Tàn Nhẫn, +300 KP, -8 Uy Tín, giảm 12 tụt lại',
          effect: { ruthlessness: 15, kp: 300, reputation: -8, gap: -12, sanity: -6 },
          result: 'Bạn gầm máy lao thẳng ra cổng thôn ngay trước khi bóng tối khép lại.'
        },
        {
          label: 'Cùng Na Na chém mở đường máu!',
          sub: '-3 Nỏ Tiễn | +18 Uy Tín, +750 KP, +1 VL Quỷ Dị, +20 Na Na',
          req: { bolts: 3 },
          effect: { bolts: -3, hp: -12, kp: 750, anomalyMat: 1, reputation: 18, npc: { nana: 20 }, cigarettes: 4 },
          result: 'Kiếm quang Na Na chém đôi con Khôi Lỗi Lưng Gù!'
        },
        {
          label: 'Thả khói cắt đuôi và đánh úp thu hoạch KP tối đa',
          sub: '-2 Thuốc Lá | +1.150 KP, +1 VL Quỷ Dị, +10 Tinh Thần',
          req: { cigarettes: 2 },
          effect: { cigarettes: -2, kp: 1150, anomalyMat: 1, sanity: 10, hp: -8 },
          result: 'Làn khói cay xé làm mù đám thi khôi. Thu hoạch đậm Điểm Sát Lục!'
        }
      ]
    },
    {
      id: 'story_sequence_awakening',
      category: 'story',
      trigger: { km: 510 },
      title: 'Dược Tề Chuỗi Siêu Phàm — Yên Chi Sứ Đồ',
      cn: '第45-46章 · 超凡途径觉醒',
      ruleHint: 'Con Đường Siêu Phàm · Yên Chi Sứ Đồ giúp dùng Thuốc Lá thi triển Yên Ẩn và Yên Trảm!',
      text: 'Trong xác chiếc xe quân sự đổ nát, bạn tìm thấy một ống **Dược Tề Chuỗi Siêu Phàm (序列针剂)** phát ánh sáng xanh lam mờ ảo.',
      choices: [
        {
          label: 'Tiêm ngay! Thức tỉnh Con Đường Siêu Phàm · Yên Chi Sứ Đồ!',
          sub: 'Lên ngay Chuỗi 1: Yên Đồ (hoặc +1 cấp), +5 Thuốc Lá, +450 KP',
          effect: { advanceSequenceFree: true, cigarettes: 5, sanity: 12, kp: 450 },
          result: 'Máu sôi trào như khói lửa! 【Thức tỉnh thành công: Con Đường Siêu Phàm · Yên Chi Sứ Đồ!】'
        },
        {
          label: 'Bán đấu giá ngầm lấy tài nguyên',
          sub: '+1.000 KP, +3 Linh Kiện, +8 Thuốc Lá',
          effect: { kp: 1000, parts: 3, cigarettes: 8, reputation: 10 },
          result: 'Bạn vẫn có thể tự đột phá Siêu Phàm trong tab Chuỗi & Kỳ Vật.'
        }
      ]
    },
    {
      id: 'story_oddity_cleaver',
      category: 'story',
      trigger: { km: 610 },
      title: 'Sài Đao #04879 & Bật Lửa #05172',
      cn: '第66 / 97章 · 血怨柴刀与打火机',
      ruleHint: 'Tích lũy Kỳ Vật chiến đấu là chìa khóa cày KP xuyên suốt trung-hậu kỳ!',
      text: 'Sau trận phục kích đen ăn đen, hai phôi Kỳ Vật hiện lên trước Hệ Thống: thanh dao phay đẫm oán khí (**#04879**) và chiếc bật lửa kỳ quặc (**#05172 Bật Lửa Não Yêu Đương**).',
      choices: [
        {
          label: 'Rèn ngay Kỳ Vật #04879 Huyết Oán Sài Đao!',
          sub: 'Chi 450 KP → Nhận #04879 Sài Đao + 1 VL Quỷ Dị',
          req: { kp: 450 },
          effect: { kp: -450, grantOddity: 'cleaver', anomalyMat: 1 },
          result: '“Chém đi... ta ngửi thấy mùi máu bẩn thỉu!”'
        },
        {
          label: 'Lấy #05172 Bật Lửa Não Yêu Đương & 1 VL Quỷ Dị',
          sub: 'Chi 350 KP → Nhận #05172 Bật Lửa (Cường hóa Yên Ẩn & Thuốc Lá)',
          req: { kp: 350 },
          effect: { kp: -350, grantOddity: 'lighter', anomalyMat: 1, sanity: 8 },
          result: 'Ngọn lửa hồng nhỏ giúp hơi khói Siêu Phàm bền bỉ hơn hẳn!'
        },
        {
          label: 'Đem cả hai trao đổi kiếm lời',
          sub: '+750 KP, +2 Linh Kiện, +1 VL Quỷ Dị',
          effect: { kp: 750, parts: 2, anomalyMat: 1 },
          result: 'Tiếp tục hành trình với túi KP rủng rỉnh.'
        }
      ]
    },
    {
      id: 'story_sandstorm_scorpion',
      category: 'story',
      trigger: { km: 710 },
      title: 'Bão Cát & Bọ Cạp Mặt Người',
      cn: '第68-73章 · 人面蝎',
      ruleHint: 'Da mặt Bọ Cạp Mặt Người là vật liệu Kỳ Vật cực hiếm!',
      text: 'Giữa cơn bão cát đỏ rực, **Thiếu Nữ Tóc Hồng** đang bị đàn Bọ Cạp Mặt Người truy sát. Na Na vung kiếm che chắn giữa cát mù.',
      choices: [
        {
          label: 'Hợp lực tiêu diệt đầu đàn Bọ Cạp!',
          sub: '+1.500 KP, +2 VL Quỷ Dị, +25 Thiếu Nữ Tóc Hồng, +6 Thuốc Lá',
          effect: { hp: -10, kp: 1500, anomalyMat: 2, npc: { pinkgirl: 25, nana: 10 }, cigarettes: 6 },
          result: 'Thiếu Nữ Tóc Hồng gật đầu: “Ân này tôi ghi nhớ!”'
        },
        {
          label: 'Thả khói rút lui an toàn cùng đoàn',
          sub: '-2 Thuốc Lá | +650 KP, +1 Linh Kiện, -10 Tụt Lại',
          req: { cigarettes: 2 },
          effect: { cigarettes: -2, kp: 650, parts: 1, gap: -10 },
          result: 'Thoát khỏi tâm bão cát không chút thương tích.'
        }
      ]
    },
    {
      id: 'story_empty_whale',
      category: 'story',
      trigger: { km: 790 },
      title: 'Không Kình #00009 & Tăng Ác #02001',
      cn: '第104 & 183章 · 空鲸与憎恶',
      ruleHint: 'Kỳ Vật Top 10 đi qua làm bầu trời biến sắc — cơ hội cho Sài Đao tiến hóa thành Tăng Ác!',
      text: 'Một con cá voi khổng lồ nửa hư nửa thực lướt ngang mây xám — **#00009 Không Kình**! Cùng lúc đó, linh tính sót lại rung động thanh dao bên hông bạn, sẵn sàng tiến hóa thành **#02001 Tăng Ác**!',
      choices: [
        {
          label: 'Hấp thu dư ba tiến hóa Sài Đao lên #02001 Tăng Ác!',
          sub: '+1.800 KP, +2 VL Quỷ Dị, thăng hạng Tăng Ác #02001!',
          effect: { kp: 1800, anomalyMat: 2, upgradeOddityRank: { cleaver: 1 }, sanity: -6 },
          result: '“Hạng 2001? Quá thấp! Ta sẽ còn leo cao hơn nữa!”'
        },
        {
          label: 'Tranh thủ nhặt vật tư các đoàn xe bỏ chạy đánh rơi',
          sub: '+1.500 KP, +4 Linh Kiện, +20 Lương Thực, +20 Nước, +8 Thuốc Lá',
          effect: { kp: 1500, parts: 4, food: 20, water: 20, cigarettes: 8 },
          result: 'Khoang xe đầy ắp vật tư cao cấp!'
        }
      ]
    },
    {
      id: 'story_oasis_city',
      category: 'story',
      trigger: { km: 960 },
      title: 'Ốc Đảo Truyền Thuyết — Còi Báo Động Phòng Không',
      cn: '第300-406章 · 传说绿洲',
      ruleHint: '“Đừng tới Ốc Đảo!” — Khi còi báo động rú lên, hãy bùng nổ tốc độ và Huyết Đồng!',
      text: 'Thành phố Ốc Đảo từng được xem là thiên đường an toàn nhờ 4 Lĩnh Lộ Giả... nhưng ngay khi giải đua xe kết thúc, **còi báo động phòng không** xé toạc bầu trời! Quỷ dị tràn ngập nội thành, **Tăng Ác** mở trạng thái thứ ba: **Vĩnh Chú (#01997)**!',
      choices: [
        {
          label: 'Phóng Quái Vật Bán Tải mở đường máu & kích hoạt Vĩnh Chú!',
          sub: '+2.400 KP, +3 VL Quỷ Dị, thăng hạng Tăng Ác #01997, +10 Tàn Nhẫn',
          effect: { kp: 2400, anomalyMat: 3, upgradeOddityRank: { cleaver: 3 }, ruthlessness: 10, hp: -8 },
          result: 'Dưới ánh mắt kinh hãi của toàn Ốc Đảo, bạn xé toạc vòng vây rời khỏi địa ngục cát!'
        },
        {
          label: 'Hợp tác với Chử Triệt gom tài nguyên rút sớm trước đợt càn quét',
          sub: '+1.900 KP, +4 Linh Kiện, +10 Thuốc Lá, +15 Chử Triệt',
          effect: { kp: 1900, parts: 4, cigarettes: 10, npc: { chuche: 15 }, gap: -12 },
          result: 'Một bước rút lui hoàn hảo giữ trọn lực lượng.'
        }
      ]
    },
    {
      id: 'story_baiguishi_forge',
      category: 'story',
      trigger: { km: 1220 },
      title: 'Tăng Ác Vỡ Nát — Đao Danh: Bách Quỷ Thực!',
      cn: '第595-728章 · 百鬼喰诞生',
      ruleHint: 'Bách Quỷ Thực (#04223 → #00932 → #00777) là thần binh sát quỷ đồng hành tới tận chương 1786!',
      text: 'Trận chiến sinh tử khiến **Tăng Ác** vỡ nát! Nhưng giữa đống tro tàn, những chiếc răng sắt sắc lẹm từ từ khép lại thành một thanh trường đao sống — **Đao Danh: Bách Quỷ Thực (#04223)**!',
      choices: [
        {
          label: 'Hiến tế 1 VL Quỷ Dị thức tỉnh Bách Quỷ Thực!',
          sub: 'Nhận ngay #04223 Bách Quỷ Thực, +2.600 KP, +2 VL Quỷ Dị!',
          effect: { grantOddity: 'baiguishi', kp: 2600, anomalyMat: 2, sanity: 8 },
          result: '“Cạch... cạch...” Bách Quỷ Thực mở mắt đón nhận chủ nhân mới!'
        },
        {
          label: 'Đổ thêm 800 KP thúc ép nó nuốt quỷ dị tiến thẳng #00932!',
          sub: 'Chi 800 KP → Nhận #00932 Bách Quỷ Thực (Bách Quỷ Tù Lao) + 3.200 KP',
          req: { kp: 800 },
          effect: { kp: 2400, grantOddity: 'baiguishi', upgradeOddityRank: { baiguishi: 1 }, anomalyMat: 2 },
          result: 'Bách Quỷ Thực trực tiếp bước vào Top 1000 Kỳ Vật! Chiến lực tăng vọt!'
        }
      ]
    },
    {
      id: 'story_cloud_corpse_forest',
      category: 'story',
      trigger: { km: 1540 },
      title: 'Vân Trung Bí Văn & Na Na Lôi Âm Cảnh',
      cn: '第841-1141章 · 云中与人头尸林',
      ruleHint: 'Từ Lệ Na đột phá Kiếm Tiên Chuỗi 5 Lôi Âm Cảnh — sức mạnh tối quan trọng trước Rừng Thi Đầu Người!',
      text: 'Giữa bầu trời Vân Trung đầy bí ẩn, **Na Na** bước vào **Kiếm Tiên Chuỗi 5 · Kiếm Tôn Lôi Âm Cảnh**! Bên dưới là **Rừng Thi Đầu Người** vô tận và những con Bù Nhìn Hát Ca lững thững.',
      choices: [
        {
          label: 'Hợp lực cùng Na Na quét sạch lối ra Rừng Thi!',
          sub: '+3.500 KP, +3 VL Quỷ Dị, +20 Na Na, +12 Thuốc Lá',
          effect: { kp: 3500, anomalyMat: 3, npc: { nana: 20 }, cigarettes: 12, hp: -10 },
          result: 'Vạn kiếm quy tông vang rền như sấm sét, chém tan màn sương đầu người!'
        },
        {
          label: 'Dùng Yên Ẩn lách sâu qua vùng sương dày',
          sub: '+2.400 KP, +20 Tinh Thần, +3 Linh Kiện',
          effect: { kp: 2400, sanity: 20, parts: 3, gap: -10 },
          result: 'Cả đoàn thoát khỏi Rừng Thi Đầu Người an toàn.'
        }
      ]
    },
    {
      id: 'story_prison_warden',
      category: 'story',
      trigger: { km: 1840 },
      title: 'Vây Công Thiên Thủ Giám Ngục Trưởng',
      cn: '第1369-1441章 · 千手监狱长',
      ruleHint: 'Quái Vật Bán Tải có khả năng HỌC TẬP cả Hắc Động của Giám Ngục Trưởng!',
      text: 'Khu giam u ám run rẩy! **Thiên Thủ Giám Ngục Trưởng** mang hắc động sau lưng càn quét mọi đoàn xe. Thiết Sư gầm lên xông lên tiên phong. Đây cũng là nơi bạn nghe thấy truyền thuyết về **Kỳ Vật #00006**!',
      choices: [
        {
          label: 'Thả xúc tu Quái Vật Bán Tải nuốt chửng dư lực Hắc Động!',
          sub: '+4.800 KP, +3 VL Quỷ Dị, thăng hạng Quái Vật Bán Tải #00800!',
          effect: { kp: 4800, anomalyMat: 3, grantOddity: 'pickup', upgradeOddityRank: { pickup: 3 }, hp: -12 },
          result: 'Quái Vật Bán Tải điên cuồng bắt chước Hắc Động của Giám Ngục Trưởng, vọt lên hạng #00800!'
        },
        {
          label: 'Thu nhặt bảo vật trong máy bán hàng tự động khu giam',
          sub: '+3.800 KP, nhận #02929 Kẹp Tóc Bướm, +2 Thuốc Men',
          effect: { kp: 3800, grantOddity: 'butterfly', meds: 2, sanity: 10 },
          result: 'Bạn vớt được #02929 Kẹp Tóc Bướm Người Chết quý hiếm giữa hỗn loạn!'
        }
      ]
    },
    {
      id: 'story_mechanical_city_wuchang',
      category: 'story',
      trigger: { km: 2140 },
      title: 'Thành Phố Cơ Giới — Thôn Phệ Hắc Vô Thường (#00001)!',
      cn: '第1487-1562章 · 黑无常与百鬼喰777',
      ruleHint: 'Kỳ Vật #00001 Hắc Vô Thường là át chủ bài mạnh nhất bạn từng có!',
      text: 'Sau bức tường sắt Thành Phố Cơ Giới, bạn đối diện chiếc lồng mang tấm biển lạnh lẽo: **“Hắc Vô Thường, Biến Hiệu: 001”**. Cùng lúc đó, **Bách Quỷ Thực** gầm lên đầy tham lam — nó muốn nuốt trọn Hắc Vô Thường!',
      choices: [
        {
          label: 'Liều mạng mở lồng! Cho Bách Quỷ Thực nuốt & phong ấn Hắc Vô Thường!',
          sub: 'Nhận #00001 Hắc Vô Thường + Bách Quỷ Thực #00777 + 6.500 KP!',
          effect: { grantOddity: ['blackwuchang', 'baiguishi'], upgradeOddityRank: { baiguishi: 2 }, kp: 6500, anomalyMat: 4, hp: -14, sanity: -10 },
          result: 'Xiềng xích câu hồn gầm vang! 【Bách Quỷ Thực tiến hóa thành #00777! Bạn sở hữu át chủ bài Kỳ Vật #00001 Hắc Vô Thường!】'
        },
        {
          label: 'Chỉ hấp thu âm khí dư thừa & giữ an toàn',
          sub: '+4.500 KP, +4 VL Quỷ Dị, +4 Linh Kiện, +20 Tinh Thần',
          effect: { kp: 4500, anomalyMat: 4, parts: 4, sanity: 20 },
          result: 'An toàn rời Thành Phố Cơ Giới với kho tài nguyên dồi dào.'
        }
      ]
    },
    {
      id: 'story_tide_frogmen',
      category: 'story',
      trigger: { km: 2420 },
      title: 'Quỷ Dị Triều Tịch — Hắc Tâm (#00049) & Người Ếch',
      cn: '第1596-1709章 · 百万杀戮值',
      ruleHint: 'Kỳ Vật Top 50 #00049 Hắc Tâm giúp bạn cày hàng núi Điểm Sát Lục giữa Triều Tịch!',
      text: 'Triều tịch của Hạ Chi Quỷ Thần ập xuống Phù Đô! Giữa vòng vây của lũ **Người Ếch** nham hiểm, một trái tim đen kịt rớt xuống tay bạn: **【Kỳ Vật: Hắc Tâm · Hạng #00049】**! Bạn gào lên: “Ai bảo giết quỷ phải dùng nắm đấm?!”',
      choices: [
        {
          label: 'Kích hoạt #00049 Hắc Tâm & đồ sát bầy Người Ếch!',
          sub: 'Nhận #00049 Hắc Tâm + 12.000 KP + 4 VL Quỷ Dị!',
          effect: { grantOddity: 'blackheart', kp: 12000, anomalyMat: 4, hp: -10, sanity: -6 },
          result: 'Hắc Tâm đập thình thịch! Điểm Sát Lục nhảy vọt điên cuồng như thác đổ!'
        },
        {
          label: 'Tung xiềng Hắc Vô Thường càn quét toàn chiến trường!',
          sub: 'Cần #00001 Hắc Vô Thường | +18.000 KP + #00049 Hắc Tâm + 5 VL Quỷ Dị!',
          req: { oddity: 'blackwuchang' },
          effect: { grantOddity: 'blackheart', kp: 18000, anomalyMat: 5, reputation: 25 },
          result: 'Cả Phù Đô run rẩy trước bóng dáng Hắc Vô Thường! “Trần Dã... hắn còn là con người nữa không?!”'
        }
      ]
    },
    {
      id: 'story_obsession_vault',
      category: 'story',
      trigger: { km: 2660 },
      title: 'Chấp Niệm 0213, Nữ Hỏa Thần & Kho Dị Thường',
      cn: '第1712-1743章 · 执念0213与饿鬼道',
      ruleHint: '“Chuỗi Sáu... mới là đáp án!” — Nâng cấp Chấp Niệm 0213 mở đường lên Phá Cục Giả!',
      text: 'Tại Kho Dị Thường dưới lòng đất, Thành Chủ hé lộ bí mật chấn động về **#00002 Trùng Động Quỷ Dị**, **Vô Hạn Quỷ Vực** và **Thần Cách**. Trong tủ kính, khẩu súng **#01956 Ngạ Quỷ Đạo** thì thầm đòi ăn, còn ống **Chấp Niệm 0213** tỏa sáng trước mắt bạn!',
      choices: [
        {
          label: 'Lấy #00213 Chấp Niệm 0213 & nâng cấp súng #01956 Ngạ Quỷ Đạo!',
          sub: 'Nhận #00213 Chấp Niệm + #01956 Ngạ Quỷ Đạo + 9.000 KP!',
          effect: { grantOddity: ['obsession', 'crossbow'], upgradeOddityRank: { crossbow: 2 }, kp: 9000, anomalyMat: 3 },
          result: '“Đói... đói quá...” Khẩu súng Ngạ Quỷ Đạo gầm vang! Chấp Niệm 0213 giảm 35% chi phí đột phá Chuỗi 5–6!'
        },
        {
          label: 'Đột phá khẩn cấp bằng Chấp Niệm 0213 (+1 cấp Chuỗi miễn phí!)',
          sub: 'Nhận #00213 Chấp Niệm + +1 cấp Chuỗi Siêu Phàm + 6.000 KP',
          effect: { grantOddity: 'obsession', advanceSequenceFree: true, kp: 6000, sanity: 18 },
          result: 'Lực lượng Siêu Phàm trong cơ thể bùng nổ hướng thẳng tới cảnh giới **Phá Cục Giả**!'
        }
      ]
    },
    {
      id: 'story_third_tide_hell',
      category: 'story',
      trigger: { km: 2830 },
      title: 'Đệ Tam Ba Triều Tịch — Thập Bát Tầng Địa Ngục!',
      cn: '第1745-1762章 · 十八层地狱与冬之诡神',
      ruleHint: 'Đông Chi Quỷ Thần là kẻ ghét nhân loại nhất — nó tăng tốc thời gian để kéo mọi người xuống địa ngục!',
      text: 'Đếm ngược đỏ rực trên bầu trời Phù Đô chạm số 0! Toàn bộ quỷ dị Phù Đô đồng loạt chết sạch để mở màn **Đệ Tam Ba Quỷ Dị Triều Tịch**! Cả đoàn rơi thẳng vào **Thập Bát Tầng Địa Ngục** — chạm mặt **Bác Sĩ Hề** đầy thù hận và **Đông Chi Quỷ Thần**!',
      choices: [
        {
          label: 'Bắt nạt Bác Sĩ Hề làm lá chắn & phá thời gian Đông Chi Quỷ Thần!',
          sub: '+14.000 KP, +5 VL Quỷ Dị, +20 Từ Uyển & Lão Phạm, +15 Tinh Thần',
          effect: { kp: 14000, anomalyMat: 5, npc: { xuwan_fan: 20 }, sanity: 15, hp: -12 },
          result: 'Bác Sĩ Hề căm phẫn tới run rẩy: “Thằng chó này dám bắt nạt ta?!” Bạn và Lão Phạm mở ra kẽ hở thoát khỏi dòng thời gian băng giá!'
        },
        {
          label: 'Thổi khói Chuỗi Siêu Phàm che chắn toàn đội rút xuống Tầng 13',
          sub: '-3 Thuốc Lá | +9.500 KP, +25 Tinh Thần, -15 Tụt Lại',
          req: { cigarettes: 3 },
          effect: { cigarettes: -3, kp: 9500, sanity: 25, gap: -15 },
          result: 'Không ai bị tụt lại giữa bóng tối của Đông Chi Quỷ Thần!'
        }
      ]
    },
    {
      id: 'story_final_war_1786',
      category: 'story',
      trigger: { km: 2940 },
      title: 'Chiến Tranh Toàn Diện — Tầng 5 & Khai Chiến Thế Giới Chân Thật!',
      cn: '第1763-1786章 · 全面战争与真实世界',
      ruleHint: 'Sự kiện mới nhất (Chương 1786)! Vượt qua Tầng 5 để chạm tới Thế Giới Chân Thật!',
      text: 'Xuyên qua Tầng 13 → 12 → 11 → **Tầng 5**! **Giang Nhu** tung một quyền Chuỗi 6 chấn động cả không gian, **Từ Uyển** tính toán nhầm nhưng vẫn dốc toàn lực, **Quái Vật Bán Tải #00785** gầm vang bên cạnh **Bách Quỷ Thực #00777**! Trước mắt bạn là cánh cổng của **Thế Giới Chân Thật** — Trận chiến tối thượng khai màn!',
      choices: [
        {
          label: 'TOÀN LỰC KHAI CHIẾN! Phá Cục Giả tiến vào Thế Giới Chân Thật!',
          sub: '+25.000 KP, +5 VL Quỷ Dị, +30 Giang Nhu & Từ Uyển, giảm 20 tụt lại!',
          effect: { kp: 25000, anomalyMat: 5, npc: { jiangrou: 30, xuwan_fan: 25 }, gap: -20, sanity: 25, hp: 15 },
          result: '“Lần này thật sự sắp tới đích rồi!” Ánh sáng từ Thế Giới Chân Thật bừng nở trước mũi xe bạn!'
        },
        {
          label: 'Liên thủ hợp tác với thế lực bí ẩn ở Tầng 5 để giữ trọn lực lượng',
          sub: '+15.000 KP, Hồi +30 HP & +30 Tinh Thần, +4 VL Quỷ Dị',
          effect: { kp: 15000, hp: 30, sanity: 30, anomalyMat: 4, gap: -15 },
          result: 'Cái tâm nhãn của Trần Dã giúp bạn vừa giữ nguyên bài tẩy vừa bứt tốc về đích!'
        }
      ]
    }
  ];

  // 28 Random Events (Anomalies, Scavenge, Convoy & Late-game factions)
  const RANDOM_EVENTS = [
    // --- RULE-BASED ANOMALIES ---
    {
      id: 'anom_scissor_woman',
      category: 'anomaly',
      minKm: 40,
      title: 'Bạch Y Tiễn Đao Nữ',
      cn: '白衣剪刀女',
      ruleHint: 'Đừng trả lời khi ả hỏi "Em có đẹp không?". Ánh sáng mạnh hoặc Kỳ Vật có thể đẩy lùi.',
      text: 'Dưới màn sương mờ, một bóng áo trắng cầm cây kéo khổng lồ lê lết cạnh vệ đường: “Anh ơi... miệng em rách rồi, có đẹp không...?”',
      choices: [
        {
          label: 'Ngậm chặt miệng, lao thẳng qua vùng sáng',
          sub: '-8 Tinh Thần, +280 KP',
          effect: { sanity: -8, kp: 280 },
          result: 'Tiếng kéo cắt sát sau lưng nhưng không chạm được vào bạn.'
        },
        {
          label: 'Dùng Kỳ Vật / Yên Trảm đả thương trực diện!',
          sub: 'Cần: Kỳ Vật chiến đấu hoặc Chuỗi 3+ | +950 KP, +1 VL Quỷ Dị',
          reqAny: { oddity: ['cleaver', 'baiguishi', 'crossbow', 'blackwuchang'], seqLv: 3 },
          effect: { kp: 950, anomalyMat: 1, sanity: 4 },
          result: 'Linh tính bùng nổ xé rách tà áo trắng! 【Đả thương Quỷ Dị: +950 Điểm Sát Lục!】'
        },
        {
          label: '[Hệ Thống] Mua phương án đối phó (300 KP)',
          sub: 'Chi 300 KP → Lãi +350 KP, +1 VL Quỷ Dị',
          req: { kp: 300 },
          effect: { kp: 350, anomalyMat: 1, sanity: 5 },
          result: 'Ném gương vỡ sang vệ đường đối diện, ả bị kẹt lại ngắm hình phản chiếu méo mó!'
        },
        {
          label: 'Bắn nỏ thường vào ả',
          sub: '-2 Nỏ Tiễn, -16 Sinh Lực, -12 Tinh Thần, +200 KP',
          effect: { bolts: -2, hp: -16, sanity: -12, kp: 200 },
          result: 'Mũi tên xuyên qua không khí! Bạn bị thương nhẹ.'
        }
      ]
    },
    {
      id: 'anom_streetlamp_shadow',
      category: 'anomaly',
      minKm: 0,
      nightOnly: true,
      title: 'Cái Bóng Dưới Cột Đèn Đường',
      cn: '路灯下的影子',
      ruleHint: 'Điều cấm số 2: KHÔNG BAO GIỜ chào hỏi cái bóng dưới đèn đường!',
      text: 'Cột đèn đường bỏ hoang bỗng bật sáng vàng vọt. Một cái bóng dài bất thường vẫy tay chào bạn.',
      choices: [
        {
          label: 'Cúi đầu làm ngơ, tăng tốc lướt qua',
          sub: '-6 Tinh Thần, +240 KP',
          effect: { sanity: -6, kp: 240 },
          result: 'Bóng đen đứng yên bất lực khi bạn giữ vững khoảng cách.'
        },
        {
          label: 'Dùng Yên Ẩn (2 Thuốc Lá) xóa dấu vết sinh khí',
          sub: 'Cần Chuỗi 1+ & 2 Thuốc Lá | +540 KP, +10 Tinh Thần',
          req: { seqLv: 1, cigarettes: 2 },
          effect: { cigarettes: -2, kp: 540, sanity: 10 },
          result: 'Làn khói che mờ hoàn toàn khiến cái bóng mất mục tiêu.'
        },
        {
          label: 'Bật đèn pha / Đèn Lồng Tị Vụ phản chiếu',
          sub: 'Cần Điện >= 12 hoặc Đèn Lồng | +420 KP, -5 Điện',
          reqAny: { power: 12, oddity: ['lantern'] },
          effect: { power: -5, kp: 420, sanity: 6 },
          result: 'Luồng sáng mạnh phá tan vùng bóng tối dị thường!'
        }
      ]
    },
    {
      id: 'anom_dead_relative_voice',
      category: 'anomaly',
      minKm: 80,
      nightOnly: true,
      title: 'Tiếng Kêu Cứu Của Người Đã Khuất',
      cn: '死去亲人的呼救',
      ruleHint: 'Điều cấm số 3: Đừng tin người thân đã chết đột nhiên sống lại!',
      text: 'Từ màn sương đen bên trái vang lên giọng nói quen thuộc: “Mở cửa xe đi... lạnh quá...”',
      choices: [
        {
          label: 'Bịt tai bằng chăn dày, nhìn thẳng về trước',
          sub: '-8 Tinh Thần, +260 KP',
          effect: { sanity: -8, kp: 260 },
          result: 'Tiếng khóc biến thành tiếng cười ghê rợn rồi tan biến.'
        },
        {
          label: 'Châm 1 điếu thuốc trấn tĩnh tinh thần',
          sub: 'Chi 1 Thuốc Lá | +12 Tinh Thần, +320 KP',
          req: { cigarettes: 1 },
          effect: { cigarettes: -1, sanity: 12, kp: 320 },
          result: 'Khói thuốc cay nồng đánh thức lý trí, ảo giác vỡ tan.'
        },
        {
          label: 'Dừng xe kiểm tra',
          sub: 'NGUY HIỂM! -20 Sinh Lực, -16 Tinh Thần, +12 Tụt Lại',
          effect: { hp: -20, sanity: -16, gap: 12, kp: 150 },
          result: 'Bàn tay xám ngoét vươn ra bóp cổ bạn!'
        }
      ]
    },
    {
      id: 'anom_bloodmoon_gaze',
      category: 'anomaly',
      minKm: 60,
      nightOnly: true,
      title: 'Huyết Nguyệt Ngưng Thị',
      cn: '红月凝视',
      ruleHint: 'Điều cấm số 1: KHÔNG nhìn thẳng Huyết Nguyệt quá 3 giây!',
      text: 'Mặt trăng đỏ rực như con mắt khổng lồ đổ xuống đường, thôi thúc bạn ngẩng đầu nhìn thẳng...',
      choices: [
        {
          label: 'Kéo sụp chăn che kín đầu',
          sub: '-5 Tinh Thần, +220 KP',
          effect: { sanity: -5, kp: 220 },
          result: 'Bạn vẫn giữ trọn sự tỉnh táo.'
        },
        {
          label: 'Dùng Kính Râm #15988 hoặc Thuốc Lá hóa giải',
          sub: 'Chi 1 Thuốc Lá | +10 Tinh Thần, +380 KP',
          req: { cigarettes: 1 },
          effect: { cigarettes: -1, sanity: 10, kp: 380 },
          result: 'Khói thuốc và kính râm lọc sạch ánh đỏ thôi miên!'
        },
        {
          label: 'Nhìn trộm tìm quy luật',
          sub: '-16 Tinh Thần, +520 KP, +1 VL Quỷ Dị',
          effect: { sanity: -16, kp: 520, anomalyMat: 1 },
          result: 'Ghi nhớ được dao động linh tính của Huyết Nguyệt!'
        }
      ]
    },
    {
      id: 'anom_corpse_puppet',
      category: 'anomaly',
      minKm: 280,
      title: 'Thi Khôi Chặn Đường',
      cn: '尸傀拦截',
      ruleHint: 'Thi Khôi yếu hơn Quỷ Dị thuần túy — xe nâng cấp hoặc hỏa lực đánh tan chúng!',
      text: 'Ba con Thi Khôi mặt xám vác cuốc sắt chắn ngang quốc lộ.',
      choices: [
        {
          label: 'Đạp hết ga húc văng chúng!',
          sub: 'Cần Xe >= Cấp 2 | +700 KP, -5 Điện',
          req: { vehicleTier: 2 },
          effect: { kp: 700, power: -5, hp: -4 },
          result: 'Khung xe bọc thép hất tung đám Thi Khôi!'
        },
        {
          label: 'Chiến đấu bằng Vũ Khí / Kỳ Vật!',
          sub: '-2 Nỏ Tiễn | +850 KP, +1 VL Quỷ Dị',
          req: { bolts: 2 },
          effect: { bolts: -2, hp: -8, kp: 850, anomalyMat: 1 },
          result: 'Hạ gục cả ba con Thi Khôi và thu hồi lõi âm khí!'
        },
        {
          label: 'Lách sang lề đường chạy thoát',
          sub: '+8 Tụt Lại, -10 Thể Lực, +160 KP',
          effect: { gap: 8, stamina: -10, kp: 160 },
          result: 'Thoát thân an toàn.'
        }
      ]
    },
    {
      id: 'anom_opening_door_ghost',
      category: 'anomaly',
      minKm: 420,
      nightOnly: true,
      title: 'Quỷ Mở Cửa',
      cn: '开门诡',
      ruleHint: 'Đừng để bất kỳ cánh cửa nào trên xe mở toang khi nghe tiếng gõ!',
      text: '“Cộc, cộc, cộc...” Một bàn tay lạnh ngắt lần lượt thử vặn cả 5 cánh cửa của chiếc xe giữa đêm khuya.',
      choices: [
        {
          label: 'Khóa chặt bên trong & để Xúc Tu Quái Vật giữ chốt!',
          sub: 'Cần Xe >= Cấp 3 | +1.100 KP, +1 VL Quỷ Dị',
          req: { vehicleTier: 3 },
          effect: { kp: 1100, anomalyMat: 1, sanity: 5 },
          result: 'Quái Vật Bán Tải gầm lên nuốt luôn cánh tay quỷ dị ngoài cửa!'
        },
        {
          label: 'Dùng Kỳ Vật chém thẳng ra ngoài!',
          sub: 'Cần Sài Đao/Bách Quỷ Thực/Hỏa Khí | +1.400 KP, +1 VL Quỷ Dị',
          reqAny: { oddity: ['cleaver', 'baiguishi', 'crossbow'] },
          effect: { kp: 1400, anomalyMat: 1 },
          result: 'Tiếng hét thảm thiết vang lên khi lưỡi đao chặt đứt bàn tay mở cửa!'
        },
        {
          label: 'Tăng tốc rũ bỏ bóng tối',
          sub: '-12 Tinh Thần, -8 Điện, +450 KP',
          effect: { sanity: -12, power: -8, kp: 450 },
          result: 'Thoát được màn gõ cửa kinh hoàng!'
        }
      ]
    },
    {
      id: 'anom_paper_child',
      category: 'anomaly',
      minKm: 120,
      title: 'Tiếng Hát Giấy Khóc Đồng',
      cn: '纸哭童再来',
      ruleHint: 'Ném đồ ngọt hoặc dùng ánh nắng / Kỳ Vật!',
      text: '“Nguyệt nương nương, chiếu quan sàng...” Một hình nhân giấy mỏng dính chặt bên thành xe.',
      choices: [
        {
          label: 'Ném 4 Lương Thực (đồ ngọt) đánh lạc hướng',
          sub: '-4 Lương Thực | +400 KP, an toàn',
          req: { food: 4 },
          effect: { food: -4, kp: 400, sanity: 4 },
          result: '“Hi hi... có kẹo ăn rồi...” Con quỷ buông xe!'
        },
        {
          label: 'Dùng Kỳ Vật / Yên Trảm xé nát hình nhân!',
          sub: 'Cần Kỳ Vật hoặc Chuỗi 3+ | +950 KP, +1 VL Quỷ Dị',
          reqAny: { oddity: ['cleaver', 'baiguishi', 'crossbow'], seqLv: 3 },
          effect: { kp: 950, anomalyMat: 1, sanity: 6 },
          result: 'Hình nhân giấy bốc cháy giữa làn khói đỏ thẫm!'
        },
        {
          label: 'Đẩy tay gạt khỏi xe',
          sub: '-12 Sinh Lực, -10 Tinh Thần, +200 KP',
          effect: { hp: -12, sanity: -10, kp: 200 },
          result: 'Cạnh giấy rạch nhẹ cánh tay bạn trước khi bị gió thổi bay.'
        }
      ]
    },
    {
      id: 'anom_singing_scarecrow',
      category: 'anomaly',
      minKm: 900,
      title: 'Bù Nhìn Hát Ca',
      cn: '唱歌的稻草人',
      ruleHint: 'Phá nhịp điệu bài hát bằng khói, hỏa khí hoặc tốc độ cao.',
      text: 'Con bù nhìn rơm lắc lư giữa đường hát đi hát lại một điệu đồng dao quái đản.',
      choices: [
        {
          label: 'Dùng Kỳ Vật tấn công trực diện!',
          sub: 'Cần Sài Đao/Bách Quỷ Thực/Hỏa Khí | +1.600 KP, +2 VL Quỷ Dị',
          reqAny: { oddity: ['cleaver', 'baiguishi', 'crossbow'] },
          effect: { kp: 1600, anomalyMat: 2, sanity: 6 },
          result: 'Khúc hát đứt gãy chói tai, rớt lại 2 mảnh vật liệu cực hiếm!'
        },
        {
          label: 'Thả khói 3 Thuốc Lá cắt đứt sóng âm',
          sub: '-3 Thuốc Lá | +850 KP, +12 Tinh Thần',
          req: { cigarettes: 3 },
          effect: { cigarettes: -3, kp: 850, sanity: 12 },
          result: 'Lướt qua an toàn không chút xây xát!'
        }
      ]
    },
    {
      id: 'anom_smiling_corpse',
      category: 'anomaly',
      minKm: 1300,
      title: 'Đàn Tiếu Diện Cương (#0317)',
      cn: '笑面僵 · 编号0317',
      ruleHint: 'Đặc tính: Quỷ dị sống theo bầy đàn — đừng để bị bao vây!',
      text: 'Hàng chục xác sống nhe răng cười toe toét tràn từ hai bên khe núi xuống như thủy triều!',
      choices: [
        {
          label: 'Rút Bách Quỷ Thực / Hắc Vô Thường cày KP!',
          sub: 'Cần Bách Quỷ Thực hoặc Hắc Vô Thường | +3.600 KP, +2 VL Quỷ Dị',
          reqAny: { oddity: ['baiguishi', 'blackwuchang'] },
          effect: { kp: 3600, anomalyMat: 2, sanity: 5 },
          result: 'Lưỡi đao gầm vang nuốt chửng cả bầy Tiếu Diện Cương!'
        },
        {
          label: 'Nhấn ga xuyên vòng vây',
          sub: '-10 Điện, +1.200 KP, -8 Sinh Lực',
          effect: { power: -10, kp: 1200, hp: -8 },
          result: 'Phá vây thành công khỏi lũ quỷ cười!'
        }
      ]
    },
    {
      id: 'anom_frogman_scout',
      category: 'anomaly',
      minKm: 2250,
      title: 'Trinh Sát Người Ếch',
      cn: '阴险青蛙人',
      ruleHint: 'Người Ếch cực kỳ xảo quyệt, phải ra đòn dứt khoát bằng Hắc Vô Thường hoặc Chuỗi 5+!',
      text: 'Một bóng Người Ếch da nhớp nháp bám lén dưới gầm xe bạn, lăm le đánh úp sau lưng!',
      choices: [
        {
          label: 'Tung xiềng Hắc Vô Thường hoặc Chuỗi 5+ nghiền nát!',
          sub: 'Cần #00001 Hắc Vô Thường hoặc Chuỗi 5+ | +5.500 KP, +3 VL Quỷ Dị',
          reqAny: { oddity: ['blackwuchang'], seqLv: 5 },
          effect: { kp: 5500, anomalyMat: 3, sanity: 8 },
          result: 'Người Ếch còn chưa kịp há mồm đã bị khóa chặt nghiền thành tro bụi!'
        },
        {
          label: 'Tăng tốc đột ngột & bắn Ngạ Quỷ Đạo / Hỏa Khí',
          sub: '-3 Nỏ Tiễn | +2.800 KP, +1 VL Quỷ Dị, -10 HP',
          req: { bolts: 3 },
          effect: { bolts: -3, kp: 2800, anomalyMat: 1, hp: -10 },
          result: 'Đuổi bay tên trinh sát nham hiểm!'
        }
      ]
    },
    {
      id: 'anom_winter_guard',
      category: 'anomaly',
      minKm: 2480,
      title: 'Quỷ Vệ Của Đông Chi Quỷ Thần',
      cn: '冬之诡神的诡卫',
      ruleHint: 'Quỷ Vệ phát tán hơi lạnh làm chậm dòng chảy thời gian của người thường.',
      text: 'Hơi sương trắng xóa đóng băng cả mặt kính xe! Một gã Quỷ Vệ khoác áo băng đen đứng sừng sững giữa quốc lộ.',
      choices: [
        {
          label: 'Chống trả bằng Phá Cục / Hắc Tâm / Bách Quỷ Thực!',
          sub: 'Cần #00049 Hắc Tâm hoặc #00777 Bách Quỷ Thực hoặc Chuỗi 6 | +7.200 KP, +3 VL Quỷ Dị',
          reqAny: { oddity: ['blackheart', 'baiguishi'], seqLv: 6 },
          effect: { kp: 7200, anomalyMat: 3, hp: -8 },
          result: 'Lưỡi đao chém tan hàn khí của Quỷ Thần! 【Hạ sát Quỷ Vệ: +7.200 KP!】'
        },
        {
          label: 'Đốt 3 Thuốc Lá + Chấp Niệm rút lui an toàn',
          sub: '-3 Thuốc Lá | +2.500 KP, -10 Tinh Thần',
          req: { cigarettes: 3 },
          effect: { cigarettes: -3, kp: 2500, sanity: -10 },
          result: 'Thoát khỏi vùng đóng băng thời gian trong gang tấc!'
        }
      ]
    },

    // --- SCAVENGING EVENTS ---
    {
      id: 'scav_tobacco_shop',
      category: 'scavenge',
      minKm: 0,
      title: 'Tiệm Thuốc Lá & Tạp Hóa Ven Đường',
      cn: '烟酒副食店',
      ruleHint: 'Thuốc lá là tiền tệ quý nhất tận thế và nhiên liệu của Yên Chi Sứ Đồ.',
      text: 'Ánh nắng chiếu rọi ngay quầy kính đầy ắp bao thuốc lá và gói mì ăn liền. Phía sau tiệm tối đen như mực.',
      choices: [
        {
          label: 'Vơ vét nhanh vùng có nắng rồi rút ngay!',
          sub: '+4 Thuốc Lá, +14 Lương Thực, +8 Nước Sạch',
          effect: { cigarettes: 4, food: 14, water: 8, stamina: -6 },
          result: 'Nhét đầy ba lô trước khi ánh nắng rút đi!'
        },
        {
          label: 'Mò vào kho tối lấy thêm hàng',
          sub: '+8 Thuốc Lá, +22 Lương Thực, +1 Thuốc Men | -10 HP, -8 Tinh Thần',
          effect: { cigarettes: 8, food: 22, meds: 1, hp: -10, sanity: -8, kp: 200 },
          result: 'Vồ được cả cây thuốc lá nguyên seal và hộp thuốc y tế!'
        }
      ]
    },
    {
      id: 'scav_scrapyard',
      category: 'scavenge',
      minKm: 50,
      title: 'Bãi Xe Phế Liệu Bên Quốc Lộ',
      cn: '废弃修车场',
      text: 'Hàng chục chiếc ô tô hết xăng và xe máy rỉ sét nằm ngổn ngang giữa nắng trưa.',
      choices: [
        {
          label: 'Tháo dỡ cẩn thận lấy Linh Kiện & Điện',
          sub: '+2 Linh Kiện Xe, +22 Điện, -10 Thể Lực',
          effect: { parts: 2, power: 22, stamina: -10 },
          result: 'Thu được hai cụm phụ tùng ngon lành và bình ắc-quy đầy điện!'
        },
        {
          label: 'Lùng nhanh đỡ tốn sức',
          sub: '+1 Linh Kiện Xe, +10 Điện, +5 Nỏ Tiễn',
          effect: { parts: 1, power: 10, bolts: 5, stamina: -4 },
          result: 'Nhanh gọn, an toàn.'
        }
      ]
    },
    {
      id: 'scav_pharmacy',
      category: 'scavenge',
      minKm: 100,
      title: 'Nhà Thuốc Đổ Nát',
      cn: '破败药房',
      text: 'Biển chữ thập đỏ lủng lẳng trước gió, tầng dưới còn nguyên vài hộp kháng sinh.',
      choices: [
        {
          label: 'Sưu tầm Thuốc Men & Nước Cất',
          sub: '+2 Thuốc Men, +10 Nước Sạch, +8 HP',
          effect: { meds: 2, water: 10, hp: 8, stamina: -6 },
          result: 'Thuốc kháng sinh và nước cất sạch cứu mạng!'
        },
        {
          label: 'Lục tủ lạnh y tế kiếm dung dịch dị thường',
          sub: '+1 Thuốc Men, +1 VL Quỷ Dị, -8 Tinh Thần',
          effect: { meds: 1, anomalyMat: 1, sanity: -8 },
          result: 'Một ống hóa chất phát sáng mờ — cực hợp để rèn Kỳ Vật!'
        }
      ]
    },
    {
      id: 'scav_gas_station',
      category: 'scavenge',
      minKm: 180,
      title: 'Trạm Dịch Vụ & Cửa Hàng Tiện Lợi',
      cn: '高速服务区',
      text: 'Trạm dừng vắng lặng với mái che rộng lớn.',
      choices: [
        {
          label: 'Hốt trọn dãy nước khoáng & pin sạc',
          sub: '+16 Nước Sạch, +14 Lương Thực, +28 Điện',
          effect: { water: 16, food: 14, power: 28, stamina: -8 },
          result: 'Khoang xe nặng trĩu chiến lợi phẩm!'
        },
        {
          label: 'Kiểm tra buồng sửa xe tìm công cụ quý',
          sub: '+2 Linh Kiện, +3 Thuốc Lá, +6 Nỏ Tiễn',
          effect: { parts: 2, cigarettes: 3, bolts: 6, stamina: -8 },
          result: 'Nhặt được hai bộ phụ tùng chuẩn và vài gói thuốc lá.'
        }
      ]
    },
    {
      id: 'scav_supermarket',
      category: 'scavenge',
      minKm: 140,
      title: 'Siêu Thị Ngập Bóng Tối',
      cn: '大型商超',
      text: 'Thiết Sư gầm lên xông vào cửa siêu thị tối om đầy hàng hóa.',
      choices: [
        {
          label: 'Theo sát Thiết Sư đánh nhanh rút gọn',
          sub: '+24 Lương Thực, +18 Nước, +4 Thuốc Lá, +1 LK | -10 HP, +10 Thiết Sư',
          effect: { food: 24, water: 18, cigarettes: 4, parts: 1, hp: -10, npc: { tieshi: 10 }, kp: 260 },
          result: 'Thiết Sư cười ha hả: “Thằng nhóc khá lắm!”'
        },
        {
          label: 'Chỉ lấy hàng quanh cửa kính sáng',
          sub: '+10 Lương Thực, +10 Nước Sạch',
          effect: { food: 10, water: 10 },
          result: 'Thận trọng là trên hết.'
        }
      ]
    },
    {
      id: 'scav_military_crate',
      category: 'scavenge',
      minKm: 350,
      title: 'Thùng Tiếp Tế Quân Sự Rơi Vãi',
      cn: '遗落物资箱',
      text: 'Chiếc xe bọc thép lật nhào dưới mương, rơi ra hòm sắt khóa hờ.',
      choices: [
        {
          label: 'Cạy khóa lấy vũ khí & đạn dược',
          sub: '+12 Nỏ Tiễn, +2 Linh Kiện, +2 Thuốc Men, +240 KP',
          effect: { bolts: 12, parts: 2, meds: 2, kp: 240, stamina: -6 },
          result: 'Toàn đồ tốt còn nguyên bao bì!'
        },
        {
          label: 'Tìm lõi năng lượng & tài liệu Siêu Phàm',
          sub: '+35 Điện, +1 VL Quỷ Dị, +420 KP',
          effect: { power: 35, anomalyMat: 1, kp: 420, stamina: -6 },
          result: 'Lõi pin quân dụng và ghi chép quý về Kỳ Vật!'
        }
      ]
    },
    {
      id: 'scav_abnormal_cache',
      category: 'scavenge',
      minKm: 1100,
      title: 'Mảnh Vỡ Kho Dị Thường',
      cn: '异常项目碎片',
      ruleHint: 'Cơ hội nhặt miễn phí các Kỳ Vật phụ trợ hiếm như Kính Râm #15988 hoặc Kẹp Tóc Bướm #02929!',
      text: 'Một chiếc xe nghiên cứu bị bỏ lại chứa đầy hộp bảo quản dán nhãn “Dị Thường”.',
      choices: [
        {
          label: 'Lấy #15988 Kính Râm Chống Gió Ưa Sạch Sẽ + Vật Liệu',
          sub: 'Nhận #15988 Kính Râm, +2 VL Quỷ Dị, +600 KP',
          effect: { grantOddity: 'sunglasses', anomalyMat: 2, kp: 600 },
          result: 'Kính râm tự động đánh bật mọi hạt bụi bẩn và lọc ánh đỏ Huyết Nguyệt!'
        },
        {
          label: 'Lấy #02929 Kẹp Tóc Bướm Người Chết',
          sub: 'Nhận #02929 Kẹp Tóc Bướm, +1 VL Quỷ Dị, +12 Tinh Thần',
          effect: { grantOddity: 'butterfly', anomalyMat: 1, sanity: 12 },
          result: 'Cánh bướm xanh khẽ rung, bảo hộ tâm trí bạn giữa màn đêm!'
        },
        {
          label: 'Vơ vét sạch Vật Liệu Quỷ Dị & Linh Kiện',
          sub: '+3 VL Quỷ Dị, +3 Linh Kiện, +1.100 KP',
          effect: { anomalyMat: 3, parts: 3, kp: 1100 },
          result: 'Một chuyến thu hoạch cực phẩm!'
        }
      ]
    },

    // --- HUMAN & CONVOY DRAMA ---
    {
      id: 'human_night_thief',
      category: 'convoy',
      minKm: 30,
      nightOnly: true,
      title: 'Kẻ Trộm Vật Tư Nửa Đêm',
      cn: '深夜盗贼',
      text: 'Một bóng người rón rén định rạch ba lô lương thực trên xe bạn lúc 2 giờ sáng!',
      choices: [
        {
          label: 'Nổ nỏ trừng phạt không nương tay!',
          sub: '-1 Nỏ Tiễn | +750 KP, +3 Thuốc Lá, +1 Linh Kiện, +10 Tàn Nhẫn',
          req: { bolts: 1 },
          effect: { bolts: -1, kp: 750, cigarettes: 3, parts: 1, ruthlessness: 10, reputation: 5 },
          result: 'Cả khu trại im phăng phắc. 【Hạ sát kẻ địch: +750 Điểm Sát Lục!】'
        },
        {
          label: 'Đá văng bắt cống nạp vật tư',
          sub: '+2 Thuốc Lá, +8 Lương Thực, +8 Uy Tín',
          effect: { cigarettes: 2, food: 8, reputation: 8 },
          result: 'Tên trộm run rẩy móc sạch túi xin tha mạng.'
        }
      ]
    },
    {
      id: 'human_bandit_ambush',
      category: 'convoy',
      minKm: 150,
      title: 'Nhóm Cướp Chặn Đường Thu Phí',
      cn: '劫匪路障',
      text: 'Vài gã cầm gậy sắt chặn ngang hẻm núi: “Đưa 3 bao thuốc lá hoặc bỏ xe!”',
      choices: [
        {
          label: 'Tấn công phủ đầu! Cày Điểm Sát Lục!',
          sub: '-2 Nỏ Tiễn | +1.150 KP, +4 Thuốc Lá, +2 LK, +15 Lương Thực',
          req: { bolts: 2 },
          effect: { bolts: -2, hp: -8, kp: 1150, cigarettes: 4, parts: 2, food: 15, ruthlessness: 8 },
          result: 'Cú đánh lạnh lùng chớp nhoáng dọn sạch nhóm cướp!'
        },
        {
          label: 'Ném 3 Thuốc Lá rồi chạy thẳng',
          sub: '-3 Thuốc Lá | An toàn tuyệt đối',
          req: { cigarettes: 3 },
          effect: { cigarettes: -3 },
          result: 'Giữ nguyên khoảng cách với đoàn xe là ưu tiên số 1.'
        },
        {
          label: 'Gọi Thiết Sư & Na Na quay lại nghiền nát!',
          sub: 'Cần Thiện Cảm Na Na/Thiết Sư >= 30 | +700 KP, +3 Thuốc Lá, +10 Uy Tín',
          reqAny: { npc: { nana: 30, tieshi: 30 } },
          effect: { kp: 700, cigarettes: 3, reputation: 10 },
          result: 'Ánh kiếm Na Na khiến cả bọn quỳ rạp van xin!'
        }
      ]
    },
    {
      id: 'human_broken_car',
      category: 'convoy',
      minKm: 90,
      title: 'Xe Trong Đoàn Bị Hỏng',
      cn: '机械师显身手',
      text: 'Chiếc SUV chở vật tư bỗng chết máy bốc khói: “Trần Dã, Thợ Cơ Khí ơi, xem giúp đi!”',
      choices: [
        {
          label: 'Giả vờ mày mò rồi dùng Hệ Thống khắc phục',
          sub: '-8 Thể Lực | +20 Uy Tín, +4 Thuốc Lá, +10 Lương Thực, +10 Chử Triệt',
          effect: { stamina: -8, reputation: 20, cigarettes: 4, food: 10, npc: { chuche: 10 } },
          result: 'Mọi người càng tin chắc bạn là Chuỗi Thợ Cơ Khí thực thụ!'
        },
        {
          label: 'Lấy cớ hết phụ tùng, chỉ nhận đổi Linh Kiện',
          sub: '+2 Linh Kiện, +2 Thuốc Lá, +5 Uy Tín',
          effect: { parts: 2, cigarettes: 2, reputation: 5 },
          result: 'Hốt gọn phụ tùng hiếm!'
        }
      ]
    },
    {
      id: 'human_chuche_ration',
      category: 'convoy',
      minKm: 130,
      title: 'Phân Chia Vật Tư Đoàn Xe',
      cn: '分配物资',
      text: 'Chử Triệt mở khoang hậu SUV chia chiến lợi phẩm thu được hôm qua.',
      choices: [
        {
          label: 'Đòi đúng phần xứng đáng của Thợ Cơ Khí!',
          sub: '+14 Lương Thực, +12 Nước Sạch, +3 Thuốc Lá, +1 Linh Kiện',
          effect: { food: 14, water: 12, cigarettes: 3, parts: 1 },
          result: 'Chử Triệt gật đầu nể trọng.'
        },
        {
          label: 'Nhường bớt đồ ăn đổi Uy Tín & Thuốc Lá',
          sub: '+18 Uy Tín, +5 Thuốc Lá, +10 Chử Triệt',
          effect: { reputation: 18, cigarettes: 5, npc: { chuche: 10 } },
          result: 'Nhiều người thầm cảm kích biếu bạn thuốc lá giấu kỹ.'
        }
      ]
    },
    {
      id: 'human_straggler_plea',
      category: 'convoy',
      minKm: 60,
      title: 'Người Sống Sót Xin Đi Nhờ',
      cn: '掉队求救',
      text: 'Một người đàn ông xe gãy trục nằm cạnh lề đường vẫy tay thảm thiết.',
      choices: [
        {
          label: 'Kéo lên thùng xe một đoạn đổi vật tư',
          sub: '-12 Thể Lực | +3 Thuốc Lá, +1 LK, +15 Uy Tín, +6 Tụt Lại',
          effect: { stamina: -12, cigarettes: 3, parts: 1, reputation: 15, gap: 6 },
          result: 'Ông ta trao toàn bộ đồ nghề để cảm tạ.'
        },
        {
          label: 'Tàn nhẫn lướt qua — Không tụt lại!',
          sub: '+8 Tàn Nhẫn, +5 Tinh Thần',
          effect: { ruthlessness: 8, sanity: 5 },
          result: 'Bạn không quay đầu lại.'
        }
      ]
    },
    {
      id: 'human_rival_convoy',
      category: 'convoy',
      minKm: 420,
      title: 'Gặp Gỡ Đoàn Xe Di Cư Khác',
      cn: '遭遇其他车队',
      text: 'Đèn pha của một đoàn xe lạ rọi sáng bên sườn đồi.',
      choices: [
        {
          label: 'Đổi 3 Thuốc Lá lấy 2 VL Quỷ Dị hiếm',
          sub: '-3 Thuốc Lá | +2 VL Quỷ Dị, +1 Linh Kiện',
          req: { cigarettes: 3 },
          effect: { cigarettes: -3, anomalyMat: 2, parts: 1 },
          result: 'Giao dịch chớp nhoáng trong im lặng!'
        },
        {
          label: 'Thám thính tình báo tuyến đường',
          sub: '+15 Tinh Thần, +450 KP, +10 Uy Tín',
          effect: { sanity: 15, kp: 450, reputation: 10 },
          result: 'Nắm rõ ổ quỷ dị phía trước.'
        },
        {
          label: 'Đánh úp nếu dám liều!',
          sub: '-3 Nỏ Tiễn | +1.600 KP, +6 Thuốc Lá, +2 LK, -12 HP',
          req: { bolts: 3 },
          effect: { bolts: -3, hp: -12, kp: 1600, cigarettes: 6, parts: 2, ruthlessness: 12 },
          result: 'Thu hoạch đậm rồi rút vào màn đêm!'
        }
      ]
    },
    {
      id: 'human_pinkgirl_trade',
      category: 'convoy',
      minKm: 520,
      title: 'Giao Dịch Cùng Thiếu Nữ Tóc Hồng',
      cn: '粉毛少女',
      text: 'Cô gái tóc hồng ném một bọc vải nhỏ lên ghế phụ: “Hàng hợp với kiểu người lạnh lùng như anh.”',
      choices: [
        {
          label: 'Mua bằng 2 Thuốc Lá & 10 Lương Thực',
          sub: '-2 Thuốc Lá, -10 Lương Thực | +1 VL Quỷ Dị, +650 KP, +15 Thiện Cảm',
          req: { cigarettes: 2, food: 10 },
          effect: { cigarettes: -2, food: -10, anomalyMat: 1, kp: 650, npc: { pinkgirl: 15 } },
          result: 'Mảnh xương quỷ dị còn ấm nóng — giá quá hời!'
        },
        {
          label: 'Mời cô ấy 1 điếu thuốc giao hảo',
          sub: '-1 Thuốc Lá | +12 Thiện Cảm, +10 Tinh Thần',
          req: { cigarettes: 1 },
          effect: { cigarettes: -1, sanity: 10, npc: { pinkgirl: 12 } },
          result: 'Cô ấy bật cười rít một hơi khói dài rồi vẫy tay.'
        }
      ]
    },
    {
      id: 'human_qiangzi_scheme',
      category: 'convoy',
      minKm: 210,
      title: 'Trò Đểu Của Cường Tử & Giai Giai',
      cn: '心机挑拨',
      text: 'Giai Giai bóng gió trước cả đoàn rằng bạn “giấu thuốc men không chia”.',
      choices: [
        {
          label: 'Chĩa thẳng nỏ tay khiến cả hai im bặt!',
          sub: '+12 Tàn Nhẫn, +12 Uy Tín, +380 KP',
          effect: { ruthlessness: 12, reputation: 12, kp: 380, npc: { qiangzi: -20 } },
          result: 'Không một kẻ nào dám hó hé!'
        },
        {
          label: 'Vạch trần chúng trộm nước sáng nay',
          sub: '+20 Uy Tín, +2 Thuốc Lá, +10 Tinh Thần',
          effect: { reputation: 20, cigarettes: 2, sanity: 10, npc: { qiangzi: -25 } },
          result: 'Cả đoàn đồng loạt quay lưng mắng chửi đôi gian phu!'
        }
      ]
    },
    {
      id: 'convoy_silent_council_loan',
      category: 'convoy',
      minKm: 2000,
      title: 'Khoản Vay Của Nghị Hội Trầm Mặc',
      cn: '第1728章 · 沉默议会的贷款',
      ruleHint: 'Gã trưởng lão lòe loẹt của Nghị Hội Trầm Mặc rất thích cho vay giá cắt cổ...',
      text: 'Một gã trưởng lão ăn mặc sặc sỡ của **Nghị Hội Trầm Mặc** bất ngờ chặn xe mỉm cười: “Khách quý muốn mượn ít vốn lên Chuỗi Sáu không?”',
      choices: [
        {
          label: 'Chấp nhận trao đổi sòng phẳng: 4 Thuốc Lá đổi 4.500 KP!',
          sub: '-4 Thuốc Lá | +4.500 KP, +1 VL Quỷ Dị',
          req: { cigarettes: 4 },
          effect: { cigarettes: -4, kp: 4500, anomalyMat: 1 },
          result: 'Giao dịch kết thúc gọn lẹ — không dính nợ miệng sói!'
        },
        {
          label: 'Lạnh lùng cười khẩy từ chối: Ta có Hệ Thống riêng rồi!',
          sub: '+12 Tinh Thần, +1.500 KP (cảnh giác cao)',
          effect: { sanity: 12, kp: 1500 },
          result: 'Trưởng lão nhún vai rút vào bóng tối.'
        }
      ]
    }
  ];

  const Data = {
    GOAL_KM,
    ZONES,
    VEHICLES,
    MODULES,
    SEQUENCE_TIERS,
    ODDITIES,
    CONVOY_NPCS,
    WEATHERS,
    RADIO_LINES,
    BARTER_ITEMS,
    STORY_EVENTS,
    RANDOM_EVENTS
  };

  root.SHGame = root.SHGame || {};
  root.SHGame.Data = Data;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = Data;
  }
})(typeof window !== 'undefined' ? window : globalThis);
