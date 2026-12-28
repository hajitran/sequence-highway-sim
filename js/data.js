(function (root) {
  'use strict';

  const GOAL_KM = 4500;

  const ZONES = [
    {
      id: 'jiangcheng_outskirts',
      name: 'Ngoại Ô Giang Thành',
      cn: '江城外郊',
      chapters: 'Ch.1–25',
      startKm: 0,
      endKm: 150,
      convoyPace: 12,
      anomalyRate: 0.08,
      sandstormChance: 0.0,
      mistChance: 0.14,
      desc: 'Đoàn xe vừa thoát khỏi Giang Thành. Sóng radio rè rè vang lên lời cảnh báo cuối cùng về Thượng Hỗ.'
    },
    {
      id: 'xinghua_town',
      name: 'Thị Trấn Hạnh Hoa',
      cn: '杏花镇',
      chapters: 'Ch.26–65',
      startKm: 150,
      endKm: 320,
      convoyPace: 16,
      anomalyRate: 0.09,
      sandstormChance: 0.0,
      mistChance: 0.2,
      desc: 'Bảng hiệu đen chữ trắng rợn người. Ban ngày còn có chút ánh nắng giữ mạng, nhưng bóng tối đang nuốt dần từng cửa tiệm.'
    },
    {
      id: 'changshou_mist',
      name: 'Thôn Trường Thọ & Sương Mù',
      cn: '长寿村 · 迷雾公路',
      chapters: 'Ch.66–140',
      startKm: 320,
      endKm: 550,
      convoyPace: 22,
      anomalyRate: 0.1,
      sandstormChance: 0.04,
      mistChance: 0.34,
      desc: 'Ngôi làng không có lấy một người sống. Tiếng khôi lỗi cọt kẹt vang lên sau cánh cửa gỗ mục — tụt lại là chết!'
    },
    {
      id: 'wind_desert',
      name: 'Sa Mạc Phong Sa',
      cn: '风沙荒漠',
      chapters: 'Ch.141–230',
      startKm: 550,
      endKm: 820,
      convoyPace: 28,
      anomalyRate: 0.09,
      sandstormChance: 0.38,
      mistChance: 0.12,
      desc: 'Bão cát mù trời, Bọ Cạp Mặt Người rình rập dưới lớp cát đỏ. Nhân tâm ở đây còn độc hơn cả quỷ dị.'
    },
    {
      id: 'legend_oasis',
      name: 'Ốc Đảo Truyền Thuyết',
      cn: '传说绿洲',
      chapters: 'Ch.231–370',
      startKm: 820,
      endKm: 1120,
      convoyPace: 34,
      anomalyRate: 0.1,
      sandstormChance: 0.22,
      mistChance: 0.2,
      desc: 'Nơi từng được gọi là thiên đường nhờ bốn vị Lĩnh Lộ Giả... cho đến khi còi báo động phòng không rú lên điên dại.'
    },
    {
      id: 'baiguishi_road',
      name: 'Bách Quỷ Chi Lộ',
      cn: '百鬼喰之路',
      chapters: 'Ch.371–540',
      startKm: 1120,
      endKm: 1420,
      convoyPace: 40,
      anomalyRate: 0.11,
      sandstormChance: 0.12,
      mistChance: 0.3,
      desc: 'Tăng Ác vỡ nát, Bách Quỷ Thực ra đời. Từ đây trở đi, không còn chuyện giảng đạo lý với quỷ dị nữa!'
    },
    {
      id: 'cloud_corpse_forest',
      name: 'Vân Trung & Rừng Thi Đầu Người',
      cn: '云中 · 人头尸林',
      chapters: 'Ch.541–800',
      startKm: 1420,
      endKm: 1720,
      convoyPace: 46,
      anomalyRate: 0.12,
      sandstormChance: 0.08,
      mistChance: 0.38,
      desc: 'Hàng ngàn đầu người treo lủng lẳng trên cành khô. Bù Nhìn Hát Ca lững thững giữa đêm dưới ánh Huyết Nguyệt.'
    },
    {
      id: 'prison_district',
      name: 'Khu Giam Thiên Thủ Giám Ngục',
      cn: '千手监狱长监区',
      chapters: 'Ch.801–1080',
      startKm: 1720,
      endKm: 2020,
      convoyPace: 52,
      anomalyRate: 0.13,
      sandstormChance: 0.05,
      mistChance: 0.32,
      desc: 'Khu giam quỷ dị của Thiên Thủ Giám Ngục Trưởng. Nơi những đoàn xe lớn cũng chỉ là con mồi trong lồng.'
    },
    {
      id: 'mechanical_city',
      name: 'Thành Phố Cơ Giới',
      cn: '机械之城',
      chapters: 'Ch.1081–1350',
      startKm: 2020,
      endKm: 2320,
      convoyPace: 58,
      anomalyRate: 0.12,
      sandstormChance: 0.05,
      mistChance: 0.25,
      desc: 'Bức tường sắt thép giam giữ #00001 Hắc Vô Thường. Lão già Nghị Hội Trầm Mặc cười hiền nhưng dao giấu sau lưng.'
    },
    {
      id: 'fudu_tide',
      name: 'Phù Đô · Quỷ Dị Triều Tịch',
      cn: '浮都 · 诡异潮汐',
      chapters: 'Ch.1351–1580',
      startKm: 2320,
      endKm: 2600,
      convoyPace: 64,
      anomalyRate: 0.14,
      sandstormChance: 0.06,
      mistChance: 0.36,
      desc: 'Triều tịch đổ bộ! Quỷ Vệ của Hạ Chi Quỷ Thần và lũ Người Ếch nham hiểm vây kín từng góc phố.'
    },
    {
      id: 'infinite_domain',
      name: 'Kho Dị Thường & Vô Hạn Quỷ Vực',
      cn: '编号002 · 无限诡域',
      chapters: 'Ch.1581–1715',
      startKm: 2600,
      endKm: 2820,
      convoyPace: 70,
      anomalyRate: 0.15,
      sandstormChance: 0.04,
      mistChance: 0.42,
      desc: 'Chấp Niệm 0213, súng Ngạ Quỷ Đạo (#01956) và bí mật động trời về #00002 Trùng Động Quỷ Dị cùng Thần Cách!'
    },
    {
      id: 'eighteen_hell',
      name: 'Thập Bát Tầng Địa Ngục · Tầng 5 → 4',
      cn: '十八层地狱 · 第五层→第四层',
      chapters: 'Ch.1716–1792',
      startKm: 2820,
      endKm: 3150,
      convoyPace: 74,
      anomalyRate: 0.16,
      sandstormChance: 0.0,
      mistChance: 0.45,
      desc: 'Thành Phố Cơ Giới rơi từ Tầng 5 (Hương Xuyên) xuống Tầng 4 (03:59:59)! Quả Trứng Thu Thần lấp ló tầng mây — phía trước là Nhất Tuyến Lô 5 đầu, Tân Nhân Loại 001 Quỷ Phật, Tề Thất tung át chủ bài và Phạm Hòe đăng lâm Danh Sách 6!'
    },
    {
      id: 'autumn_winter_palace',
      name: 'Thu & Đông Quỷ Thần Điện',
      cn: '秋冬诡神殿 · 序列七',
      chapters: 'Hậu Ch.1792 · DS7',
      startKm: 3150,
      endKm: 3600,
      convoyPace: 78,
      anomalyRate: 0.16,
      sandstormChance: 0.02,
      mistChance: 0.42,
      desc: 'Băng tuyết thời gian đóng cứng từng hơi thở. Nơi nhân loại lần đầu tiên dám giăng bẫy săn ngược một vị Quỷ Thần!'
    },
    {
      id: 'wormhole_002',
      name: 'Trùng Động #00002 · Vô Hạn Quỷ Vực',
      cn: '编号002 · 序列八',
      chapters: 'Trùng Động · DS8',
      startKm: 3600,
      endKm: 4050,
      convoyPace: 82,
      anomalyRate: 0.17,
      sandstormChance: 0.0,
      mistChance: 0.46,
      desc: 'Lao thẳng xe qua khe nứt không gian #00002! Chân thân Nghị Hội Trầm Mặc lộ diện giữa biển máu và tiếng gào của Bách Quỷ Thực.'
    },
    {
      id: 'godhood_gate',
      name: 'Thế Giới Chân Thật · Thần Vị Chi Môn',
      cn: '真实世界 · 序列九神位',
      chapters: 'Thần Vị · DS9',
      startKm: 4050,
      endKm: 4500,
      convoyPace: 86,
      anomalyRate: 0.18,
      sandstormChance: 0.0,
      mistChance: 0.48,
      desc: 'Tứ Đại Quỷ Thần đồng loạt hàng lâm! Chỉ một bước nữa thôi — Danh Sách 9 Thành Thần... và đôi mắt lạnh lẽo của Danh Sách 0 phía trên vòm trời!'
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
      desc: 'Chiếc xe đạp gỉ sét duy nhất còn lại trong nhà xe. Không tốn xăng, nhưng đạp rạc cả chân cũng khó theo kịp đoàn.'
    },
    {
      tier: 1,
      name: 'Xe Ba Gác Địa Hình Trợ Lực',
      cn: '省力越野三轮车',
      kpCost: 300,
      hours: 3,
      maxPartsDiscount: 0,
      speed: 21,
      cargo: 75,
      staminaCost: 1.1,
      powerCost: 0,
      defense: 1,
      mistImmune: false,
      grantOddity: null,
      promotePickupRank: null,
      desc: 'Ba bánh lốp địa hình rộng, thùng chở hàng lớn và bộ truyền động trợ lực nhẹ đến khó tin.'
    },
    {
      tier: 2,
      name: 'Xe Ba Gác Điện Có Mui',
      cn: '棚装电动三轮车',
      kpCost: 1200,
      hours: 7,
      maxPartsDiscount: 3,
      speed: 33,
      cargo: 140,
      staminaCost: 0.3,
      powerCost: 1.5,
      defense: 3,
      mistImmune: false,
      grantOddity: null,
      promotePickupRank: null,
      desc: 'Mái che nắng sương, đèn pha chói mắt và mô-tơ điện lai cơ. Dùng Linh Kiện giảm tới 35% Điểm Sát Lục.'
    },
    {
      tier: 3,
      name: 'Bán Tải Tận Thế',
      cn: '末日皮卡 · 奇物2899',
      kpCost: 3200,
      hours: 11,
      maxPartsDiscount: 5,
      speed: 48,
      cargo: 250,
      staminaCost: 0.1,
      powerCost: 2.4,
      defense: 6,
      mistImmune: false,
      grantOddity: 'pickup',
      promotePickupRank: 0,
      desc: 'Chiến xa bán tải bọc thép, thức tỉnh linh tính Kỳ Vật #02899! Từ nay kẻ nào chắn đường chỉ có nước bay lên trời.'
    },
    {
      tier: 4,
      name: 'Quái Vật Bán Tải',
      cn: '怪物皮卡 · 编号0899',
      kpCost: 6800,
      hours: 16,
      maxPartsDiscount: 7,
      speed: 68,
      cargo: 420,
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
      cn: '怪物皮卡 · 编号0785 → 0199',
      kpCost: 13500,
      hours: 22,
      maxPartsDiscount: 10,
      speed: 92,
      cargo: 640,
      staminaCost: 0,
      powerCost: 3.5,
      defense: 22,
      mistImmune: true,
      grantOddity: 'pickup',
      promotePickupRank: 4,
      desc: 'Đỉnh cao tiến hóa #00785 Thần Chi Xúc Tu! Xé nát màn sương quỷ dị bình thường — đủ sức lao xuyên Trùng Động #00002!'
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
        { name: 'Chăn Hằng Nhiệt', kp: 150, hours: 2, parts: 0, effect: 'Giảm 35% mất Tinh Thần ban đêm.' },
        { name: 'Chăn Dệt Tị Hàn', kp: 550, hours: 4, parts: 1, effect: 'Giảm 60% mất Tinh Thần đêm, hồi thêm Sinh Lực khi cắm trại.' },
        { name: 'Ma Thảm Chống Quỷ', kp: 1500, hours: 6, parts: 2, effect: 'Giảm 85% áp lực đêm và chặn 1 phần ô nhiễm Huyết Nguyệt.' }
      ]
    },
    {
      id: 'canopy',
      name: 'Mái Che / Giáp Kết Giới',
      cn: '遮阳帘 → 结界装甲',
      icon: '🛡️',
      levels: [
        { name: 'Bạt Che Nắng Rách', kp: 0, hours: 0, parts: 0, effect: 'Chưa nâng cấp.' },
        { name: 'Mui Bạt Cách Âm', kp: 250, hours: 3, parts: 1, effect: 'Giảm 25% sát thương Bão Cát & Sương Mù.' },
        { name: 'Mái Vòm Cách Quỷ', kp: 850, hours: 5, parts: 2, effect: 'Giảm 50% sát thương thời tiết & Huyết Nguyệt.' },
        { name: 'Giáp Kết Giới', kp: 2400, hours: 8, parts: 3, effect: 'Giảm 75% sát thương Quỷ Dị môi trường, +4 Phòng Thủ.' }
      ]
    },
    {
      id: 'solar',
      name: 'Hệ Thống Điện Mặt Trời',
      cn: '太阳能电力系统',
      icon: '⚡',
      levels: [
        { name: 'Chưa Có Pin', kp: 0, hours: 0, parts: 0, effect: 'Chưa tự nạp điện.' },
        { name: 'Pin Mặt Trời Cũ', kp: 320, hours: 3, parts: 1, effect: 'Tự hồi +2.8 Điện/giờ ban ngày.' },
        { name: 'Dàn Pin Năng Lượng', kp: 1050, hours: 6, parts: 2, effect: 'Tự hồi +5.8 Điện/giờ ban ngày, +1.5 ban đêm.' },
        { name: 'Mạng Điện Vĩnh Trú', kp: 2600, hours: 9, parts: 3, effect: 'Tự hồi +10.0 Điện/giờ ngày & +4.0 đêm, tăng giới hạn Điện.' }
      ]
    },
    {
      id: 'ecofarm',
      name: 'Lọc Nước & Nông Trại Mini',
      cn: '自动净水 → 生态农场',
      icon: '🌱',
      levels: [
        { name: 'Bếp Cắm Trại & Nồi Cũ', kp: 0, hours: 0, parts: 0, effect: 'Chỉ nấu ăn thủ công.' },
        { name: 'Máy Lọc Nước Tự Động', kp: 450, hours: 4, parts: 1, effect: 'Tự tạo +6 Nước Sạch mỗi sáng.' },
        { name: 'Khoang Thủy Canh Mini', kp: 1300, hours: 6, parts: 2, effect: 'Tự tạo +11 Nước & +9 Lương Thực mỗi sáng.' },
        { name: 'Nông Trại Sinh Thái Mini', kp: 3100, hours: 10, parts: 3, effect: 'Tự tạo +18 Nước & +16 Lương Thực mỗi sáng, +5 Tinh Thần.' }
      ]
    },
    {
      id: 'weapon',
      name: 'Vũ Khí Phòng Thân / Hỏa Khí',
      cn: '手弩 → 奇物7125',
      icon: '🏹',
      levels: [
        { name: 'Nỏ Tay Thường', kp: 0, hours: 0, parts: 0, effect: 'Chỉ có tác dụng với người thường.' },
        { name: 'Nỏ Lực Cải Tiến', kp: 380, hours: 3, parts: 1, effect: '+35% hiệu quả chiến đấu với kẻ cướp, tiết kiệm nỏ tiễn.' },
        { name: 'Nỏ Lực Xuyên Giáp', kp: 1100, hours: 5, parts: 2, effect: '+75% chiến đấu, bắt đầu gây khựng nhẹ cho Quỷ Dị yếu.' },
        { name: 'Hỏa Khí Kỳ Vật #07125', kp: 2900, hours: 8, parts: 3, effect: 'Thức tỉnh Kỳ Vật #07125! Đả thương trực tiếp Quỷ Dị và kiếm nhiều KP.' }
      ]
    },
    {
      id: 'toolkit',
      name: 'Bộ Đồ Nghề Thợ Cơ Khí',
      cn: '维修工具 → 机械工坊',
      icon: '🔧',
      levels: [
        { name: 'Cờ Lê Rỉ Sét', kp: 0, hours: 0, parts: 0, effect: 'Sửa chữa cơ bản.' },
        { name: 'Bộ Đồ Nghề Cơ Khí', kp: 260, hours: 2, parts: 1, effect: 'Giảm 8% KP nâng cấp, +100% thưởng giả làm Thợ Cơ Khí.' },
        { name: 'Hòm Đồ Chế Tác', kp: 900, hours: 5, parts: 2, effect: 'Giảm 16% KP nâng cấp, tăng mạnh Linh Kiện khi sưu tầm.' },
        { name: 'Xưởng Chế Tác Di Động', kp: 2200, hours: 7, parts: 3, effect: 'Giảm 24% KP nâng cấp, mở khóa kiếm Vật Liệu Quỷ Dị hiếm.' }
      ]
    }
  ];

  // Shared costs for Danh Sách 1 -> Danh Sách 9 (Thành Thần!)
  const SEQUENCE_COSTS = [
    { lv: 0, kpCost: 0, cigCost: 0, matCost: 0, anomalyBonus: 0, kpBonus: 0 },
    { lv: 1, kpCost: 450, cigCost: 5, matCost: 0, anomalyBonus: 0.16, kpBonus: 0.12 },
    { lv: 2, kpCost: 1100, cigCost: 8, matCost: 0, anomalyBonus: 0.3, kpBonus: 0.22 },
    { lv: 3, kpCost: 2400, cigCost: 12, matCost: 0, anomalyBonus: 0.45, kpBonus: 0.36 },
    { lv: 4, kpCost: 4800, cigCost: 16, matCost: 0, anomalyBonus: 0.62, kpBonus: 0.52 },
    { lv: 5, kpCost: 9000, cigCost: 22, matCost: 0, anomalyBonus: 0.8, kpBonus: 0.72 },
    { lv: 6, kpCost: 16000, cigCost: 30, matCost: 0, anomalyBonus: 1.0, kpBonus: 0.95 },
    { lv: 7, kpCost: 28000, cigCost: 40, matCost: 4, anomalyBonus: 1.3, kpBonus: 1.25 },
    { lv: 8, kpCost: 52000, cigCost: 55, matCost: 6, anomalyBonus: 1.65, kpBonus: 1.65 },
    { lv: 9, kpCost: 95000, cigCost: 75, matCost: 10, anomalyBonus: 2.2, kpBonus: 2.3 }
  ];

  // Shared DS0-DS2 base for Con Đường Siêu Phàm · Yên Chi Sứ Đồ
  const SEQUENCE_BASE = [
    {
      lv: 0,
      name: 'Chưa Thức Tỉnh (Người Thường)',
      shortName: 'Phàm Nhân',
      cn: '未觉醒',
      skill: 'Hút Thuốc (1 điếu): Bình ổn tinh thần (+12 Tinh Thần, +4 Thể Lực).',
      desc: 'Một thằng nhóc bình thường đạp Nhị Bát giữa tận thế — chỉ có Hệ Thống và vỏ bọc "Thợ Cơ Khí Giả".'
    },
    {
      lv: 1,
      name: 'DS1: Yên Đồ',
      shortName: 'Yên Đồ',
      cn: '超凡途径 · 烟徒',
      skill: 'Mở khóa Yên Ẩn (2 điếu): Yên Khí Mê Vụ & Yên Khí Mô Phỏng che giấu sinh khí 8h.',
      desc: 'Cấp thấp: Châm điếu thuốc, nhả làn khói xám. Đổi lấy khả năng sống sót, thị lực mắt trái mờ đi từng ngày.'
    },
    {
      lv: 2,
      name: 'DS2: Vụ Chướng Sư',
      shortName: 'Vụ Chướng Sư',
      cn: '超凡途径 · 雾障师',
      skill: 'Bị động: Tuyệt Đối Tức Bế, Yên Khí Phân Thân & Tam Nhật Nhất Khí · Quy Yên.',
      desc: 'Một hơi khói nuốt gọn trăm mét! Từ đây trở đi, rẽ nhánh Danh Sách 3 bắt đầu lộ diện...'
    }
  ];

  // 3 Selectable Canonical Pathways from Danh Sách 3 -> Danh Sách 9 (Thành Thần)
  const PATHWAY_BRANCHES = {
    bloodmoon: {
      id: 'bloodmoon',
      name: 'Nhánh Cấm Kỵ #3 · Huyết Nguyệt Chi Chủ (Chính Tuyến)',
      shortName: 'Huyết Nguyệt Chủ',
      cn: '绯咒 → 恐惧 → 噬神 → 血月之主',
      color: '#ef4444',
      tagline: 'Chính tuyến Trần Dã trong nguyên tác — nhánh duy nhất của Yên Đồ được xác nhận chắc chắn đi tới Thần Vị DS9!',
      domainSkill: 'Thần Vực: Huyết Nguyệt Giáng Lâm',
      tiers: [
        ...SEQUENCE_BASE,
        { lv: 3, name: 'DS3: Phi Chú', shortName: 'Phi Chú', cn: '血月之主序列3 · 绯咒', skill: 'Mở khóa Yên Trảm (3 điếu): Năng lực Huyết Nguyệt Chúc Phúc, khắc chế & đoạt chiêu của Huyết Nguyệt Chi Tử!', desc: 'Nguyên tác: Trong hai nhánh Mê Vụ Chi Chủ & Huyết Nguyệt Chi Chủ, Trần Dã chọn con đường bị thế giới ghét bỏ như phản diện!' },
        { lv: 4, name: 'DS4: Khủng Cụ', shortName: 'Khủng Cụ', cn: '血月之主序列4 · 恐惧', skill: 'Bị động: Hấp thụ nỗi sợ hóa thành sức mạnh tuyệt đối! Đêm Huyết Nguyệt giảm 90% áp lực tinh thần.', desc: 'Nguyên tác: Tên danh sách bản mệnh chính là KHỦNG CỤ — vừa đột phá đã đứng hàng cao vị trong nhóm Danh Sách 4!' },
        { lv: 5, name: 'DS5: Phệ Thần', shortName: 'Phệ Thần', cn: '血月之主序列5 · 噬神', skill: 'Bị động: Át chủ bài Trảm Thần! Đủ sức khiến Xuân Chi Quỷ Thần (Đệ Nhị) phải khiếp sợ!', desc: 'Đi lên từ bí ẩn DS5 khiến cả Tứ Đại Quỷ Thần phải sớm hạ phàm vây giết Trần Dã.' },
        { lv: 6, name: 'DS6: Kiếp Nguyệt', shortName: 'Kiếp Nguyệt', cn: '血月之主序列6 · 劫月', skill: 'Bị động: Cắt đứt gia tốc thời gian của Đông Chi Quỷ Thần, chuẩn bị chạm tới thần vị!', desc: 'Đột phá bằng Chấp Niệm 0213 giữa Đệ Tam Ba Quỷ Dị Triều Tịch!' },
        { lv: 7, name: 'DS7: Tai Ách', shortName: 'Tai Ách', cn: '血月之主序列7 · 灾厄', skill: 'Mở khóa Thần Vực (G · 5 điếu): Huyết Nguyệt Giáng Lâm áp chế toàn bộ Quỷ Vệ!', desc: 'Cấp Cao: Một bước chân rời khỏi giới hạn nhân loại, mang tai ách phủ lên đầu kẻ ngáng đường.' },
        { lv: 8, name: 'DS8: Vĩnh Dạ', shortName: 'Vĩnh Dạ', cn: '血月之主序列8 · 永夜', skill: 'Bị động tối thượng: Hút trọn sát khí Triều Tịch & xé rách Trùng Động #00002!', desc: 'Bán thần đêm đỏ — màn đêm vĩnh hằng trải rộng từ mặt đất lên tận tầng mây.' },
        { lv: 9, name: 'DS9: Huyết Nguyệt Chi Chủ', shortName: 'Huyết Nguyệt Chủ', cn: '序列九 · 血月之主', skill: 'THÀNH THẦN: Ngươi chính là vầng Huyết Nguyệt treo trên đỉnh đầu nhân gian và Tứ Đại Quỷ Thần!', desc: 'Nguyên tác xác nhận: Con đường duy nhất của Yên Đồ chắc chắn đăng lâm Thần Vị Danh Sách 9!' }
      ]
    },
    mist: {
      id: 'mist',
      name: 'Nhánh Mê Vụ Chi Chủ',
      shortName: 'Mê Vụ Chi Chủ',
      cn: '迷雾之主 → 雾域主宰 → 迷雾之神',
      color: '#22d3ee',
      tagline: 'Nhánh rẽ chính thức #2 từ Thôn Thần Tượng (Ch.203) — Lấy sương mù làm lãnh địa, ẩn mình chi phối chiến trường!',
      domainSkill: 'Thần Vực: Vụ Hải Tịch Diệt',
      tiers: [
        ...SEQUENCE_BASE,
        { lv: 3, name: 'DS3: Mê Vụ Chi Chủ', shortName: 'Mê Vụ Chi Chủ', cn: '分支 · 迷雾之主', skill: 'Mở khóa Yên Trảm (3 điếu): Biển sương mù bủa vây, kẻ địch mất hoàn toàn phương hướng!', desc: 'Nguyên tác Ch.203: Tên nhánh rẽ chính thức được Thôn Trưởng Đầu To nhắc tới.' },
        { lv: 4, name: 'DS4: Vụ Hải Hành Giả', shortName: 'Vụ Hải Hành Giả', cn: '序列四 · 雾海行者', skill: 'Bị động: Di chuyển tự tại trong sương mù quỷ dị, tăng mạnh né tránh & kháng ô nhiễm.', desc: 'Sương mù của quốc lộ không còn là tử địa — mà là sân nhà của ngươi.' },
        { lv: 5, name: 'DS5: Ẩn Vụ Chi Ảnh', shortName: 'Ẩn Vụ Chi Ảnh', cn: '序列五 · 隐雾之影', skill: 'Bị động: Phân thân khói sương đủ sức lừa cả Giám Ngục Trưởng & Quỷ Vệ!', desc: 'Bóng người trong sương thật giả khó lường — chết rồi vẫn có thể hóa khói trở lại.' },
        { lv: 6, name: 'DS6: Vô Giới Mê Chướng', shortName: 'Vô Giới Mê Chướng', cn: '序列六 · 无界迷障', skill: 'Bị động: Cô lập vùng thời gian của Đông Chi Quỷ Thần bên trong màn sương vô tận!', desc: 'Chạm tới ngưỡng giới hạn của nhân loại giữa Đệ Tam Ba Triều Tịch.' },
        { lv: 7, name: 'DS7: Vụ Vực Chủ Tể', shortName: 'Vụ Vực Chủ Tể', cn: '序列七 · 雾域主宰', skill: 'Mở khóa Thần Vực (G · 5 điếu): Vụ Hải Tịch Diệt nhấn chìm cả 33 Quỷ Vệ!', desc: 'Cấp Cao: Sương mù không chỉ che giấu, mà còn nuốt chửng cả thần tính.' },
        { lv: 8, name: 'DS8: Vạn Vụ Quy Nhất', shortName: 'Vạn Vụ Quy Nhất', cn: '序列八 · 万雾归一', skill: 'Bị động tối thượng: Thu gom toàn bộ sương mù trên tuyến quốc lộ làm vũ khí!', desc: 'Chúa tể thực sự của làn sương từng nuốt chửng biết bao đoàn xe.' },
        { lv: 9, name: 'DS9: Mê Vụ Chi Thần', shortName: 'Mê Vụ Chi Thần', cn: '序列九 · 迷雾之神', skill: 'THÀNH THẦN: Một hơi thở tạo thành Vô Hạn Quỷ Vực, viết lại Thiết Luật quốc lộ!', desc: 'Từ người chạy trốn sương mù… thành chính vị Thần thống ngự màn sương!' }
      ]
    },
    ash: {
      id: 'ash',
      name: 'Nhánh Yên Chi Sứ Đồ (Phá Giới Tàn Khuyết)',
      shortName: 'Yên Chi Sứ Đồ',
      cn: '烟之使徒 → 薪火使徒 → 太初灰烬',
      color: '#f59e0b',
      tagline: 'Nguyên tác là chuỗi tàn khuyết dừng ở DS4 — nhưng với Hệ Thống Nâng Cấp, cứ đi thẳng tới DS9!',
      domainSkill: 'Thần Vực: Phần Yên Chi Giới',
      tiers: [
        ...SEQUENCE_BASE,
        { lv: 3, name: 'DS3: Tịch Yên Sứ', shortName: 'Tịch Yên Sứ', cn: '分支 · 寂烟使', skill: 'Mở khóa Yên Trảm (3 điếu): Tàn lửa âm ỉ thiêu đốt linh thể Quỷ Dị.', desc: 'Trung thành với con đường đầu tiên của Yên Chi Sứ Đồ.' },
        { lv: 4, name: 'DS4: Phần Yên Giả', shortName: 'Phần Yên Giả', cn: '序列四 · 焚烟者', skill: 'Bị động: Kháng lạnh Đông Chi Quỷ Thần và thiêu rụi ký sinh.', desc: 'Nguyên tác: Giới hạn gốc của chuỗi tàn khuyết Yên Chi Sứ Đồ! Hệ Thống mở khóa bước tiếp.' },
        { lv: 5, name: 'DS5: Hôi Tẫn Hành Giả', shortName: 'Hôi Tẫn Hành', cn: '序列五 · 灰烬行者', skill: 'Bị động: Hệ Thống phá vỡ vách ngăn chuỗi tàn khuyết! Khói lửa hóa áo giáp.', desc: 'Đi qua nơi người xưa chưa từng dám bước!' },
        { lv: 6, name: 'DS6: Tân Hỏa Sứ Đồ', shortName: 'Tân Hỏa Sứ Đồ', cn: '序列六 · 薪火使徒', skill: 'Bị động: Cộng hưởng Ác Quỷ Tân Hỏa — đốt ngược thời gian đóng băng!', desc: 'Mượn lửa Ác Quỷ Tân Hỏa thắp sáng cả đêm Phù Đô.' },
        { lv: 7, name: 'DS7: Vĩnh Hằng Phần Lô', shortName: 'Phần Lô', cn: '序列七 · 永恒焚炉', skill: 'Mở khóa Thần Vực (G · 5 điếu): Phần Yên Chi Giới thiêu rụi mọi quỷ dị quanh xe!', desc: 'Cấp Cao: Cơ thể hóa thành lò luyện bất diệt, nuốt khói nhả thần hỏa!' },
        { lv: 8, name: 'DS8: Tẫn Diệt Chi Chủ', shortName: 'Tẫn Diệt Chủ', cn: '序列八 · 烬灭之主', skill: 'Bị động: Một tia lửa thiêu rách cả một tầng của Thập Bát Tầng Địa Ngục!', desc: 'Áp sát Thần Vị từ con đường từng bị xem là phế bỏ!' },
        { lv: 9, name: 'DS9: Thái Sơ Hôi Tẫn', shortName: 'Thái Sơ Hôi Tẫn', cn: '序列九 · 太初灰烬', skill: 'THÀNH THẦN: Vạn vật sinh ra từ lửa và trở về tro tàn dưới chân ngươi!', desc: 'Chuỗi tàn khuyết? Dưới tay Hệ Thống, nó thành con đường Thái Sơ Hôi Tẫn!' }
      ]
    }
  };

  // Default SEQUENCE_TIERS alias -> Trần Dã's true canonical pathway (Huyết Nguyệt Chi Chủ)
  const SEQUENCE_TIERS = PATHWAY_BRANCHES.bloodmoon.tiers;

  // Canonical Novel Pathway Rarities (weights sum to 100.0 across 46 pathways)
  const PATHWAY_RARITIES = {
    common: { id: 'common', label: 'Phổ Thông', color: '#94a3b8', chance: 46, bg: 'rgba(148, 163, 184, 0.16)' },
    rare: { id: 'rare', label: 'Hiếm', color: '#38bdf8', chance: 30, bg: 'rgba(56, 189, 248, 0.16)' },
    epic: { id: 'epic', label: 'Cực Hiếm', color: '#c084fc', chance: 18, bg: 'rgba(192, 132, 252, 0.18)' },
    mythic: { id: 'mythic', label: 'Truyền Thuyết · Cấm Kỵ', color: '#fbbf24', chance: 6, bg: 'rgba(251, 191, 36, 0.2)' }
  };

  // All 46 Canonical Supernatural Pathways from 序列公路：不要掉队！
  const ALL_PATHWAYS = [
    // --- COMMON (10 pathways · 46.0%) ---
    {
      id: 'mechanic', name: 'Thợ Cơ Khí', cn: '机械师序列', icon: '🔧', color: '#60a5fa',
      rarity: 'common', weight: 6.0, category: 'Hỗ Trợ', owner: 'Hạ Bác (Thợ Cơ Khí) / Vỏ bọc Trần Dã',
      desc: 'Xương sống kỹ thuật của mọi đoàn xe trên quốc lộ tận thế. Đột phá DS4 thức tỉnh Cơ Giới Kỳ Tích.',
      bonusText: 'Giảm 15% KP nâng cấp, +40% thưởng sửa xe đoàn',
      bonuses: { upgradeDiscount: 0.15, mechanicBoost: 0.4, forgeDiscount: 0.08 },
      skills: { veil: { icon: '🛠️', name: 'Ngụy Trang Cơ Giới' }, strike: { icon: '⚡', name: 'Xung Điện Phá Giáp' }, domain: { icon: '🏭', name: 'Cơ Giới Kỳ Tích' } },
      steps: ['Học Đồ Cơ Khí', 'Kỹ Sư Chế Tạo', 'Đại Sư Cải Trang', 'Cơ Giới Kỳ Tích', 'Lõi Động Cơ Thần', 'Chú Tạo Cự Pháo', 'Quân Đoàn Cương Thiết', 'Chúa Tể Cơ Giới', 'Cơ Giới Chân Thần']
    },
    {
      id: 'athlete', name: 'Vận Động Viên', cn: '运动员序列', icon: '🏃', color: '#34d399',
      rarity: 'common', weight: 6.0, category: 'Sinh Tồn', owner: 'Từ Lâm Hạo',
      desc: 'Thân thể bộc phát tốc độ và sức bền phi thường, sinh ra để không bao giờ tụt lại phía sau.',
      bonusText: '+14% tốc độ di chuyển, giảm 20% tăng Tụt Lại',
      bonuses: { speedBonus: 0.14, gapResist: 0.2, scavengeBonus: 0.1 },
      skills: { veil: { icon: '💨', name: 'Bứt Tốc Vô Ảnh' }, strike: { icon: '⚡', name: 'Cực Tốc Đột Kích' }, domain: { icon: '🏆', name: 'Vĩnh Động Thân Thể' } },
      steps: ['Kiện Tướng', 'Phi Nhân Cự Ly', 'Bạo Phát Cực Hạn', 'Siêu Phàm Phá Phong', 'Thuấn Ảnh Liệp Thủ', 'Thời Không Tốc Ảnh', 'Vĩnh Động Hành Giả', 'Phá Giới Tốc Thần', 'Cực Tốc Chi Thần']
    },
    {
      id: 'boxer', name: 'Quyền Sư', cn: '拳师序列', icon: '🥊', color: '#f97316',
      rarity: 'common', weight: 5.0, category: 'Chiến Đấu', owner: 'Đinh Đông / Hữu Hổ (Đoàn Lang Quần)',
      desc: 'Chuỗi chiến đấu trực diện mạnh mẽ ngang ngửa Thái Thản, nổi tiếng với Thiết Quyền và Băng Sơn.',
      bonusText: '+14% KP chiến đấu, giảm 10% sát thương vật lý',
      bonuses: { kpBonus: 0.14, damageResist: 0.1 },
      skills: { veil: { icon: '🛡️', name: 'Thiết Bích Thủ Thế' }, strike: { icon: '👊', name: 'Băng Sơn Quyền' }, domain: { icon: '💥', name: 'Quyền Ý Hủy Thiên' } },
      steps: ['Thiết Quyền', 'Băng Sơn', 'Phá Cương Quyền Tông', 'Bạo Liệt Quyền Vương', 'Vạn Quyền Độc Tôn', 'Trấn Nhạc Quyền Thánh', 'Liệt Không Quyền Đế', 'Bất Diệt Võ Khu', 'Quyền Đạo Chí Tôn']
    },
    {
      id: 'titan', name: 'Huyết Nhục Thái Thản', cn: '血肉泰坦序列', icon: '🗿', color: '#f59e0b',
      rarity: 'common', weight: 5.0, category: 'Chiến Đấu', owner: 'Thiết Sư (Cuồng Sư) / Hùng Bảo Xuân',
      desc: 'Sinh mệnh lực đứng đầu toàn bộ chuỗi nhưng tỷ lệ tử vong cũng cao nhất. Chia nhánh Song Lô Cự Nhân & Khuy Thị Chi Lô.',
      bonusText: 'Giảm 20% sát thương nhận vào, +2 HP mỗi sáng',
      bonuses: { damageResist: 0.2, dailyHp: 2, kpBonus: 0.08 },
      skills: { veil: { icon: '🪨', name: 'Bất Khuất Thản Khu' }, strike: { icon: '🔨', name: 'Song Lô Bạo Kích' }, domain: { icon: '🌋', name: 'Tam Diện Cự Tượng' } },
      steps: ['Huyết Nhục Học Đồ', 'Song Lô Cự Nhân', 'Tồi Thành Cự Nhân', 'Tam Diện Cự Tượng', 'Bất Diệt Cự Thần', 'Hám Địa Ma Thần', 'Liệt Không Thái Thản', 'Vạn Nhục Chi Tổ', 'Nguyên Sơ Thái Thản']
    },
    {
      id: 'hunter', name: 'Thợ Săn', cn: '猎人序列', icon: '🏹', color: '#84cc16',
      rarity: 'common', weight: 4.5, category: 'Chiến Đấu', owner: 'Số 1 Đoàn Xe Khô Lâu (DS3)',
      desc: 'Bậc thầy truy vết, đặt bẫy và bắn hạ quái thú giữa bão cát lẫn rừng thi.',
      bonusText: '+20% thu hoạch sưu tầm, +10% KP săn giết',
      bonuses: { scavengeBonus: 0.2, kpBonus: 0.1 },
      skills: { veil: { icon: '🌿', name: 'Ẩn Tung Mai Phục' }, strike: { icon: '🎯', name: 'Tử Huyệt Xuyên Tiễn' }, domain: { icon: '🐺', name: 'Lãnh Địa Săn Bắt' } },
      steps: ['Thợ Săn', 'Truy Tung Giả', 'Phục Kích Sát Thủ', 'Quỷ Dị Liệp Nhân', 'Đoạt Mệnh Tiễn Tôn', 'Thú Hoàng Săn Đuổi', 'Tử Vong Liệp Trường', 'Thần Liệp Chi Chủ', 'Vĩnh Hằng Liệp Thần']
    },
    {
      id: 'architect', name: 'Kiến Trúc Gia', cn: '建筑家序列', icon: '🏗️', color: '#a8a29e',
      rarity: 'common', weight: 4.5, category: 'Hỗ Trợ', owner: 'Tạ Hồi',
      desc: 'Dựng tường, gia cố xe cộ và tạo pháo đài di động giữa biển sương mù.',
      bonusText: 'Giảm 12% KP nâng cấp, giảm 15% sát thương môi trường',
      bonuses: { upgradeDiscount: 0.12, damageResist: 0.15 },
      skills: { veil: { icon: '🧱', name: 'Lũy Đá Tị Vụ' }, strike: { icon: '🏛️', name: 'Pháo Đài Nghiền Nát' }, domain: { icon: '🏰', name: 'Thành Lũy Bất Diệt' } },
      steps: ['Gia Viên Kiến Tạo Giả', 'Phòng Tuyến Công Trình', 'Cơ Quan Bảo Lũy', 'Thánh Thành Chế Tác', 'Không Gian Kiến Sư', 'Vạn Giới Lũy Chủ', 'Thần Điện Kiến Tạo', 'Càn Khôn Bảo Lũy', 'Kiến Tạo Chân Thần']
    },
    {
      id: 'botanist', name: 'Thực Vật Gia', cn: '植物家序列', icon: '🌱', color: '#22c55e',
      rarity: 'common', weight: 4.5, category: 'Hỗ Trợ', owner: 'Giáo Sư Lưu',
      desc: 'Nuôi trồng lương thực và thảo dược giữa đất chết. DS3 Tiểu Thần Nông có thể cứu sống cả một đoàn xe.',
      bonusText: '+4 Lương Thực & +4 Nước mỗi sáng, +15% sưu tầm',
      bonuses: { dailyFood: 4, dailyWater: 4, scavengeBonus: 0.15 },
      skills: { veil: { icon: '🍃', name: 'Đằng Mạn Che Chắn' }, strike: { icon: '🌿', name: 'Thực Nhân Cự Đằng' }, domain: { icon: '🌳', name: 'Sinh Mệnh Cổ Thụ' } },
      steps: ['Nông Phu Sinh Thái', 'Dục Chủng Sư', 'Tiểu Thần Nông', 'Mộc Linh Tế Tự', 'Vạn Mộc Triều Tông', 'Sâm La Đại Đế', 'Thế Giới Chi Thụ', 'Sinh Linh Mẫu Thể', 'Thực Vật Chi Thần']
    },
    {
      id: 'breeder', name: 'Người Chăn Nuôi', cn: '饲养员序列', icon: '🐺', color: '#d97706',
      rarity: 'common', weight: 4.0, category: 'Hỗ Trợ', owner: 'Chiêm Lỗi (Hộ Vệ Đội 13 · Trăm Sói) / Thanh Niên Lạc Đà Đoàn',
      desc: 'Thuần hóa bầy sói biến dị và dị thú canh gác xung quanh đoàn xe ban đêm.',
      bonusText: '+18% giao dịch vật tư, +15% sưu tầm',
      bonuses: { barterBonus: 0.18, scavengeBonus: 0.15 },
      skills: { veil: { icon: '🐾', name: 'Bầy Thú Cảnh Giới' }, strike: { icon: '🦴', name: 'Lang Vương Phản Kích' }, domain: { icon: '🦁', name: 'Vạn Thú Ngự Lâm' } },
      steps: ['Thuần Thú Sư', 'Quần Lang Dẫn Đường', 'Dị Thú Chưởng Khống', 'Bá Chủ Bầy Đàn', 'Thần Thú Ngự Giả', 'Hoang Cổ Thú Vương', 'Vạn Linh Chi Chủ', 'Thái Cổ Thú Đế', 'Ngự Thú Chân Thần']
    },
    {
      id: 'guardian', name: 'Thủ Hộ Giả', cn: '守护者序列', icon: '🛡️', color: '#38bdf8',
      rarity: 'common', weight: 3.5, category: 'Chiến Đấu', owner: 'Đinh Thân (trước chuyển chức)',
      desc: 'Bức tường thép bảo vệ đồng đội. Từng có người từ Thủ Hộ Giả chuyển chức thẳng sang Huyết Nguyệt Chi Tử.',
      bonusText: 'Giảm 22% sát thương, giảm 15% mất Tinh Thần',
      bonuses: { damageResist: 0.22, sanityResist: 0.15 },
      skills: { veil: { icon: '🛡️', name: 'Thuẫn Quang Hộ Thể' }, strike: { icon: '⚔️', name: 'Thủ Hộ Phản Kích' }, domain: { icon: '✨', name: 'Bất Khả Xâm Phạm' } },
      steps: ['Thiết Thuẫn', 'Trung Thành Vệ Sĩ', 'Thánh Thuẫn Kỵ Sĩ', 'Thành Trì Chi Tâm', 'Vĩnh Hằng Chấp Thuẫn', 'Bất Diệt Thủ Quan', 'Thiên Giới Canh Gác', 'Chí Cao Bích Lũy', 'Thủ Hộ Chân Thần']
    },
    {
      id: 'beastman', name: 'Thú Nhân', cn: '兽人序列', icon: '🐍', color: '#eab308',
      rarity: 'common', weight: 3.0, category: 'Chiến Đấu', owner: 'Xà Nhân Huyết Thống',
      desc: 'Thức tỉnh huyết thống mãnh thú cổ xưa (Xà Nhân, Lang Nhân…), sức mạnh thể chất bộc phát dữ dội.',
      bonusText: '+12% KP, +8% tốc độ di chuyển',
      bonuses: { kpBonus: 0.12, speedBonus: 0.08 },
      skills: { veil: { icon: '🦎', name: 'Lột Da Ẩn Mình' }, strike: { icon: '🩸', name: 'Xà Độc Huyết Đột' }, domain: { icon: '🐉', name: 'Cổ Thú Hóa Hình' } },
      steps: ['Huyết Thống Thức Tỉnh', 'Nửa Thú Chi Khu', 'Xà Nhân Cuồng Chiến', 'Bá Thú Lĩnh Chủ', 'Hoang Cổ Yêu Thân', 'Hóa Giao Phá Cảnh', 'Vạn Yêu Chi Tôn', 'Thái Cổ Man Tổ', 'Nguyên Sơ Thú Thần']
    },

    // --- RARE (12 pathways · 30.0%) ---
    {
      id: 'ancient_martial', name: 'Cổ Võ Giả', cn: '古武者序列', icon: '🥋', color: '#f43f5e',
      rarity: 'rare', weight: 3.2, category: 'Chiến Đấu', owner: 'Giang Nhu',
      desc: 'Luyện khí, nội kình và chiêu thức cổ võ sát phạt quyết đoán, không hề thua kém Quyền Sư hay Thái Thản.',
      bonusText: '+18% KP chiến đấu, giảm 12% sát thương',
      bonuses: { kpBonus: 0.18, damageResist: 0.12 },
      skills: { veil: { icon: '🌫️', name: 'Khí Tức Thu Liễm' }, strike: { icon: '🔥', name: 'Nội Kình Phá Thiên' }, domain: { icon: '⚔️', name: 'Võ Đạo Quy Chân' } },
      steps: ['Minh Kình Võ Giả', 'Ám Kình Đại Sư', 'Hóa Kình Tông Sư', 'Đan Kình Vũ Thánh', 'Cương Khí Bá Chủ', 'Phá Hư Võ Tôn', 'Võ Đạo Hoàng Giả', 'Cửu Thiên Võ Đế', 'Võ Đạo Chân Thần']
    },
    {
      id: 'sharpener', name: 'Ma Đao Nhân', cn: '磨刀人序列', icon: '🔪', color: '#fb7185',
      rarity: 'rare', weight: 3.0, category: 'Chiến Đấu', owner: 'Dạ (Ma Đao Nhân DS3 · Ch.318)',
      desc: 'Càng mài lưỡi đao trong máu lửa càng sắc bén đáng sợ — khắc tinh của cả người lẫn quỷ.',
      bonusText: '+20% KP, giảm 10% chi phí rèn Kỳ Vật',
      bonuses: { kpBonus: 0.2, forgeDiscount: 0.1 },
      skills: { veil: { icon: '🌑', name: 'Tàng Phong Dưỡng Nhận' }, strike: { icon: '🗡️', name: 'Nhất Đao Đoạn Mệnh' }, domain: { icon: '🩸', name: 'Sát Ý Ma Đao' } },
      steps: ['Mài Đao Học Đồ', 'Khai Nhận Trảm Sát', 'Huyết Nhận Hành Giả', 'Trảm Quỷ Ma Sư', 'Tâm Đao Hợp Nhất', 'Tuyệt Nhận Tông Chủ', 'Phá Thần Đao Khách', 'Vĩnh Hằng Táng Nhận', 'Ma Đao Chi Thần']
    },
    {
      id: 'physician', name: 'Y Sư / Vu Y', cn: '医师 / 巫医序列', icon: '⚕️', color: '#4ade80',
      rarity: 'rare', weight: 2.8, category: 'Hỗ Trợ', owner: 'Vi Bất Đồng (Đại Y Sư DS4) / Tiền Lão Đại (Vu Y)',
      desc: 'Cực kỳ hiếm trong các đoàn xe. Có nhánh dị hóa Vu Y và DS5 Kỳ Tích Sáng Tạo Giả có thể giành người từ tay Quỷ Dị.',
      bonusText: '+45% hiệu quả Thuốc Men, +3 HP mỗi sáng',
      bonuses: { medBonus: 0.45, dailyHp: 3, sanityResist: 0.1 },
      skills: { veil: { icon: '💊', name: 'Tịnh Hóa Ô Nhiễm' }, strike: { icon: '💉', name: 'Vu Độc Phản Phệ' }, domain: { icon: '✨', name: 'Kỳ Tích Sáng Tạo' } },
      steps: ['Y Học Sĩ', 'Bí Dược Chữa Lành', 'Vu Y Dị Biến', 'Cải Tử Hồi Sinh', 'Kỳ Tích Sáng Tạo Giả', 'Mệnh Mạch Chưởng Khống', 'Thánh Thủ Tế Thế', 'Sinh Tử Y Tôn', 'Y Đạo Chân Thần']
    },
    {
      id: 'pharmacist', name: 'Dược Tề Sư', cn: '药剂师序列', icon: '🧪', color: '#2dd4bf',
      rarity: 'rare', weight: 2.6, category: 'Hỗ Trợ', owner: 'Mã Thanh (Phó Thành Chủ Ốc Đảo) / Bác Sĩ Hề',
      desc: 'Điều chế dược tề đột biến và dung dịch cường hóa. DS5 Gen Mục Giả chạm vào bí mật tiến hóa nhân loại mới.',
      bonusText: '+30% hiệu quả Thuốc Men, +18% sưu tầm',
      bonuses: { medBonus: 0.3, scavengeBonus: 0.18, forgeDiscount: 0.08 },
      skills: { veil: { icon: '🧴', name: 'Dược Sương Hộ Thể' }, strike: { icon: '⚗️', name: 'Ăn Mòn Kịch Độc' }, domain: { icon: '🧬', name: 'Gen Mục Tái Tạo' } },
      steps: ['Điều Dược Học Đồ', 'Bí Phương Sư', 'Dị Hóa Dược Sĩ', 'Sinh Hóa Cải Tạo', 'Gen Mục Giả', 'Sinh Mệnh Trọng Tố', 'Thánh Dược Tông Chủ', 'Chân Lý Tạo Vật', 'Dược Tề Chân Thần']
    },
    {
      id: 'alchemist', name: 'Luyện Kim Thuật Sĩ', cn: '炼金术士序列', icon: '⚗️', color: '#fbbf24',
      rarity: 'rare', weight: 2.5, category: 'Kỳ Vật', owner: 'Vi Bất Đồng (Song Chuỗi · Không Kình)',
      desc: 'Dung hợp vật liệu quỷ dị để tinh luyện bảo vật và tối ưu tài nguyên vượt ngoài lẽ thường.',
      bonusText: 'Giảm 22% KP rèn Kỳ Vật, giảm 10% nâng cấp',
      bonuses: { forgeDiscount: 0.22, upgradeDiscount: 0.1 },
      skills: { veil: { icon: '🔮', name: 'Trận Vòng Chuyển Hóa' }, strike: { icon: '💥', name: 'Chân Kim Bạo Liệt' }, domain: { icon: '💎', name: 'Hiền Giả Chi Thạch' } },
      steps: ['Giả Kim Sĩ', 'Vật Chất Phân Giải', 'Linh Kim Chú Tạo', 'Học Giả Chân Lý', 'Hiền Giả Dược Thạch', 'Quy Tắc Luyện Kim', 'Vạn Vật Biến Đổi', 'Tạo Hóa Sư Tôn', 'Luyện Kim Chân Thần']
    },
    {
      id: 'insect_keeper', name: 'Dưỡng Trùng Nhân', cn: '养虫人序列', icon: '🐛', color: '#a3e635',
      rarity: 'rare', weight: 2.5, category: 'Chiến Đấu', owner: 'Cố Sự Đoàn Xe',
      desc: 'Nuôi dưỡng bầy cổ trùng ăn mòn quỷ dị từ bên trong — số lượng áp đảo mọi kẻ đối địch.',
      bonusText: '+16% KP, +18% thu hoạch sưu tầm',
      bonuses: { kpBonus: 0.16, scavengeBonus: 0.18 },
      skills: { veil: { icon: '🦟', name: 'Trùng Mạc Ngụy Trang' }, strike: { icon: '🦂', name: 'Phệ Hồn Cổ Đàn' }, domain: { icon: '🕷️', name: 'Bách Trùng Triều Bái' } },
      steps: ['Dục Cổ Giả', 'Phệ Nhục Trùng Sư', 'Huyết Cổ Ký Sinh', 'Vạn Trùng Tướng Quân', 'Thánh Trùng Mẫu Thể', 'Cổ Hoàng Chưởng Khống', 'Tai Ách Trùng Triều', 'Thái Cổ Trùng Tôn', 'Cổ Trùng Chi Thần']
    },
    {
      id: 'singer', name: 'Ca Cơ', cn: '歌姬序列', icon: '🎤', color: '#f472b6',
      rarity: 'rare', weight: 2.4, category: 'Siêu Phàm', owner: 'Thôi Tú Ân (Quốc Dân Ca Cơ)',
      desc: 'Tiếng hát xua tan ô nhiễm Huyết Nguyệt, trấn an tinh thần cả đoàn xe và mê hoặc linh thể quỷ dị.',
      bonusText: 'Giảm 28% mất Tinh Thần, +15% giao dịch',
      bonuses: { sanityResist: 0.28, barterBonus: 0.15 },
      skills: { veil: { icon: '🎵', name: 'Khúc Hát Tĩnh Tâm' }, strike: { icon: '🎶', name: 'Ma Âm Phá Hồn' }, domain: { icon: '🎼', name: 'Thiên Lại Thần Khúc' } },
      steps: ['Ngâm Du Ca Giả', 'Tĩnh Tâm Thanh Âm', 'Nhiếp Hồn Ca Cơ', 'Phá Vụ Thiên Thanh', 'Tuyệt Khúc Nữ Hoàng', 'Đoạt Mệnh Ca Thánh', 'Vạn Âm Quy Nhất', 'Thần Khúc Chí Tôn', 'Thanh Âm Chi Thần']
    },
    {
      id: 'magician', name: 'Ma Thuật Sư', cn: '魔术师序列', icon: '🎩', color: '#818cf8',
      rarity: 'rare', weight: 2.4, category: 'Siêu Phàm', owner: 'Lư Kiệt (Đệ Bát Tịch Hộ Vệ Đội · Ch.882)',
      desc: 'Kỹ xảo đánh lừa cả quy tắc tử vong — lá bài, chiếc mũ và ảo ảnh khiến Quỷ Dị cũng bối rối.',
      bonusText: 'Giảm 20% tăng Tụt Lại, +14% KP',
      bonuses: { gapResist: 0.2, kpBonus: 0.14 },
      skills: { veil: { icon: '🃏', name: 'Hoán Đổi Ảnh Thân' }, strike: { icon: '🎴', name: 'Kỳ Tích Phi Bài' }, domain: { icon: '🎭', name: 'Sân Khấu Ảo Thuật' } },
      steps: ['Hí Pháp Sư', 'Ảo Ảnh Khôi Lỗi', 'Chuyển Dời Kỳ Tích', 'Lừa Dối Quy Tắc', 'Bí Thuật Đại Sư', 'Vô Tận Diễn Xuất', 'Mộng Huyễn Khán Giả', 'Vạn Pháp Kỳ Thuật', 'Ma Thuật Chân Thần']
    },
    {
      id: 'photographer', name: 'Nhiếp Ảnh Gia', cn: '摄影师序列', icon: '📷', color: '#38bdf8',
      rarity: 'rare', weight: 2.2, category: 'Kỳ Vật', owner: 'Đệ Bát Tịch Tân Nhân Loại (Ch.1170)',
      desc: 'Đóng băng khoảnh khắc và phong ấn bóng hình Quỷ Dị vào từng tấm ảnh cổ.',
      bonusText: '+4% KP mỗi Kỳ Vật sở hữu, giảm 15% mất Tinh Thần',
      bonuses: { odditySynergy: 0.04, sanityResist: 0.15 },
      skills: { veil: { icon: '🎞️', name: 'Cắt Ảnh Ẩn Thân' }, strike: { icon: '📸', name: 'Đóng Băng Khoảnh Khắc' }, domain: { icon: '🖼️', name: 'Bảo Tàng Quang Ảnh' } },
      steps: ['Lưu Ảnh Giả', 'Nhiếp Hồn Kính Đầu', 'Đóng Băng Thời Gian', 'Quang Ảnh Tù Lao', 'Tái Hiện Quá Khứ', 'Khắc Chế Thực Tại', 'Chân Thực Họa Quyển', 'Vĩnh Hằng Quang Ảnh', 'Ảnh Tượng Chi Thần']
    },
    {
      id: 'rune', name: 'Phù Văn Sư', cn: '符文序列', icon: '📜', color: '#fbbf24',
      rarity: 'rare', weight: 2.2, category: 'Kỳ Vật', owner: 'Ch.337 Phù Văn',
      desc: 'Khắc họa cổ văn lên xe và vũ khí, biến sắt thép thường thành đồ chống quỷ đáng gờm.',
      bonusText: 'Giảm 16% KP rèn Kỳ Vật, giảm 10% KP nâng cấp',
      bonuses: { forgeDiscount: 0.16, upgradeDiscount: 0.1 },
      skills: { veil: { icon: '🛡️', name: 'Bùa Chú Hộ Xe' }, strike: { icon: '⚡', name: 'Lôi Hỏa Phù Ấn' }, domain: { icon: '📖', name: 'Thần Văn Quyển Tịch' } },
      steps: ['Phù Đồ', 'Khắc Văn Sư', 'Cổ Phù Bí Ấn', 'Phong Ấn Đại Sư', 'Thánh Văn Khắc Họa', 'Quy Tắc Phù Lục', 'Vạn Cổ Chân Văn', 'Thiên Thư Chi Chủ', 'Phù Văn Chân Thần']
    },
    {
      id: 'contract', name: 'Khế Ước Giả', cn: '契约序列', icon: '🖋️', color: '#c084fc',
      rarity: 'rare', weight: 2.1, category: 'Hỗ Trợ', owner: 'Ch.248 Khế Ước Trắng',
      desc: 'Soạn thảo khế ước ràng buộc cả người lẫn quỷ — có thể trao đổi lợi ích sinh tử tuyệt đối công bằng.',
      bonusText: '+28% giao dịch vật tư, +10% KP',
      bonuses: { barterBonus: 0.28, kpBonus: 0.1 },
      skills: { veil: { icon: '📄', name: 'Điều Khoản Bảo Hộ' }, strike: { icon: '⚖️', name: 'Phản Phệ Khế Ước' }, domain: { icon: '📜', name: 'Thiên Đạo Khế Ước' } },
      steps: ['Ký Ước Giả', 'Công Bình Phán Quan', 'Hồn Ước Chấp Hành', 'Quy Tắc Ràng Buộc', 'Quỷ Ước Đại Sư', 'Định Mệnh Ấn Chương', 'Chấp Pháp Khế Chủ', 'Vạn Ước Chi Tôn', 'Khế Ước Chân Thần']
    },
    {
      id: 'monk', name: 'Phật Đà', cn: '佛陀序列', icon: '☸️', color: '#f59e0b',
      rarity: 'rare', weight: 2.1, category: 'Siêu Phàm', owner: 'Đại Sơn (Khổ Hạnh Tăng)',
      desc: 'Chuỗi tu hành tâm linh khắc chế ác quỷ từ gốc rễ: DS2 Khổ Hạnh Tăng, DS3 Trì Luật Giả.',
      bonusText: 'Giảm 25% mất Tinh Thần, giảm 12% sát thương',
      bonuses: { sanityResist: 0.25, damageResist: 0.12 },
      skills: { veil: { icon: '🙏', name: 'Kim Chung Tĩnh Khí' }, strike: { icon: '📿', name: 'Hàng Ma Trì Luật' }, domain: { icon: '🪷', name: 'Tịnh Thổ Phật Quốc' } },
      steps: ['Giới Luật Sa Di', 'Khổ Hạnh Tăng', 'Trì Luật Giả', 'Kim Cương La Hán', 'Phục Ma Bồ Tát', 'Phạn Âm Tôn Giả', 'Hằng Sa Cổ Phật', 'Vạn Kiếp Tịnh Vương', 'Tự Tại Phật Đà']
    },

    // --- EPIC (19 pathways · 18.0%) ---
    {
      id: 'guide', name: 'Lĩnh Lộ Giả', cn: '领路人序列', icon: '🧭', color: '#a78bfa',
      rarity: 'epic', weight: 1.6, category: 'Siêu Phàm', owner: 'Chử Triệt',
      desc: 'Chuỗi đội trưởng huyền thoại dẫn dắt đoàn xe sống sót. DS1 Cảm Nguy Giả → DS2 Thần Ẩn Giả → DS3 Huyết Kính Tế Tự → DS4 Tị Hộ Đại Quan.',
      bonusText: 'Giảm 35% tăng Tụt Lại, +10% tốc độ, giảm 20% mất Tinh Thần',
      bonuses: { gapResist: 0.35, speedBonus: 0.1, sanityResist: 0.2 },
      skills: { veil: { icon: '🧭', name: 'Thần Ẩn Dẫn Đường' }, strike: { icon: '🔮', name: 'Huyết Kính Tế Tự' }, domain: { icon: '🏛️', name: 'Tị Hộ Đại Quan' } },
      steps: ['Cảm Nguy Giả', 'Thần Ẩn Giả', 'Huyết Kính Tế Tự', 'Tị Hộ Đại Quan', 'Phá Cục Giả', 'Định Mệnh Quan', 'Tuần Giới Sứ', 'Vạn Đồ Chi Chủ', 'Chung Đồ Chi Thần']
    },
    {
      id: 'symbiosis', name: 'Cộng Sinh Giả', cn: '共生序列', icon: '🧿', color: '#ec4899',
      rarity: 'epic', weight: 1.4, category: 'Kỳ Vật', owner: 'Từ Lệ Na (Kỳ Vật Cộng Sinh) / Trần Dã',
      desc: 'Chia nhánh Quỷ Dị Cộng Sinh và Kỳ Vật Cộng Sinh — càng nhiều Kỳ Vật trong người càng mạnh điên cuồng.',
      bonusText: '+8% KP mỗi Kỳ Vật sở hữu, giảm 15% rèn Kỳ Vật',
      bonuses: { odditySynergy: 0.08, forgeDiscount: 0.15 },
      skills: { veil: { icon: '🕸️', name: 'Cộng Sinh Ẩn Khí' }, strike: { icon: '👁️', name: 'Bách Quỷ Phản Thực' }, domain: { icon: '♾️', name: 'Thần Vật Hợp Nhất' } },
      steps: ['Sơ Sinh Cộng Thể', 'Ký Sinh Khế Giả', 'Song Hồn Đan Xen', 'Quỷ Vật Dung Hợp', 'Bách Tướng Cộng Sinh', 'Hóa Dị Chi Chủ', 'Thần Dị Song Khu', 'Vạn Giới Cộng Thể', 'Nguyên Sơ Cộng Thần']
    },
    {
      id: 'quotes', name: 'Ngữ Lục', cn: '语录序列', icon: '📣', color: '#facc15',
      rarity: 'epic', weight: 1.3, category: 'Siêu Phàm', owner: 'Trần Hảo',
      desc: 'Lời nói biến thành quy tắc thực tại! DS3 Cấm Ngôn có thể khóa chặt miệng lẫn năng lực của kẻ mạnh hơn mình.',
      bonusText: '+22% KP, giảm 20% mất Tinh Thần',
      bonuses: { kpBonus: 0.22, sanityResist: 0.2 },
      skills: { veil: { icon: '🤫', name: 'Im Lặng Tuyệt Đối' }, strike: { icon: '🗣️', name: 'Cấm Ngôn Trấn Áp' }, domain: { icon: '📜', name: 'Ngôn Xuất Pháp Tùy' } },
      steps: ['Truyền Ngôn Giả', 'Mệnh Lệnh Thanh Âm', 'Cấm Ngôn', 'Chân Ngôn Phán Xét', 'Luật Lệnh Chí Cao', 'Ngôn Linh Tôn Giả', 'Pháp Tắc Chú Giải', 'Vạn Ngữ Chi Chủ', 'Ngôn Xuất Chân Thần']
    },
    {
      id: 'opera', name: 'Bách Hí', cn: '百戏序列', icon: '🎭', color: '#f43f5e',
      rarity: 'epic', weight: 1.2, category: 'Kỳ Vật', owner: 'Ngô Trạch Huy',
      desc: 'Chuỗi chiến đấu duy nhất có thể tự tay chế tạo Kỳ Vật! Diễn kịch biến giả thành thật ngay trước mặt Quỷ Dị.',
      bonusText: 'Giảm 25% KP rèn Kỳ Vật, +5% KP mỗi Kỳ Vật',
      bonuses: { forgeDiscount: 0.25, odditySynergy: 0.05 },
      skills: { veil: { icon: '🎭', name: 'Kịch Diện Biến Hình' }, strike: { icon: '🪓', name: 'Lên Sân Khấu Chém Quỷ' }, domain: { icon: '🎪', name: 'Bách Hí Quỷ Đàn' } },
      steps: ['Hí Tử Học Đồ', 'Bách Diện Khán Giả', 'Thâu Thiên Hí Ban', 'Tự Chế Kỳ Vật', 'Quỷ Hí Đại Sư', 'Huyễn Thế Ban Chủ', 'Thần Hí Giáng Lâm', 'Vạn Cổ Kịch Đế', 'Bách Hí Chi Thần']
    },
    {
      id: 'demon', name: 'Ác Ma', cn: '恶魔序列', icon: '😈', color: '#ef4444',
      rarity: 'epic', weight: 1.2, category: 'Chiến Đấu', owner: 'Hữu Manh Manh / Hữu Yêu Yêu (Ch.914)',
      desc: 'Sự tương phản cực độ giữa sức mạnh hủy diệt và tác dụng phụ đáng sợ — kẻ săn đuổi hỗn loạn.',
      bonusText: '+28% KP chiến đấu, +12% tốc độ',
      bonuses: { kpBonus: 0.28, speedBonus: 0.12 },
      skills: { veil: { icon: '🦇', name: 'Ám Ảnh Hắc Dực' }, strike: { icon: '🔥', name: 'Địa Ngục Ma Diễm' }, domain: { icon: '👑', name: 'Thâm Uyên Ma Vực' } },
      steps: ['Hắc Hồn Sơ Khởi', 'Dục Vọng Kẻ Săn', 'Ác Ma Hóa Thân', 'Thâm Uyên Lãnh Chúa', 'Đại Ác Ma Vương', 'Đọa Thiên Ma Quân', 'Địa Ngục Chi Chủ', 'Vạn Ác Chí Tôn', 'Nguyên Sơ Ma Thần']
    },
    {
      id: 'worshipper', name: 'Bái Thần Giả', cn: '拜神序列', icon: '🛐', color: '#eab308',
      rarity: 'epic', weight: 1.1, category: 'Siêu Phàm', owner: 'Vu Kiến Sơn / Hoàng Giác',
      desc: 'Tôn sùng và mượn lực từ tà thần thượng cổ: DS1 Manh Hành Giả → DS2 Bố Đạo Giả → DS3 Thần Quyến Giả.',
      bonusText: '+24% KP, giảm 22% mất Tinh Thần',
      bonuses: { kpBonus: 0.24, sanityResist: 0.22 },
      skills: { veil: { icon: '🕯️', name: 'Manh Hành Ẩn Thân' }, strike: { icon: '⚡', name: 'Thần Quyến Giáng Phạt' }, domain: { icon: '⛩️', name: 'Thần Tọa Hàng Lâm' } },
      steps: ['Manh Hành Giả', 'Bố Đạo Giả', 'Thần Quyến Giả', 'Tế Tự Đại Sư', 'Hành Tẩu Thần Sứ', 'Tôn Thần Đại Ngôn', 'Phóng Chiếu Thần Vực', 'Chấp Chưởng Thần Quyền', 'Tự Thân Vi Thần']
    },
    {
      id: 'tianshi', name: 'Thiên Sư', cn: '天师序列', icon: '☯️', color: '#38bdf8',
      rarity: 'epic', weight: 1.1, category: 'Chiến Đấu', owner: 'Chiếm Hữu Đạo',
      desc: 'Chuỗi chính thống của Hạ Quốc, chuyên trừ tà diệt quỷ. DS2 Khu Tà Đạo Nhân có thể vẽ phù hàng loạt.',
      bonusText: '+24% KP săn quỷ, giảm 22% mất Tinh Thần',
      bonuses: { kpBonus: 0.24, sanityResist: 0.22 },
      skills: { veil: { icon: '🧿', name: 'Ẩn Thân Trừ Tà Phù' }, strike: { icon: '⚡', name: 'Ngũ Lôi Chính Pháp' }, domain: { icon: '☯️', name: 'Thiên Sư Trận Đàn' } },
      steps: ['Đạo Đồng', 'Khu Tà Đạo Nhân', 'Trấn Hồn Pháp Sư', 'Tử Tiêu Đạo Trưởng', 'Lôi Bộ Thiên Quân', 'Long Hổ Chân Nhân', 'Thiên Sư Đại Đế', 'Vạn Pháp Quy Tông', 'Đạo Tổ Chí Tôn']
    },
    {
      id: 'array_master', name: 'Trận Pháp Sư', cn: '阵法师序列', icon: '🔯', color: '#6366f1',
      rarity: 'epic', weight: 1.0, category: 'Kỳ Vật', owner: 'Tra Ô (Thành Chủ Ốc Đảo · Song Chuỗi)',
      desc: 'Bố trận nghịch chuyển càn khôn. DS4 Thiên Mệnh có thể khóa chết cả một vùng quỷ vực rộng lớn.',
      bonusText: 'Giảm 18% KP rèn Kỳ Vật, giảm 15% sát thương',
      bonuses: { forgeDiscount: 0.18, damageResist: 0.15, sanityResist: 0.15 },
      skills: { veil: { icon: '🔮', name: 'Bát Quái Mê Trận' }, strike: { icon: '✨', name: 'Sát Trận Khởi Động' }, domain: { icon: '🌌', name: 'Thiên Mệnh Đại Trận' } },
      steps: ['Bố Trận Học Đồ', 'Bát Quái Trận Sư', 'Kỳ Môn Chưởng Khống', 'Thiên Mệnh', 'Địa Mạch Đại Trận', 'Tinh Đẩu Trận Tôn', 'Vạn Giới Tỏa Trận', 'Vũ Trụ Bàn Cờ', 'Trận Đạo Chân Thần']
    },
    {
      id: 'elemental', name: 'Nguyên Tố Thao Khống Giả', cn: '元素操控者序列', icon: '🌪️', color: '#06b6d4',
      rarity: 'epic', weight: 1.0, category: 'Chiến Đấu', owner: 'Tiểu Thập Tam (Hộ Vệ Đội 13 · Hệ Phong)',
      desc: 'Chuỗi nguyên tố cực kỳ hiếm gặp — DS3 cũng đủ sức đánh ngang ngửa những kẻ DS4 bình thường!',
      bonusText: '+26% KP, +10% tốc độ',
      bonuses: { kpBonus: 0.26, speedBonus: 0.1 },
      skills: { veil: { icon: '💨', name: 'Phong Ảnh Hóa Thân' }, strike: { icon: '🌩️', name: 'Tứ Tượng Bạo Phát' }, domain: { icon: '🌀', name: 'Nguyên Tố Tận Thế' } },
      steps: ['Nguyên Tố Cảm Ứng', 'Phong Hỏa Lôi Hành', 'Tứ Tượng Chưởng Khống', 'Tai Biến Pháp Sư', 'Thiên Tượng Quân Vương', 'Bản Nguyên Nguyên Tố', 'Sáng Thế Chi Lực', 'Vạn Nguyên Chi Chủ', 'Nguyên Tố Chân Thần']
    },
    {
      id: 'psychic', name: 'Linh Năng Giả', cn: '灵能序列', icon: '🧠', color: '#a855f7',
      rarity: 'epic', weight: 0.9, category: 'Siêu Phàm', owner: 'Siêu Phàm Hiếm Đoàn Xe',
      desc: 'Thức tỉnh niệm lực và tinh thần lực vượt giới hạn, nhìn thấu âm mưu và đòn tấn công vô hình.',
      bonusText: 'Giảm 32% mất Tinh Thần, +18% KP',
      bonuses: { sanityResist: 0.32, kpBonus: 0.18 },
      skills: { veil: { icon: '🔮', name: 'Linh Năng Bình Chướng' }, strike: { icon: '💫', name: 'Tâm Linh Xung Kích' }, domain: { icon: '👁️', name: 'Tinh Thần Thiên Vực' } },
      steps: ['Linh Cảm', 'Niệm Lực Chưởng Khống', 'Tâm Linh Xâm Nhập', 'Tinh Thần Phá Giới', 'Siêu Giác Linh Quân', 'Chân Hồn Bất Diệt', 'Vạn Niệm Quy Nhất', 'Hư Không Linh Đế', 'Linh Năng Chân Thần']
    },
    {
      id: 'dream', name: 'Đại Mộng', cn: '大梦序列', icon: '🌙', color: '#818cf8',
      rarity: 'epic', weight: 0.9, category: 'Siêu Phàm', owner: 'An Mộng (Đoàn Xe Quang Minh · DS4)',
      desc: 'Kéo cả kẻ thù lẫn quỷ dị vào cơn ác mộng không bao giờ tỉnh — hư hư thực thực khó phân biệt.',
      bonusText: 'Giảm 30% mất Tinh Thần, giảm 20% Tụt Lại',
      bonuses: { sanityResist: 0.3, gapResist: 0.2 },
      skills: { veil: { icon: '💤', name: 'Nhập Mộng Tàng Thân' }, strike: { icon: '🌙', name: 'Ác Mộng Giáng Thế' }, domain: { icon: '🌌', name: 'Vĩnh Hằng Đại Mộng' } },
      steps: ['Nhập Mộng Giả', 'Chức Mộng Sư', 'Mộng Cảnh Trục Khách', 'Ác Mộng Lãnh Chúa', 'Hư Thực Đảo Điên', 'Đại Mộng Thiên Thu', 'Vạn Cổ Mộng Chủ', 'Chư Thiên Mộng Đế', 'Đại Mộng Chân Thần']
    },
    {
      id: 'corpse_keeper', name: 'Dưỡng Thi Nhân', cn: '养尸人序列', icon: '⚰️', color: '#64748b',
      rarity: 'epic', weight: 0.8, category: 'Chiến Đấu', owner: 'Lưu Bình (Đoàn Quang Minh)',
      desc: 'Điều khiển thi khôi và luyện hóa oán khí tử vong thành chiến lực không biết sợ đau.',
      bonusText: '+22% KP, giảm 18% sát thương',
      bonuses: { kpBonus: 0.22, damageResist: 0.18 },
      skills: { veil: { icon: '⚰️', name: 'Tử Khí Ẩn Hình' }, strike: { icon: '💀', name: 'Thi Khôi Bạo Sát' }, domain: { icon: '🪦', name: 'Vạn Thi Táng Địa' } },
      steps: ['Cản Thi Nhân', 'Luyện Thi Thuật Sĩ', 'Thiết Giáp Thi Khôi', 'Hạn Bạt Thi Vương', 'Cửu U Thi Tướng', 'Tử Vong Quan Tài', 'Thi Đế Hàng Lâm', 'Âm Ty Chi Chủ', 'Dưỡng Thi Chân Thần']
    },
    {
      id: 'curser', name: 'Trớ Chú Giả', cn: '诅咒序列', icon: '☠️', color: '#a855f7',
      rarity: 'epic', weight: 0.8, category: 'Siêu Phàm', owner: 'Siêu Phàm Độc Hành',
      desc: 'Mọi kẻ dám chọc giận đều bị nguyền rủa âm thầm cho đến khi mục nát từng mảnh linh hồn.',
      bonusText: '+26% KP, +12% giao dịch',
      bonuses: { kpBonus: 0.26, barterBonus: 0.12 },
      skills: { veil: { icon: '🕯️', name: 'Ác Chú Hộ Mệnh' }, strike: { icon: '☠️', name: 'Đoạt Mệnh Oán Chú' }, domain: { icon: '🕳️', name: 'Vạn Chú Tận Diệt' } },
      steps: ['Oán Chú Đồ', 'Bù Nhìn Trớ Chú', 'Tử Vong Ngôn Lời', 'Tai Ương Chú Chủ', 'Tuyệt Vọng Đại Chú', 'Bách Thế Luân Hồi', 'Thần Cấm Chú Sư', 'Vạn Ác Chú Đế', 'Trớ Chú Chân Thần']
    },
    {
      id: 'witch', name: 'Ma Nữ', cn: '魔女序列', icon: '🧹', color: '#e879f9',
      rarity: 'epic', weight: 0.8, category: 'Siêu Phàm', owner: 'Nữ Siêu Phàm Bí Ẩn',
      desc: 'Tai họa, bùa mê và ngọn lửa hắc ám hòa quyện thành sức quyến rũ chết người.',
      bonusText: '+24% KP, giảm 20% mất Tinh Thần',
      bonuses: { kpBonus: 0.24, sanityResist: 0.2 },
      skills: { veil: { icon: '🪞', name: 'Gương Ma Ẩn Ảnh' }, strike: { icon: '💜', name: 'Hắc Viêm Thiêu Đốt' }, domain: { icon: '🔥', name: 'Tai Ách Ma Nữ' } },
      steps: ['Học Đồ Ma Nữ', 'Hắc Hỏa Nữ Vu', 'Mị Hoặc Tai Họa', 'Tử Vong Kính Diện', 'Tuyệt Vọng Ma Nữ', 'Tai Ách Hoàng Hậu', 'Tận Thế Ma Nương', 'Vĩnh Dạ Nữ Đế', 'Nguyên Sơ Ma Nữ']
    },
    {
      id: 'dreamer_idealist', name: 'Dị Tưởng Gia', cn: '异想家序列', icon: '💭', color: '#22d3ee',
      rarity: 'epic', weight: 0.7, category: 'Kỳ Vật', owner: 'Chủ Pháo Đài Tận Thế',
      desc: 'Tưởng tượng ra cả một pháo đài tận thế có thật! Ranh giới giữa ảo tưởng và thực tại bị xóa nhòa.',
      bonusText: 'Giảm 20% KP nâng cấp, +4% KP mỗi Kỳ Vật',
      bonuses: { upgradeDiscount: 0.2, odditySynergy: 0.04, sanityResist: 0.1 },
      skills: { veil: { icon: '☁️', name: 'Pháo Đài Ảo Tưởng' }, strike: { icon: '🌠', name: 'Hiện Thực Hóa Vũ Khí' }, domain: { icon: '🌈', name: 'Dị Tưởng Thế Giới' } },
      steps: ['Mộng Tưởng Giả', 'Tạo Vật Tư Duy', 'Huyễn Tưởng Pháo Đài', 'Thực Hóa Đại Sư', 'Quy Tắc Viết Lại', 'Thần Tưởng Chi Chủ', 'Vô Hạn Khả Năng', 'Tạo Vật Đế Quân', 'Dị Tưởng Chân Thần']
    },
    {
      id: 'youxian', name: 'Du Tiên', cn: '游仙序列', icon: '🍶', color: '#67e8f9',
      rarity: 'epic', weight: 0.6, category: 'Siêu Phàm', owner: 'Đạm Đài Biệt',
      desc: 'Tùy tâm sở dục, tâm vô quải ngại, niệm đầu thông đạt — tiêu dao tự tại giữa thời tận thế.',
      bonusText: '+18% tốc độ, giảm 28% mất Tinh Thần',
      bonuses: { speedBonus: 0.18, sanityResist: 0.28, gapResist: 0.18 },
      skills: { veil: { icon: '🍶', name: 'Tiêu Dao Du Hồn' }, strike: { icon: '☁️', name: 'Khí Quán Trường Hồng' }, domain: { icon: '🌙', name: 'Tự Tại Tiên Vực' } },
      steps: ['Tán Nhân', 'Tiêu Dao Khách', 'Ngự Phong Du Tiên', 'Vô Ngại Tông Sư', 'Hồng Trần Tiên Tôn', 'Thái Hư Hành Giả', 'Tự Tại Đạo Quân', 'Cửu Tiêu Du Đế', 'Tiêu Dao Chân Tiên']
    },
    {
      id: 'invoke_god', name: 'Thỉnh Thần', cn: '请神序列', icon: '🏮', color: '#f59e0b',
      rarity: 'epic', weight: 0.6, category: 'Chiến Đấu', owner: 'Viên Thập Nhị (Hộ Vệ Đội 13 · Ch.821)',
      desc: 'Mở cửa thân xác mời cổ thần giáng lâm trong chốc lát — sức mạnh nghiền ép vượt cấp kinh người.',
      bonusText: '+30% KP chiến đấu, giảm 10% sát thương',
      bonuses: { kpBonus: 0.3, damageResist: 0.1 },
      skills: { veil: { icon: '🏮', name: 'Hương Hỏa Tàng Khí' }, strike: { icon: '👹', name: 'Mượn Lực Cổ Thần' }, domain: { icon: '⚡', name: 'Chư Thần Thượng Thân' } },
      steps: ['Thần Đồng', 'Hương Hỏa Sứ', 'Thỉnh Thần Thượng Thân', 'Bách Thần Phụng Sự', 'Cổ Thần Chi Khu', 'Chư Thần Đại Tướng', 'Vạn Thần Quy Vị', 'Tổ Thần Hàng Lâm', 'Vĩnh Hằng Thần Khu']
    },
    {
      id: 'fiend', name: 'Ma Nhân', cn: '魔人序列', icon: '👹', color: '#dc2626',
      rarity: 'epic', weight: 0.5, category: 'Chiến Đấu', owner: 'Cao Cửu (Hộ Vệ Đội 13 · Ch.855)',
      desc: 'Nuốt trọn đầu lâu và oán hận của kẻ thù để leo cấp điên cuồng — cực kỳ tàn bạo và nguy hiểm.',
      bonusText: '+32% KP, giảm 12% sát thương',
      bonuses: { kpBonus: 0.32, damageResist: 0.12 },
      skills: { veil: { icon: '🩸', name: 'Huyết Sương Hóa Thân' }, strike: { icon: '💀', name: 'Phệ Hồn Đầu Lâu' }, domain: { icon: '🔥', name: 'Ma Thần Phệ Thế' } },
      steps: ['Ma Huyết', 'Bạo Thực Ma Đồ', 'Tứ Thủ Ma Nhân', 'Oán Huyết Ma Tướng', 'Phệ Hồn Ma Vương', 'Bất Tử Ma Hoàng', 'Huyết Hải Ma Tôn', 'Diệt Thế Ma Đế', 'Cửu U Ma Thần']
    },
    {
      id: 'fallen', name: 'Đọa Lạc Giả', cn: '堕落序列', icon: '🥀', color: '#be123c',
      rarity: 'epic', weight: 0.5, category: 'Chiến Đấu', owner: 'Ch.1491 Đọa Lạc',
      desc: 'Từ bỏ ánh sáng và quy tắc nhân loại để đổi lấy sức mạnh bạo tàn vượt qua ranh giới tử sinh.',
      bonusText: '+32% KP, +10% tốc độ',
      bonuses: { kpBonus: 0.32, speedBonus: 0.1 },
      skills: { veil: { icon: '🖤', name: 'Hắc Ám Ô Nhiễm' }, strike: { icon: '🗡️', name: 'Đọa Lạc Tuyệt Sát' }, domain: { icon: '🌑', name: 'Vĩnh Dạ Sa Ngã' } },
      steps: ['Sa Ngã', 'Tâm Ma Thức Tỉnh', 'Đọa Lạc Giả', 'Hắc Hỏa Kỵ Sĩ', 'Bạo Nộ Sứ Đồ', 'Vực Sâu Chúa Tể', 'Chư Thần Sa Ngã', 'Chung Yên Đọa Đế', 'Đọa Lạc Chân Thần']
    },

    // --- MYTHIC / TABOO (5 pathways · 6.0%) ---
    {
      id: 'smoke', name: 'Yên Chi Sứ Đồ (Trần Dã)', cn: '烟之使徒 → 血月之主', icon: '🚬', color: '#ef4444',
      rarity: 'mythic', weight: 1.8, category: 'Truyền Thuyết', owner: 'Trần Dã (Nhân Vật Chính)',
      desc: 'Con đường chính tuyến của Trần Dã! Duy nhất có 3 nhánh rẽ DS3 (Huyết Nguyệt Chi Chủ · Mê Vụ Chi Chủ · Yên Chi Sứ Đồ) trên cây tương tác.',
      bonusText: '3 nhánh rẽ DS3 chính tuyến + kháng ô nhiễm Huyết Nguyệt ở DS4',
      bonuses: { kpBonus: 0.25, sanityResist: 0.2, odditySynergy: 0.05 },
      skills: { veil: { icon: '💨', name: 'Yên Ẩn' }, strike: { icon: '⚔️', name: 'Yên Trảm' }, domain: { icon: '👑', name: 'Thần Vực' } },
      steps: ['Yên Đồ', 'Vụ Chướng Sư', 'Phi Chú', 'Khủng Cụ', 'Phệ Thần', 'Kiếp Nguyệt', 'Tai Ách', 'Vĩnh Dạ', 'Huyết Nguyệt Chi Chủ']
    },
    {
      id: 'sword_immortal', name: 'Kiếm Tiên', cn: '剑仙序列', icon: '⚔️', color: '#22d3ee',
      rarity: 'mythic', weight: 1.5, category: 'Truyền Thuyết', owner: 'Tôn Thiến Thiến (Na Na)',
      desc: 'Con đường duy nhất được ghi nhận từ đầu có thể đi thẳng tới DS9! DS2 Khai Phong Cảnh → DS4 Kiếm Tông (Ngưng Cương) → DS5 Kiếm Tôn (Lôi Âm).',
      bonusText: '+42% KP chiến đấu, +12% tốc độ',
      bonuses: { kpBonus: 0.42, speedBonus: 0.12, damageResist: 0.1 },
      skills: { veil: { icon: '🌬️', name: 'Ngự Kiếm Phi Hành' }, strike: { icon: '⚔️', name: 'Lôi Âm Kiếm Khí' }, domain: { icon: '✨', name: 'Vạn Kiếm Quy Tông' } },
      steps: ['Kiếm Đồ · Dưỡng Ý', 'Khai Phong Cảnh', 'Kiếm Sư · Ngự Khí', 'Kiếm Tông · Ngưng Cương', 'Kiếm Tôn · Lôi Âm', 'Kiếm Thánh · Phá Hư', 'Kiếm Hoàng · Trảm Đạo', 'Kiếm Đế · Quy Nguyên', 'Kiếm Tiên Chân Thần']
    },
    {
      id: 'blade_god', name: 'Đao Thần', cn: '七大神之序列 · 刀神', icon: '🗡️', color: '#f97316',
      rarity: 'mythic', weight: 1.0, category: 'Truyền Thuyết', owner: 'Thất Đại Thần Chi Danh Sách (Bách Quỷ Thực)',
      desc: 'Một trong Thất Đại Thần Chi Danh Sách! Đỉnh cao công phạt, khi đi tới bước cuối cùng sẽ tạo ra huyền diệu chấn động thế giới.',
      bonusText: '+48% KP chiến đấu, giảm 15% KP rèn Kỳ Vật',
      bonuses: { kpBonus: 0.48, forgeDiscount: 0.15, damageResist: 0.12 },
      skills: { veil: { icon: '🔥', name: 'Đao Cương Hộ Thể' }, strike: { icon: '🗡️', name: 'Thần Đao Trảm Quỷ' }, domain: { icon: '👑', name: 'Đao Thần Vô Song' } },
      steps: ['Bá Đao Học Đồ', 'Khai Thiên Nhận', 'Sát Thần Đao Sư', 'Trảm Nguyệt Đao Tông', 'Phệ Quỷ Đao Tôn', 'Vô Tướng Đao Thánh', 'Hủy Diệt Đao Hoàng', 'Thái Sơ Đao Đế', 'Thất Thần · Đao Thần']
    },
    {
      id: 'bloodmoon_son', name: 'Huyết Nguyệt Chi Tử', cn: '血月之子序列', icon: '🩸', color: '#dc2626',
      rarity: 'mythic', weight: 0.9, category: 'Truyền Thuyết', owner: 'Đinh Thân (Phó Thành Chủ Ốc Đảo)',
      desc: 'Chuỗi cực hiếm được Huyết Nguyệt ban phúc. DS3 Vận Mệnh! Miễn nhiễm phần lớn áp lực đêm Huyết Nguyệt ngay từ sớm.',
      bonusText: 'Miễn 90% áp lực Huyết Nguyệt, +38% KP',
      bonuses: { bloodmoonImmune: true, kpBonus: 0.38, sanityResist: 0.2 },
      skills: { veil: { icon: '🌑', name: 'Huyết Ảnh Ẩn Diệt' }, strike: { icon: '🩸', name: 'Vận Mệnh Huyết Chú' }, domain: { icon: '🌕', name: 'Huyết Nguyệt Giáng Thế' } },
      steps: ['Huyết Nguyệt Quyến Giả', 'Hồng Nguyệt Sứ Đồ', 'Vận Mệnh', 'Huyết Nguyệt Sát Chủ', 'Dạ Chi Thống Trị', 'Nguyệt Thực Tôn Giả', 'Cực Hồng Chi Chủ', 'Vĩnh Dạ Nguyệt Đế', 'Huyết Nguyệt Chân Thần']
    },
    {
      id: 'omniscient_god', name: 'Toàn Tri Chân Thần', cn: '禁忌序列 · 全知真神', icon: '👁️', color: '#fde047',
      rarity: 'mythic', weight: 0.8, category: 'Truyền Thuyết', owner: 'Lý Tại Hoán (Cấm Kỵ Ch.1101)',
      desc: 'Danh Sách Cấm Kỵ hiếm nhất toàn bộ tiểu thuyết! Nhìn thấu mọi quy luật, giảm mạnh chi phí nâng cấp & rèn Kỳ Vật.',
      bonusText: '+30% KP, giảm 22% nâng cấp & rèn Kỳ Vật, giảm 35% mất Tinh Thần',
      bonuses: { kpBonus: 0.3, upgradeDiscount: 0.22, forgeDiscount: 0.22, sanityResist: 0.35, odditySynergy: 0.06 },
      skills: { veil: { icon: '👁️', name: 'Toàn Tri Khuy Thị' }, strike: { icon: '⚡', name: 'Chân Lý Phán Xét' }, domain: { icon: '👑', name: 'Toàn Tri Thần Vực' } },
      steps: ['Khuy Mệnh', 'Tri Kiến Chân Tướng', 'Đọc Hiểu Quy Tắc', 'Toàn Thị Giả', 'Chấp Chưởng Chân Lý', 'Toàn Giác Thần Sứ', 'Chí Cao Hiền Triết', 'Động Tường Chư Thiên', 'Toàn Tri Chân Thần']
    }
  ];

  function getPathwayById(id) {
    return ALL_PATHWAYS.find(p => p.id === id) || ALL_PATHWAYS.find(p => p.id === 'smoke') || ALL_PATHWAYS[0];
  }

  function buildPathwayTiers(pathway) {
    const pw = pathway || getPathwayById('smoke');
    if (pw.id === 'smoke') return PATHWAY_BRANCHES.bloodmoon.tiers;
    const tiers = [
      {
        lv: 0,
        name: `Chưa Thức Tỉnh (Thiên Phú: ${pw.name})`,
        shortName: 'Phàm Nhân',
        cn: pw.cn,
        skill: `Nội tại sơ khai: ${pw.bonusText}`,
        desc: pw.desc
      }
    ];
    for (let i = 0; i < 9; i++) {
      const lv = i + 1;
      const stepName = pw.steps[i] || `${pw.name} DS${lv}`;
      let skill = `Nội tại: ${pw.bonusText}.`;
      if (lv === 1) skill = `Mở khóa ${pw.skills.veil.name} (2 điếu): Che giấu sinh khí, giảm mạnh áp lực quỷ dị.`;
      else if (lv === 3) skill = `Mở khóa ${pw.skills.strike.name} (3 điếu): Công phạt bóng tối kiếm mạnh Điểm Sát Lục!`;
      else if (lv === 7) skill = `Mở khóa ${pw.skills.domain.name} (G · 5 điếu): Khai mở Thần Vực áp chế cả Quỷ Vệ!`;
      else if (lv === 9) skill = `THÀNH THẦN: Đăng lâm Thần Vị ${stepName}, viết lại Thiết Luật quốc lộ!`;
      tiers.push({
        lv,
        name: `DS${lv}: ${stepName}`,
        shortName: stepName,
        cn: `${pw.cn} · 序列${lv}`,
        skill,
        desc: lv === 9
          ? `Đỉnh cao tuyệt đối của con đường ${pw.name} (${pw.cn}).`
          : `Bậc ${lv}/9 trên con đường ${pw.name} — nguyên tác: ${pw.owner}.`
      });
    }
    return tiers;
  }

  // 4 Canonical Novel Pathways side-by-side (DS1 -> DS9 -> DS0)
  const WORLD_PATHWAYS = [
    {
      id: 'bloodmoon',
      name: 'Huyết Nguyệt Chi Chủ',
      owner: 'Trần Dã',
      color: '#ef4444',
      steps: ['Yên Đồ', 'Vụ Chướng Sư', 'Phi Chú', 'Khủng Cụ', 'Phệ Thần', 'Kiếp Nguyệt', 'Tai Ách', 'Vĩnh Dạ', 'Huyết Nguyệt Chủ']
    },
    {
      id: 'guide',
      name: 'Lĩnh Lộ Giả',
      owner: 'Chử Triệt',
      color: '#a78bfa',
      steps: ['Cảm Nguy Giả', 'Thần Ẩn Giả', 'Huyết Kính Tế Tự', 'Tị Hộ Đại Quan', 'Phá Cục Giả', 'Định Mệnh Quan', 'Tuần Giới Sứ', 'Vạn Đồ Chi Chủ', 'Chung Đồ Thần']
    },
    {
      id: 'sword',
      name: 'Kiếm Tiên',
      owner: 'Tôn Thiến Thiến (Na Na)',
      color: '#22d3ee',
      steps: ['Kiếm Đồ · Dưỡng', 'Khai Phong Cảnh', 'Ngự Khí · Kiếm Sư', 'Ngưng Cương · Tông', 'Lôi Âm · Kiếm Tôn', 'Phá Hư · Thánh', 'Trảm Đạo · Hoàng', 'Quy Nguyên · Đế', 'Kiếm Tiên Thần']
    },
    {
      id: 'titan',
      name: 'Huyết Nhục Thái Thản',
      owner: 'Thiết Sư',
      color: '#f59e0b',
      steps: ['Huyết Nhục Học Đồ', 'Song Lô Cự Nhân', 'Tồi Thành Cự Nhân', 'Cuồng Huyết Thản', 'Bất Diệt Cự Thần', 'Hám Địa Ma Thần', 'Liệt Không Thản', 'Vạn Nhục Chi Tổ', 'Nguyên Sơ Thản']
    }
  ];

  // 13 Canonical Numbered Oddities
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
      id: 'godshard',
      name: 'Mảnh Thần Cách (Trùng Động)',
      cn: '神格碎片 · 编号002',
      icon: '👑',
      forgeable: false,
      ranks: [
        { num: '#00002', rankVal: 2, label: 'Mảnh Thần Cách', kp: 0, mat: 0, kpBonus: 0.85, quote: '"Đừng hỏi thần là gì... giết một vị rồi tự mình ngồi lên là biết!"' }
      ],
      effect: 'Đoạt từ Đông Chi Quỷ Thần / Trùng Động #00002! Giảm 35% KP đột phá DS7–9 & +85% KP!'
    },
    {
      id: 'blackheart',
      name: 'Hắc Tâm',
      cn: '黑心 · 编号049',
      icon: '🖤',
      forgeable: false,
      ranks: [
        { num: '#00049', rankVal: 49, label: 'Hắc Tâm', kp: 0, mat: 0, kpBonus: 0.45, quote: '"Trái tim đen kịt không biết sợ hãi là gì..."' },
        { num: '#00019', rankVal: 19, label: 'Vĩnh Dạ Hắc Tâm (Biến Thể)', kp: 16000, mat: 6, kpBonus: 0.65, quote: '"Tim đã hóa mực đen thuần túy — Quỷ Thần nhìn vào cũng thấy lạnh sống lưng."' }
      ],
      effect: 'Kỳ Vật Top 50 (Ch.1600+)! +45~65% Điểm Sát Lục và giảm 35% mất Tinh Thần do ô nhiễm.'
    },
    {
      id: 'obsession',
      name: 'Chấp Niệm 0213',
      cn: '执念0213',
      icon: '🧪',
      forgeable: false,
      ranks: [
        { num: '#00213', rankVal: 213, label: 'Chấp Niệm 0213', kp: 0, mat: 0, kpBonus: 0.25, quote: '"Thứ giúp nhân loại chạm tới Danh Sách Sáu...!"' },
        { num: '#00213+', rankVal: 210, label: 'Chấp Niệm 0213 (Thăng Hoa)', kp: 3600, mat: 3, kpBonus: 0.4, quote: '"Dị thường đã thuần hóa — con đường Phá Cục mở rộng!"' }
      ],
      effect: 'Dược tề dị thường then chốt (Ch.1712)! Giảm 35% KP đột phá DS5–6 & +25~40% KP.'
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
        { num: '#00777', rankVal: 777, label: 'Bách Quỷ Thực (Nuốt Hắc Vô Thường)', kp: 5200, mat: 5, kpBonus: 0.55, quote: '"Bánh xe vận mệnh đã xoay... đao hạng #00777 thức tỉnh!"' },
        { num: '#00088', rankVal: 88, label: 'Bách Quỷ Thực (Thí Thần Đao)', kp: 14000, mat: 6, kpBonus: 0.78, quote: '"Nuốt trưởng lão Nghị Hội... giờ đến lượt Quỷ Thần!"' }
      ],
      effect: 'Bảo đao sát quỷ tối thượng! Leo thẳng Top 100 (#00088) khi nuốt trưởng lão Nghị Hội.'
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
        { num: '#00785', rankVal: 785, label: 'Quái Vật (Thần Chi Xúc Tu)', kp: 6000, mat: 5, kpBonus: 0.35, quote: '"Thứ hạng #00785 — không còn là xe nữa, là Quái Vật!"' },
        { num: '#00199', rankVal: 199, label: 'Quái Vật (Xuyên Trùng Động)', kp: 12000, mat: 6, kpBonus: 0.55, quote: '"Húc thẳng vào Trùng Động #00002 mà không trầy sơn!"' }
      ],
      effect: 'Mở khóa ở xe Cấp 3; tự thăng hạng ở Cấp 4–5! Có thể tiến hóa tới #00199 Xuyên Trùng Động.'
    },
    {
      id: 'radio',
      name: 'Radio Nghe Lén',
      cn: '偷听收音机',
      icon: '📻',
      forgeable: false,
      ranks: [
        { num: '#01257', rankVal: 1257, label: 'Radio Nghe Lén', kp: 0, mat: 0, kpBonus: 0, quote: '"Zzz... ai đó ở xe phía trước đang giấu thuốc lá..."' },
        { num: '#00988', rankVal: 988, label: 'Radio Bắt Sóng Linh Giới', kp: 1800, mat: 2, kpBonus: 0.12, quote: '"Cảnh báo: phía trước 3km có thứ đang nhại giọng người chết."' },
        { num: '#00103', rankVal: 103, label: 'Tần Số 103.0 · Vạn Giới Thiết Thính (Biến Thể)', kp: 8200, mat: 4, kpBonus: 0.3, quote: '"Zzz... thậm chí ta còn nghe lén được cả tiếng thì thầm trên tầng mây Danh Sách 0!"' }
      ],
      effect: 'Lộ rõ manh mối quy tắc Quỷ Dị & âm mưu trong đoàn xe.'
    },
    {
      id: 'crossbow',
      name: 'Hỏa Khí Săn Quỷ / Ngạ Quỷ Đạo',
      cn: '致命之狙 → 爆裂之星 → 饿鬼道',
      icon: '🔫',
      forgeable: false,
      ranks: [
        { num: '#07152', rankVal: 7152, label: 'Chí Mệnh Chi Thư', kp: 0, mat: 0, kpBonus: 0.14, quote: '"Ngắm chuẩn tử huyệt, một phát đoạt mệnh."' },
        { num: '#07125', rankVal: 7125, label: 'Hỏa Khí Săn Quỷ', kp: 900, mat: 1, kpBonus: 0.2, quote: '"Mỗi viên đạn là một tiếng sấm xua tan bóng tối."' },
        { num: '#05829', rankVal: 5829, label: 'Bộc Liệt Chi Tinh', kp: 1800, mat: 2, kpBonus: 0.3, quote: '"21 viên đạn bộc liệt — mỗi phát bắn như một quả lựu đạn ánh nắng!"' },
        { num: '#01956', rankVal: 1956, label: 'Súng Ngạ Quỷ Đạo', kp: 3800, mat: 3, kpBonus: 0.44, quote: '"Đói... đói quá! Cho ta nuốt sạch vạn vật!"' },
        { num: '#00399', rankVal: 399, label: 'Phệ Thần Trọng Pháo (Biến Thể)', kp: 9500, mat: 5, kpBonus: 0.58, quote: '"Họng pháo đen kịt há rộng — đến cả Quỷ Vệ cũng phải biến thành đạn dược!"' }
      ],
      effect: 'Mở khóa ở Vũ Khí Lv3 hoặc Kho Dị Thường! Tiến hóa lên #01956 Ngạ Quỷ Đạo & #00399 Phệ Thần Trọng Pháo.'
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
        { num: '#01997', rankVal: 1997, label: 'Tăng Ác (Vĩnh Chú)', kp: 2600, mat: 3, kpBonus: 0.4, quote: '"Vĩnh Chú khai mở — tiến vào Top 2000!"' },
        { num: '#01986', rankVal: 1986, label: 'Tăng Ác (Đỉnh Phong)', kp: 3400, mat: 3, kpBonus: 0.48, quote: '"Từ dao phay rỉ sét tới huyền thoại #1986!"' }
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
        { num: '#02750', rankVal: 2750, label: 'Đèn Lồng Dẫn Hồn', kp: 1900, mat: 2, kpBonus: 0.12, quote: '"Không có cái bóng nào dám lại gần trong bán kính ba mét."' },
        { num: '#00444', rankVal: 444, label: 'U Minh Tứ Tượng Đăng (Biến Thể)', kp: 6800, mat: 4, kpBonus: 0.28, quote: '"Bốn mặt đèn chiếu bốn phương — màn sương vĩnh dạ phải nhường đường!"' }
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
        { num: '#02929', rankVal: 2929, label: 'Kẹp Tóc Bướm Người Chết', kp: 900, mat: 1, kpBonus: 0.08, quote: '"Cánh bướm xanh rung nhẹ, che chở tâm trí khỏi lời nguyền."' },
        { num: '#00688', rankVal: 688, label: 'Minh Điệp Trấn Hồn (Biến Thể)', kp: 5400, mat: 3, kpBonus: 0.24, quote: '"Cánh bướm xanh đã chuyển màu huyết kim — lời nguyền của Quỷ Thần cũng không xuyên qua nổi."' }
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
        { num: '#15988', rankVal: 15988, label: 'Kính Râm Chống Gió', kp: 320, mat: 1, kpBonus: 0, quote: '"Hạt bụi nào dám bám lên mắt kính đều bị quét sạch!"' },
        { num: '#04040', rankVal: 4040, label: 'Kính Râm Phá Ảo Ưa Sạch Sẽ (Biến Thể)', kp: 1600, mat: 2, kpBonus: 0.14, quote: '"Không chỉ quét bụi cát — ngay cả ảo ảnh Quỷ Dị cũng bị ta lau sạch bóng!"' }
      ],
      effect: 'Miễn giảm 35% sát thương Bão Cát & lọc bớt ánh đỏ của Huyết Nguyệt.'
    },
    {
      id: 'vending_coin',
      name: 'Xu Dị Thường / Máy Bán Hàng #00006',
      cn: '自动售货机 · 编号006',
      icon: '🪙',
      forgeable: false,
      ranks: [
        { num: '#00606', rankVal: 606, label: 'Xu Dị Thường #006', kp: 0, mat: 0, kpBonus: 0.22, quote: '"Cầm đồ vật đổi ra tiền? Trong thế giới này, đồng xu này nặng hơn cả vàng."' },
        { num: '#00006', rankVal: 6, label: 'Thẻ VIP Tự Động Thụ Hóa Cơ (#00006)', kp: 15000, mat: 6, kpBonus: 0.55, quote: '"Kỳ Vật Top 10! Một cái quẹt thẻ mua cả mạng sống của Quỷ Dị!"' }
      ],
      effect: '+22~55% KP, giảm 15% KP nâng cấp xe/mô-đun & +20% lời giao dịch đoàn xe.'
    },
    {
      id: 'empty_whale_scale',
      name: 'Vảy Không Kình (#00009)',
      cn: '空鲸 · 编号009',
      icon: '🐋',
      forgeable: false,
      ranks: [
        { num: '#00909', rankVal: 909, label: 'Dư Ba Không Kình', kp: 0, mat: 0, kpBonus: 0.2, quote: '"Con cá voi khổng lồ bơi trên tầng mây xám — ai nói nó còn sống?"' },
        { num: '#00009', rankVal: 9, label: 'Vảy Không Kình (#00009)', kp: 13500, mat: 5, kpBonus: 0.54, quote: '"Một mảnh vảy trong suốt xé rách cả bão sương như mặt nước tĩnh."' }
      ],
      effect: '+10% tốc độ xe, giảm 20% tốc độ Tụt Lại & xuyên sương êm ái.'
    },
    {
      id: 'blood_tear',
      name: 'Huyết Lệ Tử Thần / Thâm Uyên Huyết Đồng',
      cn: '死神血泪 · 深渊血瞳',
      icon: '🩸',
      forgeable: false,
      ranks: [
        { num: '#05600', rankVal: 5600, label: 'Huyết Lệ Tử Thần (Pha Loãng)', kp: 0, mat: 0, kpBonus: 0.16, quote: '"Một giọt lệ đỏ đủ khiến hốc mắt trống không mọc lại con ngươi."' },
        { num: '#01666', rankVal: 1666, label: 'Thâm Uyên Huyết Đồng', kp: 2400, mat: 2, kpBonus: 0.32, quote: '"Ánh nhìn đỏ thẫm xuyên qua lớp da giả tạo của mọi Quỷ Dị!"' },
        { num: '#00141', rankVal: 141, label: 'Tử Thần Ngưng Thị (Biến Thể)', kp: 10500, mat: 5, kpBonus: 0.52, quote: '"Từng mô phỏng Tử Thần — giờ đến cả cái nhìn cũng mang theo phán quyết!"' }
      ],
      effect: '+15% KP Yên Trảm/Thần Vực & giảm 20% rủi ro gặp Quỷ Dị tập kích ban đêm.'
    },
    {
      id: 'diesheng_blade',
      name: 'Diệt Sinh Đao',
      cn: '灭生刀 · 磨刀人',
      icon: '⚔️',
      forgeable: true,
      ranks: [
        { num: '#01444', rankVal: 1444, label: 'Diệt Sinh Đao', kp: 2800, mat: 2, kpBonus: 0.24, quote: '"Câm lặng mà mài đao — nói một câu yếu một phần, chém một nhát diệt sạch sinh cơ."' },
        { num: '#00333', rankVal: 333, label: 'Diệt Sinh Song Nhận (Biến Thể)', kp: 9200, mat: 4, kpBonus: 0.44, quote: '"Song đao đen kịt của Giang Đại Ma Đầu — chém đứt cả quy tắc!"' }
      ],
      effect: 'Bảo đao của Ma Đao Nhân / Giang Nhu! +20% KP kỹ năng công phạt & 30% rơi thêm 1 VL Quỷ Dị khi Yên Trảm.'
    },
    {
      id: 'corpse_umbrella',
      name: 'Thi Tán',
      cn: '尸伞 · 编号1756',
      icon: '☂️',
      forgeable: true,
      ranks: [
        { num: '#01756', rankVal: 1756, label: 'Thi Tán', kp: 2100, mat: 2, kpBonus: 0.16, quote: '"Màu da người chết ba ngày, mỗi nan dù treo một lá bùa trắng bay phấp phới."' },
        { num: '#00499', rankVal: 499, label: 'Bách Phù Cửu U Tán (Biến Thể)', kp: 6600, mat: 4, kpBonus: 0.32, quote: '"Bung dù lên — cả mưa máu lẫn Huyết Nguyệt đều phải trượt xuống lề đường."' }
      ],
      effect: 'Ô da xác dán bùa trắng của Lưu Bình! Giảm 30% sát thương Bão Cát & mất Tinh Thần Huyết Nguyệt.'
    },
    {
      id: 'demon_bracelet',
      name: 'Thiếu Nữ Ác Ma Thủ Hộ',
      cn: '少女的恶魔守护 · 编号2599',
      icon: '📿',
      forgeable: true,
      ranks: [
        { num: '#02599', rankVal: 2599, label: 'Thiếu Nữ Ác Ma Thủ Hộ', kp: 1500, mat: 2, kpBonus: 0.12, quote: '"Chặn được một đòn đánh lén mỗi đêm… chỉ có tác dụng phụ là hay đỏ mặt."' },
        { num: '#00520', rankVal: 520, label: 'Thâm Uyên Ác Ma Chi Ước (Biến Thể)', kp: 5800, mat: 3, kpBonus: 0.28, quote: '"Bị cười là mặt đỏ thì sao? Ít nhất mạng ngươi vẫn còn nguyên!"' }
      ],
      effect: 'Vòng tay đỏ hay làm chủ nhân đỏ mặt! Giảm 22% sát thương môi trường & hồi +4 HP mỗi đầu ngày.'
    },
    {
      id: 'fire_dragon_sword',
      name: 'Hỏa Long Kiếm',
      cn: '火龙剑 · 编号3000 → 2000',
      icon: '🔥',
      forgeable: true,
      ranks: [
        { num: '#03000', rankVal: 3000, label: 'Hỏa Long Kiếm', kp: 1400, mat: 2, kpBonus: 0.2, quote: '"Long ngâm giữa bão cát — thanh kiếm không bao giờ tắt lửa của Tôn Thiến Thiến."' },
        { num: '#02000', rankVal: 2000, label: 'Hỏa Long Kiếm (Đột Biến)', kp: 2600, mat: 3, kpBonus: 0.32, quote: '"Nhảy vọt 1.000 thứ hạng — Vụ Nô chạm vào là hóa tro!"' },
        { num: '#00288', rankVal: 288, label: 'Xích Viêm Long Đao (Biến Thể)', kp: 9800, mat: 5, kpBonus: 0.48, quote: '"Lửa rồng thiêu rụi cả hàn khí Vực Thẳm!"' }
      ],
      effect: 'Kiếm lửa của Tôn Thiến Thiến! Giảm 25% mất Tinh Thần Sương Mù/Vực Thẳm & +15% KP Yên Trảm.'
    },
    {
      id: 'silent_vanish',
      name: 'Vô Thanh Đích Tiêu Thất',
      cn: '无声的消失 · 编号6112',
      icon: '🤫',
      forgeable: true,
      ranks: [
        { num: '#06112', rankVal: 6112, label: 'Vô Thanh Đích Tiêu Thất', kp: 850, mat: 1, kpBonus: 0.12, quote: '"Khẩu súng bé bằng nửa bàn tay, không phát ra tiếng — càng tối càng mạnh!"' },
        { num: '#01313', rankVal: 1313, label: 'Ám Dạ Tất Sát Thương (Biến Thể)', kp: 3400, mat: 3, kpBonus: 0.28, quote: '"Khóa mục tiêu rồi thì bóng tối cũng chẳng trốn nổi đường đạn!"' }
      ],
      effect: 'Súng đồ chơi tự đuổi mục tiêu — càng tối càng mạnh! +18% KP ban đêm & giảm rủi ro gặp Quỷ Dị khi sưu tầm đêm.'
    },
    {
      id: 'flesh_revolver',
      name: 'Thực Tủy Lục Đồng',
      cn: '蚀髓六瞳 · 编号6225',
      icon: '👁️',
      forgeable: true,
      ranks: [
        { num: '#06225', rankVal: 6225, label: 'Thực Tủy Lục Đồng', kp: 800, mat: 1, kpBonus: 0.14, quote: '"Huyết nhục bất tuyệt, tử đạn bất tuyệt — chỉ có Thiết Sư mới chịu nổi kiểu nuôi súng này!"' },
        { num: '#01888', rankVal: 1888, label: 'Huyết Nhục Vô Hạn Thương (Biến Thể)', kp: 3000, mat: 3, kpBonus: 0.3, quote: '"Băng đạn phồng lên đập thình thịch — 300 viên đạn xương sẵn sàng xả!"' }
      ],
      effect: 'Khẩu súng hút huyết nhục tự đúc đạn vô hạn! Tự hồi +2 Nỏ Tiễn mỗi đầu ngày.'
    },
    {
      id: 'ghost_buddha_relic',
      name: 'Phù Ấn Quỷ Phật (Tân Nhân Loại 001)',
      cn: '诡佛黑符 · 新人类001',
      icon: '☸️',
      forgeable: true,
      ranks: [
        { num: '#00901', rankVal: 901, label: 'Phù Văn Đen Quỷ Phật', kp: 4600, mat: 3, kpBonus: 0.28, quote: '"Ái chà... lại có chút phiền phức rồi!" — Hai cánh tay chắp niệm trên thái dương Quỷ Phật.' },
        { num: '#00108', rankVal: 108, label: 'Quỷ Phật Kim Thân Ấn (Biến Thể)', kp: 12500, mat: 5, kpBonus: 0.5, quote: '"Đôi chân Người Ếch nén lực bật tung — năm cú chiến phủ đập nát cả năm đầu Quỷ Vệ!"' }
      ],
      effect: 'Chế từ vật liệu Quỷ Vệ & phù văn đen của Quỷ Phật (Ch.1791–1792)! +12% tốc độ xe & giảm 25% sát thương HP từ sự kiện chiến đấu.'
    }
  ];

  const CONVOY_NPCS = [
    {
      id: 'chuche',
      name: 'Đội Trưởng Chử Triệt',
      role: 'Lĩnh Lộ Giả (Cảm Nguy → Thần Ẩn → Huyết Kính Tế Tự → Tị Hộ Đại Quan → Phá Cục Giả)',
      cn: '褚澈',
      avatar: '🧭',
      initialAffinity: 30,
      perkTitle: 'Cảm Nguy Dẫn Lộ',
      perkDesc: 'Giảm 15% tỉ lệ gặp Quỷ Dị ngẫu nhiên & +15% lời giao dịch.',
      desc: 'Lãnh đạo đoàn xe ngoài mặt chính nghĩa nhưng tính toán sâu không thấy đáy. Bẩn tính có tiếng: “Chử đội, ngươi bẩn thật đấy~~~”.'
    },
    {
      id: 'nana',
      name: 'Từ Lệ Na',
      role: 'Kỳ Vật Cộng Sinh Giả (Thực Tủy Lục Đồng #6225 → DS2)',
      cn: '徐丽娜 · 奇物共生者',
      avatar: '🧿',
      initialAffinity: 25,
      perkTitle: 'Tình Báo & Cộng Sinh',
      perkDesc: '+15% Điểm Sát Lục khi xử lý Quỷ Dị & cốt truyện.',
      desc: 'Người phụ nữ sắc sảo giỏi thu thập tình báo nhất đoàn xe, chấp nhận cộng sinh với Thực Tủy Lục Đồng dù biết mình chỉ sống tới năm ba mươi tuổi.'
    },
    {
      id: 'tieshi',
      name: 'Thiết Sư / Cuồng Sư',
      role: 'Huyết Nhục Thái Thản (Huyết Nhục Học Đồ → Song Lô Cự Nhân)',
      cn: '铁狮',
      avatar: '🦁',
      initialAffinity: 20,
      perkTitle: 'Cự Hán Sưu Tầm',
      perkDesc: '+25% Lương Thực & Nước Sạch khi Sưu Tầm.',
      desc: 'Thân hình hai mét hai, đầu thứ hai tỉnh táo cảnh giới sau lưng — dám liều mạng vây công Thiên Thủ Giám Ngục Trưởng.'
    },
    {
      id: 'pinkgirl',
      name: 'Tôn Thiến Thiến (Na Na)',
      role: 'Kiếm Tiên (Khai Phong → Ngự Khí → Ngưng Cương → Lôi Âm → DS6)',
      cn: '孙茜茜 / 娜娜 · 粉毛少女',
      avatar: '🌸',
      initialAffinity: 15,
      perkTitle: 'Ân Oán Rõ Ràng',
      perkDesc: 'Giảm 25% sát thương Bão Cát & +10% KP chiến đấu.',
      desc: 'Thiếu nữ tóc hồng cầm Hỏa Long Kiếm ngang dọc sa mạc đến tận Phù Đô — mượn tên nhỏ Na Na của chị gái. Có ân tất báo, có oán tất trả.'
    },
    {
      id: 'qiangzi',
      name: 'Cường Tử & Giai Giai',
      role: 'Kẻ Cơ Hội Trong Đoàn',
      cn: '强子 & 佳佳',
      avatar: '🕶️',
      initialAffinity: -15,
      perkTitle: null,
      perkDesc: 'Kẻ cơ hội — không có phúc lợi đồng minh.',
      desc: 'Đôi nam nữ tham lam từng chèn cửa cướp xe ba gác của bạn ở Hạnh Hoa Trấn.'
    },
    {
      id: 'jiangrou',
      name: 'Giang Nhu (Giang Đại Ma Đầu)',
      role: 'Cổ Võ Giả (DS4 → DS6 · Diệt Sinh Đao)',
      cn: '江柔 / 古武者',
      avatar: '👊',
      initialAffinity: 10,
      perkTitle: 'Diệt Sinh Chiến Thần',
      perkDesc: '+25% KP cho kỹ năng Yên Trảm & Thần Vực.',
      desc: 'Cổ Võ Giả điên cuồng với đôi chân lưu ly cầu vồng và hai thanh Diệt Sinh Đao đen kịt!'
    },
    {
      id: 'xuwan_fan',
      name: 'Từ Uyển & Lão Phạm (Phạm Hòe)',
      role: 'Khí Công Đại Sư DS6 (Phạm Hòe) & Thể Lai Quỷ Dị (Từ Uyển)',
      cn: '徐婉 & 范槐 (范老头)',
      avatar: '🧬',
      initialAffinity: 10,
      perkTitle: 'Phá Thời Gian',
      perkDesc: 'Giảm 30% mất Tinh Thần ở Vực Thẳm (>= 2.600 km) & +1 HP/h khi cắm trại.',
      desc: 'Phạm Hòe quát vang “Lão phu Phạm Hòe, hôm nay Danh Sách Sáu!” trấn giữ tuyến Đông; Từ Uyển lai giữa thực vật, quỷ dị và người.'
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
    'Thiết Luật Số 1: ĐỪNG TỤT LẠI! ĐỪNG TỤT LẠI! ĐỪNG TỤT LẠI!',
    '“Tất cả những ai quen biết ta đều không thể xuất hiện không phòng bị trước mắt ta!”',
    'Cảnh báo mới: ĐỪNG TỚI ỐC ĐẢO TRUYỀN THUYẾT! Còi báo động phòng không đã hú lên rồi!',
    '“Lần này lão nương muốn đánh cả một đám~~~!” — Giang Đại Ma Đầu vác Diệt Sinh Đao chắn trước cửa!',
    'Đồng hồ đếm ngược trên bầu trời nhảy ngược từ 03:07:27 thành 04:01:16... Quỷ Vệ Thu Thần vẫn còn 32 con!',
    'Zzz... [Chử Triệt]: “Mọi người, ở Thị Trấn Hương Xuyên… chúng ta BỊ BAO VÂY RỒI!”',
    '“Đừng tưởng chỉ người trẻ các cậu mới là nhân vật chính! Trong kịch bản của ta, lão Phạm này cũng là NHÂN VẬT CHÍNH!”',
    '“Đừng hỏi Thần là gì... giết một vị rồi tự ngồi lên là biết!”',
    'Cảnh báo đỏ: Tứ Đại Quỷ Thần đồng loạt hàng lâm! Con đường lên Danh Sách 9 chính thức mở máu!',
    'Trùng Động #00002 đang hút ngược cả mặt đường... Này Quái Vật Bán Tải, đạp ga tông thẳng đi!',
    'Zzz... Trên đỉnh của Danh Sách 9... dường như còn có một đôi mắt mang tên: DANH SÁCH 0...',
    'Tin đồn đoàn Rajdhani: ở khu giam có **Máy Bán Hàng Tự Động #00006** cho phép cầm cả Kỳ Vật đổi tiền!',
    'Mây xám vừa tách ra... bóng **Không Kình #00009** trôi ngang qua đầu đoàn, mà **Hồng Y Nữ Nhân** lại đang bước chân trần giữa tuyết!',
    'Bắc tuyến chấn động! Bác Sĩ Hề giật vải đen thả **Tân Nhân Loại 001 · Quỷ Phật** — năm cú chiến phủ đạp nát năm đầu **Nhất Tuyến Lô**!',
    '“Lão phu Phạm Hòe, hôm nay Danh Sách Sáu!!” — Đồng hồ bầu trời nhảy về **03:59:59**, Thành Phố Cơ Giới rơi thẳng xuống **Tầng 4**!'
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
      desc: 'Khi đã có Nông Trại Mini, gom thuốc lá để đột phá Danh Sách!'
    },
    {
      id: 'buy_anomaly_mat',
      label: 'Đổi 5 Thuốc Lá → +1 Vật Liệu Quỷ Dị',
      cost: { cigarettes: 5 },
      gain: { anomalyMat: 1 },
      desc: 'Mảnh linh hạch sót lại từ thực thể dị thường — dùng rèn Kỳ Vật & đột phá DS7–9!'
    }
  ];

  // 24 Canonical + Author-Style Endgame Story Events (Ch.1 -> DS9 Thành Thần / Ch.2000!)
  const STORY_EVENTS = [
    {
      id: 'story_radio_fall',
      category: 'story',
      trigger: { km: 0, day: 1 },
      title: 'Phát Thanh Cuối Cùng & Hệ Thống Thức Tỉnh',
      cn: '第1章 · 车队第一铁律',
      ruleHint: 'Hệ Thống cho phép vay trước 300 Điểm Sát Lục (hạn 30 ngày) — đủ nâng cấp Nhị Bát thành Xe Ba Gác!',
      text: '“Zzz... Hiện tại là 10:23 ngày 13/10/2030. Thượng Hỗ đã thất thủ trở thành vùng cấm!”\n\nTiếng khóc tuyệt vọng lan khắp đoàn xe. Đúng lúc Trần Dã chạm tay vào tấm chăn cũ, một dòng chữ lạnh băng hiện lên trong đầu:\n\n【Hệ Thống Nâng Cấp Điểm Sát Lục kích hoạt!】\n【Lần đầu sử dụng: Có thể vay 300 Điểm Sát Lục, thời hạn 30 ngày!】\n\n……\nNgày mai còn chưa chắc sống nổi. Không vay mới là thằng ngốc!',
      choices: [
        {
          label: 'Vay ngay 300 Điểm Sát Lục! Sống qua hôm nay đã!',
          sub: '+300 Điểm Sát Lục (Nợ 300 KP, hạn ngày 31)',
          effect: { borrowLoan: true, sanity: 6, kpLog: 'Đã vay thành công 300 Điểm Sát Lục từ Hệ Thống!' },
          result: 'Đỡ phải nghĩ nhiều! Mở tab Hệ Thống rồi nâng cấp ngay con Nhị Bát (二八大杠) lên Xe Ba Gác Địa Hình đi.'
        },
        {
          label: 'Tạm chưa vay, giữ cái đầu lạnh trước đã',
          sub: '+10 Tinh Thần, +2 Nỏ Tiễn, +1 Thuốc Lá (vẫn có thể vay sau)',
          effect: { sanity: 10, bolts: 2, cigarettes: 1 },
          result: 'Cứ giữ đấy. Lúc nào bí quá bấm nút Vay 300 KP sau cũng chưa muộn.'
        }
      ]
    },
    {
      id: 'story_great_willow_mart',
      category: 'story',
      trigger: { km: 55 },
      title: 'Siêu Thị Cây Liễu Lớn',
      cn: '第24章 · 大柳树小超市',
      ruleHint: 'Dưới gốc liễu già giữa trưa vắng, người mua hàng không trả tiền bằng giấy bạc — mà bằng thời gian và máu.',
      text: 'Đoàn xe dừng sát một tiệm tạp hóa nhỏ nép dưới gốc **Cây Liễu Lớn** rủ bóng đen kịt.\n\nCửa cuốn kéo lên nửa chừng, bên trong đầy mì gói, nước suối và những bao thuốc lá còn nguyên niêm phong. Nhưng mặt đất quanh gốc liễu có mấy chiếc giày rách... không thấy người đâu.',
      choices: [
        {
          label: 'Vơ nhanh kệ ngoài trước khi rễ liễu động đậy!',
          sub: '+12 Lương Thực, +10 Nước, +3 Thuốc Lá, +220 KP',
          effect: { food: 12, water: 10, cigarettes: 3, kp: 220, stamina: -6 },
          result: 'Lá liễu quét sượt sau gáy lạnh buốt — may mà kịp phóng lên xe!'
        },
        {
          label: 'Đổ xăng/bắt lửa dụ rễ liễu rút lại rồi hốt kho sau!',
          sub: '-2 Thuốc Lá | +22 Lương Thực, +2 LK, +480 KP, +1 VL Quỷ Dị',
          req: { cigarettes: 2 },
          effect: { cigarettes: -2, food: 22, parts: 2, kp: 480, anomalyMat: 1, hp: -6 },
          result: 'Gốc liễu rít lên quằn quại! Móc trọn kho sau không trượt món nào.'
        }
      ]
    },
    {
      id: 'story_xinghua_town',
      category: 'story',
      trigger: { km: 105 },
      title: 'Thị Trấn Hạnh Hoa — Giấy Khóc Đồng',
      cn: '第3-6章 · 杏花镇',
      ruleHint: 'Giấy Khóc Đồng sợ ánh nắng! Và coi chừng Cường Tử cùng Giai Giai bên ngoài cửa kính!',
      text: 'Bảng hiệu đen chữ trắng. Mùi ẩm mốc nồng nặc. Sau gáy Trần Dã bỗng lạnh buốt như có con rắn băng bò ngang:\n\n“Nguyệt nương nương, chiếu quan sàng, A Đệ đợi kẹo khóc đứt ruột~~~”\n\nBên ngoài cửa kính, đôi nam nữ Cường Tử – Giai Giai đang hí hửng chèn gậy khóa cửa, tính nẫng luôn chiếc xe ba gác của anh.',
      choices: [
        {
          label: 'Đá tung cửa lao vào nắng & tiễn luôn kẻ cướp xe!',
          sub: '-2 Nỏ Tiễn | +850 KP, +16 Lương Thực, +4 Thuốc Lá, +10 Tàn Nhẫn',
          req: { bolts: 2 },
          effect: { bolts: -2, kp: 850, food: 16, cigarettes: 4, water: 6, ruthlessness: 10, npc: { qiangzi: -30 } },
          result: 'Kính vỡ tan tành! Trần Dã cười lạnh nã thẳng mũi tên. Mấy thằng ngu tưởng tận thế vẫn còn chỗ giảng đạo lý à?'
        },
        {
          label: 'Chạy vội ra nắng, bỏ đồ trong sâu',
          sub: '+6 Lương Thực, +2 Thuốc Lá, +160 KP',
          effect: { food: 6, cigarettes: 2, kp: 160, stamina: -8 },
          result: 'Đồ mất còn tìm lại được. Mạng mất là hết!'
        },
        {
          label: '[Hệ Thống] Mua phương án đối phó (300 KP)',
          sub: 'Chi 300 KP → Lãi +250 KP, +1 VL Quỷ Dị, +5 Thuốc Lá',
          req: { kp: 300 },
          effect: { kp: 250, anomalyMat: 1, cigarettes: 5, food: 14, water: 10, sanity: 8 },
          result: 'Viên kẹo bay ngược vào bóng tối, mảnh mặt giấy quỷ rụng lại trong vệt nắng!'
        }
      ]
    },
    {
      id: 'story_water_crisis',
      category: 'story',
      trigger: { km: 145 },
      title: 'Khủng Hoảng Nguồn Nước Trên Quốc Lộ',
      cn: '第99章 · 目标：寻找水源',
      ruleHint: 'Mất lương thực chịu được bảy ngày, mất nước sạch ba ngày là hóa xác khô!',
      text: 'Cả đoàn xe khô rát cổ họng dưới cái nắng gay gắt. Chử Triệt gõ nhẹ lên thùng xe: *“Ai tìm được giếng nước sạch đầu tiên, được chia phần thuốc lá gấp đôi!”*',
      choices: [
        { label: 'Liều mình mò vào nhà máy nước bỏ hoang', sub: '+22 Nước Sạch, +15 Uy Tín, +4 Thuốc Lá, -8 Thể Lực', effect: { water: 22, reputation: 15, cigarettes: 4, stamina: -8, kp: 320 }, result: 'Ba bình nước tinh khiết còn nguyên niêm phong!' },
        { label: 'Dùng kinh nghiệm lọc nước tạm giữ sức', sub: '+12 Nước Sạch, +8 Tinh Thần', effect: { water: 12, sanity: 8 }, result: 'Ít nhưng an toàn, không phải đánh nhau với thứ gì trong bóng tối.' }
      ]
    },
    {
      id: 'story_mechanic_cover',
      category: 'story',
      trigger: { km: 185 },
      title: 'Thẩm Vấn Của Chử Triệt — Vỏ Bọc Thợ Cơ Khí',
      cn: '第10章 · 机械师序列',
      ruleHint: 'Tuyệt đối đừng để lộ Hệ Thống! Cứ đóng vai Danh Sách Thợ Cơ Khí đi!',
      text: 'Đội trưởng Chử Triệt rót chén trà nóng, đôi mắt cười mà không cười:\n\n“Trần Dã, con xe của cậu tiến hóa hơi bị kỳ lạ đấy... Phải chăng cậu vừa thức tỉnh Danh Sách Thợ Cơ Khí?”\n\nTên cáo già này đánh hơi nhạy thật!',
      choices: [
        {
          label: 'Mặt dày gật đầu: Đúng, tôi là Thợ Cơ Khí!',
          sub: '+25 Uy Tín, +1 Linh Kiện, +3 Thuốc Lá, +15 Chử Triệt',
          effect: { reputation: 25, parts: 1, cigarettes: 3, npc: { chuche: 15 }, flag: 'mechanicCover' },
          result: 'Chử Triệt vỗ vai cười ha hả. Từ nay khỏi sợ bị nghi ngờ nữa — có vỏ bọc xịn rồi!'
        },
        {
          label: 'Giả vờ khiêm tốn, chỉ nhận sửa vặt',
          sub: '+10 Uy Tín, +2 Thuốc Lá, +8 Tinh Thần',
          effect: { reputation: 10, cigarettes: 2, sanity: 8, npc: { chuche: 5 }, flag: 'mechanicCover' },
          result: 'Làm người ở tận thế, biết giấu bài mới sống dai.'
        }
      ]
    },
    {
      id: 'story_radio_01257',
      category: 'story',
      trigger: { km: 265 },
      title: 'Bí Mật Kỳ Vật #01257: Radio Nghe Lén',
      cn: '第19章 · 奇物01257',
      ruleHint: 'Radio #01257 giúp nhìn xuyên manh mối Quỷ Dị và âm mưu của đám người quanh xe.',
      text: 'Đêm khuya trên quốc lộ, một chiếc radio cổ tự rít lên:\n\n“Zzz... thằng ở xe sau đang giấu nửa hộp bánh quy... zzz... đừng lại gần nó...”\n\nBản cộng hưởng của Kỳ Vật #01257!',
      choices: [
        {
          label: 'Giấu nhẹm rồi dùng Hệ Thống ổn định linh tính!',
          sub: 'Chi 350 KP → Nhận #01257 Radio Nghe Lén!',
          req: { kp: 350 },
          effect: { kp: -350, grantOddity: 'radio', sanity: -4, kpLog: 'Đã thu phục Kỳ Vật #01257 Radio Nghe Lén!' },
          result: 'Đồ tốt thế này ngu gì dâng cho Chử đội!'
        },
        {
          label: 'Bán tin cho Chử Triệt kiếm hậu đãi',
          sub: '+25 Uy Tín, +5 Thuốc Lá, +2 LK, +20 Chử Triệt',
          effect: { reputation: 25, cigarettes: 5, parts: 2, npc: { chuche: 20 } },
          result: 'Cáo già cười tít mắt trả giá hậu hĩnh.'
        }
      ]
    },
    {
      id: 'story_changshou_village',
      category: 'story',
      trigger: { km: 355 },
      title: 'Thôn Trường Thọ — Đại Đào Sát',
      cn: '第29-34章 · 长寿村大逃杀',
      ruleHint: 'Cả cái thôn này KHÔNG CÓ NGƯỜI SỐNG!',
      text: 'Bà lão lưng gù bỗng vặn ngược cái cổ 180 độ cười khanh khách. Hai chị em sống sót quỳ sụp trước bánh xe gào khóc: “Trần Dã, cứu chị tôi đi!”\n\n……\nNhưng đèn hậu xe dẫn đầu đã khuất sau sương mù.',
      choices: [
        {
          label: 'Lạnh lùng nhấn ga — Thiết luật số 1: Đừng tụt lại!',
          sub: '+15 Tàn Nhẫn, +300 KP, -8 Uy Tín, giảm 12 tụt lại',
          effect: { ruthlessness: 15, kp: 300, reputation: -8, gap: -12, sanity: -6 },
          result: 'Ta không phải thánh mẫu. Ai muốn chết thì tự ở lại.'
        },
        {
          label: 'Cùng Tôn Thiến Thiến (Na Na) chém mở đường máu!',
          sub: '-3 Nỏ Tiễn | +18 Uy Tín, +750 KP, +1 VL Quỷ Dị, +20 Tôn Thiến Thiến',
          req: { bolts: 3 },
          effect: { bolts: -3, hp: -12, kp: 750, anomalyMat: 1, reputation: 18, npc: { pinkgirl: 20 }, cigarettes: 4 },
          result: 'Kiếm quang lạnh lẽo của Tôn Thiến Thiến (Na Na) chẻ đôi con Khôi Lỗi Lưng Gù!'
        },
        {
          label: 'Thả khói đánh úp thu hoạch KP tối đa',
          sub: '-2 Thuốc Lá | +1.150 KP, +1 VL Quỷ Dị, +10 Tinh Thần',
          req: { cigarettes: 2 },
          effect: { cigarettes: -2, kp: 1150, anomalyMat: 1, sanity: 10, hp: -8 },
          result: 'Chơi bẩn một chút mới sống khỏe được!'
        }
      ]
    },
    {
      id: 'story_frozen_world_wujian_111',
      category: 'story',
      trigger: { km: 410 },
      title: 'Thế Giới Băng Giá, Vu Kiến Sơn & Thiết Luật Thứ 4',
      cn: '第111-138章 · 极寒世界 · 巫见山 · 第四铁律',
      ruleHint: 'Bão tuyết cực hàn đi kèm đàn Ba Hành Giả — đừng bao giờ tin kẻ mời bạn ở lại ăn thịt!',
      text: 'Nhiệt độ tụt xuống âm độ chỉ sau một đêm tuyết trắng. Bên kia đống lửa, trại của **Vu Kiến Sơn** tỏa mùi tanh kỳ dị trong khi **Thiết Luật Thứ 4** được truyền khẩn qua radio ngay trước đợt **Triều Tịch Ba Hành Giả**!',
      choices: [
        { label: 'Châm lửa phá vòng vây & vơ vét sạch kho thuốc của Vu Kiến Sơn!', sub: '+1.100 KP, +2 VL Quỷ Dị, +2 Thuốc Men, -8 HP', effect: { kp: 1100, anomalyMat: 2, meds: 2, hp: -8, ruthlessness: 8 }, result: 'Kẻ ăn thịt người cuối cùng lại hóa thành điểm Sát Lục cho ta!' },
        { label: 'Co cụm giữ ấm cùng đoàn vượt qua đêm băng giá', sub: '+850 KP, +12 Tinh Thần, +15 Uy Tín, -6 Lương Thực', req: { food: 6 }, effect: { food: -6, kp: 850, sanity: 12, reputation: 15 }, result: 'Sáng hôm sau tuyết phủ trắng mặt lộ nhưng đoàn xe không mất ai.' },
        { label: 'Đạp ga lết qua khe gió rét không ngoảnh lại', sub: '-10 HP, -8 Tinh Thần | +600 KP', effect: { hp: -10, sanity: -8, kp: 600 }, result: 'Tê cóng hai tay nhưng thoát khỏi cái bẫy của Vu Kiến Sơn!' }
      ]
    },
    {
      id: 'story_sequence_awakening',
      category: 'story',
      trigger: { km: 445 },
      title: 'Dược Tề Siêu Phàm — Yên Chi Sứ Đồ',
      cn: '第45-46章 · 超凡途径觉醒',
      ruleHint: 'Thức tỉnh Con Đường Siêu Phàm · Yên Chi Sứ Đồ! Nhớ chừa sẵn Thuốc Lá làm nhiên liệu.',
      text: 'Trong xác chiếc xe quân sự nát bét, một ống **Dược Tề Danh Sách Siêu Phàm** lấp lánh ánh lam.\n\n“Có tác dụng phụ đấy...”\n“Nhưng không có sức mạnh thì chết chắc!”',
      choices: [
        {
          label: 'Cắm thẳng vào cánh tay! Thức tỉnh Danh Sách 1: Yên Đồ!',
          sub: 'Lên ngay DS1 (hoặc +1 bậc), +5 Thuốc Lá, +450 KP',
          effect: { advanceSequenceFree: true, cigarettes: 5, sanity: 12, kp: 450 },
          result: 'Máu sôi lên như khói lửa! Mắt trái hơi mờ đi... nhưng bàn tay đã có thể gom sương khói!'
        },
        {
          label: 'Bán đấu giá ngầm kiếm bộn KP & Linh Kiện',
          sub: '+1.000 KP, +3 Linh Kiện, +8 Thuốc Lá',
          effect: { kp: 1000, parts: 3, cigarettes: 8, reputation: 10 },
          result: 'Cầm tiền trước rồi tự nâng sau trong tab Chuỗi & Kỳ Vật cũng ổn!'
        }
      ]
    },
    {
      id: 'story_blood_eye_left',
      category: 'story',
      trigger: { km: 485 },
      title: 'Huyết Đồng Thay Thế Mắt Trái',
      cn: '第141章 · 血瞳替代左眼',
      ruleHint: 'Tác dụng phụ của Siêu Phàm bắt đầu ăn mòn thị lực — đôi khi cái mất đi lại đổi về đôi mắt nhìn xuyên bóng tối.',
      text: 'Mắt trái bỗng nhói buốt như có kim đỏ xuyên qua.\n\nTrong vũng máu trên kính chắn gió, một đồng tử đỏ rực như mảnh **Huyết Nguyệt** thu nhỏ khẽ xoay tròn. Nó đang hỏi bạn: *muốn tiếp tục mù lòa làm phàm nhân, hay để ta nhìn thay ngươi?*',
      choices: [
        {
          label: 'Nghiến răng tiếp nhận Huyết Đồng thay thế mắt trái!',
          sub: '-8 HP, -6 Tinh Thần | Nhận #05600 Huyết Lệ Tử Thần, +1.200 KP, +2 VL Quỷ Dị',
          effect: { hp: -8, sanity: -6, grantOddity: 'blood_tear', kp: 1200, anomalyMat: 2, ruthlessness: 10 },
          result: 'Từ khoảnh khắc này, bóng tối ban đêm trong mắt bạn rõ như ban ngày! 【Nhận Kỳ Vật: Huyết Lệ Tử Thần (#05600)!】'
        },
        {
          label: '[Yên Chi Sứ Đồ / Huyết Nguyệt Chi Tử] Cộng hưởng hoàn mỹ với Huyết Đồng!',
          sub: 'Cần Yên Chi Sứ Đồ hoặc Huyết Nguyệt Chi Tử | Nhận #05600, +2.000 KP, +2 VL, +15 Tinh Thần',
          reqAny: { pathway: ['smoke', 'bloodmoon_son'] },
          effect: { grantOddity: 'blood_tear', kp: 2000, anomalyMat: 2, sanity: 15, ruthlessness: 6 },
          result: 'Huyết đồng ngoan ngoãn quy phục — tầm nhìn Siêu Phàm bùng mở không mất giọt máu! 【Nhận #05600!】'
        },
        {
          label: 'Dùng Thuốc Lá & Thuốc Men ép ngược dị biến lại',
          sub: '-1 Thuốc Men | +500 KP, +12 Tinh Thần',
          req: { meds: 1 },
          effect: { meds: -1, kp: 500, sanity: 12 },
          result: 'Giữ lại đôi mắt cũ, tạm thời chưa chạm vào cấm kỵ.'
        }
      ]
    },
    {
      id: 'story_oddity_cleaver',
      category: 'story',
      trigger: { km: 560 },
      title: 'Sài Đao #04879 & Bật Lửa #05172',
      cn: '第66 / 97章 · 血怨柴刀与打火机',
      ruleHint: 'Cả hai đều có ích cực lớn cho giai đoạn đầu – giữa!',
      text: 'Hậu quả của màn đen ăn đen: trước mặt Trần Dã bày ra thanh dao phay đẫm oán khí (**#04879**) và chiếc bật lửa não yêu đương (**#05172**).',
      choices: [
        {
          label: 'Rèn ngay Kỳ Vật #04879 Huyết Oán Sài Đao!',
          sub: 'Chi 450 KP → Nhận #04879 + 1 VL Quỷ Dị',
          req: { kp: 450 },
          effect: { kp: -450, grantOddity: 'cleaver', anomalyMat: 1 },
          result: '“Chém đi... ta ngửi thấy mùi máu bẩn thỉu!”'
        },
        {
          label: 'Lấy #05172 Bật Lửa Não Yêu Đương',
          sub: 'Chi 350 KP → Nhận #05172 (cường hóa kỹ năng khói)',
          req: { kp: 350 },
          effect: { kp: -350, grantOddity: 'lighter', anomalyMat: 1, sanity: 8 },
          result: 'Ngọn lửa hồng nhỏ giúp hơi khói Siêu Phàm dai dẳng khó tan!'
        },
        {
          label: 'Đem cả hai đổi KP đi nâng xe',
          sub: '+750 KP, +2 Linh Kiện, +1 VL Quỷ Dị',
          effect: { kp: 750, parts: 2, anomalyMat: 1 },
          result: 'Tiền tươi thóc thật là sướng nhất!'
        }
      ]
    },
    {
      id: 'story_red_dress_temptation',
      category: 'story',
      trigger: { km: 580 },
      title: 'Hồng Y Nữ Nhân — Cám Dỗ Của Tử Thần',
      cn: '第121 & 139章 · 红衣女人 · 死神的诱惑',
      ruleHint: 'Đôi chân trần đạp trên tuyết lạnh… thứ khiến cả Bát Chi Nhân Diện phải bỏ chạy tuyệt đối không phải người!',
      text: 'Giữa màn tuyết sớm bất thường, con quái vật **Bát Chi Nhân Diện** bỗng kinh hoàng bỏ chạy tán loạn.\n\nPhía sau nó, một **nữ tử mặc váy đỏ** chân trần nhẹ nhàng bước xuống kiệu. Chỉ thoáng nhìn qua bóng dáng ấy, khí huyết toàn thân đã sôi sục — **đây chính là mục tiêu hoàn mỹ nhất để mô phỏng Tử Thần!**',
      choices: [
        {
          label: 'Cắn răng ghi nhớ khí tức Tử Thần & hứng 1 giọt Huyết Lệ!',
          sub: 'Nhận #05600 Huyết Lệ Tử Thần, +1.500 KP, +2 VL Quỷ Dị, -8 Tinh Thần',
          effect: { grantOddity: 'blood_tear', kp: 1500, anomalyMat: 2, sanity: -8 },
          result: 'Từ đó mỗi khi bóng tối hạ xuống, hình bóng Tử Thần mơ hồ hiện ra sau lưng bạn!'
        },
        {
          label: '[Yên Chi Sứ Đồ / Ma Nữ / Đại Mộng] Khắc sâu nguyên hình vào tiềm thức!',
          sub: 'Cần Yên Chi Sứ Đồ, Ma Nữ hoặc Đại Mộng | Nhận #05600, +2.400 KP, +3 VL, +14 Tinh Thần',
          reqAny: { pathway: ['smoke', 'witch', 'dream'] },
          effect: { grantOddity: 'blood_tear', kp: 2400, anomalyMat: 3, sanity: 14 },
          result: 'Tử Thần chỉ khẽ liếc mắt qua màn sương — thế là đủ để bạn thu hoạch cực lớn!'
        },
        {
          label: 'Cụp mắt không dám nhìn lâu, vơ vét đồ Bát Chi Nhân Diện đánh rơi',
          sub: '+1.200 KP, +2 LK, +10 Tinh Thần',
          effect: { kp: 1200, parts: 2, sanity: 10 },
          result: 'Biết lúc nào nên lùi mới sống tới cuối đường.'
        }
      ]
    },
    {
      id: 'story_mist_slaves_city',
      category: 'story',
      trigger: { km: 605 },
      title: 'Toàn Thành Vụ Nô — Đêm Không Lối Thoát',
      cn: '第189章 · 全城雾奴',
      ruleHint: 'Những kẻ bị sương mù nuốt chửng vẫn bước đi máy móc — đừng đứng chung hàng với chúng!',
      text: 'Khi cả đoàn đi ngang qua đại lộ **Đại Vụ Thị**, hàng ngàn **Vụ Nô** mặt xám tro đồng loạt quay đầu nhìn theo ánh đèn hậu!',
      choices: [
        { label: 'Tắt đèn, lướt êm qua khe hẹp giữa hai dãy phố!', sub: '+1.600 KP, +2 VL Quỷ Dị, -8 Tinh Thần', effect: { kp: 1600, anomalyMat: 2, sanity: -8, gap: -8 }, result: 'Hơi thở nóng hổi của Vụ Nô sát mặt kính — nhưng không con nào đuổi kịp!' },
        { label: 'Dọn sạch toán Vụ Nô chắn đầu cày KP!', sub: '-3 Nỏ Tiễn | +2.200 KP, +2 VL Quỷ Dị, -10 HP', req: { bolts: 3 }, effect: { bolts: -3, kp: 2200, anomalyMat: 2, hp: -10 }, result: 'Đường máu mở toang giữa biển sương!' }
      ]
    },
    {
      id: 'story_wujiang_bridge_3min_174',
      category: 'story',
      trigger: { km: 635 },
      title: 'Cầu Vụ Giang — Tận Thế Chỉ Cho Đúng Ba Phút!',
      cn: '第172-179章 · 雾江大桥与三分钟',
      ruleHint: 'Dưới mặt cầu Vụ Giang có sinh vật truyền thuyết — 1 km cuối cùng không được chần chừ một giây!',
      text: 'Đầu con **Đại Xà** khổng lồ lấp kín cả kính chắn gió! Cành liễu siết chặt cánh tay, áp lực của sinh vật truyền thuyết xuyên thủng cả lớp **Yên Ẩn**. Qua bộ đàm chỉ còn một mệnh lệnh duy nhất: **còn đúng 3 phút — vọt qua cầu!**',
      choices: [
        { label: 'Gồng hết sức xuyên qua 1 km cuối cùng cứu cả đoàn!', sub: '-10 HP, -8 Tinh Thần | +2.100 KP, +2 VL Quỷ Dị, +20 Chử Triệt', effect: { hp: -10, sanity: -8, kp: 2100, anomalyMat: 2, npc: { chuche: 20 } }, result: 'Đúng giây thứ 179, bánh xe đáp xuống bờ bên kia!' },
        { label: 'Hóa khói lướt sát thành cầu thoát hiểm một mình trước', sub: '+1.600 KP, +2 LK, -12 Tụt Lại', effect: { kp: 1600, parts: 2, gap: -12 }, result: 'Sương mù đặc quánh phía sau nuốt trọn nhịp cầu gãy!' }
      ]
    },
    {
      id: 'story_sandstorm_scorpion',
      category: 'story',
      trigger: { km: 660 },
      title: 'Bão Cát & Bọ Cạp Mặt Người',
      cn: '第68-73章 · 人面蝎',
      ruleHint: 'Da mặt Bọ Cạp Mặt Người là vật liệu Kỳ Vật cực hiếm!',
      text: 'Cát đỏ quất rát mặt. Cô gái tóc hồng vung đao chém bay một con **Bọ Cạp Mặt Người**, gầm lên: “Có ngon thì đừng chạy!”',
      choices: [
        {
          label: 'Cùng Tôn Thiến Thiến (Na Na) giết sạch đầu đàn!',
          sub: '+1.500 KP, +2 VL Quỷ Dị, +25 Tôn Thiến Thiến, +10 Từ Lệ Na, +6 Thuốc Lá',
          effect: { hp: -10, kp: 1500, anomalyMat: 2, npc: { pinkgirl: 25, nana: 10 }, cigarettes: 6 },
          result: 'Ân oán rõ ràng — từ hôm nay có thêm đồng minh đáng tin rồi!'
        },
        {
          label: 'Thả khói rút an toàn cùng đoàn',
          sub: '-2 Thuốc Lá | +650 KP, +1 LK, -10 Tụt Lại',
          req: { cigarettes: 2 },
          effect: { cigarettes: -2, kp: 650, parts: 1, gap: -10 },
          result: 'Cứ sống sót qua bão cát trước đã!'
        }
      ]
    },
    {
      id: 'story_big_snake_dragon',
      category: 'story',
      trigger: { km: 695 },
      title: 'Đại Xà Hóa Long — Rời Khỏi Đại Vụ Thị',
      cn: '第188-191章 · 大蛇化龙',
      ruleHint: 'Dị thú sắp hóa long cũng bị sương mù ghen ghét — đứng xem ở xa và nhặt xác còn ngon hơn lao vào!',
      text: 'Cả đường chân trời Đại Vụ Thị rung chuyển!\n\nMột con **Đại Xà** dài trăm mét dựng thẳng thân giữa màn sương đặc, sấm đỏ bổ ầm ầm xuống vảy lưng đen bóng. Nó gào lên một tiếng trầm đục — **hóa long giữa tận thế!**',
      choices: [
        {
          label: 'Thu thập mảnh lân xà rụng xuống sau lôi kiếp!',
          sub: '+2.000 KP, +3 VL Quỷ Dị, +2 LK, -6 Tinh Thần',
          effect: { kp: 2000, anomalyMat: 3, parts: 2, sanity: -6 },
          result: 'Vảy giao long còn bốc khói xanh — rèn Kỳ Vật cực phẩm!'
        },
        {
          label: 'Đạp ga vọt thẳng thoát khỏi Đại Vụ Thị!',
          sub: '+1.100 KP, +10 Tinh Thần, -14 Tụt Lại',
          effect: { kp: 1100, sanity: 10, gap: -14 },
          result: 'Sương mù phía sau nuốt chửng cả thành phố cũ.'
        }
      ]
    },
    {
      id: 'story_empty_whale',
      category: 'story',
      trigger: { km: 760 },
      title: 'Không Kình #00009 & Tăng Ác #02001',
      cn: '第104 & 183章 · 空鲸与憎恶',
      ruleHint: 'Kỳ Vật Top 10 đi qua — cơ hội cho Sài Đao lên #02001 Tăng Ác!',
      text: 'Cả đoàn xe câm nín. Trên mây xám, **#00009 Không Kình** lững thững bơi qua.\n\nThanh dao bên hông bỗng run lên bần bật như con Husky thấy xương:\n【Tăng Ác: “Chủ nhân! Hạng 2001 còn thấp quá, cho ta ăn thêm đi!”】',
      choices: [
        {
          label: 'Cho nó hấp thu dư ba lên #02001 Tăng Ác!',
          sub: '+1.800 KP, +2 VL Quỷ Dị, nhận #00909 Dư Ba Không Kình & thăng #02001!',
          effect: { kp: 1800, anomalyMat: 2, grantOddity: 'empty_whale_scale', upgradeOddityRank: { cleaver: 1 }, sanity: -6 },
          result: 'Mắt dao sáng rực như điên! Một mảnh dư ba của #00009 Không Kình lặng lẽ rơi vào túi bạn.'
        },
        {
          label: 'Tranh thủ hốt hòm đồ bọn đoàn xe khác bỏ chạy đánh rơi!',
          sub: '+1.500 KP, +4 LK, +20 Lương Thực, +20 Nước, +8 Thuốc Lá, #00909 Dư Ba Không Kình',
          effect: { kp: 1500, parts: 4, food: 20, water: 20, cigarettes: 8, grantOddity: 'empty_whale_scale' },
          result: 'Kẻ khác hoảng loạn là lúc Trần Dã giàu lên!'
        }
      ]
    },
    {
      id: 'story_new_year_2032',
      category: 'story',
      trigger: { km: 820 },
      title: 'Mùng 1 Tết 2032 — Trở Lại Thành Phố',
      cn: '第264章 · 2032年初一重返城市',
      ruleHint: 'Một bữa mì nóng giữa tận thế đáng giá hơn cả túi vàng.',
      text: 'Ngoài trời gió rít buốt xương, nhưng cả đoàn vẫn thắp lên một ngọn lửa nhỏ đón **Mùng 1 năm 2032**. Tiếng cười hiếm hoi vang lên giữa những khuôn mặt đầy sẹo.',
      choices: [
        { label: 'Mở nồi lẩu chia mọi người lấy tinh thần & uy tín!', sub: '-8 Lương Thực | +30 Tinh Thần, +25 Uy Tín, +15 Chử Triệt & Từ Lệ Na', req: { food: 8 }, effect: { food: -8, sanity: 30, reputation: 25, npc: { chuche: 15, nana: 15 }, hp: 15 }, result: 'Ít nhất đêm nay, hạt giống nhân loại vẫn còn ấm áp.' },
        { label: 'Giữ khẩu phần, ngồi nóc xe canh gác', sub: '+20 Tinh Thần, +1.200 KP, +10 Tàn Nhẫn', effect: { sanity: 20, kp: 1200, ruthlessness: 10 }, result: 'Giữ tỉnh táo để đi xa hơn tất cả.' }
      ]
    },
    {
      id: 'story_grudge_dragon_282',
      category: 'story',
      trigger: { km: 840 },
      title: 'Oán Long Hàng Lâm — Nuốt Trọn Vảy Rồng!',
      cn: '第282-283章 · 怨龙与独吞龙鳞',
      ruleHint: 'Sinh vật truyền thuyết mạnh hơn cả Đại Xà Cầu Vụ Giang! Đừng cử động trước khi nó lướt qua.',
      text: 'Một con **Hắc Long (Oán Long)** dài ngút trời rẽ mây lao thẳng xuống mặt lộ! Trong bộ đàm vang lên giọng khàn đặc của Chử Triệt: **“Đừng động! Đừng khiêu khích nó!”** Ngay cạnh bánh xe lấp lánh một mảnh **vảy Oán Long** vừa rụng xuống!',
      choices: [
        { label: 'Nín thở chờ bóng rồng qua rồi lén nuốt trọn vảy Oán Long!', sub: '+2.600 KP, +3 VL Quỷ Dị, -8 Tinh Thần, +10 Tàn Nhẫn', effect: { kp: 2600, anomalyMat: 3, sanity: -8, ruthlessness: 10 }, result: 'Khí tức Oán Long khắc sâu vào cốt tủy — để dành cho trận đại chiến sau!' },
        { label: 'Đứng im tuyệt đối bảo toàn đoàn xe & uy tín', sub: '+1.700 KP, +15 Tinh Thần, +20 Uy Tín', effect: { kp: 1700, sanity: 15, reputation: 20 }, result: 'Con rồng đen quét ánh mắt lạnh buốt qua rồi biến mất vào chân trời.' }
      ]
    },
    {
      id: 'story_branch_choice',
      category: 'story',
      trigger: { km: 860 },
      title: 'Thôn Thần Tượng — Ba Nhánh Rẽ Danh Sách 3!',
      cn: '第203章 · 分支序列抉择',
      ruleHint: 'Thôn Trưởng Đầu To (Lĩnh Lộ Giả DS3: Huyết Kính Tế Tự) hé lộ 3 nhánh của Yên Đồ: Yên Chi Sứ Đồ (tàn khuyết DS4), Mê Vụ Chi Chủ, và nhánh cấm kỵ Huyết Nguyệt Chi Chủ!',
      text: 'Thôn Trưởng Đầu To (Lĩnh Lộ Giả DS3 · Huyết Kính Tế Tự) cười khà khà rót chén nước chè:\n\n“Nhóc con, *Yên Chi Sứ Đồ* tới Danh Sách 3 sẽ mở ra **ba nhánh rẽ**: giữ nguyên *Yên Chi Sứ Đồ* (tàn khuyết dừng ở DS4!), chuyển sang *Mê Vụ Chi Chủ*… hoặc bước vào nhánh thứ ba cấm kỵ — **Huyết Nguyệt Chi Chủ (DS3: Phi Chú)**, con đường duy nhất chắc chắn lên **Danh Sách 9 Thành Thần**!”',
      choices: [
        {
          label: 'Chọn Huyết Nguyệt Chi Chủ — DS3: Phi Chú (Chính tuyến Trần Dã!)',
          sub: 'Đặt nhánh: Huyết Nguyệt Chủ | +1.800 KP, +6 Thuốc Lá, +12 Tinh Thần',
          effect: { setBranch: 'bloodmoon', kp: 1800, cigarettes: 6, sanity: 12 },
          result: 'Máu và ánh trăng đỏ rực bừng sáng sau lưng bạn! Đã chọn **Huyết Nguyệt Chi Chủ** (Phi Chú → Khủng Cụ → Phệ Thần → Huyết Nguyệt Chi Chủ)!'
        },
        {
          label: 'Chọn Mê Vụ Chi Chủ (Nhánh rẽ #2 chính thức Ch.203)',
          sub: 'Đặt nhánh: Mê Vụ Chi Chủ | +1.800 KP, +6 Thuốc Lá, +12 Tinh Thần',
          effect: { setBranch: 'mist', kp: 1800, cigarettes: 6, sanity: 12 },
          result: '“Trong sương mù, kẻ nhìn thấy rõ nhất luôn là kẻ sống sót cuối cùng!” Đã chọn **Mê Vụ Chi Chủ**!'
        },
        {
          label: 'Chọn Yên Chi Sứ Đồ (Phá tường chuỗi tàn khuyết bằng Hệ Thống!)',
          sub: 'Đặt nhánh: Yên Chi Sứ Đồ | +1.800 KP, +6 Thuốc Lá, +12 Tinh Thần',
          effect: { setBranch: 'ash', kp: 1800, cigarettes: 6, sanity: 12 },
          result: 'Chuỗi tàn khuyết thì đã sao? Có Hệ Thống nâng cấp, cứ đốt thẳng lên **Thái Sơ Hôi Tẫn (DS9)**!'
        }
      ]
    },
    {
      id: 'story_oasis_race',
      category: 'story',
      trigger: { km: 920 },
      title: 'Ốc Đảo — Cuộc Đua Xe Sinh Tử!',
      cn: '第314 & 354章 · 怪物皮卡赛车',
      ruleHint: 'Ai cũng tưởng đây là giải đua xe giải trí… cho tới khi chiếc đầu tiên bị đâm văng lên trời!',
      text: 'Cả khán đài Ốc Đảo gào thét điên cuồng. Người ta đặt cược cả **Thuốc Lá** và **Điểm Sát Lục** vào cuộc đua tử thần này.\n\n“Còn tưởng thật sự đến đây để đua xe à?!” — Đối thủ cười khẩy kéo chốt vũ khí ngay trước vạch xuất phát.',
      choices: [
        {
          label: 'Đâm bay xe dẫn đầu cướp trọn giải thưởng!',
          sub: '+2.600 KP, +8 Thuốc Lá, +3 LK, +10 Tàn Nhẫn',
          effect: { kp: 2600, cigarettes: 8, parts: 3, ruthlessness: 10, hp: -8 },
          result: 'Cả khán đài câm lặng! Quán quân không thuộc về kẻ chạy nhanh nhất — mà là kẻ còn sống cuối cùng!'
        },
        {
          label: '[Xe Cấp 3+ / Vận Động Viên] Nghiền nát đường đua không mất giọt máu!',
          sub: 'Cần Bán Tải Cấp 3+ hoặc Vận Động Viên | +3.800 KP, +10 Thuốc Lá, +4 LK',
          reqAny: { vehicleTier: 3, pathway: ['athlete'] },
          effect: { kp: 3800, cigarettes: 10, parts: 4, reputation: 15, gap: -12 },
          result: 'Cả Ốc Đảo nhớ mãi tiếng động cơ gầm vang ngày hôm đó!'
        },
        {
          label: 'Đặt cược cửa sau ăn chênh lệch rồi chuồn',
          sub: '+1.600 KP, +6 Thuốc Lá, +20 Lương Thực',
          effect: { kp: 1600, cigarettes: 6, food: 20 },
          result: 'Vừa an toàn vừa đầy túi.'
        }
      ]
    },
    {
      id: 'story_reaper_vs_titan_396',
      category: 'story',
      trigger: { km: 950 },
      title: 'Tử Thần Đối Quyết Cự Nhân Dị Hình!',
      cn: '第396章 · 死神VS畸形巨人',
      ruleHint: 'Một bên là bóng dáng mô phỏng Tử Thần, một bên là gã khổng lồ méo mó xé nát cả thành phố Ốc Đảo!',
      text: 'Đất trời Ốc Đảo chấn động dữ dội!\n\nMột **Cự Nhân Dị Hình** cao hàng chục mét bước qua bức tường phòng thủ như đạp mô đất. Trong màn sương đặc, **bóng Tử Thần cầm lưỡi hái** lẳng lặng ngẩng đầu đối diện!',
      choices: [
        {
          label: 'Tung đòn phối hợp xé toạc điểm yếu trên ngực Cự Nhân!',
          sub: '+2.600 KP, +3 VL Quỷ Dị, -8 HP',
          effect: { kp: 2600, anomalyMat: 3, hp: -8, ruthlessness: 8 },
          result: 'Cả tòa nhà sụp đổ sau lưng — dư ba trận đánh rung cả màn hình Hệ Thống!'
        },
        {
          label: 'Lợi dụng hỗn loạn quét sạch kho vật tư phía Tây Ốc Đảo',
          sub: '+2.000 KP, +3 LK, +18 Lương Thực, +18 Nước, +6 Thuốc Lá',
          effect: { kp: 2000, parts: 3, food: 18, water: 18, cigarettes: 6 },
          result: 'Đánh nhau là việc của quái vật, gom đồ là nghề của ta!'
        }
      ]
    },
    {
      id: 'story_oasis_city',
      category: 'story',
      trigger: { km: 980 },
      title: 'Ốc Đảo Truyền Thuyết — Còi Báo Động Phòng Không',
      cn: '第300-406章 · 传说绿洲',
      ruleHint: '“Đừng tới Ốc Đảo!” — Lúc còi hú là lúc đạp lút ga!',
      text: 'Mới sáng còn đua xe vui vẻ, tối đến **còi báo động phòng không** đã xé nát cả thành phố Ốc Đảo!\n\nPhía trước là **Đinh Phó Thành Chủ (Huyết Nguyệt Chi Tử DS4)** săn lùng kẻ giữ *Huyết Nguyệt Chi Chủ*; phía sau **Chử Triệt** đang tiến tới **Tị Hộ Đại Quan**! “Vĩnh Chú khai mở!” — **Tăng Ác** rống lên trạng thái thứ ba (#01997)!',
      choices: [
        {
          label: 'Mở Vĩnh Chú càn quét thoát khỏi địa ngục cát!',
          sub: '+2.400 KP, +3 VL Quỷ Dị, Tăng Ác lên #01997, +10 Tàn Nhẫn',
          effect: { kp: 2400, anomalyMat: 3, upgradeOddityRank: { cleaver: 3 }, ruthlessness: 10, hp: -8 },
          result: 'Sau đêm nay, khắp quốc lộ truyền tai nhau biệt danh: “Hắc Tâm Trần”!'
        },
        {
          label: 'Bắt tay Chử Triệt rút sớm giữ toàn bộ vật tư',
          sub: '+1.900 KP, +4 LK, +10 Thuốc Lá, +15 Chử Triệt',
          effect: { kp: 1900, parts: 4, cigarettes: 10, npc: { chuche: 15 }, gap: -12 },
          result: 'Chuồn trước khi cả Ốc Đảo nổ tung — quá chuẩn!'
        },
        {
          label: '[#01257 Radio / Chử Triệt] Nghe trộm mật mã kho ngầm Ốc Đảo!',
          sub: 'Cần Radio #01257 hoặc Chử Triệt >= 40 | +3.100 KP, +4 VL Quỷ Dị, +12 Thuốc Lá',
          reqAny: { oddity: ['radio'], npc: { chuche: 40 } },
          effect: { kp: 3100, anomalyMat: 4, cigarettes: 12, npc: { chuche: 15 }, gap: -15 },
          result: 'Chiếc radio bắt gọn tần số thoát hiểm bí mật! Vơ sạch kho ngầm rồi lướt đi như cơn gió!'
        }
      ]
    },
    {
      id: 'story_eternal_night_3rules_424',
      category: 'story',
      trigger: { km: 1005 },
      title: 'Vĩnh Dạ Buông Xuống — Ba Điều Cấm Trong Đêm Đen',
      cn: '第424-436章 · 永夜 · 不停车不下车不开门',
      ruleHint: 'Đêm dài vô tận chỉ có ba luật sắt: Đừng dừng xe! Đừng xuống xe! Đừng mở cửa!',
      text: 'Bầu trời tối sầm không có bình minh! Giọng nói giống hệt người thân gõ cửa sổ vang lên khắp đoàn xe: **“Đừng dừng xe! Đừng xuống xe! Đừng mở cửa!”**',
      choices: [
        { label: 'Khóa chặt mọi chốt cửa, đạp ga đều xuyên suốt đêm dài', sub: '+2.800 KP, +18 Tinh Thần, +2 VL Quỷ Dị', effect: { kp: 2800, sanity: 18, anomalyMat: 2 }, result: 'Không một cánh cửa nào mở ra — cả đoàn vượt qua Vĩnh Dạ!' },
        { label: 'Mượn bóng tối phục kích toán quỷ bắt chước giọng người', sub: '-10 HP | +3.600 KP, +3 VL Quỷ Dị', effect: { hp: -10, kp: 3600, anomalyMat: 3 }, result: 'Đèn pha vừa lóe sáng, hàng loạt bóng xám tan thành bụi tro!' }
      ]
    },
    {
      id: 'story_ten_apocalypse_anomalies',
      category: 'story',
      trigger: { km: 1030 },
      title: 'Bí Mật Danh Sách 0 & Thập Đại Diệt Thế Cấp',
      cn: '第387章 · 序列0与十大灭世级诡异',
      ruleHint: 'Một quyển sổ tay đội trưởng rách nát ghi lại sự thật rùng mình nhất thế giới!',
      text: 'Bạn lật từng trang **Sổ Tay Đội Trưởng** ố vàng: hóa ra trên cả **Danh Sách 9 Thành Thần** còn có bóng dáng **Danh Sách 0** — và **Thập Đại Diệt Thế Cấp** từng xé nát cả văn minh nhân loại!',
      choices: [
        { label: 'Ghi chép trọn bộ quy luật diệt thế vào Hệ Thống!', sub: '+3.000 KP, +2 VL Quỷ Dị, +15 Tinh Thần', effect: { kp: 3000, anomalyMat: 2, sanity: 15 }, result: 'Hiểu kẻ thù càng sâu, cơ hội sống sót càng lớn!' },
        { label: 'Sao chép chia cho Chử Triệt đổi vật tư & Uy Tín', sub: '+25 Uy Tín, +20 Chử Triệt, +6 Thuốc Lá, +1.800 KP', effect: { reputation: 25, npc: { chuche: 20 }, cigarettes: 6, kp: 1800 }, result: 'Đội trưởng trầm ngâm suốt cả đêm không ngủ.' }
      ]
    },
    {
      id: 'story_five_sec_darkness_477',
      category: 'story',
      trigger: { km: 1055 },
      title: 'Loạn Phần Hải — 5 Giây Bóng Tối: 3! 2! 1! Tắt Đèn!',
      cn: '第475-479章 · 黑暗五秒 · 3!2!1!关灯',
      ruleHint: 'Người và Quỷ chen vai bước sát nhau — chỉ cần lệch 1 giây tắt/bật đèn là mất mạng!',
      text: 'Giữa **Loạn Phần Hải**, biển quỷ dị tràn ngập xung quanh đèn xe. Bộ đàm đồng thanh đếm ngược lạnh gáy:\n\n**“3! 2! 1! TẮT ĐÈN!”** — Toàn bộ đoàn xe chìm vào **5 giây bóng tối tuyệt đối**!',
      choices: [
        { label: 'Đồng bộ hoàn hảo 5 giây rồi bật full đèn pha phá vòng vây!', sub: '+3.200 KP, +3 VL Quỷ Dị, -12 Tụt Lại, +12 Tinh Thần', effect: { kp: 3200, anomalyMat: 3, gap: -12, sanity: 12 }, result: 'Khoảnh khắc hàng chục chùm đèn cùng lóe lên — cả biển quỷ dạt ra hai bên!' },
        { label: 'Lao ngược vào 5 giây bóng tối vớt người lạc đoàn', sub: '-12 HP | +3.800 KP, +25 Uy Tín, +20 Chử Triệt', effect: { hp: -12, kp: 3800, reputation: 25, npc: { chuche: 20 } }, result: 'Trong ranh giới sinh tử, không phải lúc nào cũng bỏ mặc được.' }
      ]
    },
    {
      id: 'story_fairy_lake_graves',
      category: 'story',
      trigger: { km: 1085 },
      title: 'Loạn Phần Hải, Hồ Yêu Tinh & Cầu Đỉnh Núi',
      cn: '第473-508章 · 乱坟海与妖精湖',
      ruleHint: 'Cây cầu trên đỉnh núi chỉ có một quy tắc: “Buông tay đi, Dã Tử…” — ĐỪNG nghe theo!',
      text: 'Mặt hồ phẳng lặng như gương soi chiếu hàng ngàn nấm mồ chìm dưới đáy nước.\n\n**Tôn Thiến Thiến** và **Thiết Sư** đứng chắn trước đầu cầu đỉnh núi giữa cơn gió lạnh cắt da. Tiếng thì thầm của quá khứ vang lên bên tai: *“Mệt rồi thì buông tay đi…”*',
      choices: [
        {
          label: 'Cắn lưỡi tỉnh táo kéo cả đồng đội qua cầu!',
          sub: '+3.000 KP, +2 VL Quỷ Dị, +20 Tôn Thiến Thiến & Thiết Sư, -8 Tinh Thần',
          effect: { kp: 3000, anomalyMat: 2, npc: { pinkgirl: 20, tieshi: 20 }, sanity: -8 },
          result: 'Hồ Yêu Tinh chìm vào sương mù phía sau. Không một ai được phép ở lại!'
        },
        {
          label: 'Châm thuốc giữa gió đỉnh núi khóa chặt đạo tâm!',
          sub: '-3 Thuốc Lá | +2.200 KP, +18 Tinh Thần, +2 VL Quỷ Dị',
          req: { cigarettes: 3 },
          effect: { cigarettes: -3, kp: 2200, sanity: 18, anomalyMat: 2, gap: -10 },
          result: 'Làn khói bay thẳng qua mặt cầu — mọi ảo ảnh đều vỡ vụn!'
        }
      ]
    },
    {
      id: 'story_sword_tribulation_nana_528',
      category: 'story',
      trigger: { km: 1115 },
      title: 'Kiếm Tiên Thiên Kiếp & Bí Mật Của Từ Lệ Na',
      cn: '第528-531章 · 剑仙天劫与徐丽娜三十岁',
      ruleHint: 'Tôn Thiến Thiến (Na Na) đón Kiếm Tiên Thiên Kiếp; còn Từ Lệ Na khẽ tiết lộ cái giá cộng sinh: “Ta chỉ sống được đến ba mươi tuổi thôi...”',
      text: 'Sấm đỏ giáng ầm ầm xuống đỉnh núi! **Tôn Thiến Thiến (Na Na)** vung Hỏa Long Kiếm đón **Kiếm Tiên Thiên Kiếp**, mái tóc hồng bay rối trong gió lạnh.\n\nĐêm xuống, **Từ Lệ Na** ngồi lặng bên vệ đường mân mê khẩu Thực Tủy Lục Đồng, khẽ nói câu khiến cả đoàn chùng xuống: *“Đừng ghen tị với ta... cộng sinh với nó, ta chỉ sống được tới ba mươi tuổi thôi.”*',
      choices: [
        { label: 'Châm 1 điếu thuốc ngồi cạnh hứa cùng tìm cách phá giới hạn!', sub: '+3.400 KP, +25 Từ Lệ Na, +10 Tôn Thiến Thiến, +18 Tinh Thần, +2 VL Quỷ Dị', effect: { kp: 3400, npc: { nana: 25, pinkgirl: 10 }, sanity: 18, anomalyMat: 2 }, result: 'Đôi mắt Từ Lệ Na khẽ sáng lên giữa ánh chiều xám.' },
        { label: 'Hợp lực thu tàn dư Thiên Kiếp bồi bổ kiếm đạo & cơ giáp', sub: '+3.800 KP, +3 VL Quỷ Dị, +2 LK, +20 Tôn Thiến Thiến, +10 Từ Lệ Na', effect: { kp: 3800, anomalyMat: 3, parts: 2, npc: { pinkgirl: 20, nana: 10 } }, result: 'Mỗi tia sét còn sót đều đáng giá hơn vàng ròng!' }
      ]
    },
    {
      id: 'story_multihead_room_8723',
      category: 'story',
      trigger: { km: 1150 },
      title: 'Hành Lang Quỷ Dị: Phòng 8222 → 8723',
      cn: '第645章 & 8723号房 · 多头诡与诡异走廊',
      ruleHint: 'Mỗi cánh cửa sau số 8222 là một ác mộng — riêng căn cuối cùng 8723 đến cả DS4 cũng không dám mở bừa!',
      text: 'Ánh đèn hành lang chớp tắt liên hồi qua các căn phòng **8222… 8522… 8622… 8722**.\n\n**Đinh Đông** bướng bỉnh chỉ tay về cánh cửa sắt cuối cùng: **8723**. Sau khe cửa vang lên tiếng thì thầm chồng chéo của **Đa Đầu Quỷ**!',
      choices: [
        {
          label: 'Cùng Thiết Sư & Tôn Thiến Thiến phá tung phòng 8723!',
          sub: '+3.800 KP, +4 VL Quỷ Dị, -10 HP, +15 Thiết Sư & Tóc Hồng',
          effect: { kp: 3800, anomalyMat: 4, hp: -10, npc: { tieshi: 15, pinkgirl: 15 } },
          result: 'Những mảnh hắc giáp lạnh ngắt rơi xuống nền — cả nhóm thở dốc thoát ra hành lang!'
        },
        {
          label: 'Cảnh giác chặn cửa 8722, chỉ thu vật tư hành lang rồi rút',
          sub: '+2.400 KP, +2 VL Quỷ Dị, +2 Thuốc Men, +10 Tinh Thần',
          effect: { kp: 2400, anomalyMat: 2, meds: 2, sanity: 10 },
          result: 'Tò mò quá mức trong tận thế luôn phải trả giá bằng máu.'
        }
      ]
    },
    {
      id: 'story_shanghai_vanished_599',
      category: 'story',
      trigger: { km: 1185 },
      title: 'Cả Thế Giới Sững Sờ: “Thượng Hỗ… Đã Biến Mất!”',
      cn: '第599章 · 各位，上沪，消失了',
      ruleHint: 'Một cơn ác mộng chỉ còn sân phơi trống không… và một tin tức khiến cả nhân loại lạnh sống lưng.',
      text: 'Bạn giật mình tỉnh giấc giữa mồ hôi lạnh — trong mơ, tất cả bạn bè đều biến mất khỏi sân phơi lúa. Chưa kịp hoàn hồn, sóng radio phát ra thông báo khẩn:\n\n**“Mọi người… toàn bộ Thượng Hỗ… đã hoàn toàn biến mất khỏi bản đồ!”**',
      choices: [
        { label: 'Châm 1 điếu thuốc trấn định tâm trí, ghi lại cảnh báo mới', sub: '+2.800 KP, +18 Tinh Thần, +2 VL Quỷ Dị', effect: { kp: 2800, sanity: 18, anomalyMat: 2 }, result: 'Thành phố khổng lồ còn biến mất được — chúng ta không được phép dừng lại!' },
        { label: 'Họp khẩn cùng Chử Triệt & Từ Lệ Na chuẩn bị chiến lực lên DS4', sub: '+2.400 KP, +20 Chử Triệt, +20 Từ Lệ Na, +3 LK', effect: { kp: 2400, npc: { chuche: 20, nana: 20 }, parts: 3 }, result: 'Cả đoàn âm thầm siết chặt đội ngũ.' }
      ]
    },
    {
      id: 'story_baiguishi_forge',
      category: 'story',
      trigger: { km: 1220 },
      title: 'Tăng Ác Vỡ Nát — Đao Danh: Bách Quỷ Thực!',
      cn: '第595-728章 · 百鬼喰诞生',
      ruleHint: 'Bách Quỷ Thực (#04223 → #00932 → #00777 → #00088) là thần binh sát quỷ theo bạn tới Thần Vị!',
      text: 'Một tiếng “rắc” vang lên làm Trần Dã im lặng thật lâu. **Tăng Ác** vỡ nát.\n\nNhưng giữa đống mảnh sắt lạnh ngắt, những chiếc răng nhọn lặng lẽ cạp lấy nhau thành một thanh trường đao sống —\n\n**Đao Danh: Bách Quỷ Thực (#04223)!**',
      choices: [
        {
          label: '[Liên Kết Tăng Ác] Hiến tế tàn phiến Tăng Ác hợp đúc Bách Quỷ Thực (#00932)!',
          sub: 'Cần Sài Đao/Tăng Ác | Nhận vĩnh viễn +15% KP (Tàn Hồn Tăng Ác) + #00932 + 3.200 KP!',
          req: { oddity: 'cleaver' },
          effect: { consumeOddity: 'cleaver', flag: 'tributeZengwu', grantOddity: 'baiguishi', upgradeOddityRank: { baiguishi: 1 }, kp: 3200, anomalyMat: 2, sanity: 10 },
          result: '“Chủ nhân… đừng quên ta nhé…” Tàn hồn Tăng Ác hòa vào sống đao! 【Nhận buff vĩnh viễn: Tàn Hồn Tăng Ác (+15% KP)! Bách Quỷ Thực thẳng tiến #00932!】'
        },
        {
          label: 'Hiến tế 1 VL Quỷ Dị đánh thức Bách Quỷ Thực!',
          sub: 'Nhận #04223 Bách Quỷ Thực, +2.600 KP, +2 VL Quỷ Dị!',
          effect: { grantOddity: 'baiguishi', kp: 2600, anomalyMat: 2, sanity: 8 },
          result: '“Cạch... cạch...” Thanh đao há miệng đòi ăn ngay phút đầu gặp chủ!'
        },
        {
          label: 'Đổ thêm 800 KP thúc nó nuốt thẳng lên #00932!',
          sub: 'Chi 800 KP → Nhận #00932 Bách Quỷ Thực + 3.200 KP',
          req: { kp: 800 },
          effect: { kp: 2400, grantOddity: 'baiguishi', upgradeOddityRank: { baiguishi: 1 }, anomalyMat: 2 },
          result: 'Tiến thẳng Top 1000 Kỳ Vật! Quỷ dị thấy nó là run rẩy!'
        }
      ]
    },
    {
      id: 'story_chenye_death_fear_738',
      category: 'story',
      trigger: { km: 1265 },
      title: 'Trần Dã “Chết Thật Rồi” — Thức Tỉnh Danh Sách 4: Khủng Cụ!',
      cn: '第728-745章 · 陈野死了 · 序列4恐惧',
      ruleHint: 'Mất sạch khí tức, xách Hùng Bảo Xuân làm lá chắn trước Đệ Nhị — đây là bước ngoặt lớn nhất giữa truyện!',
      text: 'Đêm Huyết Nguyệt đỏ ngầu. Cả chiến trường chết lặng khi **khí tức của Trần Dã tắt lịm** — *“Chết thật rồi…”*\n\nNhưng từ giữa tro tàn, bạn lại nhếch mép kéo **Hùng Bảo Xuân** ra đỡ ánh mắt của **Đệ Nhị**, gầm lên chạm tới **Danh Sách 4: Khủng Cụ** và nuốt chửng **Đệ Nhị**!',
      choices: [
        { label: 'Bộc phát Khủng Cụ — Nuốt trọn Đệ Nhị ngay giữa Huyết Nguyệt!', sub: '-10 HP | +5.500 KP, +4 VL Quỷ Dị, +1 bậc Danh Sách miễn phí!', effect: { hp: -10, kp: 5500, anomalyMat: 4, advanceSequenceFree: true, ruthlessness: 12 }, result: 'Cả Đệ Nhị cũng phải run rẩy hỏi: “Ngươi… cũng biết sợ sao?!”' },
        { label: 'Giấu bớt thực lực, thu hồi chiến lợi phẩm rồi rút êm', sub: '+4.200 KP, +3 VL Quỷ Dị, +20 Tinh Thần', effect: { kp: 4200, anomalyMat: 3, sanity: 20 }, result: 'Sống dai hơn kẻ khác luôn là chiến thuật số một.' }
      ]
    },
    {
      id: 'story_tieshi_riot',
      category: 'story',
      trigger: { km: 1310 },
      title: 'Thiết Sư Trấn Áp Bạo Loạn Trong Đoàn!',
      cn: '第787章 · 铁狮镇压暴乱',
      ruleHint: 'Khi đói khát và sợ hãi lên đỉnh điểm, con người còn đáng sợ hơn cả Quỷ Dị.',
      text: 'Một nhóm kẻ bất mãn đòi cướp xe vật tư giữa đêm! **Thiết Sư** gầm vang một tiếng bước ra như ngọn núi: *“Ai dám bước thêm một bước, ta vặn cổ kẻ đó!”*',
      choices: [
        { label: 'Đứng cạnh Thiết Sư ổn định cả đoàn!', sub: '+25 Uy Tín, +20 Thiết Sư, +2.800 KP, +6 Thuốc Lá', effect: { reputation: 25, npc: { tieshi: 20 }, kp: 2800, cigarettes: 6 }, result: 'Đám gây rối lập tức im re quy phục!' },
        { label: 'Ra tay lạnh lùng tịch thu đồ kẻ cầm đầu', sub: '+3.500 KP, +3 LK, +12 Tàn Nhẫn, +16 Lương Thực', effect: { kp: 3500, parts: 3, ruthlessness: 12, food: 16 }, result: 'Kỷ luật thép giữ mạng cho cả đoàn xe.' }
      ]
    },
    {
      id: 'story_xishi_13_pillars_755',
      category: 'story',
      trigger: { km: 1365 },
      title: 'Đội Trưởng Hộ Vệ 1 & 13 Cột Trụ Cấm Tuyệt Nhuộm Đỏ',
      cn: '第755 & 867-871章 · 护卫一队与红色禁绝大阵',
      ruleHint: 'Mười hai cột ánh sáng đỏ rực là dấu hiệu Cánh Cổng Địa Ngục sắp mở giữa lòng Tịch Thị!',
      text: 'Bạn vừa nhận chức **Đội Trưởng Hộ Vệ Đội 1** ở **Tịch Thị** chưa được bao lâu thì mặt đất rung chuyển! Từng cột trụ của **Thập Tam Cấm Tuyệt Đại Trận** lần lượt biến sang **màu đỏ máu**!',
      choices: [
        { label: 'Chặn đầu cửa địa ngục bảo toàn lực lượng nòng cốt!', sub: '-10 HP | +5.800 KP, +4 VL Quỷ Dị, +25 Uy Tín', effect: { hp: -10, kp: 5800, anomalyMat: 4, reputation: 25 }, result: 'Hữu Yêu Yêu & Tôn Thiến Thiến (Na Na) gật đầu công nhận uy danh Đội Trưởng!' },
        { label: 'Âm thầm rút đoàn ra ngoài vòng đỏ trước khi sập', sub: '+4.400 KP, +2 VL Quỷ Dị, -12 Tụt Lại', effect: { kp: 4400, anomalyMat: 2, gap: -12 }, result: 'Tránh trọn tâm chấn kinh hoàng nhất!' }
      ]
    },
    {
      id: 'story_hundred_ghost_study_795',
      category: 'story',
      trigger: { km: 1390 },
      title: 'Thư Phòng Bách Quỷ, Vợ Giả Của Vạn Siêu & Đại Thanh Tra',
      cn: '第795-827章 · 百鬼书房 · 万超假老婆与大清查',
      ruleHint: '“Vạn Siêu, mày lấy vợ từ bao giờ thế?” — Khi ký ức bị bóp méo, ngay cả người nằm cạnh giường cũng không phải người!',
      text: 'Ánh đèn mờ trong **Thư Phòng Bách Quỷ** chiếu lên xấp hồ sơ mật. Cùng đêm đó, **Vạn Siêu** bỗng có thêm một người “vợ” xa lạ mỉm cười trước cửa — cả **Tịch Thị** lập tức bước vào đợt **Đại Thanh Tra** đẫm máu!',
      choices: [
        { label: 'Bắt tay Hoàng Giác & Chử Triệt lùng sạch kẻ giả mạo!', sub: '+6.200 KP, +4 VL Quỷ Dị, +25 Uy Tín, +15 Chử Triệt', effect: { kp: 6200, anomalyMat: 4, reputation: 25, npc: { chuche: 15 } }, result: 'Kẻ trộm ký ức lộ nguyên hình trước đèn pha!' },
        { label: 'Đọc trộm thư phòng tích trữ tri thức nâng cấp Danh Sách', sub: '+5.500 KP, +3 VL Quỷ Dị, +20 Tinh Thần', effect: { kp: 5500, anomalyMat: 3, sanity: 20 }, result: 'Bạn nắm thêm manh mối về Tín Ngưỡng Chi Lực!' }
      ]
    },
    {
      id: 'story_rule_mother_nest',
      category: 'story',
      trigger: { km: 1420 },
      title: 'Thể Dục Huyết Nguyệt & Tổ Mẫu Quy Tắc',
      cn: '第1082-1090章 · 血月广播体操与规则母巢',
      ruleHint: 'Nếu cả thế giới điên loạn bắt bạn làm theo nhịp phát thanh… hãy tìm đúng khe hở để giẫm nát quy tắc!',
      text: 'Loa phát thanh rè rè giữa đêm đỏ:\n\n*“Bộ thể dục phát thanh Huyết Nguyệt thứ hai… BẮT ĐẦU!”*\n\nHàng trăm bóng đen đồng loạt vặn người theo nhịp. Chính giữa quảng trường là **Tổ Mẫu Quy Tắc** đang đẻ ra những điều luật tử thần mới!',
      choices: [
        {
          label: 'Phá luật! Đâm thẳng vào tâm Tổ Mẫu Quy Tắc!',
          sub: '+4.200 KP, +3 VL Quỷ Dị, +12 Tàn Nhẫn, -12 HP',
          effect: { kp: 4200, anomalyMat: 3, ruthlessness: 12, hp: -12, sanity: -6 },
          result: 'Tiếng loa tắt lịm như bị bóp cổ! Quy tắc vỡ vụn thành mảnh KP khổng lồ.'
        },
        {
          label: '[#01257 Radio] Bắt đúng tần số lệch nhịp để vô hiệu hóa!',
          sub: 'Cần Radio #01257 | +5.500 KP, +4 VL Quỷ Dị, +15 Tinh Thần',
          req: { oddity: 'radio' },
          effect: { kp: 5500, anomalyMat: 4, sanity: 15 },
          result: 'Chiếc radio phát ngược sóng nhiễu — cả Tổ Mẫu cũng đứng hình!'
        }
      ]
    },
    {
      id: 'story_sky_colosseum_880',
      category: 'story',
      trigger: { km: 1450 },
      title: 'Thiên Không Đấu Thú Trường — Hữu Yêu Yêu & Viên Thập Nhị!',
      cn: '第880-915章 · 天空斗兽场 · 右妖妖与袁十二',
      ruleHint: 'Gần 2 vạn người bị nhấc bổng lên trời như bóng bay — muốn sống phải thắng các trận đấu sinh tử dưới mắt Đệ Nhất!',
      text: 'Cả thành phố mất trọng lực! Gần **hai vạn người** bay ngược lên không trung, rơi kín khán đài **Thiên Không Đấu Thú Trường**.\n\nTrên võ đài đẫm máu, **Hữu Yêu Yêu**, **Viên Thập Nhị** (*Hoàng Đại Tiên*), **Tề Thất** và **Giang Nhị** lần lượt bước lên nghênh chiến!',
      choices: [
        { label: 'Kề vai phá giải liên tiếp 9 trận sinh tử trên đấu trường!', sub: '-12 HP | +7.200 KP, +4 VL Quỷ Dị, +25 Uy Tín', effect: { hp: -12, kp: 7200, anomalyMat: 4, reputation: 25, sanity: 10 }, result: 'Khán đài gầm vang khi nhân loại giật lại hy vọng sống!' },
        { label: 'Mượn hỗn loạn nghiên cứu năng lực của Đệ Nhất', sub: '+6.000 KP, +3 VL Quỷ Dị, +16 Tinh Thần', effect: { kp: 6000, anomalyMat: 3, sanity: 16 }, result: 'Phát hiện sơ hở chí mạng trong quy tắc của Đệ Nhất!' }
      ]
    },
    {
      id: 'story_healthbar_monster',
      category: 'story',
      trigger: { km: 1480 },
      title: 'Quái Vật Này… Vậy Mà Có Thanh Máu?!',
      cn: '第934章 · 这怪物竟然有血条',
      ruleHint: 'Thứ gì có thanh máu… nghĩa là nó có thể GIẾT ĐƯỢC!',
      text: 'Giữa sương mù đặc quánh hiện lên một sinh vật khổng lồ — và ngay trên đỉnh đầu nó bật sáng một **thanh máu đỏ rực**! *Thế giới này đang xem mọi thứ như trò chơi chăng?*',
      choices: [
        { label: 'Bơm toàn lực xả đòn tụt thanh máu về 0!', sub: '+5.500 KP, +4 VL Quỷ Dị, -12 HP', effect: { kp: 5500, anomalyMat: 4, hp: -12 }, result: 'Thanh máu vỡ tan! Chiến lợi phẩm rơi ngập mặt đường!' },
        { label: 'Rút lui giữ sức, ghi lại dữ liệu quy tắc', sub: '+2.800 KP, +2 VL Quỷ Dị, +18 Tinh Thần', effect: { kp: 2800, anomalyMat: 2, sanity: 18 }, result: 'Đợi mạnh hơn nữa rồi quay lại săn sau!' }
      ]
    },
    {
      id: 'story_colosseum_fall_sea_king_943',
      category: 'story',
      trigger: { km: 1510 },
      title: 'Quán Linh Oán Long — Đấu Thú Trường Rơi Xuống & Hải Quỷ Vương!',
      cn: '第940-952章 · 斗兽场坠落与海诡王',
      ruleHint: 'Rút cạn sinh lực triệu hồi bóng Oán Long đánh sập cả đấu trường trên mây!',
      text: 'Khói mù tụ lại thành **bóng dáng Hắc Long (Oán Long)** khổng lồ! Bạn gầy rộc như bộ xương khi rút cạn lực lượng, đánh **Thiên Không Đấu Thú Trường** rơi thẳng xuống biển đối mặt **Hải Quỷ Vương**!',
      choices: [
        { label: 'Đốt sạch tinh hoa ép Oán Long gầm vỡ cả đấu trường!', sub: '-14 HP, -10 Tinh Thần | +8.600 KP, +5 VL Quỷ Dị', effect: { hp: -14, sanity: -10, kp: 8600, anomalyMat: 5 }, result: 'Cả đấu trường nổ tung trong làn bụi mù — bạn thắng cả trời đất!' },
        { label: 'Bám sát mép đài đáp xuống an toàn thu gom tinh chất', sub: '+6.400 KP, +3 VL Quỷ Dị, +2 Thuốc Men', effect: { kp: 6400, anomalyMat: 3, meds: 2 }, result: 'Hải Quỷ Vương gầm giận phía xa khi cả đoàn thoát thân!' }
      ]
    },
    {
      id: 'story_cloud_corpse_forest',
      category: 'story',
      trigger: { km: 1540 },
      title: 'Vân Trung Bí Văn & Kiếm Tiên DS5 Lôi Âm Cảnh',
      cn: '第841-1141章 · 云中与人头尸林',
      ruleHint: 'Kiếm Tiên DS5 · Kiếm Tôn Lôi Âm Cảnh là cây đinh thép chém rách Rừng Thi Đầu Người!',
      text: 'Giữa bầu trời Vân Trung, sấm rền nổ tung! **Tôn Thiến Thiến (Na Na)** chạm tới **Kiếm Tiên DS5 · Kiếm Tôn Lôi Âm Cảnh**.\n\nBên dưới, hàng vạn đầu người treo trên cành khô đồng loạt mở mắt nhìn lên...',
      choices: [
        {
          label: 'Cùng Tôn Thiến Thiến (Na Na) dọn sạch lối ra Rừng Thi!',
          sub: '+3.500 KP, +3 VL Quỷ Dị, +20 Tôn Thiến Thiến, +12 Thuốc Lá',
          effect: { kp: 3500, anomalyMat: 3, npc: { pinkgirl: 20 }, cigarettes: 12, hp: -10 },
          result: 'Vạn kiếm quy tông! Cả khu rừng câm bặt!'
        },
        {
          label: 'Dùng Yên Ẩn lách sâu qua sương dày',
          sub: '+2.400 KP, +20 Tinh Thần, +3 LK',
          effect: { kp: 2400, sanity: 20, parts: 3, gap: -10 },
          result: 'Tụi đầu người còn chưa kịp hát đã mất dấu đoàn xe.'
        }
      ]
    },
    {
      id: 'story_duoya_king_river_1071',
      category: 'story',
      trigger: { km: 1575 },
      title: 'Đa Nha Vương & Đại Chiến Độ Giang: Đại Xà vs Oán Long!',
      cn: '第1071 & 1121-1135章 · 多牙王与渡江大蛇VS怨龙',
      ruleHint: 'Thiết Sư hóa da hoàng kim bắn laser từ đầu thứ ba — rồi cả đoàn vượt sông giữa cuộc chiến của hai thần thú!',
      text: 'Trên bờ, **Thiết Sư** da vàng rực bắn tia laser từ đầu thứ ba hạ gục **Đa Nha Vương**! Vừa hạ thủy vượt sông thì mặt nước nổ tung: **Đại Xà** khổng lồ lao vào tử chiến với **Oán Long**!',
      choices: [
        { label: 'Tung 15 phân thân khói dẫn đoàn vượt cầu dây qua sông!', sub: '-8 HP | +8.800 KP, +4 VL Quỷ Dị, +25 Thiết Sư', effect: { hp: -8, kp: 8800, anomalyMat: 4, npc: { tieshi: 25 } }, result: 'Đoàn xe vừa cập bờ thì sóng thần nuốt chửng phía sau!' },
        { label: 'Đứng xa vớt chiến lợi phẩm rơi xuống từ cuộc chiến thần thú', sub: '+7.000 KP, +4 VL Quỷ Dị, +2 LK', effect: { kp: 7000, anomalyMat: 4, parts: 2 }, result: 'Một trận đại chiến đổi về đống nguyên liệu tuyệt phẩm!' }
      ]
    },
    {
      id: 'story_omniscient_secret',
      category: 'story',
      trigger: { km: 1610 },
      title: 'Bí Mật Cấm Kỵ: Toàn Tri Chân Thần',
      cn: '第1101章 · 全知真神',
      ruleHint: 'Chuỗi Cấm Kỵ hiếm nhất toàn bộ tiểu thuyết — biết càng nhiều càng dễ điên!',
      text: '**Lý Tại Hoán** thì thầm bên mép lửa tàn: *“Đừng bao giờ hỏi tất cả… vì **Toàn Tri Chân Thần** thuộc về **Danh Sách Cấm Kỵ**.”*',
      choices: [
        { label: 'Đổi thông tin mật lấy vật liệu & tri thức', sub: '+4.500 KP, +3 VL Quỷ Dị, +15 Tinh Thần', effect: { kp: 4500, anomalyMat: 3, sanity: 15 }, result: 'Bạn nắm thêm một mảnh ghép về nguồn gốc thế giới.' },
        { label: '[Toàn Tri Chân Thần] Cộng hưởng trọn vẹn với cấm kỵ!', sub: 'Cần Toàn Tri Chân Thần | +9.000 KP, +5 VL Quỷ Dị, +30 Tinh Thần', req: { pathway: 'omniscient_god' }, effect: { kp: 9000, anomalyMat: 5, sanity: 30 }, result: 'Đôi mắt chân lý bừng sáng xuyên qua mọi sương mù!' }
      ]
    },
    {
      id: 'story_human_spark_1185',
      category: 'story',
      trigger: { km: 1645 },
      title: 'Hỏa Chủng Nhân Loại & Thiết Bị Cá Nhân 1.0',
      cn: '第1185-1192章 · 火种与个人终端1.0',
      ruleHint: 'Hỏa Chủng là con dao hai lưỡi: vừa thắp sáng nền văn minh mới, vừa châm ngòi cho cuộc chiến tương lai!',
      text: 'Các đoàn xe lớn chính thức phân phát **Thiết Bị Cá Nhân 1.0** và thắp lại khái niệm **Hỏa Chủng** — hạt giống hy vọng duy nhất giữa thời đại Quỷ Dị 2.0.\n\n*“Nhưng không có ngọn lửa nào không dẫn tới chiến tranh...”*',
      choices: [
        { label: 'Kết nối Thiết Bị 1.0 đồng bộ dữ liệu cùng Hệ Thống!', sub: '+6.800 KP, +35 Điện, +3 LK, +18 Tinh Thần', effect: { kp: 6800, power: 35, parts: 3, sanity: 18 }, result: 'Mạng lưới thông tin giúp bạn luôn đi trước kẻ thù một bước!' },
        { label: 'Ủng hộ phát triển Hỏa Chủng lấy Uy Tín tối đa', sub: '+5.400 KP, +30 Uy Tín, +2 VL Quỷ Dị, +15 Chử Triệt', effect: { kp: 5400, reputation: 30, anomalyMat: 2, npc: { chuche: 15 } }, result: 'Ít nhất giữa màn đêm dài, vẫn còn nơi giữ lửa cho thế hệ sau.' }
      ]
    },
    {
      id: 'story_vending_machine',
      category: 'story',
      trigger: { km: 1680 },
      title: 'Máy Bán Hàng Tự Động Quỷ Dị',
      cn: '第1213-1216章 · 自动售货机与传说奇物',
      ruleHint: 'Mỗi nút bấm trên máy là một canh bạc: dược tề hiếm, Kỳ Vật truyền thuyết… hay bàn tay kéo bạn vào trong!',
      text: 'Giữa sa lộ hoang vu đứng sừng sững một chiếc **Máy Bán Hàng Tự Động** sáng đèn xanh leo lét. Khe nhận tiền ghi rõ: **“Chỉ nhận Điểm Sát Lục hoặc Thuốc Lá.”**',
      choices: [
        {
          label: 'Quẹt 1.200 KP bấm ô bí ẩn “Truyền Thuyết”!',
          sub: 'Chi 1.200 KP | Nhận #00606 Xu Dị Thường #006, +4 VL Quỷ Dị, +2 Thuốc Men, +8 Thuốc Lá',
          req: { kp: 1200 },
          effect: { kp: -1200, grantOddity: 'vending_coin', anomalyMat: 4, meds: 2, cigarettes: 8, sanity: 10 },
          result: 'Két… Két… Ba hộp vật phẩm cực phẩm cùng đồng xu #00606 lăn xuống khay!'
        },
        {
          label: 'Thả 3 Thuốc Lá mua lon nước hồi sức',
          sub: '-3 Thuốc Lá | +25 Lương Thực, +25 Nước, +20 HP, +15 Tinh Thần',
          req: { cigarettes: 3 },
          effect: { cigarettes: -3, food: 25, water: 25, hp: 20, sanity: 15 },
          result: 'Đồ uống lạnh ngọt đến khó tin giữa tận thế!'
        },
        {
          label: 'Đập vỡ kính bằng vũ khí trước khi máy kịp khóa cửa',
          sub: 'Nhận #00606 Xu Dị Thường #006, +3.200 KP, +2 LK, +2 VL Quỷ Dị, -10 HP',
          effect: { grantOddity: 'vending_coin', kp: 3200, parts: 2, anomalyMat: 2, hp: -10, ruthlessness: 8 },
          result: 'Còi báo động rú lên nhưng đồng xu #00606 và đồ đã vào túi!'
        }
      ]
    },
    {
      id: 'story_money_ghost_1238',
      category: 'story',
      trigger: { km: 1715 },
      title: 'Tử Yếu Tiền: “Tiền Của Ta! Kẻ Trộm Đáng Chết!”',
      cn: '第1238 & 1369章 · 死要钱',
      ruleHint: 'Có tiền sai được cả Quỷ — miễn là đừng bao giờ giật xu khỏi tay gã có vết nứt đầy trán!',
      text: '“Tiền! Tiền! Tiền của ta~~~!”\n\nTên cai quản mang bí danh **Tử Yếu Tiền** nheo đôi mắt đầy khe nứt nhìn chằm chằm về phía bạn. Bên cạnh hắn, người của **đoàn Rajdhani** khẽ thì thầm về bí mật dùng **Máy Bán Hàng #00006** cầm đồ đổi tiền mặt!',
      choices: [
        {
          label: 'Đẩy ra 3 Thuốc Lá mua chuộc để lấy Xu #00606!',
          sub: '-3 Thuốc Lá | Nhận #00606 Xu Dị Thường, +4.200 KP, +2 VL Quỷ Dị',
          req: { cigarettes: 3 },
          effect: { cigarettes: -3, grantOddity: 'vending_coin', kp: 4200, anomalyMat: 2 },
          result: 'Tử Yếu Tiền cười méo xệch: “Khách quý biết điều đấy!”'
        },
        {
          label: 'Mặc cả thẳng tay với thương đoàn Rajdhani',
          sub: '+3.800 KP, +2 LK, +6 Thuốc Lá, +10 Tinh Thần',
          effect: { kp: 3800, parts: 2, cigarettes: 6, sanity: 10 },
          result: 'Có tiền trong tay đúng là sai được cả quỷ đẩy cối xay!'
        }
      ]
    },
    {
      id: 'story_anomaly_2_0',
      category: 'story',
      trigger: { km: 1760 },
      title: 'Chân Tướng Thời Đại Quỷ Dị 2.0',
      cn: '第1184章 · 诡异2.0时代的真相',
      ruleHint: 'Quỷ Dị đang học cách suy nghĩ và lập mưu như con người!',
      text: 'Những quy tắc cũ không còn chắc chắn nữa — quỷ dị bắt đầu biết **bắt chước, lừa dối và săn đuổi theo bầy**. Thời đại **Quỷ Dị 2.0** đã chính thức bắt đầu!',
      choices: [
        { label: 'Nâng cấp cảnh giác, gom gấp vật tư dự phòng!', sub: '+5.000 KP, +3 LK, +3 VL Quỷ Dị, +15 Tinh Thần', effect: { kp: 5000, parts: 3, anomalyMat: 3, sanity: 15 }, result: 'Người thức tỉnh sớm nhất luôn sống dai nhất.' },
        { label: 'Đổi chiến thuật sang săn ngược kiếm KP khủng', sub: '+7.200 KP, +4 VL Quỷ Dị, +10 Tàn Nhẫn, -8 HP', effect: { kp: 7200, anomalyMat: 4, ruthlessness: 10, hp: -8 }, result: 'Thời đại mới? Vậy ta cũng lên đời 2.0!' }
      ]
    },
    {
      id: 'story_dorm_444_prison_1245',
      category: 'story',
      trigger: { km: 1795 },
      title: 'Ký Túc Xá 444 — Ba Người Bạn Cùng Phòng Kỳ Lạ',
      cn: '第1245-1320章 · 宿舍444与三位室友',
      ruleHint: '“Chúng ta là bạn cùng phòng, cả đời đều là...” — và đừng làm mất hai chiếc máy bay giấy tuổi thơ!',
      text: 'Tuyết tháng 11 rơi dày ngoài cửa sổ sắt của **Ký Túc Xá 444**. Ba chiếc giường trống bên cạnh vẫn còn hơi người, trên bậu cửa đặt **hai chiếc máy bay giấy** ghi dòng mật tín từ bên ngoài nhà tù!',
      choices: [
        { label: 'Kết giao kỳ lạ với 3 bạn cùng phòng & gửi mật tín ra ngoài', sub: '+7.800 KP, +3 VL Quỷ Dị, +16 Tinh Thần', effect: { kp: 7800, anomalyMat: 3, sanity: 16 }, result: 'Máy bay giấy lướt qua đêm tối kết nối thành công với Chử Triệt!' },
        { label: 'Đặt bẫy phòng thủ ngủ thức trắng một đêm an toàn', sub: '+6.200 KP, +2 VL Quỷ Dị, +10 Tàn Nhẫn', effect: { kp: 6200, anomalyMat: 2, ruthlessness: 10 }, result: 'Bình minh lên mà không ai dám mở cửa 444!' }
      ]
    },
    {
      id: 'story_prison_warden',
      category: 'story',
      trigger: { km: 1840 },
      title: 'Vây Công Thiên Thủ Giám Ngục Trưởng',
      cn: '第1369-1441章 · 千手监狱长',
      ruleHint: 'Quái Vật Bán Tải có tật rất hay: thấy thứ gì ngon là nó bắt chước ngay!',
      text: 'Khu giam nổ tung! **Thiên Thủ Giám Ngục Trưởng** mang Hắc Động sau lưng nghiền nát từng hàng xe.\n\nNhưng con **Quái Vật Bán Tải** của Trần Dã chẳng hề sợ — nó cũng... há ra một cái Hắc Động nhại theo!',
      choices: [
        {
          label: 'Thả xúc tu Quái Vật Bán Tải nuốt luôn dư lực Hắc Động!',
          sub: '+4.800 KP, +3 VL Quỷ Dị, thăng hạng #00800, +20 Thiết Sư!',
          effect: { kp: 4800, anomalyMat: 3, grantOddity: 'pickup', upgradeOddityRank: { pickup: 3 }, npc: { tieshi: 20 }, hp: -12 },
          result: 'Quái Vật Bán Tải học hư nhanh thật — vọt thẳng lên hạng #00800! Thiết Sư cười ầm ĩ đập vai bạn!'
        },
        {
          label: 'Vơ vét máy bán hàng tự động trong khu giam',
          sub: '+3.800 KP, nhận #02929 Kẹp Tóc Bướm, +2 Thuốc Men, +10 Thiết Sư',
          effect: { kp: 3800, grantOddity: 'butterfly', meds: 2, npc: { tieshi: 10 }, sanity: 10 },
          result: 'Đánh nhau để bọn máu nóng lo, Trần Dã vớt đồ hiếm đã!'
        }
      ]
    },
    {
      id: 'story_sunlight_grenade_2',
      category: 'story',
      trigger: { km: 1990 },
      title: 'Lựu Đạn Ánh Nắng 2.0 & Thôn Thần Tượng Biến Chất',
      cn: '第1392 & 1438章 · 阳光手雷2.0与神象村变了',
      ruleHint: 'Ánh nắng nhân tạo đóng hộp — thứ vũ khí điên rồ nhất từng được chế tạo!',
      text: 'Ngôi làng cũ ngày xưa giờ đã phân tầng giai cấp lạnh lẽo. Trong căn hầm sắt vẫn còn nằm lại mấy quả **Lựu Đạn Ánh Nắng 2.0** rực sáng!',
      choices: [
        { label: 'Gom trọn Lựu Đạn Ánh Nắng 2.0 cất làm át chủ bài!', sub: '+6.000 KP, +4 VL Quỷ Dị, +12 Nỏ Tiễn, +2 Thuốc Men', effect: { kp: 6000, anomalyMat: 4, bolts: 12, meds: 2 }, result: 'Đêm Huyết Nguyệt giờ cũng phải ngán vài phần!' },
        { label: '[Thợ Cơ Khí / Luyện Kim / Phù Văn] Tự cải tiến nhân đôi uy lực!', sub: 'Cần Thợ Cơ Khí, Luyện Kim hoặc Phù Văn | +9.500 KP, +5 VL, +4 LK', reqAny: { pathway: ['mechanic', 'alchemist', 'rune'] }, effect: { kp: 9500, anomalyMat: 5, parts: 4, sanity: 15 }, result: 'Một quả đủ chiếu sáng cả nửa con phố đen kịt!' }
      ]
    },
    {
      id: 'story_white_sedan_1500',
      category: 'story',
      trigger: { km: 2065 },
      title: 'Áo Đen, Kiệu Trắng, Hồng Trang!',
      cn: '第1500 & 1520章 · 黑衣、白轿、红妆',
      ruleHint: 'Bốn xác chết mặc đồ đen khiêng kiệu trắng giữa hàng trăm khuôn mặt cười quỳ lạy — tuyệt đối đừng vén rèm kiệu!',
      text: 'Ngọn lửa kết giới bỗng bùng cao điên loạn. Bốn **xác chết áo đen** khiêng một chiếc **kiệu trắng** lắc lư tiến tới — sau rèm trắng thấp thoáng **một vệt đỏ rực như máu**. Hàng trăm quỷ dị xung quanh đồng loạt quỳ rạp đón Nữ Vương!',
      choices: [
        { label: 'Im lặng cúi đầu nhường đường cho kiệu trắng đi qua', sub: '+9.000 KP, +3 VL Quỷ Dị, +14 Tinh Thần', effect: { kp: 9000, anomalyMat: 3, sanity: 14 }, result: 'Cơn ớn lạnh tan dần khi chiếc kiệu biến mất vào sương.' },
        { label: 'Khóa chặt khí tức, ghi nhớ dao động thần lực sau rèm', sub: '-10 Tinh Thần | +11.500 KP, +5 VL Quỷ Dị', effect: { sanity: -10, kp: 11500, anomalyMat: 5 }, result: 'Bạn thu được mảnh linh tính hiếm có của tồn tại đỉnh cấp!' }
      ]
    },
    {
      id: 'story_mechanical_city_wuchang',
      category: 'story',
      trigger: { km: 2140 },
      title: 'Thành Phố Cơ Giới — Nuốt Hắc Vô Thường (#00001)!',
      cn: '第1487-1562章 · 黑无常与百鬼喰777',
      ruleHint: 'Kỳ Vật Top #00001 Hắc Vô Thường — át chủ bài lật kèo kinh điển!',
      text: 'Bên cạnh chiếc lồng sắt ghi vỏn vẹn 5 chữ lạnh ngắt:\n\n**“Hắc Vô Thường, Số: 001.”**\n\nCon **Bách Quỷ Thực** trong tay Trần Dã nuốt nước miếng ừng ực. Cái thằng đao tham ăn này thật sự dám nhắm tới Top 1!',
      choices: [
        {
          label: 'Liều mạng mở lồng! Cho Bách Quỷ Thực nuốt & phong ấn #00001!',
          sub: 'Nhận #00001 Hắc Vô Thường + Bách Quỷ Thực #00777 + 6.500 KP!',
          effect: { grantOddity: ['blackwuchang', 'baiguishi'], upgradeOddityRank: { baiguishi: 2 }, kp: 6500, anomalyMat: 4, hp: -14, sanity: -10 },
          result: 'Xiềng xích câu hồn rung chuyển trời đất! 【Bách Quỷ Thực tiến hóa thành #00777! Sở hữu át chủ bài #00001!】'
        },
        {
          label: 'Thôi tém tém lại, hút ít âm khí rồi chuồn',
          sub: '+4.500 KP, +4 VL Quỷ Dị, +4 LK, +20 Tinh Thần',
          effect: { kp: 4500, anomalyMat: 4, parts: 4, sanity: 20 },
          result: 'Còn mạng là còn cơ hội quay lại.'
        },
        {
          label: '[Thiếu Nữ Tóc Hồng] Đánh úp khóa chốt lồng sắt, đoạt trọn #00001!',
          sub: 'Cần Thiếu Nữ Tóc Hồng >= 35 | Nhận #00001 + Bách Quỷ Thực #00777 + 8.500 KP!',
          reqAny: { npc: { pinkgirl: 35 } },
          effect: { grantOddity: ['blackwuchang', 'baiguishi'], upgradeOddityRank: { baiguishi: 2 }, kp: 8500, anomalyMat: 5, npc: { pinkgirl: 20 }, sanity: 10 },
          result: 'Ân oán rõ ràng — cô ấy trả ân bằng một cú đánh chí mạng giữ chốt lồng, bạn không mất giọt máu nào!'
        }
      ]
    },
    {
      id: 'story_black_fog_council_elder_1536',
      category: 'story',
      trigger: { km: 2210 },
      title: 'Trưởng Lão Lòe Loẹt Của Nghị Hội Trầm Mặc',
      cn: '第1536章 · 沉默议会的骚包长老',
      ruleHint: 'Mặc đồ màu mè giữa Thành Phố Cơ Giới nhưng nụ cười sau quạt giấy lạnh như lưỡi dao!',
      text: 'Ngay giữa đại lộ kim loại, một gã **Trưởng Lão Nghị Hội Trầm Mặc** khoác áo choàng rực rỡ vung tay chặn đầu đoàn xe, đòi “kiểm tra tư chất của kẻ đến từ vùng sương mù”.',
      choices: [
        {
          label: 'Lạnh lùng ép sát, khiến lão phải lùi nửa bước lấy uy danh!',
          sub: '+7.500 KP, +3 VL Quỷ Dị, +12 Tàn Nhẫn',
          effect: { kp: 7500, anomalyMat: 3, ruthlessness: 12 },
          result: 'Nụ cười giả tạo trên mặt lão trưởng lão cứng đờ trong giây lát!'
        },
        {
          label: 'Mỉm cười giao lưu moi thông tin về Trùng Động #00002',
          sub: '+6.000 KP, +2 VL Quỷ Dị, +18 Tinh Thần, +20 Uy Tín',
          effect: { kp: 6000, anomalyMat: 2, sanity: 18, reputation: 20 },
          result: 'Thêm một mảnh ghép cực quý trước cơn Triều Tịch!'
        }
      ]
    },
    {
      id: 'story_oddity_blindbox',
      category: 'story',
      trigger: { km: 2280 },
      title: 'Hộp Mù Kỳ Vật — Mở Tay Đen Hay Tay Đỏ?',
      cn: '第1592章 · 奇物盲盒',
      ruleHint: 'Kỳ Vật không chỉ rơi từ xác quỷ — đôi khi chúng nằm ngay trong một chiếc hộp mù không nhãn mác!',
      text: 'Trên nắp capo xuất hiện ba chiếc **Hộp Mù Kỳ Vật** tỏa ánh sáng khác nhau: đen, đỏ và vàng nhạt. Không có hướng dẫn, không có hoàn tiền.',
      choices: [
        {
          label: 'Mở hộp ĐỎ — Đánh cược với vận may!',
          sub: '+8.000 KP, +5 VL Quỷ Dị, +2 Thuốc Men, -10 Tinh Thần',
          effect: { kp: 8000, anomalyMat: 5, meds: 2, sanity: -10 },
          result: 'Một luồng khí quỷ dị bùng lên rồi hóa thành đống vật liệu cao cấp!'
        },
        {
          label: 'Mở hộp VÀNG — Chọn chắc ăn',
          sub: '+5.500 KP, +3 VL Quỷ Dị, +4 LK, +10 Thuốc Lá, +15 Tinh Thần',
          effect: { kp: 5500, anomalyMat: 3, parts: 4, cigarettes: 10, sanity: 15 },
          result: 'Quá hời! Không mất giọt máu nào.'
        }
      ]
    },
    {
      id: 'story_tide_frogmen',
      category: 'story',
      trigger: { km: 2420 },
      title: 'Quỷ Dị Triều Tịch — Hắc Tâm (#00049) & Người Ếch',
      cn: '第1596-1709章 · 百万杀戮值',
      ruleHint: '“Ai bảo giết quỷ nhất định phải dùng nắm đấm?”',
      text: 'Triều tịch Hạ Chi Quỷ Thần nhấn chìm Phù Đô! Giữa vòng vây lũ **Người Ếch** nham hiểm, trái tim đen kịt **#00049 Hắc Tâm** rơi gọn vào tay Trần Dã.\n\nCả đám người sống sót đứng hình nhìn anh cười như thằng điên:\n“Hắn... hắn còn là con người nữa không?!”',
      choices: [
        {
          label: 'Kích hoạt #00049 Hắc Tâm đồ sát bầy Người Ếch!',
          sub: 'Nhận #00049 Hắc Tâm + 12.000 KP + 4 VL Quỷ Dị!',
          effect: { grantOddity: 'blackheart', kp: 12000, anomalyMat: 4, hp: -10, sanity: -6 },
          result: 'Điểm Sát Lục nổ như pháo hoa! Cày một trận đủ ăn cả đời!'
        },
        {
          label: 'Lật lá bài #00001 Hắc Vô Thường càn sạch Phù Đô!',
          sub: 'Cần #00001 Hắc Vô Thường | +18.000 KP + #00049 Hắc Tâm + 5 VL!',
          req: { oddity: 'blackwuchang' },
          effect: { grantOddity: 'blackheart', kp: 18000, anomalyMat: 5, reputation: 25 },
          result: 'Một trận quét ngang trăm vạn Điểm Sát Lục!'
        }
      ]
    },
    {
      id: 'story_heroic_dome_1666',
      category: 'story',
      trigger: { km: 2490 },
      title: 'Anh Linh Thương Khung — Bức Tường Giấy Trước Quỷ Vệ',
      cn: '第1666章 · 英灵苍穹',
      ruleHint: 'Khi cả một kết giới quét sạch Thành Phố Cơ Giới lại bị một ngón tay chọc thủng — đó mới là cảnh báo thật sự!',
      text: '**Viện Trưởng Chu** nghiến răng kích hoạt **Anh Linh Thương Khung**, một vòm khí hình vỏ trứng phủ kín boong tàu quét sạch hàng vạn xác cháy!\n\nNhưng ngay giây sau, **Nữ Quỷ Vệ Nhắm Mắt** chỉ khẽ đưa một ngón tay… **vòm khí vỡ vụn như tờ giấy mỏng!**',
      choices: [
        {
          label: 'Chộp lấy cơ hội thu gom tàn dư anh linh & bứt tốc rút lui!',
          sub: '+10.500 KP, +4 VL Quỷ Dị, -8 Tinh Thần, -12 Tụt Lại',
          effect: { kp: 10500, anomalyMat: 4, sanity: -8, gap: -12 },
          result: 'Cả boong tàu nín thở — may mà đã chuẩn bị đường thoát từ trước!'
        },
        {
          label: 'Hợp lực bảo vệ Viện Trưởng Chu ổn định tuyến phòng thủ',
          sub: '+8.800 KP, +3 VL Quỷ Dị, +25 Uy Tín, +18 Tinh Thần',
          effect: { kp: 8800, anomalyMat: 3, reputation: 25, sanity: 18 },
          result: 'Ánh sáng cuối cùng đủ che chắn cả đoàn thêm một chặng sinh tử!'
        }
      ]
    },
    {
      id: 'story_ten_thousand_lights',
      category: 'story',
      trigger: { km: 2550 },
      title: 'Vạn Gia Đăng Hỏa Trước Đêm Địa Ngục',
      cn: '第1731章 · 万家灯火',
      ruleHint: 'Trước trận đại chiến lớn nhất, hãy nhớ vì sao con người vẫn bám lấy đoàn xe này.',
      text: 'Trên ngọn đồi cao nhìn xuống khu an toàn, **vạn ánh đèn** leo lét nối liền nhau như một dải ngân hà nhỏ giữa đêm tối tận thế. Lặng lẽ, yếu ớt… nhưng nhất quyết không chịu tắt.',
      choices: [
        { label: 'Tĩnh tâm châm một điếu thuốc, nạp đầy ý chí!', sub: '+35 Tinh Thần, +30 HP, +10.000 KP, +3 VL Quỷ Dị', effect: { sanity: 35, hp: 30, kp: 10000, anomalyMat: 3 }, result: 'Đôi mắt sắc lạnh trở lại. Sẵn sàng bước xuống Thập Bát Tầng Địa Ngục!' },
        { label: 'Hòa mình vào dòng người tiếp tế cho cả đoàn', sub: '+30 Uy Tín, +10 Thuốc Lá, +30 Lương Thực, +30 Nước, +20 Chử Triệt & Từ Lệ Na', effect: { reputation: 30, cigarettes: 10, food: 30, water: 30, npc: { chuche: 20, nana: 20 } }, result: 'Cả đoàn đứng phía sau lưng bạn!' }
      ]
    },
    {
      id: 'story_sky_burning_madness_1646',
      category: 'story',
      trigger: { km: 2605 },
      title: 'Trời Bốc Cháy, Hóa Điên & Bí Mật Nữ Hỏa Thần!',
      cn: '第1646, 1699 & 1722章 · 天被烧着了 · 疯魔与女火神',
      ruleHint: 'Mưa trùng rơi trên núi xác cháy — và Thành Chủ Thành Phố Cơ Giới đang giữ chiếc bình thủy tinh chứa mảnh Thần Cách!',
      text: 'Núi tro **Thiên Diện Tiêu Thi** chất cao ngút trời! Trong cơn điên chiến đấu, bạn xé phăng cả cánh tay **Người Ếch** khiến cả Quỷ Vệ cũng hoảng sợ: *“Hắn… không còn là người nữa!”*\n\nTrở về phòng mật, Thành Chủ nâng lên chiếc bình thủy tinh lấp lánh **Thần Cách của Nữ Hỏa Thần**!',
      choices: [
        { label: 'Đốt cháy chiến ý nuốt trọn đợt công kích & tiếp xúc Thần Cách!', sub: '-12 HP | +14.000 KP, +5 VL Quỷ Dị, +10 Tàn Nhẫn', effect: { hp: -12, kp: 14000, anomalyMat: 5, ruthlessness: 10 }, result: 'Con đường từ phàm nhân tới Quỷ Thần chính thức hiện rõ!' },
        { label: 'Giữ tỉnh táo trao đổi bí mật với Thành Chủ', sub: '+11.000 KP, +4 VL Quỷ Dị, +22 Tinh Thần', effect: { kp: 11000, anomalyMat: 4, sanity: 22 }, result: 'Bạn không mất nhân tính mà vẫn nắm trọn chìa khóa tiến giai DS6!' }
      ]
    },
    {
      id: 'story_obsession_vault',
      category: 'story',
      trigger: { km: 2660 },
      title: 'Chấp Niệm 0213 & Súng Ngạ Quỷ Đạo (#01956)',
      cn: '第1712-1743章 · 执念0213与饿鬼道',
      ruleHint: '“Danh Sách Sáu... mới là đáp án!”',
      text: 'Lão Thành Chủ thở dài tới mức mí mắt cả đám giật liên hồi, hé lộ bí mật về **#00002 Trùng Động Quỷ Dị**, **Vô Hạn Quỷ Vực** và **Thần Cách**.\n\nTrong tủ kính, khẩu súng **#01956 Ngạ Quỷ Đạo** lầm bầm: “Đói... đói quá~~~!”',
      choices: [
        {
          label: 'Gom trọn #00213 Chấp Niệm & #01956 Ngạ Quỷ Đạo!',
          sub: 'Nhận #00213 + #01956 + 9.000 KP + 3 VL Quỷ Dị!',
          effect: { grantOddity: ['obsession', 'crossbow'], upgradeOddityRank: { crossbow: 3 }, kp: 9000, anomalyMat: 3 },
          result: '“Lục đạo luân chuyển, chỉ có ngạ quỷ là khổ nhất — nuốt sạch vạn vật, chẳng bao giờ no!”'
        },
        {
          label: 'Tiêm nâng cấp Chấp Niệm 0213 (+1 bậc Danh Sách miễn phí!)',
          sub: 'Nhận #00213 + +1 Danh Sách + 6.000 KP',
          effect: { grantOddity: 'obsession', advanceSequenceFree: true, kp: 6000, sanity: 18 },
          result: 'Tiến thẳng một bước về phía ngưỡng cửa **Phá Cục Giả**!'
        }
      ]
    },
    {
      id: 'story_clown_doctor_bully',
      category: 'story',
      trigger: { km: 2750 },
      title: 'Tiểu Sửu Y Sinh: “Tên Chó Này Bắt Nạt Ta?!”',
      cn: '第1755章 · 小丑医生被霸凌',
      ruleHint: 'Gặp phản diện thích diễn kịch thì cứ đánh thẳng vào mặt cho đỡ tốn nước bọt!',
      text: '**Tiểu Sửu Y Sinh** dang rộng hai tay cười điên dại:\n\n“Các con của ta, hãy cho chúng thấy thế nào là Tân Nhân Loại!”\n\nChưa kịp đọc hết lời thoại, hắn đã bị đạp văng vào tường gạch vỡ, ôm mặt gào lên: *“Tên chó này… đang bắt nạt ta à?!”*',
      choices: [
        {
          label: 'Đạp thêm hai phát ép hắn nôn sạch bí dược!',
          sub: '+12.000 KP, +4 VL Quỷ Dị, +3 Thuốc Men, +10 Tàn Nhẫn',
          effect: { kp: 12000, anomalyMat: 4, meds: 3, ruthlessness: 10, sanity: 12 },
          result: 'Phản diện sợ tới mức vừa khóc vừa giao nộp cả kho thuốc!'
        },
        {
          label: 'Dùng làm mồi nhử cho trận săn Quỷ Thần phía trước',
          sub: '+10.000 KP, +5 VL Quỷ Dị, +20 Tinh Thần, -12 Tụt Lại',
          effect: { kp: 10000, anomalyMat: 5, sanity: 20, gap: -12 },
          result: 'Tên hề còn chưa hiểu sao mình lại thành lá chắn sống.'
        }
      ]
    },
    {
      id: 'story_third_tide_hell',
      category: 'story',
      trigger: { km: 2830 },
      title: 'Đệ Tam Ba Triều Tịch — Thập Bát Tầng Địa Ngục!',
      cn: '第1745-1762章 · 冬之诡神现身',
      ruleHint: 'Đông Chi Quỷ Thần tăng tốc thời gian để kéo tất cả xuống 18 tầng địa ngục!',
      text: 'Đếm ngược đỏ rực rạch ngang trời! Toàn bộ quỷ dị Phù Đô đồng loạt chết sạch để mở màn **Đệ Tam Ba Triều Tịch**!\n\nBác Sĩ Hề rít lên trong cơn tủi nhục: “Cái thằng chó này dám bắt nạt ta?!” — Còn **Lão Phạm** mặt tỉnh bơ đẩy thẳng hắn lên làm bia đỡ đạn.',
      choices: [
        {
          label: 'Bắt Bác Sĩ Hề đứng trước cản hàn khí của Đông Chi Quỷ Thần!',
          sub: '+14.000 KP, +5 VL Quỷ Dị, +20 Từ Uyển & Lão Phạm, +15 Tinh Thần',
          effect: { kp: 14000, anomalyMat: 5, npc: { xuwan_fan: 20 }, sanity: 15, hp: -12 },
          result: 'Đông Chi Quỷ Thần chắc cũng không ngờ nhân loại bây giờ... còn bẩn hơn cả quỷ!'
        },
        {
          label: 'Thổi khói bọc hậu toàn đội rút xuống Tầng 13',
          sub: '-3 Thuốc Lá | +9.500 KP, +25 Tinh Thần, -15 Tụt Lại',
          req: { cigarettes: 3 },
          effect: { cigarettes: -3, kp: 9500, sanity: 25, gap: -15 },
          result: 'Rút quân gọn gàng, không rớt lại một mống!'
        },
        {
          label: '[#00213 Chấp Niệm] Ép ngược dư chấn hàn khí cường hóa thân thể!',
          sub: 'Cần Chấp Niệm 0213 | +18.000 KP, +6 VL Quỷ Dị, +20 Tinh Thần',
          req: { oddity: 'obsession' },
          effect: { kp: 18000, anomalyMat: 6, sanity: 20 },
          result: 'Liều thuốc dị thường phát sáng phản chấn ngược lại cả Đông Chi Quỷ Thần!'
        }
      ]
    },
    {
      id: 'story_cry_in_dark_1753',
      category: 'story',
      trigger: { km: 2855 },
      title: 'Quy Tắc Địa Ngục: Ai Từng Khóc Phải Xuống Xe!',
      cn: '第1753章 · 阿……宝叔',
      ruleHint: 'Những kẻ từng rơi nước mắt trong bóng tối… có thể đã không còn là người cũ nữa!',
      text: 'Ngoài cửa kính xe, từng **bóng người xám tro** trừng mắt nhìn thẳng vào bên trong! Nam Khê mặt cắt không còn giọt máu, run rẩy hét lớn:\n\n“Lệnh của đội trưởng! **Tất cả những ai vừa khóc trong bóng tối — đuổi hết xuống xe!**”',
      choices: [
        {
          label: 'Thi hành luật sắt của Lĩnh Lộ Giả — không để lây nhiễm cả xe!',
          sub: '+15.000 KP, +4 VL Quỷ Dị, +12 Tàn Nhẫn, -8 Tinh Thần',
          effect: { kp: 15000, anomalyMat: 4, ruthlessness: 12, sanity: -8 },
          result: 'Đau lòng đến xé ruột… nhưng chiếc xe giữ được an toàn đi tiếp!'
        },
        {
          label: 'Dùng kỹ năng/đèn chiếu cô lập kiểm tra từng người một',
          sub: '-3 Thuốc Lá | +12.000 KP, +25 Uy Tín, +18 Tinh Thần',
          req: { cigarettes: 3 },
          effect: { cigarettes: -3, kp: 12000, reputation: 25, sanity: 18 },
          result: 'Lọc đúng kẻ bị thay thế mà không đổ máu oan!'
        }
      ]
    },
    {
      id: 'story_xiaoxiaole_1772',
      category: 'story',
      trigger: { km: 2880 },
      title: '“Tiêu Tiêu Lạc” — Chém Bay Toàn Bộ Bản Sao Giả!',
      cn: '第1772章 · 陈野消消乐',
      ruleHint: '“Bất kỳ ai quen biết ta đều KHÔNG BAO GIỜ xuất hiện không phòng bị trước mặt ta!”',
      text: 'Giữa sương mù đặc quánh, **Giang Nhị**, **Đạm Đài Biệt**, **Hữu Manh Manh** lần lượt bước ra cười hiền hòa không chút phòng bị!\n\nLão Phạm còn đang do dự… thì lưỡi đao đã chém bay đầu cả đám, sút thẳng như đá bóng!\n\n“Lão Phạm, đừng run! Thấy mặt tôi mà không chạy… chắc chắn là **hàng giả**!”',
      choices: [
        {
          label: 'Vung đao chơi màn “Tiêu Tiêu Lạc” dọn sạch bản sao!',
          sub: '+17.000 KP, +5 VL Quỷ Dị, +12 Tàn Nhẫn, +15 Tinh Thần',
          effect: { kp: 17000, anomalyMat: 5, ruthlessness: 12, sanity: 15 },
          result: 'Lão Phạm nhìn mà lạnh cả sống lưng — nhưng toàn bộ đều hóa khói giả thật!'
        },
        {
          label: 'Ghi chép lại quy luật nhận diện bản sao cho cả đoàn',
          sub: '+13.000 KP, +4 VL Quỷ Dị, +25 Uy Tín, +20 Chử Triệt',
          effect: { kp: 13000, anomalyMat: 4, reputation: 25, npc: { chuche: 20 } },
          result: 'Một mẹo cứu mạng vô giá giữa tầng sương mù!'
        }
      ]
    },
    {
      id: 'story_xuwan_coop_1778',
      category: 'story',
      trigger: { km: 2905 },
      title: 'Đồi Hoa Tầng 10 — Từ Uyển Tới Đàm Phán Hợp Tác!',
      cn: '第1777-1778章 · 徐婉数学不好与合作',
      ruleHint: 'Khi cả Quỷ Dị cũng bị kéo vào thế kẹt — đôi khi đối thủ cũ lại thành đồng minh tạm thời!',
      text: 'Trên ngọn đồi đầy hoa rực rỡ của **Tầng 10**, dưới gốc tùng nghênh khách, **Từ Uyển** mặc váy dạ hội đỏ thẫm khẽ cười:\n\n“Hì hì… đừng căng thẳng. Lần này ta tới là để **bàn hợp tác** — vì cả Tứ Quý Quỷ Thần đang nhìn xuống từ trên trời đấy!”',
      choices: [
        {
          label: 'Bắt tay hợp tác tạm thời — đổi thông tin Tầng 5!',
          sub: '+19.000 KP, +4 VL Quỷ Dị, +30 Từ Uyển & Lão Phạm, +20 Tinh Thần',
          effect: { kp: 19000, anomalyMat: 4, npc: { xuwan_fan: 30 }, sanity: 20 },
          result: 'Thời gian chậm lại một nhịp — biết trước cả thế trận phía trước!'
        },
        {
          label: 'Cứng rắn ép giá: đòi thêm bí dược & vật liệu trước khi bàn!',
          sub: '+23.000 KP, +6 VL Quỷ Dị, +10 Tàn Nhẫn, -5 Từ Uyển',
          effect: { kp: 23000, anomalyMat: 6, ruthlessness: 10, npc: { xuwan_fan: -5 } },
          result: 'Từ Uyển bĩu môi chê “đồ xấu xí tham lam” nhưng vẫn ném thêm túi vật liệu!'
        }
      ]
    },
    {
      id: 'story_real_world_5th_1783',
      category: 'story',
      trigger: { km: 2925 },
      title: 'Thế Giới Chân Thật — Hạ Thần Lột 5 Tầng Xuống Hương Xuyên!',
      cn: '第1783章 · 真实世界 · 第五层香川镇',
      ruleHint: '“Khi ngươi nghĩ mình đã hiểu logic của Quỷ Dị… tin ta đi, ngươi đã chết rồi!”',
      text: 'Bầu trời rách toạc! **Hạ Chi Quỷ Thần** dùng thần lực trực tiếp lột bỏ năm thế giới — cả **Thành Phố Cơ Giới** rơi thẳng xuống giữa **Thị Trấn Hương Xuyên (Tầng 5)**, đè sụp hàng loạt cao ốc!\n\nTrên tầng mây, những tiếng cười điên dại vang dội:\n*“Địa ngục chào đón những người bạn mới của nhân loại!”*',
      choices: [
        {
          label: 'Ổn định boong tàu, triển khai 4 khu phòng vệ Đông–Tây–Nam–Bắc!',
          sub: '+21.000 KP, +5 VL Quỷ Dị, +25 Uy Tín, +18 Tinh Thần',
          effect: { kp: 21000, anomalyMat: 5, reputation: 25, sanity: 18 },
          result: 'Bốn vị phòng vụ quan trưởng đồng loạt đứng vào vị trí tử chiến!'
        },
        {
          label: 'Chủ động phóng ra ngoài thám thính bóng đen quanh quảng trường',
          sub: '+25.000 KP, +6 VL Quỷ Dị, -10 HP, -12 Tụt Lại',
          effect: { kp: 25000, anomalyMat: 6, hp: -10, gap: -12 },
          result: 'Phát hiện sớm vòng vây ba mặt trước khi còi báo động nổ!'
        }
      ]
    },
    {
      id: 'story_final_war_1786',
      category: 'story',
      trigger: { km: 2940 },
      title: 'Ch.1786 — Giang Đại Ma Đầu Chém Tan Vụ Hải Cố Nhân!',
      cn: '第1786章 · 开打2',
      ruleHint: 'Bám sát chương mới nhất của tiểu thuyết — trước khi câu chuyện bứt tốc lên Danh Sách 7 → 9!',
      text: '“TRẢM~~~!”\n\nĐôi chân dài ánh lưu ly cầu vồng lao thẳng lên trời! Hai thanh **Diệt Sinh Đao** đen kịt kéo vệt lửa xé toạc cự thủ, chém đứt cả cây gậy sắt lẫn đầu lâu khổng lồ của **Vụ Hải Cố Nhân**!\n\n“Phụt!”\nNó tan biến như bong bóng xà phòng.\n\nLão Phạm định lao lên thì bị Trần Dã giữ chặt vai:\n“Đừng động! Con mồi của Giang Đại Ma Đầu ai dám cướp là bà ta thù cả đời đấy!”',
      choices: [
        {
          label: 'Nhường sân cho Giang Nhu, dồn lực sẵn sàng nghênh 32 con còn lại!',
          sub: '+18.000 KP, +4 VL Quỷ Dị, +30 Giang Nhu, +20 Tinh Thần',
          effect: { kp: 18000, anomalyMat: 4, npc: { jiangrou: 30, xuwan_fan: 20 }, sanity: 20, gap: -15 },
          result: 'Đồng hồ trời khựng lại: `03:07:27`… rồi nhảy ngược thành **`04:01:16`**! Gần một tiếng đồng hồ sống còn vừa được giành lại!'
        },
        {
          label: 'Âm thầm thu gom dư ba sương mù để cày KP trước!',
          sub: '+22.000 KP, +3 VL Quỷ Dị, -10 Giang Nhu',
          effect: { kp: 22000, anomalyMat: 3, npc: { jiangrou: -10 }, ruthlessness: 8 },
          result: 'Giang Nhu liếc xéo một cái lạnh gáy — nhưng KP vào túi là thật!'
        }
      ]
    },
    {
      id: 'story_my_script_1787',
      category: 'story',
      trigger: { km: 2980 },
      title: 'Ch.1787 — “Trong Kịch Bản Của Ta, Ta Cũng Là Nhân Vật Chính!”',
      cn: '第1787章 · 开打3：在我的剧本里，我也是主角',
      ruleHint: 'Mùa thu phủ kín Thị Trấn Hương Xuyên — Lạc Diệp Cự Nhân, gã đầu hói khổng lồ nhìn trộm, và binh đoàn trăm sói của Chiêm Lỗi!',
      text: 'Lá vàng bỗng rơi ngập trời **Thị Trấn Hương Xuyên** rồi tụ thành **Lạc Diệp Cự Nhân** cao hàng chục mét! Phía Nam, một cái đầu hói khổng lồ bằng cả tòa nhà ló đôi mắt cỡ ô tô ra nhìn trộm!\n\nTai nghe Bluetooth của **Chử Triệt** khôi phục tín hiệu: *“Mọi người… chúng ta BỊ BAO VÂY RỒI!”*\n\nTrong bóng tối, **Chiêm Lỗi** (*Người Chăn Nuôi* — nỗi nhục của Hộ Vệ Đội 13) mở ra **hàng trăm cặp mắt sói xanh rực**! **Giang Nhu** khoác chiến bào đỏ kim loại, còn **Lão Phạm** lưng còng bỗng đứng thẳng như thanh kiếm rút khỏi vỏ:\n\n“Đừng tưởng chỉ người trẻ các cậu mới là nhân vật chính! **Trong kịch bản của ta, lão Phạm này cũng là nhân vật chính!!**”',
      choices: [
        {
          label: 'Kề vai Lão Phạm, Tề Thất & Hồng Phong trấn thủ mặt trận Hương Xuyên!',
          sub: '+26.000 KP, +6 VL Quỷ Dị, +30 Lão Phạm & Từ Uyển, +20 Chử Triệt & Giang Nhu',
          effect: { kp: 26000, anomalyMat: 6, npc: { xuwan_fan: 30, chuche: 20, jiangrou: 20 }, sanity: 25, gap: -15 },
          result: 'Bốn hướng Đông–Tây–Nam–Bắc đồng loạt khai chiến! Ngọn lửa nhân loại không bao giờ lùi bước!'
        },
        {
          label: 'Lao thẳng chém nát Lạc Diệp Cự Nhân trước khi nó lớn thêm!',
          sub: '+30.000 KP, +7 VL Quỷ Dị, -14 HP, +15 Tinh Thần',
          effect: { kp: 30000, anomalyMat: 7, hp: -14, sanity: 15 },
          result: 'Lá vàng nổ tung khắp Quảng Trường Hương Thủy!'
        },
        {
          label: '[Người Chăn Nuôi] Cộng hưởng với binh đoàn trăm sói của Chiêm Lỗi!',
          sub: 'Cần Người Chăn Nuôi | +36.000 KP, +8 VL Quỷ Dị, +30 Tinh Thần, -18 Tụt Lại',
          req: { pathway: 'breeder' },
          effect: { kp: 36000, anomalyMat: 8, sanity: 30, gap: -18 },
          result: 'Chiêm Lỗi liếc nhìn bạn đầy kinh ngạc — hàng trăm con sói đen đồng loạt cúi đầu nghe lệnh!'
        }
      ]
    },
    // === 3 NEW CH.1788-1792 STORY EVENTS (TẦNG 5 -> TẦNG 4) ===
    {
      id: 'story_clown_field_factory_1788',
      category: 'story',
      trigger: { km: 3000 },
      title: 'Ch.1788 — Tứ Đại Phòng Tuyến & Công Xưởng Chiến Trường Bác Sĩ Hề',
      cn: '第1788章 · 开打4',
      ruleHint: 'Bản thể Thu Chi Quỷ Thần là một quả trứng khổng lồ lơ lửng sau lớp mây kính mờ — còn Bác Sĩ Hề lại mở hẳn bàn mổ giữa chiến trường!',
      text: 'Chử Triệt nheo mắt nhìn xuyên tầng mây mờ trên **Thị Trấn Hương Xuyên**: **quả trứng khổng lồ** — bản thể **Thu Chi Quỷ Thần** — đang sắp nở!\n\nBốn tuyến đồng loạt dựng lá chắn: **Phạm Hòe** dẫn đội Sát Quỷ dàn *Nhất Tự Trường Xà Trận* hướng Đông; **Tề Thất** cưỡi bạch mã giữ hướng Nam cùng **Nghị Hội Trầm Mặc**; còn hướng Bắc, **Bác Sĩ Hề** và trợ lý **Nữ Tất Đen** lưỡi rắn chẻ đầu thay não cho **Hà Vũ** và **Trương Tại Hoán** ngay cạnh chiếc lồng sắt phủ vải đen!',
      choices: [
        {
          label: 'Củng cố tuyến Đông & Nam cùng Phạm Hòe và Tề Thất',
          sub: '+25.000 KP, +5 VL Quỷ Dị, +25 Phạm Hòe & Từ Uyển, +20 Chử Triệt',
          effect: { kp: 25000, anomalyMat: 5, npc: { xuwan_fan: 25, chuche: 20 }, sanity: 18 },
          result: 'Bốn phòng tuyến khóa chặt trước đợt xung kích đầu tiên của bầy Quỷ Vệ!'
        },
        {
          label: 'Áp sát tuyến Bắc thăm dò chiếc lồng sắt phủ vải đen của Bác Sĩ Hề',
          sub: '+29.000 KP, +6 VL Quỷ Dị, -10 HP, +10 Tàn Nhẫn',
          effect: { kp: 29000, anomalyMat: 6, hp: -10, ruthlessness: 10 },
          result: 'Cảm giác áp bức kinh hoàng tỏa ra từ trong lồng khiến cả đám Tân Nhân Loại không dám lại gần!'
        },
        {
          label: '[Y Sư / Dược Tề Sư / Luyện Kim] Thu thập mẫu huyết Quỷ Vệ trên bàn mổ!',
          sub: 'Cần Y Sư, Dược Tề Sư hoặc Luyện Kim | +35.000 KP, +8 VL Quỷ Dị, +25 Tinh Thần',
          reqAny: { pathway: ['physician', 'pharmacist', 'alchemist'] },
          effect: { kp: 35000, anomalyMat: 8, sanity: 25 },
          result: 'Mấy lọ dịch thể tinh luyện của Viện Nghiên Cứu rơi gọn vào tay bạn!'
        }
      ]
    },
    {
      id: 'story_one_line_skull_laosan_1790',
      category: 'story',
      trigger: { km: 3030 },
      title: 'Ch.1789–1790 — Quỷ Vệ Nhất Tuyến Lô & Lão Tam Tử Trận!',
      cn: '第1789-1790章 · 开打5-6 · 一线颅与老三战死',
      ruleHint: 'Nhất Tuyến Lô kéo dài cổ như rắn, quay đầu thành Lưu Tinh Chùy rồi đá văng như đạn pháo!',
      text: 'Đất trời rung chuyển! Con Quỷ Vệ khổng lồ **Nhất Tuyến Lô** cao hơn hai mươi mét vung cái đầu tí hon nối trên chiếc cổ dài ngoằng như **Lưu Tinh Chùy**, tung một cước sút thẳng về tuyến Bắc!\n\n**Lão Tam** (áo choàng chữ *叁*) lao ra đỡ bằng cánh tay phải lông đen nặng **300 cân**, xé rách áo để lộ **Bạch Mãng khổng lồ** ở tay trái há ngoạm đầu quỷ rồi gọi ra **Pháp Tướng Cá Mập 10 mét**! **Hà Vũ** bật sào lưỡi thương bổ xuống cổ quỷ nhưng chỉ rạch rách da — một cú đấm kinh thiên giáng xuống, **Lão Tam nổ tung thành màn sương máu!**',
      choices: [
        {
          label: 'Chống đỡ đợt phản kích cứu lấy tuyến Bắc đang vỡ trận!',
          sub: '+28.000 KP, +6 VL Quỷ Dị, -12 HP, +25 Uy Tín',
          effect: { kp: 28000, anomalyMat: 6, hp: -12, reputation: 25, sanity: 12 },
          result: 'Hàng chục chiến binh Tân Nhân Loại cắn răng bám trụ đến hơi thở cuối!'
        },
        {
          label: 'Thu nhặt vật liệu Quỷ Vệ rơi vãi & rút về trục phòng thủ',
          sub: '+32.000 KP, +7 VL Quỷ Dị, -10 Tụt Lại',
          effect: { kp: 32000, anomalyMat: 7, gap: -10 },
          result: 'Dòng máu nóng của Lão Tam loang đỏ cả mặt đường lá rụng...'
        },
        {
          label: '[Bách Quỷ Thực / Diệt Sinh Đao] Chém đứt nhịp Lưu Tinh Chùy của Nhất Tuyến Lô!',
          sub: 'Cần Bách Quỷ Thực hoặc Diệt Sinh Đao | +38.000 KP, +8 VL Quỷ Dị, +22 Tinh Thần',
          reqAny: { oddity: ['baiguishi', 'diesheng_blade'] },
          effect: { kp: 38000, anomalyMat: 8, sanity: 22, gap: -12 },
          result: 'Ánh đao xé toạc tiếng rít phá không — cổ Nhất Tuyến Lô rỉ máu đen!'
        }
      ]
    },
    {
      id: 'story_ghost_buddha_4th_layer_1792',
      category: 'story',
      trigger: { km: 3060 },
      title: 'Ch.1791–1792 — Tân Nhân Loại 001 Quỷ Phật, Phạm Hòe Đăng DS6 & Tầng 4!',
      cn: '第1791-1792章 · 开打7-8 · 诡佛出世与第四层',
      ruleHint: 'Màn lật kèo chấn động: Quỷ Phật xuất lồng, Tề Thất xả hắc khí, Phạm Hòe đột phá Danh Sách 6 — và đếm ngược nhảy về 03:59:59!',
      text: 'Khi **Hà Vũ** bị cắn đứt đôi chân và tuyến Bắc sắp sụp, **Bác Sĩ Hề** điên cuồng giật tấm vải đen xuống: **【Tân Nhân Loại 001 — Quỷ Phật】**!\n\nThân đỏ nâu cao gấp đôi người thường, **hai cánh tay chắp niệm mọc ngay hai bên thái dương**, **đồng tử vòng trắng rỗng**, lưng đầy gai đen và **đôi chân Người Ếch khắc đầy phù văn đen**! Khi **Nhất Tuyến Lô** mọc thêm thành **5 cái đầu**, Quỷ Phật nén lực như lò xo, tung **5 cú chiến phủ** đạp nát cả 5 đầu xuống hố sâu!\n\n**Bác Sĩ Hề** ghép hai cánh tay Lão Tam cho **Hà Vũ** làm **Tân Lão Tam** (chỉ còn chưa đầy 1 năm thọ mệnh). Hướng Nam **Tề Thất** bung át chủ bài hắc khí; hướng Đông vang tiếng gầm rung trời:\n\n**“Lão phu Phạm Hòe, hôm nay Danh Sách Sáu!!”**\n\nĐồng hồ bầu trời về `0`… rồi bật sáng: **`03:59:59` — TẦNG 4!**',
      choices: [
        {
          label: 'Thu nhặt Phù Văn Đen Quỷ Phật (#00901) & nghênh chiến Tầng 4!',
          sub: 'Nhận #00901 Phù Ấn Quỷ Phật + 30.000 KP + 6 VL Quỷ Dị + 25 Phạm Hòe',
          effect: { grantOddity: 'ghost_buddha_relic', kp: 30000, anomalyMat: 6, npc: { xuwan_fan: 25 }, sanity: 20 },
          result: '【Phát hiện Kỳ Vật #00901: Phù Ấn Quỷ Phật!】 Cả bốn tuyến đồng loạt siết chặt chào đón Tầng 4!'
        },
        {
          label: 'Sát cánh cùng Phạm Hòe DS6 & Chử Triệt khóa chặt đội hình',
          sub: '+36.000 KP, +8 VL Quỷ Dị, +30 Phạm Hòe, +20 Chử Triệt, -14 Tụt Lại',
          effect: { kp: 36000, anomalyMat: 8, npc: { xuwan_fan: 30, chuche: 20 }, gap: -14, sanity: 25 },
          result: 'Khí thế Danh Sách 6 của Phạm Hòe quét sạch sương mù suốt cả trăm mét!'
        },
        {
          label: '[Phật Đà / Cổ Võ / Yên Chi Sứ Đồ] Cộng hưởng ý chí giữa giờ khắc Tầng 4!',
          sub: 'Cần Phật Đà, Cổ Võ hoặc Yên Chi Sứ Đồ | Nhận #00901 Quỷ Phật + 40.000 KP + 9 VL Quỷ Dị',
          reqAny: { pathway: ['monk', 'ancient_martial', 'smoke'] },
          effect: { grantOddity: 'ghost_buddha_relic', kp: 40000, anomalyMat: 9, sanity: 30, gap: -16 },
          result: 'Đồng tử Quỷ Phật khẽ xoay về phía bạn — chiến ý bùng cháy xuyên suốt Tầng 4!'
        }
      ]
    },
    // === AUTHOR-STYLE ENDGAME STORY EVENTS (DS6 -> DS9 THÀNH THẦN!) ===
    {
      id: 'story_33_autumn_guards',
      category: 'story',
      trigger: { km: 3090 },
      title: 'Tầng 4 — Khai Chiến 32 Quỷ Vệ Của Thu Thần!',
      cn: '续篇 · 第四层 · 秋神三十二诡卫',
      ruleHint: 'Mặt đất rung chuyển — Lão Phạm bộc phát Danh Sách 6! Chuẩn bị tiến tới Danh Sách 7!',
      text: 'Mặt đất dưới bánh xe rung lên từng đợt.\n\nGiữa những tòa cao ốc đổ nát, **32 bóng đen khổng lồ** của Thu Chi Quỷ Thần đồng loạt sải bước!\n\nLão Phạm nhắm mắt lẩm bẩm gì đó — khí tức **Danh Sách 6** bùng lên điên cuồng!\n\nMột thanh trường đao đen kịt chắn ngay trước mặt Trần Dã và Lão Phạm. Giang Nhu nhếch mép:\n\n“Đám này… toàn bộ đều là địa bàn của lão nương!”\n“Lần này, lão nương muốn đánh cả một đám~~~!”',
      choices: [
        {
          label: 'Hít sâu một hơi: “Mẹ kiếp, chơi thật rồi!” — Rút Bách Quỷ Thực xông lên!',
          sub: '+24.000 KP, +5 VL Quỷ Dị, +20 Giang Nhu & Lão Phạm, -10 HP',
          effect: { kp: 24000, anomalyMat: 5, npc: { jiangrou: 20, xuwan_fan: 20 }, hp: -10, sanity: 15 },
          result: 'Đêm đó không ai đếm nổi đã chém gục bao nhiêu Quỷ Vệ. Chỉ biết Bách Quỷ Thực no tới mức ợ ra khói đen!'
        },
        {
          label: 'Giăng màn khói bọc hậu, phối hợp cắt lẻ từng con một!',
          sub: '-4 Thuốc Lá | +19.000 KP, +4 VL Quỷ Dị, +25 Tinh Thần',
          req: { cigarettes: 4 },
          effect: { cigarettes: -4, kp: 19000, anomalyMat: 4, sanity: 25, gap: -15 },
          result: 'Săn quỷ mà chơi công bằng thì ngu rồi. Đánh hội đồng mới là chân lý!'
        },
        {
          label: '[Quái Vật Bán Tải] Tung Xúc Tu Quét Ngang Cả Phố!',
          sub: 'Cần Kỳ Vật Bán Tải | +28.000 KP, +6 VL Quỷ Dị, giảm 18 tụt lại',
          req: { oddity: 'pickup' },
          effect: { kp: 28000, anomalyMat: 6, gap: -18, sanity: 15 },
          result: 'Con xe gầm vang quật bay năm con Quỷ Vệ liền một lúc!'
        }
      ]
    },
    {
      id: 'story_closed_eye_guard',
      category: 'story',
      trigger: { km: 3180 },
      title: 'Nữ Quỷ Vệ Nhắm Mắt Của Hạ Thần',
      cn: '第1665章 · 闭眼女诡卫',
      ruleHint: 'Đừng chờ cô ta mở mắt! Hễ hàng mi khẽ run là lúc phải bung át chủ bài ngay.',
      text: 'Giữa đống đổ nát tĩnh lặng đến rợn người, một **Nữ Quỷ Vệ** mặc váy trắng đứng yên, hai mắt nhắm nghiền.\n\nToàn bộ sóng gió xung quanh bỗng khựng lại. Không khí nóng dần lên như giữa trưa mùa hạ — sát ý của **Hạ Chi Quỷ Thần**!',
      choices: [
        {
          label: 'Phủ đầu bằng toàn lực trước khi cô ta kịp mở mắt!',
          sub: '+26.000 KP, +5 VL Quỷ Dị, -14 HP, +15 Tinh Thần',
          effect: { kp: 26000, anomalyMat: 5, hp: -14, sanity: 15 },
          result: 'Một đòn chấn động cả con phố! Nữ Quỷ Vệ tan thành tro đỏ.'
        },
        {
          label: '[#00001 Hắc Vô Thường / #00088 Bách Quỷ Thực] Câu hồn phản chế!',
          sub: 'Cần Hắc Vô Thường hoặc Bách Quỷ Thực | +32.000 KP, +6 VL Quỷ Dị',
          reqAny: { oddity: ['blackwuchang', 'baiguishi'] },
          effect: { kp: 32000, anomalyMat: 6, sanity: 20, gap: -12 },
          result: 'Xiềng xích đen kịt khóa chặt bóng cô ta ngay trong nửa hơi thở!'
        },
        {
          label: 'Thả khói lùi sâu giữ mạng chuẩn bị săn Đông Thần',
          sub: '-4 Thuốc Lá | +14.000 KP, +20 Tinh Thần, -10 Tụt Lại',
          req: { cigarettes: 4 },
          effect: { cigarettes: -4, kp: 14000, sanity: 20, gap: -10 },
          result: 'Đôi mắt sau làn khói mở ra chậm một nhịp — bạn đã ở ngoài tầm.'
        }
      ]
    },
    {
      id: 'story_winter_god_hunt',
      category: 'story',
      trigger: { km: 3320 },
      title: 'Săn Bắt Đông Chi Quỷ Thần — Đoạt Mảnh Thần Cách!',
      cn: '续篇 · 围猎冬之诡神',
      ruleHint: 'Mảnh Thần Cách (#00002) giảm 35% KP đột phá Danh Sách 7, 8, 9!',
      text: 'Đông Chi Quỷ Thần căm thù nhân loại tới tận xương tủy — nó muốn đông cứng cả đồng hồ sống còn!\n\nNhưng nó quên mất một chuyện.\n\n**Trần Dã chưa bao giờ thích bị động chờ chết.**\n\nDùng **Bác Sĩ Hề** làm mồi nhử, **Tôn Thiến Thiến (Na Na)** và **Giang Nhu** chém đứt hai cánh băng, **Quái Vật Bán Tải** gầm vang đâm nát ngai tuyết! Một khối tinh thể lạnh buốt rực sáng rơi ra giữa không trung:\n\n**【Phát hiện Kỳ Vật #00002: Mảnh Thần Cách!】**',
      choices: [
        {
          label: 'Lao thẳng tay chụp lấy Mảnh Thần Cách #00002!',
          sub: 'Nhận #00002 Mảnh Thần Cách + 32.000 KP + 6 VL Quỷ Dị!',
          effect: { grantOddity: 'godshard', kp: 32000, anomalyMat: 6, hp: -14, sanity: 15 },
          result: 'Bàn tay phỏng lạnh tới tận tâm hồn, nhưng Hệ Thống phát ra tiếng vang chưa từng có:\n【Đã mở khóa quyền hạn đột phá Danh Sách 7 → Danh Sách 9!】'
        },
        {
          label: 'Chia dư ba cho cả đội trước rồi mới thu lõi Thần Cách!',
          sub: 'Nhận #00002 Mảnh Thần Cách + 26.000 KP + +25 toàn bộ đồng minh!',
          effect: { grantOddity: 'godshard', kp: 26000, anomalyMat: 5, npc: { jiangrou: 25, nana: 25, xuwan_fan: 25 } },
          result: 'Thế giới này không chỉ có mình Trần Dã muốn sống — và cả đám đồng minh cũng mạnh lên điên cuồng!'
        },
        {
          label: '[Giang Đại Ma Đầu] Hiệp đồng song sát chặt đứt ngai tuyết!',
          sub: 'Cần Giang Nhu >= 40 | #00002 + 40.000 KP + 7 VL Quỷ Dị!',
          reqAny: { npc: { jiangrou: 40 } },
          effect: { grantOddity: 'godshard', kp: 40000, anomalyMat: 7, npc: { jiangrou: 20 }, sanity: 25 },
          result: 'Hai thanh Diệt Sinh Đao phối hợp Bách Quỷ Thực xé nát cả lớp băng thời gian!'
        }
      ]
    },
    {
      id: 'story_seq7_rite',
      category: 'story',
      trigger: { km: 3560 },
      title: 'Nghi Thức Danh Sách 7 — Vượt Ngưỡng Phàm Nhân!',
      cn: '续篇 · 晋升序列七！',
      ruleHint: 'Từ Danh Sách 7 trở đi (Tai Ách / Vụ Vực Chủ Tể / Vĩnh Hằng Phần Lô) là Cấp Cao — mở khóa Thần Vực (Phím G)!',
      text: 'Màn sương xám phía sau lưng bỗng đông đặc lại thành một biển lớn.\n\n**Hệ Thống Nâng Cấp** vốn lạnh như máy tính bỗng hiện lên một dòng chữ đỏ chói:\n\n【Phát hiện ngưỡng cửa Danh Sách Cao Cấp (7 → 9)!】\n【Thứ ngươi sắp bước lên không còn là con đường sống sót nữa… mà là con đường THÀNH THẦN!】\n\nTrần Dã châm điếu thuốc, cười khẽ:\n“Mẹ nó chứ… sớm biết vậy lúc đầu tôi vay luôn 3.000 KP rồi!”',
      choices: [
        {
          label: 'CHỐT ĐƠN! Đột phá thẳng lên DANH SÁCH 7 (Mở khóa Thần Vực G)!',
          sub: 'Lên ngay Danh Sách 7 (nếu đang dưới DS7) + 30.000 KP + 4 VL Quỷ Dị!',
          effect: { advanceToSeq: 7, kp: 30000, anomalyMat: 4, sanity: 25, hp: 20 },
          result: 'Hơi khói bung ra cả ngàn mét! Từ hôm nay, ngươi chính thức là cường giả **Danh Sách 7** — nhấn phím `G` để khai mở **Thần Vực**!'
        },
        {
          label: 'Giữ nguyên nhịp thở, thu về núi tài nguyên để tự chọn nhánh!',
          sub: '+48.000 KP, +6 VL Quỷ Dị, +25 Thuốc Lá!',
          effect: { kp: 48000, anomalyMat: 6, cigarettes: 25, sanity: 15 },
          result: 'Bạn có thể tự chọn một trong 3 nhánh trong sơ đồ **Con Đường Siêu Phàm** rồi tự đột phá!'
        },
        {
          label: '[#00213 Chấp Niệm] Thuần hóa triệt để đẩy thẳng DS7 + 45.000 KP!',
          sub: 'Cần Chấp Niệm 0213 | Lên DS7 + Thăng hạng #00213+ + 45.000 KP!',
          req: { oddity: 'obsession' },
          effect: { advanceToSeq: 7, upgradeOddityRank: { obsession: 1 }, kp: 45000, anomalyMat: 6, sanity: 30 },
          result: 'Dược tề dị thường thăng hoa hoàn toàn — cảnh giới Danh Sách 7 mở tung không chút phản phệ!'
        }
      ]
    },
    {
      id: 'story_wormhole_002',
      category: 'story',
      trigger: { km: 3820 },
      title: 'Tông Thẳng Trùng Động #00002 — Phản Sát Nghị Hội Trầm Mặc!',
      cn: '续篇 · 编号002与沉默议会',
      ruleHint: 'Bách Quỷ Thực nuốt trưởng lão vọt lên #00088! Quái Vật Bán Tải lên #00199!',
      text: 'Chử Triệt (**Lĩnh Lộ Giả DS5: Phá Cục Giả**) tái mặt thì thầm về điềm báo trong khe nứt — thi thể của chính Trần Dã và Tôn Thiến Thiến! Ngay lúc đó, ba tên trưởng lão lòe loẹt của **Nghị Hội Trầm Mặc** chắn kín cửa **Trùng Động #00002**, cười ngọt xớt:\n\n“Trần tiểu hữu, nợ cũ chưa trả mà đã đòi lên Danh Sách 8 à?”\n\nTrần Dã chẳng thèm nói câu thứ hai.\nĐạp lút chân ga.\n**Quái Vật Bán Tải** gầm rống lao thẳng vào khe nứt không gian!\n\n“Nợ hả? Xuống bụng con đao của tao mà đòi!”',
      choices: [
        {
          label: 'Thả Bách Quỷ Thực nuốt trọn trưởng lão & đâm thủng Trùng Động!',
          sub: 'Bách Quỷ Thực #00088 + Quái Vật Bán Tải #00199 + 55.000 KP + 6 VL!',
          effect: {
            grantOddity: ['baiguishi', 'pickup'],
            upgradeOddityRank: { baiguishi: 3, pickup: 5 },
            kp: 55000,
            anomalyMat: 6,
            ruthlessness: 15,
            hp: -10
          },
          result: 'Cả ba lão già chưa kịp đọc tên chiêu đã bị nuốt gọn! Bách Quỷ Thực nhảy vọt lên **#00088 Thí Thần Đao**, Quái Vật Bán Tải thành **#00199 Xuyên Trùng Động**!'
        },
        {
          label: 'Cướp sạch kho báu Nghị Hội rồi phóng qua khe nứt!',
          sub: '+70.000 KP, +8 VL Quỷ Dị, +30 Thuốc Lá, +25 Uy Tín',
          effect: { kp: 70000, anomalyMat: 8, cigarettes: 30, reputation: 25, gap: -20 },
          result: 'Cả đoàn xe lướt xuyên khe nứt #00002 như một đàn sói vừa cướp kho vàng!'
        },
        {
          label: '[Quái Vật Bán Tải] Húc nát cổng không gian giữ trọn #00199!',
          sub: 'Cần Kỳ Vật Bán Tải | Thăng hạng #00199 + 78.000 KP + 8 VL Quỷ Dị!',
          req: { oddity: 'pickup' },
          effect: { upgradeOddityRank: { pickup: 5 }, kp: 78000, anomalyMat: 8, gap: -25 },
          result: 'Cú húc để đời xuyên qua cả vết nứt không gian!'
        }
      ]
    },
    {
      id: 'story_seq9_ascension',
      category: 'story',
      trigger: { km: 4180 },
      title: 'Tứ Đại Quỷ Thần Hàng Lâm — Đăng Thần Danh Sách 9!',
      cn: '续篇 · 晋升序列九 · 成神！',
      ruleHint: 'Khoảnh khắc lịch sử: Nhân loại lần đầu tiên có một vị TÂN THẦN Danh Sách 9!',
      text: 'Bầu trời nứt làm bốn mảnh!\n**Xuân · Hạ · Thu · Đông — Tứ Đại Quỷ Thần** đồng loạt ép xuống quốc lộ!\n\nMặt đất nứt toác. Không khí đặc lại như chì. Cả hàng vạn người sống sót phía sau chỉ biết tuyệt vọng quỳ xuống.\n\nTrần Dã tựa lưng vào nóc Quái Vật Bán Tải, bật chiếc bật lửa cuối cùng, rít một hơi thật sâu.\nLàn khói bay thẳng lên trời, chạm mặt Tứ Đại Quỷ Thần.\n\n“Chơi lớn một ván cuối đi… Hệ Thống!”\n“**Ta muốn… DANH SÁCH 9!**”',
      choices: [
        {
          label: 'ĐỐT CHÁY TẤT CẢ! ĐĂNG LÂM THẦN VỊ DANH SÁCH 9!',
          sub: 'Lên ngay DANH SÁCH 9 (Thành Thần) + 90.000 KP + Hồi đầy HP & Tinh Thần!',
          effect: { advanceToSeq: 9, kp: 90000, anomalyMat: 8, hp: 100, sanity: 100, gap: -25 },
          result: 'Một tiếng chuông vang rền từ tận cùng hư không! Cả bốn vị Quỷ Thần đồng loạt khựng lại.\nTừ trên chiếc xe từng là một con Nhị Bát gỉ sét… một vị **Tân Thần Danh Sách 9** chậm rãi đứng dậy!'
        },
        {
          label: 'Liên thủ cùng Kiếm Thần Tôn Thiến Thiến & Giang Nhu trước khi bước lên Thần Vị!',
          sub: 'Lên ngay DS8 (tối thiểu) + 120.000 KP + 10 VL Quỷ Dị!',
          effect: { advanceToSeq: 8, kp: 120000, anomalyMat: 10, hp: 40, sanity: 40, npc: { nana: 30, jiangrou: 30 } },
          result: 'Bạn nắm chặt lợi thế tối đa — chỉ cần mở sơ đồ **Con Đường Siêu Phàm** để tự tay bấm nút Đăng Thần!'
        },
        {
          label: '[Từ Uyển & Lão Phạm] Mượn trận pháp địa ngục đăng Thần hoàn mỹ!',
          sub: 'Cần Từ Uyển & Lão Phạm >= 35 | Lên DS9 + 135.000 KP + 12 VL Quỷ Dị!',
          reqAny: { npc: { xuwan_fan: 35 } },
          effect: { advanceToSeq: 9, kp: 135000, anomalyMat: 12, hp: 100, sanity: 100, gap: -30 },
          result: 'Lão Phạm mỉm cười hiếm hoi: “Lão già này đặt cược đúng người rồi!”'
        }
      ]
    },
    {
      id: 'story_seq0_truth',
      category: 'story',
      trigger: { km: 4420 },
      title: 'Thế Giới Chân Thật & Đôi Mắt Của Danh Sách 0!',
      cn: '终章 · 真实世界与序列0',
      ruleHint: 'Đại kết cục tuyến quốc lộ 4.500 km — nhưng câu chuyện vẫn chưa dừng lại…',
      text: 'Tứ Đại Quỷ Thần lùi bước trước ánh thần uy rực rỡ. Cánh cổng **Thế Giới Chân Thật** cuối cùng mở rộng trước mũi xe!\n\nThế nhưng… ngay khi cả đoàn chuẩn bị reo hò, Trần Dã bỗng ngẩng phắt đầu lên.\n\nPhía trên cả Thần Vị Danh Sách 9.\nPhía trên cả tầng mây đỏ máu.\nMột đôi mắt lạnh lẽo không mang chút cảm xúc nào đang lặng lẽ nhìn xuống —\n\n**DANH SÁCH 0!**\n\nTrần Dã nhếch mép cười khẩy:\n“Ồ? Chưa hết à? Đợi tao nâng cấp xong con xe đã rồi nói tiếp!”',
      choices: [
        {
          label: 'Khắc lại Thiết Luật Mới cho nhân loại & lao tới Thế Giới Chân Thật!',
          sub: '+150.000 KP, +50 Uy Tín, giảm 30 tụt lại — Khai mở kỷ nguyên Tân Thần!',
          effect: { kp: 150000, reputation: 50, gap: -30, sanity: 50, hp: 50 },
          result: 'Dù phía trên có cả Danh Sách 0 đi nữa… đoàn xe này vẫn sẽ tiếp tục tiến về phía trước! KHÔNG AI ĐƯỢC TỤT LẠI!'
        },
        {
          label: 'Thu gọn sương mù, găm lại một mũi tên hẹn ngày đồ sát Danh Sách 0!',
          sub: '+150.000 KP, +20 Tàn Nhẫn, +10 VL Quỷ Dị!',
          effect: { kp: 150000, ruthlessness: 20, anomalyMat: 10, gap: -30, sanity: 50 },
          result: 'Lưỡi Bách Quỷ Thực ngân lên tiếng cười khàn đục: “Chủ nhân… lần sau ta muốn ăn thử xem Danh Sách 0 có vị gì!”'
        }
      ]
    }
  ];

  // 31 Random Events (includes 4 new high-tier author-style events!)
  const RANDOM_EVENTS = [
    {
      id: 'anom_scissor_woman',
      category: 'anomaly',
      minKm: 40,
      title: 'Bạch Y Tiễn Đao Nữ',
      cn: '白衣剪刀女',
      ruleHint: 'Đừng trả lời khi ả hỏi "Em có đẹp không?". Ánh sáng mạnh hoặc Kỳ Vật có thể đẩy lùi.',
      text: 'Dưới màn sương mờ, bóng áo trắng cầm cây kéo khổng lồ dính máu lê lết cạnh đường: “Anh ơi... miệng em rách rồi, có đẹp không...?”',
      choices: [
        { label: 'Ngậm chặt miệng, lao thẳng qua vùng sáng', sub: '-8 Tinh Thần, +280 KP', effect: { sanity: -8, kp: 280 }, result: 'Tiếng kéo cắt sát sau lưng nhưng không chạm tới bạn.' },
        { label: 'Dùng Kỳ Vật / Yên Trảm đả thương trực diện!', sub: 'Cần Kỳ Vật chiến đấu hoặc DS3+ | +950 KP, +1 VL Quỷ Dị', reqAny: { oddity: ['cleaver', 'baiguishi', 'crossbow', 'blackwuchang'], seqLv: 3 }, effect: { kp: 950, anomalyMat: 1, sanity: 4 }, result: 'Linh tính bùng nổ xé rách tà áo trắng! 【Đả thương Quỷ Dị: +950 KP!】' },
        { label: '[Hệ Thống] Mua phương án đối phó (300 KP)', sub: 'Chi 300 KP → Lãi +350 KP, +1 VL Quỷ Dị', req: { kp: 300 }, effect: { kp: 350, anomalyMat: 1, sanity: 5 }, result: 'Ném gương vỡ sang vệ đường, ả mắc kẹt ngắm hình phản chiếu méo mó!' },
        { label: 'Bắn nỏ thường vào ả', sub: '-2 Nỏ Tiễn | -16 HP, -12 Tinh Thần, +200 KP', req: { bolts: 2 }, effect: { bolts: -2, hp: -16, sanity: -12, kp: 200 }, result: 'Mũi tên xuyên qua không khí! Bạn bị quẹt lạnh.' }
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
      text: 'Cột đèn đường bỏ hoang bỗng bật sáng vàng vọt. Một cái bóng dài bất thường vẫy tay chào bạn thân thiết.',
      choices: [
        { label: 'Cúi đầu làm ngơ, tăng tốc lướt qua', sub: '-6 Tinh Thần, +240 KP', effect: { sanity: -6, kp: 240 }, result: 'Bóng đen đứng yên bất lực.' },
        { label: 'Dùng Yên Ẩn (2 Thuốc Lá) xóa sinh khí', sub: 'Cần DS1+ & 2 Thuốc Lá | +540 KP, +10 Tinh Thần', req: { seqLv: 1, cigarettes: 2 }, effect: { cigarettes: -2, kp: 540, sanity: 10 }, result: 'Làn khói che mờ hoàn toàn!' },
        { label: 'Bật đèn pha / Đèn Lồng Tị Vụ phản chiếu', sub: 'Cần Điện >= 12 hoặc Đèn Lồng | +420 KP, -5 Điện', reqAny: { power: 12, oddity: ['lantern'] }, effect: { power: -5, kp: 420, sanity: 6 }, result: 'Ánh sáng mạnh phá tan vùng bóng tối!' }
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
        { label: 'Bịt tai bằng chăn dày, nhìn thẳng về trước', sub: '-8 Tinh Thần, +260 KP', effect: { sanity: -8, kp: 260 }, result: 'Tiếng khóc biến thành tiếng cười ghê rợn rồi tan biến.' },
        { label: 'Châm 1 điếu thuốc trấn tĩnh', sub: '-1 Thuốc Lá | +12 Tinh Thần, +320 KP', req: { cigarettes: 1 }, effect: { cigarettes: -1, sanity: 12, kp: 320 }, result: 'Khói thuốc cay nồng đánh thức lý trí!' },
        { label: '[#02929 Kẹp Tóc Bướm] Cánh bướm chặn đứng lời nguyền!', sub: 'Cần #02929 | +15 Tinh Thần, +780 KP, +1 VL Quỷ Dị', req: { oddity: 'butterfly' }, effect: { sanity: 15, kp: 780, anomalyMat: 1 }, result: 'Cánh bướm xanh rung nhẹ, tiếng giả giọng người chết vỡ vụn!' },
        { label: 'Dừng xe kiểm tra', sub: 'NGUY HIỂM! -20 HP, -16 Tinh Thần, +12 Tụt Lại', effect: { hp: -20, sanity: -16, gap: 12, kp: 150 }, result: 'Bàn tay xám ngoét vươn ra bóp cổ bạn!' }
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
      text: 'Mặt trăng đỏ rực như con mắt khổng lồ đổ xuống đường, thôi thúc bạn ngẩng đầu...',
      choices: [
        { label: 'Kéo sụp chăn che kín đầu', sub: '-5 Tinh Thần, +220 KP', effect: { sanity: -5, kp: 220 }, result: 'Bạn giữ trọn sự tỉnh táo.' },
        { label: 'Dùng Thuốc Lá hóa giải', sub: '-1 Thuốc Lá | +10 Tinh Thần, +380 KP', req: { cigarettes: 1 }, effect: { cigarettes: -1, sanity: 10, kp: 380 }, result: 'Khói thuốc lọc sạch ánh đỏ thôi miên!' },
        { label: '[#15988 Kính Râm] Đánh bóng mắt kính cười khẩy nhìn trăng!', sub: 'Cần #15988 | +14 Tinh Thần, +620 KP', req: { oddity: 'sunglasses' }, effect: { sanity: 14, kp: 620 }, result: 'Kính râm ưa sạch sẽ tự hất văng luôn cả ô nhiễm ánh đỏ!' },
        { label: '[Nhánh Huyết Nguyệt] Hấp thu thẳng thần lực mặt trăng đỏ!', sub: 'Cần nhánh Huyết Nguyệt | +1.200 KP, +15 Tinh Thần, +1 VL Quỷ Dị', req: { branch: 'bloodmoon' }, effect: { kp: 1200, sanity: 15, anomalyMat: 1 }, result: 'Huyết Nguyệt chiếu xuống người ngươi… mà chẳng dám làm hại!' },
        { label: 'Nhìn trộm tìm quy luật', sub: '-16 Tinh Thần, +520 KP, +1 VL Quỷ Dị', effect: { sanity: -16, kp: 520, anomalyMat: 1 }, result: 'Ghi nhớ được dao động linh tính của Huyết Nguyệt!' }
      ]
    },
    {
      id: 'anom_corpse_puppet',
      category: 'anomaly',
      minKm: 280,
      title: 'Thi Khôi Chặn Đường',
      cn: '尸傀拦截',
      ruleHint: 'Xe nâng cấp hoặc hỏa lực đánh tan chúng dễ dàng!',
      text: 'Ba con Thi Khôi mặt xám vác cuốc sắt chắn ngang quốc lộ.',
      choices: [
        { label: 'Đạp hết ga húc văng chúng!', sub: 'Cần Xe >= Cấp 2 | +700 KP, -5 Điện', req: { vehicleTier: 2 }, effect: { kp: 700, power: -5, hp: -4 }, result: 'Hất tung đám Thi Khôi lên tận ngọn cây!' },
        { label: 'Chiến đấu bằng Vũ Khí / Kỳ Vật!', sub: '-2 Nỏ Tiễn | +850 KP, +1 VL Quỷ Dị', req: { bolts: 2 }, effect: { bolts: -2, hp: -8, kp: 850, anomalyMat: 1 }, result: 'Thu hồi một lõi âm khí ngon lành!' },
        { label: 'Lách sang lề đường chạy thoát', sub: '+8 Tụt Lại, -10 Thể Lực, +160 KP', effect: { gap: 8, stamina: -10, kp: 160 }, result: 'Thoát thân an toàn.' }
      ]
    },
    {
      id: 'anom_opening_door_ghost',
      category: 'anomaly',
      minKm: 420,
      nightOnly: true,
      title: 'Quỷ Mở Cửa',
      cn: '开门诡',
      ruleHint: 'Đừng để cánh cửa nào mở toang khi nghe tiếng gõ!',
      text: '“Cộc, cộc, cộc...” Bàn tay lạnh ngắt lần lượt thử vặn cả 5 cánh cửa của xe giữa đêm khuya.',
      choices: [
        { label: 'Để Xúc Tu Quái Vật Bán Tải giữ chốt!', sub: 'Cần Xe >= Cấp 3 | +1.100 KP, +1 VL Quỷ Dị', req: { vehicleTier: 3 }, effect: { kp: 1100, anomalyMat: 1, sanity: 5 }, result: 'Con xe gầm lên nuốt luôn cánh tay quỷ dị ngoài cửa!' },
        { label: 'Dùng Kỳ Vật chém thẳng ra ngoài!', sub: 'Cần Sài Đao/Bách Quỷ Thực/Hỏa Khí | +1.400 KP, +1 VL', reqAny: { oddity: ['cleaver', 'baiguishi', 'crossbow'] }, effect: { kp: 1400, anomalyMat: 1 }, result: 'Chặt đứt bàn tay mở cửa!' },
        { label: 'Tăng tốc rũ bỏ bóng tối', sub: '-12 Tinh Thần, -8 Điện, +450 KP', effect: { sanity: -12, power: -8, kp: 450 }, result: 'Thoát màn gõ cửa kinh hoàng!' }
      ]
    },
    {
      id: 'anom_paper_child',
      category: 'anomaly',
      minKm: 120,
      title: 'Tiếng Hát Giấy Khóc Đồng',
      cn: '纸哭童再来',
      ruleHint: 'Ném đồ ngọt hoặc dùng Kỳ Vật!',
      text: '“Nguyệt nương nương, chiếu quan sàng...” Hình nhân giấy mỏng dính chặt bên thành xe.',
      choices: [
        { label: 'Ném 4 Lương Thực đánh lạc hướng', sub: '-4 Lương Thực | +400 KP', req: { food: 4 }, effect: { food: -4, kp: 400, sanity: 4 }, result: '“Hi hi... có kẹo ăn rồi...” Con quỷ buông xe!' },
        { label: 'Dùng Kỳ Vật / Yên Trảm xé nát hình nhân!', sub: 'Cần Kỳ Vật hoặc DS3+ | +950 KP, +1 VL Quỷ Dị', reqAny: { oddity: ['cleaver', 'baiguishi', 'crossbow'], seqLv: 3 }, effect: { kp: 950, anomalyMat: 1, sanity: 6 }, result: 'Bốc cháy giữa làn khói đỏ thẫm!' },
        { label: 'Đẩy tay gạt khỏi xe', sub: '-12 HP, -10 Tinh Thần, +200 KP', effect: { hp: -12, sanity: -10, kp: 200 }, result: 'Cạnh giấy rạch nhẹ cánh tay bạn.' }
      ]
    },
    {
      id: 'anom_singing_scarecrow',
      category: 'anomaly',
      minKm: 900,
      title: 'Bù Nhìn Hát Ca',
      cn: '唱歌的稻草人',
      ruleHint: 'Phá nhịp điệu bài hát bằng khói hoặc Kỳ Vật.',
      text: 'Con bù nhìn rơm lắc lư giữa đường hát đi hát lại một điệu đồng dao quái đản.',
      choices: [
        { label: 'Dùng Kỳ Vật tấn công trực diện!', sub: 'Cần Sài Đao/Bách Quỷ Thực/Hỏa Khí | +1.600 KP, +2 VL', reqAny: { oddity: ['cleaver', 'baiguishi', 'crossbow'] }, effect: { kp: 1600, anomalyMat: 2, sanity: 6 }, result: 'Khúc hát đứt gãy chói tai!' },
        { label: '[#02929 Kẹp Tóc Bướm] Cắt đứt giai điệu thôi miên!', sub: 'Cần #02929 | +1.900 KP, +2 VL Quỷ Dị, +15 Tinh Thần', req: { oddity: 'butterfly' }, effect: { kp: 1900, anomalyMat: 2, sanity: 15 }, result: 'Tiếng hát tắt ngấm trước đôi cánh bướm xanh!' },
        { label: 'Thả khói 3 Thuốc Lá cắt đứt sóng âm', sub: '-3 Thuốc Lá | +850 KP, +12 Tinh Thần', req: { cigarettes: 3 }, effect: { cigarettes: -3, kp: 850, sanity: 12 }, result: 'Lướt qua an toàn!' },
        { label: 'Bịt chặt tai, cắn răng đạp ga lao qua', sub: '-10 HP, -14 Tinh Thần | +380 KP', effect: { hp: -10, sanity: -14, kp: 380 }, result: 'Giai điệu ám ảnh suốt cả đoạn nhưng bạn vẫn thoát ra!' }
      ]
    },
    {
      id: 'anom_smiling_corpse',
      category: 'anomaly',
      minKm: 1300,
      title: 'Đàn Tiếu Diện Cương (#0317)',
      cn: '笑面僵 · 编号0317',
      ruleHint: 'Sống theo bầy đàn — đừng để bị bao vây!',
      text: 'Hàng chục xác sống nhe răng cười toe toét tràn xuống như thủy triều!',
      choices: [
        { label: 'Rút Bách Quỷ Thực / Hắc Vô Thường cày KP!', sub: 'Cần Bách Quỷ Thực hoặc Hắc Vô Thường | +3.600 KP, +2 VL', reqAny: { oddity: ['baiguishi', 'blackwuchang'] }, effect: { kp: 3600, anomalyMat: 2, sanity: 5 }, result: 'Nuốt chửng cả bầy Tiếu Diện Cương!' },
        { label: 'Nhấn ga xuyên vòng vây', sub: '-10 Điện, +1.200 KP, -8 HP', effect: { power: -10, kp: 1200, hp: -8 }, result: 'Phá vây thành công!' }
      ]
    },
    {
      id: 'anom_frogman_scout',
      category: 'anomaly',
      minKm: 2250,
      title: 'Trinh Sát Người Ếch',
      cn: '阴险青蛙人',
      ruleHint: 'Người Ếch cực kỳ xảo quyệt, phải ra đòn dứt khoát!',
      text: 'Một bóng Người Ếch da nhớp nháp bám lén dưới gầm xe bạn, lăm le đánh úp!',
      choices: [
        { label: 'Tung xiềng Hắc Vô Thường hoặc DS5+ nghiền nát!', sub: 'Cần #00001 hoặc DS5+ | +5.500 KP, +3 VL', reqAny: { oddity: ['blackwuchang'], seqLv: 5 }, effect: { kp: 5500, anomalyMat: 3, sanity: 8 }, result: 'Chưa kịp há mồm đã biến thành tro bụi!' },
        { label: 'Tăng tốc bắn Hỏa Khí', sub: '-3 Nỏ Tiễn | +2.800 KP, +1 VL, -10 HP', req: { bolts: 3 }, effect: { bolts: -3, kp: 2800, anomalyMat: 1, hp: -10 }, result: 'Đuổi bay tên trinh sát nham hiểm!' },
        { label: 'Đánh lái gấp hất văng gầm xe khỏi tên trinh sát', sub: '-16 HP, -10 Tinh Thần, +8 Tụt Lại | +1.200 KP', effect: { hp: -16, sanity: -10, gap: 8, kp: 1200 }, result: 'Xe trượt dài trên nhựa đường nhưng hất rơi được tên Người Ếch!' }
      ]
    },
    {
      id: 'anom_winter_guard',
      category: 'anomaly',
      minKm: 2480,
      title: 'Quỷ Vệ Của Đông Chi Quỷ Thần',
      cn: '冬之诡神的诡卫',
      ruleHint: 'Hơi lạnh làm chậm dòng thời gian của người thường!',
      text: 'Sương trắng đóng băng mặt kính xe! Một gã Quỷ Vệ khoác áo băng đen đứng sừng sững giữa đường.',
      choices: [
        { label: 'Chống trả bằng Phá Cục / Hắc Tâm / Bách Quỷ Thực!', sub: 'Cần Hắc Tâm / Bách Quỷ Thực / DS6+ | +7.200 KP, +3 VL', reqAny: { oddity: ['blackheart', 'baiguishi'], seqLv: 6 }, effect: { kp: 7200, anomalyMat: 3, hp: -8 }, result: 'Chém tan hàn khí của Quỷ Thần!' },
        { label: '[Nhánh Yên Sứ Thuần Khiết] Đốt tan băng giá bằng Phần Lô!', sub: 'Cần nhánh Yên Sứ Thuần Khiết | +9.000 KP, +4 VL Quỷ Dị', req: { branch: 'ash' }, effect: { kp: 9000, anomalyMat: 4, sanity: 10 }, result: 'Ngọn lửa tro tàn khắc chế hoàn toàn hàn khí Đông Chi Quỷ Thần!' },
        { label: 'Đốt 3 Thuốc Lá rút lui an toàn', sub: '-3 Thuốc Lá | +2.500 KP, -10 Tinh Thần', req: { cigarettes: 3 }, effect: { cigarettes: -3, kp: 2500, sanity: -10 }, result: 'Thoát khỏi vùng đóng băng thời gian!' },
        { label: 'Nghiến răng đạp lút ga thoát vùng băng giá', sub: '-14 HP, -16 Tinh Thần, +10 Tụt Lại | +1.400 KP', effect: { hp: -14, sanity: -16, gap: 10, kp: 1400 }, result: 'Lớp băng vỡ rạn sau đuôi xe — suýt thì đông cứng tại chỗ!' }
      ]
    },
    // === 4 NEW AUTHOR-STYLE HIGH-TIER EVENTS (3000 - 4500 km) ===
    {
      id: 'anom_autumn_guard_pack',
      category: 'anomaly',
      minKm: 3000,
      title: 'Đội Quỷ Vệ Thu Thần Tuần Đêm',
      cn: '秋之诡卫',
      ruleHint: 'Quỷ Vệ của Thu Chi Quỷ Thần di chuyển theo tốp — đánh nhanh gọn bằng Thần Vực hoặc DS7+!',
      text: 'Tiếng lá khô rơi lạo xạo ngay giữa… hầm địa ngục. Ba bóng Quỷ Vệ cao bốn mét lừ lừ tiến lại, đôi mắt không có đồng tử khóa chặt nóc xe Trần Dã.',
      choices: [
        { label: 'Rút Bách Quỷ Thực / Mảnh Thần Cách chém thẳng!', sub: 'Cần #00002 / Bách Quỷ Thực / DS7+ | +14.000 KP, +4 VL', reqAny: { oddity: ['godshard', 'baiguishi'], seqLv: 7 }, effect: { kp: 14000, anomalyMat: 4, sanity: 8 }, result: 'Lưỡi đao xé tan tiếng lá khô! “Điểm Sát Lục nhảy nhanh quá… sắp sướng bằng trúng số rồi!”' },
        { label: '[Nhánh Mê Vụ] Cô lập từng con giữa biển sương Phá Cục!', sub: 'Cần nhánh Mê Vụ | +18.000 KP, +5 VL Quỷ Dị', req: { branch: 'mist' }, effect: { kp: 18000, anomalyMat: 5, sanity: 15 }, result: 'Bọn Quỷ Vệ không thấy mặt nhau đã lần lượt nằm xuống!' },
        { label: 'Thả khói giả chết lách qua bên hông', sub: '-4 Thuốc Lá | +5.500 KP, -6 Tinh Thần', req: { cigarettes: 4 }, effect: { cigarettes: -4, kp: 5500, sanity: -6 }, result: 'Một chiêu cũ nhưng vẫn cực kỳ hiệu quả!' },
        { label: 'Tắt hết đèn lết sát mép đường rút chạy', sub: '-14 HP, -14 Tinh Thần, +12 Tụt Lại | +2.600 KP', effect: { hp: -14, sanity: -14, gap: 12, kp: 2600 }, result: 'May mà bầy Quỷ Vệ không khóa chặt vị trí xe!' }
      ]
    },
    {
      id: 'anom_time_crack',
      category: 'anomaly',
      minKm: 3200,
      title: 'Khe Nứt Gia Tốc Thời Gian',
      cn: '时间裂缝',
      ruleHint: 'Thời gian vặn xoắn! Có #00002 Mảnh Thần Cách hoặc DS6+ sẽ lợi dụng ngược lại được!',
      text: 'Đồng hồ trên bảng táp-lô quay ngược điên cuồng! Một giây bên ngoài bằng cả phút trong vùng dị thường — ngay cả râu Trần Dã cũng mọc dài thêm một phân.',
      choices: [
        { label: 'Dùng Mảnh Thần Cách / DS6+ đóng băng lại khe nứt!', sub: 'Cần #00002 hoặc DS6+ | +16.000 KP, +4 VL, +20 Tinh Thần', reqAny: { oddity: ['godshard'], seqLv: 6 }, effect: { kp: 16000, anomalyMat: 4, sanity: 20 }, result: 'Kẻ khác sợ thời gian nuốt chửng, còn ngươi lại… vớt được một đống tài nguyên từ tương lai!' },
        { label: 'Đạp hết ga xuyên qua luôn!', sub: '-14 Điện, -10 HP, +6.000 KP', effect: { power: -14, hp: -10, kp: 6000 }, result: 'Mặt trắng bệch nhưng xe vẫn nguyên vẹn!' }
      ]
    },
    {
      id: 'convoy_jiangrou_duel',
      category: 'convoy',
      minKm: 3100,
      title: 'Giang Đại Ma Đầu Đòi Đánh Tay Đôi',
      cn: '江大魔头的执念',
      ruleHint: 'Đừng dại từ chối thô lỗ — bà cô này đánh thật đấy~~~',
      text: 'Giang Nhu chống hai thanh Diệt Sinh Đao xuống mặt đường, mắt lưu ly cầu vồng sáng quắc:\n\n“Trần Dã, ra đây đánh một trận! Lần trước cậu cướp mất con mồi ngon của tôi đấy!”\n\nLão Phạm lặng lẽ lùi lại 50 mét.',
      choices: [
        { label: 'Mặt dày ném ra 5 điếu thuốc & nhường bà ta 1 con Quỷ Vệ to!', sub: '-5 Thuốc Lá | +25 Giang Nhu, +15.000 KP, +2 VL Quỷ Dị', req: { cigarettes: 5 }, effect: { cigarettes: -5, npc: { jiangrou: 25 }, kp: 15000, anomalyMat: 2 }, result: 'Bà cô điên hài lòng nhếch mép: “Biết điều đấy!” — Đổi lại mạng sống yên ổn cả chặng!' },
        { label: 'Chơi thật! Đấu một chiêu thử thực lực!', sub: '-15 HP | +22.000 KP, +3 VL Quỷ Dị, +20 Giang Nhu', effect: { hp: -15, kp: 22000, anomalyMat: 3, npc: { jiangrou: 20 } }, result: 'Tiếng kim loại nổ vang trời! Cả hai cười lớn giữa bụi mù — quá sướng!' }
      ]
    },
    {
      id: 'anom_silent_elder_ambush',
      category: 'anomaly',
      minKm: 3550,
      title: 'Trưởng Lão Nghị Hội Trầm Mặc Đòi Nợ',
      cn: '沉默议会追债',
      ruleHint: 'Gặp lại đám lão già lòe loẹt đòi lãi cắt cổ — cứ đánh trước tính sau!',
      text: 'Một tên trưởng lão mặc áo hoa sặc sỡ bật ra từ Trùng Động, phe phẩy tờ khế ước: “Khách quý nợ bọn ta một mạng người…”',
      choices: [
        { label: 'Phóng Quái Vật Bán Tải / Bách Quỷ Thực đè bẹp tại chỗ!', sub: 'Cần Xe Cấp 5 / Bách Quỷ Thực / DS7+ | +26.000 KP, +5 VL Quỷ Dị', reqAny: { oddity: ['baiguishi', 'godshard'], seqLv: 7 }, effect: { kp: 26000, anomalyMat: 5, ruthlessness: 12 }, result: 'Tờ khế ước cháy thành tro! “Khế ước? Tao chính là người viết lại quy tắc đây!”' },
        { label: 'Trả 6 Thuốc Lá cho xong chuyện', sub: '-6 Thuốc Lá | +8.000 KP', req: { cigarettes: 6 }, effect: { cigarettes: -6, kp: 8000 }, result: 'Giữ thể lực cho trận đánh Quỷ Thần!' },
        { label: 'Giả điếc nhấn ga tông thẳng qua rào chắn', sub: '-18 HP, -12 Tinh Thần, +10 Tụt Lại | +4.500 KP', effect: { hp: -18, sanity: -12, gap: 10, kp: 4500 }, result: 'Lão trưởng lão mắng rủa vang trời phía sau làn bụi!' }
      ]
    },

    // --- SCAVENGING EVENTS ---
    { id: 'scav_tobacco_shop', category: 'scavenge', minKm: 0, title: 'Tiệm Thuốc Lá & Tạp Hóa Ven Đường', cn: '烟酒副食店', ruleHint: 'Thuốc lá là tiền tệ cứng và nhiên liệu của Yên Chi Sứ Đồ.', text: 'Ánh nắng chiếu rọi quầy kính đầy ắp bao thuốc lá và gói mì. Phía sau tiệm tối đen như mực.', choices: [{ label: 'Vơ vét nhanh vùng có nắng rồi rút ngay!', sub: '+4 Thuốc Lá, +14 Lương Thực, +8 Nước', effect: { cigarettes: 4, food: 14, water: 8, stamina: -6 }, result: 'Nhét đầy ba lô trước khi ánh nắng rút đi!' }, { label: 'Mò vào kho tối lấy thêm hàng', sub: '+8 Thuốc Lá, +22 Lương Thực, +1 Thuốc | -10 HP, -8 Tinh Thần', effect: { cigarettes: 8, food: 22, meds: 1, hp: -10, sanity: -8, kp: 200 }, result: 'Vồ được cả cây thuốc lá nguyên seal!' }] },
    { id: 'scav_scrapyard', category: 'scavenge', minKm: 50, title: 'Bãi Xe Phế Liệu Bên Quốc Lộ', cn: '废弃修车场', text: 'Hàng chục ô tô hết xăng nằm ngổn ngang giữa nắng trưa.', choices: [{ label: 'Tháo dỡ lấy Linh Kiện & Điện', sub: '+2 LK, +22 Điện, -10 Thể Lực', effect: { parts: 2, power: 22, stamina: -10 }, result: 'Thu được hai cụm phụ tùng ngon lành!' }, { label: 'Lùng nhanh đỡ tốn sức', sub: '+1 LK, +10 Điện, +5 Nỏ Tiễn', effect: { parts: 1, power: 10, bolts: 5, stamina: -4 }, result: 'Nhanh gọn, an toàn.' }] },
    { id: 'scav_pharmacy', category: 'scavenge', minKm: 100, title: 'Nhà Thuốc Đổ Nát', cn: '破败药房', text: 'Biển chữ thập đỏ lủng lẳng trước gió, tầng dưới còn nguyên vài hộp kháng sinh.', choices: [{ label: 'Sưu tầm Thuốc Men & Nước Cất', sub: '+2 Thuốc, +10 Nước, +8 HP', effect: { meds: 2, water: 10, hp: 8, stamina: -6 }, result: 'Thuốc kháng sinh cứu mạng!' }, { label: 'Lục tủ lạnh kiếm dung dịch dị thường', sub: '+1 Thuốc, +1 VL Quỷ Dị, -8 Tinh Thần', effect: { meds: 1, anomalyMat: 1, sanity: -8 }, result: 'Cực hợp để rèn Kỳ Vật!' }] },
    { id: 'scav_gas_station', category: 'scavenge', minKm: 180, title: 'Trạm Dịch Vụ & Cửa Hàng Tiện Lợi', cn: '高速服务区', text: 'Trạm dừng vắng lặng với mái che rộng lớn.', choices: [{ label: 'Hốt trọn nước khoáng & pin sạc', sub: '+16 Nước, +14 Lương Thực, +28 Điện', effect: { water: 16, food: 14, power: 28, stamina: -8 }, result: 'Khoang xe nặng trĩu chiến lợi phẩm!' }, { label: 'Kiểm tra buồng sửa xe tìm công cụ quý', sub: '+2 LK, +3 Thuốc Lá, +6 Nỏ Tiễn', effect: { parts: 2, cigarettes: 3, bolts: 6, stamina: -8 }, result: 'Hai bộ phụ tùng chuẩn!' }] },
    { id: 'scav_supermarket', category: 'scavenge', minKm: 140, title: 'Siêu Thị Ngập Bóng Tối', cn: '大型商超', text: 'Thiết Sư gầm lên xông vào cửa siêu thị tối om đầy hàng hóa.', choices: [{ label: 'Theo sát Thiết Sư đánh nhanh rút gọn', sub: '+24 Lương Thực, +18 Nước, +4 Thuốc, +1 LK | -10 HP, +10 Thiết Sư', effect: { food: 24, water: 18, cigarettes: 4, parts: 1, hp: -10, npc: { tieshi: 10 }, kp: 260 }, result: 'Thiết Sư cười ha hả: “Thằng nhóc khá lắm!”' }, { label: 'Chỉ lấy hàng quanh cửa kính sáng', sub: '+10 Lương Thực, +10 Nước', effect: { food: 10, water: 10 }, result: 'Thận trọng là trên hết.' }] },
    { id: 'scav_military_crate', category: 'scavenge', minKm: 350, title: 'Thùng Tiếp Tế Quân Sự Rơi Vãi', cn: '遗落物资箱', text: 'Chiếc xe bọc thép lật nhào dưới mương, rơi ra hòm sắt khóa hờ.', choices: [{ label: 'Cạy khóa lấy vũ khí & đạn dược', sub: '+12 Nỏ Tiễn, +2 LK, +2 Thuốc, +240 KP', effect: { bolts: 12, parts: 2, meds: 2, kp: 240, stamina: -6 }, result: 'Toàn đồ tốt còn nguyên bao bì!' }, { label: 'Tìm lõi năng lượng & tài liệu Siêu Phàm', sub: '+35 Điện, +1 VL Quỷ Dị, +420 KP', effect: { power: 35, anomalyMat: 1, kp: 420, stamina: -6 }, result: 'Lõi pin quân dụng và ghi chép quý!' }] },
    { id: 'scav_abnormal_cache', category: 'scavenge', minKm: 1100, title: 'Mảnh Vỡ Kho Dị Thường', cn: '异常项目碎片', ruleHint: 'Cơ hội nhặt Kỳ Vật phụ trợ hiếm #15988 / #02929!', text: 'Một chiếc xe nghiên cứu bị bỏ lại chứa đầy hộp dán nhãn “Dị Thường”.', choices: [{ label: 'Lấy #15988 Kính Râm Chống Gió Ưa Sạch Sẽ', sub: 'Nhận #15988, +2 VL Quỷ Dị, +600 KP', effect: { grantOddity: 'sunglasses', anomalyMat: 2, kp: 600 }, result: 'Tự động đánh bật mọi hạt bụi bẩn!' }, { label: 'Lấy #02929 Kẹp Tóc Bướm Người Chết', sub: 'Nhận #02929, +1 VL, +12 Tinh Thần', effect: { grantOddity: 'butterfly', anomalyMat: 1, sanity: 12 }, result: 'Bảo hộ tâm trí giữa màn đêm!' }, { label: 'Vơ vét sạch VL Quỷ Dị & Linh Kiện', sub: '+3 VL Quỷ Dị, +3 LK, +1.100 KP', effect: { anomalyMat: 3, parts: 3, kp: 1100 }, result: 'Một chuyến thu hoạch cực phẩm!' }] },

    // --- HUMAN & CONVOY DRAMA ---
    { id: 'human_night_thief', category: 'convoy', minKm: 30, nightOnly: true, title: 'Kẻ Trộm Vật Tư Nửa Đêm', cn: '深夜盗贼', text: 'Một bóng người rón rén định rạch ba lô lúc 2 giờ sáng!', choices: [{ label: 'Nổ nỏ trừng phạt không nương tay!', sub: '-1 Nỏ Tiễn | +750 KP, +3 Thuốc, +1 LK, +10 Tàn Nhẫn', req: { bolts: 1 }, effect: { bolts: -1, kp: 750, cigarettes: 3, parts: 1, ruthlessness: 10, reputation: 5 }, result: 'Cả khu trại im phăng phắc. 【Hạ sát kẻ địch: +750 KP!】' }, { label: 'Đá văng bắt cống nạp vật tư', sub: '+2 Thuốc, +8 Lương Thực, +8 Uy Tín', effect: { cigarettes: 2, food: 8, reputation: 8 }, result: 'Tên trộm run rẩy móc sạch túi.' }, { label: '[#01257 Radio] Bắt thóp cả đồng bọn sau xe!', sub: 'Cần Radio #01257 | +1.200 KP, +4 Thuốc, +2 LK', req: { oddity: 'radio' }, effect: { kp: 1200, cigarettes: 4, parts: 2, reputation: 12 }, result: 'Radio nghe lén tóm trọn cả ổ trộm!' }] },
    { id: 'human_bandit_ambush', category: 'convoy', minKm: 150, title: 'Nhóm Cướp Chặn Đường Thu Phí', cn: '劫匪路障', text: 'Vài gã cầm gậy sắt chặn ngang hẻm núi: “Đưa 3 bao thuốc hoặc bỏ xe!”', choices: [{ label: 'Tấn công phủ đầu cày KP!', sub: '-2 Nỏ Tiễn | +1.150 KP, +4 Thuốc, +2 LK, +15 Lương Thực', req: { bolts: 2 }, effect: { bolts: -2, hp: -8, kp: 1150, cigarettes: 4, parts: 2, food: 15, ruthlessness: 8 }, result: 'Dọn sạch nhóm cướp trong nửa phút!' }, { label: 'Ném 3 Thuốc Lá rồi chạy thẳng', sub: '-3 Thuốc Lá | An toàn', req: { cigarettes: 3 }, effect: { cigarettes: -3 }, result: 'Giữ nguyên khoảng cách đoàn xe.' }, { label: '[#05172 Bật Lửa] Bật lửa hồng khiến thủ lĩnh đứng hình!', sub: 'Cần Bật Lửa #05172 | +950 KP, +3 Thuốc, +1 LK', req: { oddity: 'lighter' }, effect: { kp: 950, cigarettes: 3, parts: 1, sanity: 6 }, result: 'Bọn cướp nhìn nhau ngơ ngác trước ánh lửa hồng, bạn đạp ga vọt mất!' }, { label: 'Gọi Thiết Sư & Tôn Thiến Thiến nghiền nát!', sub: 'Cần Tôn Thiến Thiến/Thiết Sư >= 30 | +700 KP, +3 Thuốc, +10 Uy Tín', reqAny: { npc: { pinkgirl: 30, tieshi: 30 } }, effect: { kp: 700, cigarettes: 3, reputation: 10 }, result: 'Cả bọn quỳ rạp van xin!' }, { label: 'Nhấn ga lách mạnh qua khe đá liều mạng vượt chốt', sub: '-14 HP, +8 Tụt Lại | +320 KP', effect: { hp: -14, gap: 8, kp: 320 }, result: 'Ống sắt quẹt rách mạn xe nhưng bạn thoát khỏi hẻm núi!' }] },
    { id: 'human_broken_car', category: 'convoy', minKm: 90, title: 'Xe Trong Đoàn Bị Hỏng', cn: '机械师显身手', text: 'Chiếc SUV chở vật tư chết máy bốc khói: “Trần Dã, xem giúp đi!”', choices: [{ label: 'Giả vờ mày mò rồi dùng Hệ Thống khắc phục', sub: '-8 Thể Lực | +20 Uy Tín, +4 Thuốc, +10 Lương Thực, +10 Chử Triệt', effect: { stamina: -8, reputation: 20, cigarettes: 4, food: 10, npc: { chuche: 10 } }, result: 'Mọi người càng tin bạn là Thợ Cơ Khí thực thụ!' }, { label: 'Lấy cớ hết phụ tùng, chỉ nhận đổi Linh Kiện', sub: '+2 LK, +2 Thuốc, +5 Uy Tín', effect: { parts: 2, cigarettes: 2, reputation: 5 }, result: 'Hốt gọn phụ tùng hiếm!' }] },
    { id: 'human_chuche_ration', category: 'convoy', minKm: 130, title: 'Phân Chia Vật Tư Đoàn Xe', cn: '分配物资', text: 'Chử Triệt mở khoang hậu SUV chia chiến lợi phẩm hôm qua.', choices: [{ label: 'Đòi đúng phần của Thợ Cơ Khí!', sub: '+14 Lương Thực, +12 Nước, +3 Thuốc, +1 LK', effect: { food: 14, water: 12, cigarettes: 3, parts: 1 }, result: 'Chử Triệt gật đầu nể trọng.' }, { label: 'Nhường bớt đồ ăn đổi Uy Tín & Thuốc Lá', sub: '+18 Uy Tín, +5 Thuốc, +10 Chử Triệt', effect: { reputation: 18, cigarettes: 5, npc: { chuche: 10 } }, result: 'Thu về cả thuốc lá giấu kỹ.' }] },
    { id: 'human_straggler_plea', category: 'convoy', minKm: 60, title: 'Người Sống Sót Xin Đi Nhờ', cn: '掉队求救', text: 'Một người đàn ông xe gãy trục nằm cạnh lề đường vẫy tay thảm thiết.', choices: [{ label: 'Kéo lên thùng xe đổi vật tư', sub: '-12 Thể Lực | +3 Thuốc, +1 LK, +15 Uy Tín, +6 Tụt Lại', effect: { stamina: -12, cigarettes: 3, parts: 1, reputation: 15, gap: 6 }, result: 'Ông ta trao toàn bộ đồ nghề để cảm tạ.' }, { label: 'Tàn nhẫn lướt qua — Không tụt lại!', sub: '+8 Tàn Nhẫn, +5 Tinh Thần', effect: { ruthlessness: 8, sanity: 5 }, result: 'Bạn không quay đầu lại.' }] },
    { id: 'human_rival_convoy', category: 'convoy', minKm: 420, title: 'Gặp Gỡ Đoàn Xe Di Cư Khác', cn: '遭遇其他车队', text: 'Đèn pha của một đoàn xe lạ rọi sáng bên sườn đồi.', choices: [{ label: 'Đổi 3 Thuốc Lá lấy 2 VL Quỷ Dị hiếm', sub: '-3 Thuốc Lá | +2 VL, +1 LK', req: { cigarettes: 3 }, effect: { cigarettes: -3, anomalyMat: 2, parts: 1 }, result: 'Giao dịch chớp nhoáng!' }, { label: 'Thám thính tình báo tuyến đường', sub: '+15 Tinh Thần, +450 KP, +10 Uy Tín', effect: { sanity: 15, kp: 450, reputation: 10 }, result: 'Nắm rõ ổ quỷ dị phía trước.' }, { label: 'Đánh úp nếu dám liều!', sub: '-3 Nỏ Tiễn | +1.600 KP, +6 Thuốc, +2 LK, -12 HP', req: { bolts: 3 }, effect: { bolts: -3, hp: -12, kp: 1600, cigarettes: 6, parts: 2, ruthlessness: 12 }, result: 'Thu hoạch đậm rồi rút vào màn đêm!' }] },
    { id: 'human_pinkgirl_trade', category: 'convoy', minKm: 520, title: 'Giao Dịch Cùng Thiếu Nữ Tóc Hồng', cn: '粉毛少女', text: 'Cô gái tóc hồng ném bọc vải nhỏ lên ghế phụ: “Hàng hợp với kiểu người lạnh lùng như anh.”', choices: [{ label: 'Mua bằng 2 Thuốc Lá & 10 Lương Thực', sub: '-2 Thuốc, -10 Lương Thực | +1 VL, +650 KP, +15 Tóc Hồng', req: { cigarettes: 2, food: 10 }, effect: { cigarettes: -2, food: -10, anomalyMat: 1, kp: 650, npc: { pinkgirl: 15 } }, result: 'Mảnh xương quỷ dị còn ấm nóng — quá hời!' }, { label: 'Mời cô ấy 1 điếu thuốc giao hảo', sub: '-1 Thuốc | +12 Tóc Hồng, +10 Tinh Thần', req: { cigarettes: 1 }, effect: { cigarettes: -1, sanity: 10, npc: { pinkgirl: 12 } }, result: 'Cô ấy bật cười rít một hơi khói dài.' }, { label: 'Cười gượng lắc đầu hẹn dịp sau', sub: '+4 Tinh Thần, +3 Tóc Hồng', effect: { sanity: 4, npc: { pinkgirl: 3 } }, result: 'Cô ấy nhún vai cất bọc vải lại.' }] },
    { id: 'human_qiangzi_scheme', category: 'convoy', minKm: 210, title: 'Trò Đểu Của Cường Tử & Giai Giai', cn: '心机挑拨', text: 'Giai Giai bóng gió trước cả đoàn rằng bạn “giấu thuốc men không chia”.', choices: [{ label: 'Chĩa thẳng nỏ tay khiến cả hai im bặt!', sub: '+12 Tàn Nhẫn, +12 Uy Tín, +380 KP', effect: { ruthlessness: 12, reputation: 12, kp: 380, npc: { qiangzi: -20 } }, result: 'Không một kẻ nào dám hó hé!' }, { label: 'Vạch trần chúng trộm nước sáng nay', sub: '+20 Uy Tín, +2 Thuốc, +10 Tinh Thần', effect: { reputation: 20, cigarettes: 2, sanity: 10, npc: { qiangzi: -25 } }, result: 'Cả đoàn đồng loạt quay lưng mắng chửi!' }, { label: '[#01257 Radio] Phát lại đoạn ghi âm âm mưu của chúng!', sub: 'Cần Radio #01257 | +30 Uy Tín, +4 Thuốc, +700 KP', req: { oddity: 'radio' }, effect: { reputation: 30, cigarettes: 4, kp: 700, npc: { qiangzi: -40 } }, result: 'Bằng chứng không thể chối cãi! Cả đoàn khinh bỉ ra mặt!' }] },
    { id: 'convoy_silent_council_loan', category: 'convoy', minKm: 2000, title: 'Khoản Vay Của Nghị Hội Trầm Mặc', cn: '第1728章 · 沉默议会的贷款', ruleHint: 'Gã trưởng lão lòe loẹt thích cho vay giá cắt cổ...', text: 'Một trưởng lão **Nghị Hội Trầm Mặc** mỉm cười chặn xe: “Khách quý muốn mượn vốn lên Danh Sách Cao không?”', choices: [{ label: 'Đổi sòng phẳng: 4 Thuốc Lá → 4.500 KP!', sub: '-4 Thuốc Lá | +4.500 KP, +1 VL Quỷ Dị', req: { cigarettes: 4 }, effect: { cigarettes: -4, kp: 4500, anomalyMat: 1 }, result: 'Giao dịch gọn lẹ — không dính nợ miệng sói!' }, { label: '[#01257 Radio] Nghe thấu bẫy khế ước — ép giá gấp đôi!', sub: 'Cần Radio #01257 | +7.500 KP, +2 VL Quỷ Dị', req: { oddity: 'radio' }, effect: { kp: 7500, anomalyMat: 2, sanity: 10 }, result: 'Lão trưởng lão tái mặt vội bỏ tiền bịt miệng rồi lủi mất!' }, { label: 'Cười khẩy từ chối: Ta có Hệ Thống riêng rồi!', sub: '+12 Tinh Thần, +1.500 KP', effect: { sanity: 12, kp: 1500 }, result: 'Trưởng lão nhún vai rút vào bóng tối.' }] },
    // === 15 NEW CANONICAL NOVEL RANDOM EVENTS ===
    { id: 'anom_skin_peeler', category: 'anomaly', minKm: 160, nightOnly: true, title: 'Quỷ Lột Da Ven Đường', cn: '第215章 · 剥皮鬼', ruleHint: 'Đừng chạm vào chiếc áo khoác còn ấm nằm giữa đường!', text: 'Một bóng người gầy gò ngồi xổm khâu vá tấm da dưới ánh trăng, ngẩng đầu cười: “Da anh… đẹp thật đấy…”', choices: [{ label: 'Đạp ga phóng thẳng qua màn sương!', sub: '-6 Tinh Thần | +380 KP', effect: { sanity: -6, kp: 380, gap: -6 }, result: 'Bánh xe xé gió lao vút!' }, { label: 'Rút nỏ / đao phản sát', sub: '-2 Nỏ Tiễn | +980 KP, +1 VL Quỷ Dị, -8 HP', req: { bolts: 2 }, effect: { bolts: -2, kp: 980, anomalyMat: 1, hp: -8 }, result: 'Tấm da rơi xuống bốc khói đen!' }, { label: '[Phật Đà / Thiên Sư / Bái Thần] Trấn áp trực diện!', sub: 'Cần Phật Đà, Thiên Sư hoặc Bái Thần | +1.450 KP, +2 VL Quỷ Dị, +10 Tinh Thần', reqAny: { pathway: ['monk', 'tianshi', 'worshipper'] }, effect: { kp: 1450, anomalyMat: 2, sanity: 10 }, result: 'Chánh khí bộc phát khiến Quỷ Lột Da hóa tro ngay tức khắc!' }] },
    { id: 'anom_cold_joke_king', category: 'anomaly', minKm: 460, title: 'Vua Truyện Cười Nhạt', cn: '第468章 · 冷笑话大王', ruleHint: 'Cười cũng chết, không cười nó càng bực!', text: 'Một gã đeo mặt nạ hề ghé sát cửa xe: “Anh biết vì sao bóng tối không bao giờ lạc đường không? Vì…”', choices: [{ label: 'Mặt lạnh như tiền đóng kính lái thẳng', sub: '+650 KP, +8 Tinh Thần', effect: { kp: 650, sanity: 8 }, result: 'Hắn hụt hẫng lùi lại vào bụi cây.' }, { label: 'Kể ngược lại một câu còn nhạt hơn nữa!', sub: '-1 Thuốc Lá | +1.250 KP, +1 VL Quỷ Dị, +12 Tinh Thần', req: { cigarettes: 1 }, effect: { cigarettes: -1, kp: 1250, anomalyMat: 1, sanity: 12 }, result: 'Gã quỷ đứng hình 5 giây rồi tự vỡ vụn!' }] },
    { id: 'anom_paper_receptionist', category: 'anomaly', minKm: 620, title: 'Lễ Tân Người Giấy', cn: '第612章 · 纸人前台', ruleHint: 'Mực đỏ ở quầy lễ tân là máu — tuyệt đối đừng ký tên thật!', text: 'Khách sạn ven lộ vẫn sáng đèn vàng ấm áp. Cô **Lễ Tân Người Giấy** má hồng rực mỉm cười: “Quý khách… xin ghi tên thật để nhận phòng nhé.”', choices: [{ label: 'Viết tên giả “Cường Tử” rồi vơ nước đóng chai chuồn!', sub: '+1.100 KP, +12 Nước, +12 Lương Thực', effect: { kp: 1100, water: 12, food: 12 }, result: 'Lát sau nghe tiếng hét thất thanh từ sau quầy!' }, { label: 'Châm lửa đốt phăng quầy giấy', sub: '-2 Thuốc Lá | +1.650 KP, +2 VL Quỷ Dị, -6 HP', req: { cigarettes: 2 }, effect: { cigarettes: -2, kp: 1650, anomalyMat: 2, hp: -6 }, result: 'Lễ tân bốc cháy để lộ kho đồ phía sau!' }] },
    { id: 'anom_multi_head_ghost', category: 'anomaly', minKm: 780, nightOnly: true, title: 'Đa Đầu Quỷ Rình Đêm', cn: '第645章 · 多头诡', ruleHint: 'Năm cái đầu trên một thân xác — chém lệch một cái là bốn cái còn lại cắn ngược!', text: 'Giữa rặng cây khô, một thân hình khổng lồ mang **chín cái đầu người** đồng thanh nhìn về phía xe bạn!', choices: [{ label: 'Thả khói lách xa giảm rủi ro', sub: '-2 Thuốc Lá | +900 KP, +8 Tinh Thần', req: { cigarettes: 2 }, effect: { cigarettes: -2, kp: 900, sanity: 8 }, result: 'Chín cặp mắt quay mòng mòng không tìm thấy mùi.' }, { label: 'Tập trung công kích cái đầu ở giữa!', sub: '+2.300 KP, +2 VL Quỷ Dị, -12 HP', effect: { kp: 2300, anomalyMat: 2, hp: -12, sanity: -6 }, result: 'Cả thân xác đổ sụp ầm ầm xuống mặt đường!' }] },
    { id: 'anom_headless_prisoner', category: 'anomaly', minKm: 1150, title: 'Tù Nhân Không Đầu', cn: '第899章 · 无头囚徒', ruleHint: 'Hắn đang tìm cái đầu của mình — đừng nói dối là bạn thấy!', text: 'Xiềng xích sắt kéo lê rợn người. **Tù Nhân Không Đầu** cúi xuống ngang kính xe, cổ trống không phát ra tiếng thở khò khè.', choices: [{ label: 'Im lặng đạp lút ga chạy mất', sub: '+1.600 KP, -8 Tinh Thần, -8 Tụt Lại', effect: { kp: 1600, sanity: -8, gap: -8 }, result: 'Hắn chần chừ rồi biến mất sau lớp bụi đỏ.' }, { label: 'Phản kích chém đứt xiềng xích!', sub: '+3.100 KP, +3 VL Quỷ Dị, -10 HP', effect: { kp: 3100, anomalyMat: 3, hp: -10 }, result: 'Sắt đen rơi lả tả đầy mặt đường!' }] },
    { id: 'anom_dont_look_up', category: 'anomaly', minKm: 1320, nightOnly: true, title: 'Cấm Ngẩng Đầu & Cấm Phát Tiếng', cn: '第982章 · 不能抬头不能发声', ruleHint: 'Hai luật sắt: cúi đầu xuống taplo và tắt hết radio trong 30 giây!', text: 'Một áp lực khủng khiếp đè sụp nóc xe! Trên không trung vang lên tiếng bước chân cực nặng — **không được ngẩng đầu, không được phát tiếng động!**', choices: [{ label: 'Cúi gầm mặt, tắt máy nín thở chờ qua', sub: '+2.000 KP, +12 Tinh Thần, +6 Tụt Lại', effect: { kp: 2000, sanity: 12, gap: 6 }, result: 'Bước chân nặng nề đi lướt ngay trên mái xe rồi tan biến.' }, { label: 'Liều mạng ngẩng lên nhòm trộm quy luật', sub: '-18 Tinh Thần | +3.600 KP, +3 VL Quỷ Dị', effect: { sanity: -18, kp: 3600, anomalyMat: 3 }, result: 'Khoảnh khắc tim ngừng đập đổi lấy mảnh tri thức đắt giá!' }] },
    { id: 'anom_rope_bridge_abyss', category: 'anomaly', minKm: 1500, title: 'Cầu Dây Trên Vực Thẳm', cn: '第1119章 · 绳桥', ruleHint: 'Bước càng vội dây càng rung — người dẫn đường vững tâm sẽ qua dễ dàng.', text: 'Quốc lộ đứt gãy hoàn toàn, trước mặt chỉ còn một **cầu dây** chênh vênh giăng giữa sương đặc không thấy đáy!', choices: [{ label: 'Siết chặt tay lái lướt qua từng nhịp cẩn thận', sub: '+2.200 KP, +10 Tinh Thần, +5 Tụt Lại', effect: { kp: 2200, sanity: 10, gap: 5 }, result: 'Bánh xe bám chặt mép cầu vượt qua an toàn!' }, { label: '[Lĩnh Lộ Giả / Du Tiên / Vận Động Viên] Vượt nhanh như gió!', sub: 'Cần Lĩnh Lộ Giả, Du Tiên hoặc Vận Động Viên | +3.400 KP, +2 VL Quỷ Dị, -12 Tụt Lại', reqAny: { pathway: ['guide', 'youxian', 'athlete'] }, effect: { kp: 3400, anomalyMat: 2, gap: -12, sanity: 12 }, result: 'Đoàn xe phía sau phải trợn mắt nhìn bạn phóng qua nhẹ tênh!' }] },
    { id: 'anom_insect_plague', category: 'anomaly', minKm: 2100, title: 'Trùng Tai Ngập Trời', cn: '第1604章 · 虫灾', ruleHint: 'Đừng hạ cửa kính! Mưa côn trùng đen kịt đang nuốt sống mọi sinh vật lộ thiên.', text: 'Bầu trời tối sầm không phải vì mây — mà là hàng triệu con **quỷ trùng** đen bóng đổ xuống như thác!', choices: [{ label: 'Đốt lửa khói & chạy tối đa xuyên qua bầy trùng', sub: '-3 Thuốc Lá | +5.800 KP, +3 VL Quỷ Dị, -8 HP', req: { cigarettes: 3 }, effect: { cigarettes: -3, kp: 5800, anomalyMat: 3, hp: -8 }, result: 'Lớp xác trùng cháy khét bám kín cản trước!' }, { label: '[Dưỡng Trùng Nhân / Nguyên Tố] Phản phệ cả biển trùng!', sub: 'Cần Dưỡng Trùng Nhân hoặc Nguyên Tố | +9.200 KP, +5 VL Quỷ Dị, +10 Tinh Thần', reqAny: { pathway: ['insect_keeper', 'elemental'] }, effect: { kp: 9200, anomalyMat: 5, sanity: 10 }, result: 'Quỷ trùng quay đầu phục tùng — thu hoạch một mẻ khủng!' }, { label: 'Đóng kín cửa kính, cắn răng chạy xuyên mưa trùng', sub: '-14 HP, -12 Tinh Thần, +8 Tụt Lại | +2.600 KP', effect: { hp: -14, sanity: -12, gap: 8, kp: 2600 }, result: 'Tiếng càng trùng cào kính ken két suốt mấy km!' }] },
    { id: 'scav_botanist_notes', category: 'scavenge', minKm: 500, title: 'Sổ Tay Thực Vật Gia', cn: '第589章 · 植物家的手记', ruleHint: 'Trang cuối có công thức trồng cây chịu ô nhiễm sương mù.', text: 'Trong căn nhà kính vỡ nát, bạn nhặt được cuốn **Sổ Tay Thực Vật Gia** bám đầy bụi và mấy túi hạt giống còn xanh.', choices: [{ label: 'Thu hạt giống & đồ ăn khô', sub: '+20 Lương Thực, +14 Nước, +550 KP', effect: { food: 20, water: 14, kp: 550, stamina: -6 }, result: 'Nguồn lương thực sạch quý hơn vàng!' }, { label: '[Thực Vật Gia] Đọc thấu bí pháp Tiểu Thần Nông!', sub: 'Cần Thực Vật Gia | +30 Lương Thực, +24 Nước, +1.500 KP, +1 VL Quỷ Dị', req: { pathway: 'botanist' }, effect: { food: 30, water: 24, kp: 1500, anomalyMat: 1, sanity: 15 }, result: 'Mầm xanh bật nở ngay trên thùng xe!' }] },
    { id: 'scav_underground_bunker', category: 'scavenge', minKm: 960, title: 'Hầm Trú Ẩn Ngầm Bỏ Hoang', cn: '第959章 · 地下避难所', text: 'Một cánh cửa thép nặng trịch hé mở bên sườn đồi, bên trong vẫn còn điện dự phòng nhấp nháy.', choices: [{ label: 'Hốt sạch pin, linh kiện & thuốc men', sub: '+40 Điện, +3 LK, +2 Thuốc Men, +1.200 KP', effect: { power: 40, parts: 3, meds: 2, kp: 1200, stamina: -8 }, result: 'Kho dự trữ ngon nhất từ đầu chuyến!' }, { label: 'Lục phòng thí nghiệm tìm VL Quỷ Dị', sub: '+3 VL Quỷ Dị, +1.500 KP, -8 Tinh Thần', effect: { anomalyMat: 3, kp: 1500, sanity: -8 }, result: 'Mấy ống tinh chất dị thường còn nguyên tem!' }] },
    { id: 'scav_broken_vending', category: 'scavenge', minKm: 1450, title: 'Máy Bán Hàng Hỏng Ven Đường', cn: '第1409章 · 坏掉的自动售货机', text: 'Chiếc máy rỉ sét lăn lóc bên lề đường, màn hình giật liên hồi: *“LỖI… MIỄN PHÍ…”*', choices: [{ label: 'Thọc tay lấy nhanh đồ hộp & thuốc lá', sub: '+18 Lương Thực, +16 Nước, +6 Thuốc Lá, +1.600 KP', effect: { food: 18, water: 16, cigarettes: 6, kp: 1600 }, result: 'Máy hỏng đôi khi lại là phúc tinh!' }, { label: 'Tháo bo mạch kiếm Linh Kiện & VL Quỷ Dị', sub: '+3 LK, +2 VL Quỷ Dị, +2.000 KP', effect: { parts: 3, anomalyMat: 2, kp: 2000 }, result: 'Bên trong có cả lõi dị thường nhỏ!' }] },
    { id: 'convoy_pickup_naughty', category: 'convoy', minKm: 840, title: 'Quái Vật Bán Tải Học Hư Rồi!', cn: '第543章 · 怪物皮卡学坏了', text: 'Chiếc xe của bạn tự dưng... thò xúc tu húc nhẹ vào mông xe phía trước chỉ để xin một điếu thuốc lá!', choices: [{ label: 'Cười mắng nó rồi ném cho 1 điếu thuốc', sub: '-1 Thuốc Lá | +1.200 KP, +15 Tinh Thần, -8 Tụt Lại', req: { cigarettes: 1 }, effect: { cigarettes: -1, kp: 1200, sanity: 15, gap: -8 }, result: 'Nó rung đèn pha mừng rỡ rồi phóng như tên bắn!' }, { label: 'Giả vờ làm mặt ngầu xin lỗi cả đoàn', sub: '+15 Uy Tín, +700 KP, +10 Chử Triệt', effect: { reputation: 15, kp: 700, npc: { chuche: 10 } }, result: 'Chử Triệt nhìn con xe mà khóe miệng giật giật.' }] },
    { id: 'convoy_chuche_dog', category: 'convoy', minKm: 720, title: 'Chử Đội, Anh Đúng Là Cáo Già!', cn: '第570章 · 褚队你真狗啊', text: 'Chử Triệt cười hiền rủ bạn đi “kiểm tra tuyến phụ”, nhìn ánh mắt đó là biết chắc đang tính úp sọt đoàn khác!', choices: [{ label: 'Bắt tay cáo già cùng chia chiến lợi phẩm!', sub: '+1.600 KP, +5 Thuốc Lá, +2 LK, +18 Chử Triệt', effect: { kp: 1600, cigarettes: 5, parts: 2, npc: { chuche: 18 }, ruthlessness: 6 }, result: 'Hai con cáo cười ha hả giữa đường cao tốc!' }, { label: 'Từ chối khéo, ở lại canh đoàn lấy Uy Tín', sub: '+20 Uy Tín, +14 Lương Thực, +10 Tinh Thần', effect: { reputation: 20, food: 14, sanity: 10 }, result: 'Dân trong đoàn càng tin tưởng bạn.' }] },
    { id: 'convoy_goddess_cult', category: 'convoy', minKm: 1020, title: 'Hội Thần Nữ Cộng Sinh Cống Nạp', cn: '第784章 · 神女共生会', text: 'Mấy tín đồ **Hội Thần Nữ Cộng Sinh** run rẩy dâng lên túi vật tư vì nghe đồn bạn chính là đại BOSS đứng sau màn!', choices: [{ label: 'Mặt dày nhận trọn cống nạp không chớp mắt!', sub: '+2.400 KP, +6 Thuốc Lá, +2 VL Quỷ Dị, +10 Tàn Nhẫn', effect: { kp: 2400, cigarettes: 6, anomalyMat: 2, ruthlessness: 10 }, result: 'Cứ để Hoàng Giác lo phần tuyên truyền, mình nhận đồ là được!' }, { label: 'Vạch trần cho Chử Triệt giữ trật tự đoàn', sub: '+25 Uy Tín, +15 Chử Triệt, +1.500 KP', effect: { reputation: 25, npc: { chuche: 15 }, kp: 1500 }, result: 'Tránh rắc rối về sau.' }] },
    { id: 'convoy_youxian_dantai', category: 'convoy', minKm: 1380, title: 'Đạm Đài Biệt Rủ Đi Cà Khịa Quỷ Dị', cn: '第1674章 · 游仙澹台别', text: 'Gã **Du Tiên** Đạm Đài Biệt cầm bầu rượu cười hề hề: “Này người anh em, phía trước có ổ quỷ dị ngon lắm, vào chọc một phát không?”', choices: [{ label: 'Đi luôn! Cùng gã điên vơ vét sạch kho!', sub: '+4.500 KP, +3 VL Quỷ Dị, +8 Thuốc Lá, -10 HP', effect: { kp: 4500, anomalyMat: 3, cigarettes: 8, hp: -10 }, result: 'Đám quỷ dị phía sau gào khóc: “Hai tên chó này bắt nạt quá đáng!”' }, { label: '[Du Tiên] Uống chung bầu rượu lĩnh ngộ tiêu dao!', sub: 'Cần Du Tiên | +6.500 KP, +4 VL Quỷ Dị, +25 Tinh Thần', req: { pathway: 'youxian' }, effect: { kp: 6500, anomalyMat: 4, sanity: 25, gap: -12 }, result: 'Tâm vô quải ngại, niệm đầu thông đạt — lên đời giữa tiếng cười!' }] },
    // === 24 MORE MAJOR & MINOR CANONICAL NOVEL RANDOM EVENTS ===
    { id: 'anom_lonely_shadow', category: 'anomaly', minKm: 25, nightOnly: true, title: 'Cái Bóng Cô Độc Theo Sau Xe', cn: '第36章 · 孤独的影子', ruleHint: 'Đừng nhìn xuống chân xem có mấy cái bóng!', text: 'Dưới ánh đèn vàng nhợt nhạt, chiếc bóng cạnh bánh xe bỗng tự vẫy tay chào bạn dù bạn đứng bất động.', choices: [{ label: 'Tăng tốc cắt đứt ánh đèn', sub: '+260 KP, -5 Tinh Thần, -6 Tụt Lại', effect: { kp: 260, sanity: -5, gap: -6 }, result: 'Rời khỏi vùng đèn đường an toàn.' }, { label: 'Chiếu thẳng đèn pha ngược lại xua tan', sub: '-8 Điện | +520 KP, +8 Tinh Thần', req: { power: 8 }, effect: { power: -8, kp: 520, sanity: 8 }, result: 'Cái bóng co rúm rồi tan biến!' }] },
    { id: 'anom_seductive_woman', category: 'anomaly', minKm: 210, nightOnly: true, title: 'Mỹ Nhân Vẫy Xe Giữa Đêm', cn: '第118章 · 诱惑女人是诡异', ruleHint: 'Giữa tận thế mà mặc váy sạch tinh tươm đứng một mình? Chạy ngay!', text: 'Một người phụ nữ đẹp đến siêu thực đứng giữa đường vẫy tay dịu dàng: *“Anh ơi, cho em đi nhờ một đoạn…”*', choices: [{ label: 'Cười lạnh đạp ga lao thẳng qua!', sub: '+750 KP, +10 Tàn Nhẫn, -6 Tụt Lại', effect: { kp: 750, ruthlessness: 10, gap: -6 }, result: 'Sau kính chiếu hậu, nụ cười của cô ta rách tận mang tai!' }, { label: 'Dùng nỏ bắn cảnh cáo thu hoạch KP', sub: '-2 Nỏ Tiễn | +1.100 KP, +1 VL Quỷ Dị', req: { bolts: 2 }, effect: { bolts: -2, kp: 1100, anomalyMat: 1 }, result: 'Bóng người vỡ tung thành đống lụa mục!' }] },
    { id: 'anom_eye_head_man', category: 'anomaly', minKm: 520, title: 'Gã Đàn Ông Mang Cái Đầu Đầy Mắt', cn: '第462章 · 长着眼睛脑袋的男人', ruleHint: 'Mỗi con mắt mở ra đều đo lường nỗi sợ của bạn.', text: 'Một gã mặc vest đứng yên bên trạm xe buýt — thay vì mũi miệng, đầu hắn mọc chi chít **con ngươi đỏ**!', choices: [{ label: 'Cụp mắt không đối diện trực tiếp', sub: '+950 KP, -6 Tinh Thần', effect: { kp: 950, sanity: -6 }, result: 'Không chạm ánh mắt nên thoát khỏi ô nhiễm!' }, { label: '[#15988 Kính Râm] Đeo kính cười nhạt nhìn ngược lại!', sub: 'Cần Kính Râm #15988 | +1.900 KP, +1 VL Quỷ Dị, +15 Tinh Thần', req: { oddity: 'sunglasses' }, effect: { kp: 1900, anomalyMat: 1, sanity: 15 }, result: 'Mắt hắn cay xè nhắm nghiền!' }] },
    { id: 'anom_twin_ghosts', category: 'anomaly', minKm: 880, nightOnly: true, title: 'Song Sinh Quỷ Chặn Đường', cn: '第917章 · 江二VS双生诡', ruleHint: 'Phải hạ cả hai cùng một lúc — sót một con là hồi sinh!', text: 'Hai bóng trẻ song sinh nắm tay nhau cười khanh khách trước đầu xe.', choices: [{ label: 'Phóng xe tách đôi đội hình rồi chém gọn!', sub: '+2.400 KP, +2 VL Quỷ Dị, -10 HP', effect: { kp: 2400, anomalyMat: 2, hp: -10 }, result: 'Cả hai tan biến trong một tiếng nổ ngắn!' }, { label: 'Ném 2 Thuốc Lá làm mồi đánh lạc hướng', sub: '-2 Thuốc Lá | +1.100 KP, +8 Tinh Thần', req: { cigarettes: 2 }, effect: { cigarettes: -2, kp: 1100, sanity: 8 }, result: 'Lách nhanh qua bên lề!' }] },
    { id: 'anom_mist_dragon', category: 'anomaly', minKm: 1050, title: 'Mê Vụ Thành Long', cn: '第942章 · 迷雾成龙', ruleHint: 'Cơn lốc sương mù mang hình rồng khổng lồ càn quét cả mặt lộ!', text: 'Những dải sương dày đặc cuộn lại trên trời thành một con **Mê Vụ Cự Long** gầm vang rung kính!', choices: [{ label: 'Nép sát vách đá chờ rồng sương quét qua', sub: '+1.800 KP, +6 Tụt Lại, +8 Tinh Thần', effect: { kp: 1800, gap: 6, sanity: 8 }, result: 'Cơn bão lắng xuống an toàn.' }, { label: 'Lao thẳng vào vùng mắt bão nhặt tinh hoa', sub: '+3.500 KP, +3 VL Quỷ Dị, -14 HP', effect: { kp: 3500, anomalyMat: 3, hp: -14 }, result: 'Kẻ liều mạng luôn được đền đáp!' }] },
    { id: 'anom_window_knock', category: 'anomaly', minKm: 1180, nightOnly: true, title: 'Cửa Kính Xe Bị Gõ Lúc Nửa Đêm', cn: '第1036章 · 车窗被敲响', ruleHint: 'Cốc… cốc… cốc… Tuyệt đối đừng quay đầu lại nhìn!', text: 'Đang chạy êm trên đường tối, kính cửa sổ bên ghế phụ bỗng vang lên ba tiếng gõ cực rõ: **“Cốc… cốc… cốc…”**', choices: [{ label: 'Nhìn thẳng phía trước, siết chặt vô lăng!', sub: '+1.800 KP, +12 Tinh Thần', effect: { kp: 1800, sanity: 12 }, result: 'Năm phút sau tiếng gõ tự tắt.' }, { label: 'Bật đèn chiếu hông ép thứ đó rút tay', sub: '-10 Điện | +2.600 KP, +2 VL Quỷ Dị', req: { power: 10 }, effect: { power: -10, kp: 2600, anomalyMat: 2 }, result: 'Một vết tay ướt lạnh còn in mờ trên kính!' }] },
    { id: 'anom_snake_lice', category: 'anomaly', minKm: 1240, title: 'Rận Rắn Ký Sinh Ven Đầm', cn: '第1125章 · 蛇虱', ruleHint: 'Loài ký sinh cực độc bám vào gầm xe và ba lô ẩm ướt.', text: 'Dưới khe bánh xe phát ra tiếng lạo xạo — cả bầy **Rận Rắn** trắng bệch đang tìm khe hở chui vào khoang lái!', choices: [{ label: 'Dùng Thuốc Lá & lửa quét sạch gầm xe', sub: '-2 Thuốc Lá | +2.200 KP, +2 VL Quỷ Dị', req: { cigarettes: 2 }, effect: { cigarettes: -2, kp: 2200, anomalyMat: 2 }, result: 'Mùi khét lẹt nhưng sạch bóng!' }, { label: '[Y Sư / Dược Tề / Thú Nhân] Hóa giải & chiết xuất độc tố!', sub: 'Cần Y Sư, Dược Tề Sư hoặc Thú Nhân | +3.600 KP, +2 Thuốc Men, +2 VL', reqAny: { pathway: ['physician', 'pharmacist', 'beastman'] }, effect: { kp: 3600, meds: 2, anomalyMat: 2, sanity: 10 }, result: 'Biến họa thành phúc cực gọn!' }, { label: 'Lắc mạnh vô lăng cho rụng bớt rồi tăng tốc', sub: '-12 HP, -10 Tinh Thần | +950 KP', effect: { hp: -12, sanity: -10, kp: 950 }, result: 'Vài vết cắn rát buốt nhưng xe đã vọt khỏi đầm lầy!' }] },
    { id: 'anom_rain_old_woman', category: 'anomaly', minKm: 1360, nightOnly: true, title: 'Bà Lão Trong Đêm Mưa', cn: '第1149章 · 雨夜老太婆', ruleHint: 'Cầm ô đen giữa mưa lớn nhưng người bà ta không ướt một giọt!', text: 'Mưa xối xả đập rào rào lên nóc xe. Một **bà lão** cầm ô đen đứng ngay giữa tim đường mỉm cười.', choices: [{ label: 'Đánh lái vòng qua bụi cỏ tránh xa', sub: '+1.900 KP, +5 Tụt Lại', effect: { kp: 1900, gap: 5 }, result: 'Chiếc ô đen xoay tròn nhìn theo xe.' }, { label: 'Dùng hỏa khí xua tan mưa độc', sub: '-2 Nỏ Tiễn | +3.200 KP, +3 VL Quỷ Dị, -8 Tinh Thần', req: { bolts: 2 }, effect: { bolts: -2, kp: 3200, anomalyMat: 3, sanity: -8 }, result: 'Cơn mưa quỷ dị tan ra trong tích tắc!' }] },
    { id: 'anom_mummy_king', category: 'anomaly', minKm: 1560, title: 'Can Thi Quân Vương Trỗi Dậy', cn: '第1157章 · 干尸君王', ruleHint: 'Xác khô đội vương miện sắt — sức mạnh áp đảo cả khu phố cổ!', text: 'Nắp quan tài đá bật tung! Một **Can Thi Quân Vương** bước ra làm không khí xung quanh khô rát tức thì.', choices: [{ label: 'Hợp lực phá hủy vương miện sắt!', sub: '+4.800 KP, +4 VL Quỷ Dị, -12 HP', effect: { kp: 4800, anomalyMat: 4, hp: -12 }, result: 'Xác khô hóa bụi giữa ánh gió!' }, { label: '[Dưỡng Thi / Kiếm Tiên / Đao Thần] Trảm gục trong ba chiêu!', sub: 'Cần Dưỡng Thi Nhân, Kiếm Tiên hoặc Đao Thần | +7.200 KP, +5 VL, +15 Tinh Thần', reqAny: { pathway: ['corpse_keeper', 'sword_immortal', 'blade_god'] }, effect: { kp: 7200, anomalyMat: 5, sanity: 15 }, result: 'Một nhát chém dứt điểm — uy danh vang khắp đoàn!' }] },
    { id: 'anom_life_lamp', category: 'anomaly', minKm: 1740, nightOnly: true, title: 'Ngọn Đèn Tục Mệnh Giữa Hẻm Núi', cn: '第1232章 · 续命神灯', ruleHint: 'Ngọn đèn xanh có thể kéo dài sinh mệnh… nếu bạn dám trả cái giá tương ứng.', text: 'Một chiếc **Đèn Tục Mệnh** cháy xanh lơ lửng ngay giữa làn sương. Không ai giữ, không hề tắt trước gió lớn.', choices: [{ label: 'Đổi 15 Tinh Thần hồi phục tối đa Sinh Lực!', sub: '-15 Tinh Thần | +40 HP, +2.800 KP, +2 VL Quỷ Dị', effect: { sanity: -15, hp: 40, kp: 2800, anomalyMat: 2 }, result: 'Cơ thể ấm rực như sống lại lần nữa!' }, { label: 'Thắp ké một điếu thuốc rồi đi thẳng', sub: '+20 Tinh Thần, +2.200 KP', effect: { sanity: 20, kp: 2200 }, result: 'Đầu óc sáng suốt lạ thường!' }] },
    { id: 'scav_poor_village', category: 'scavenge', minKm: 190, title: 'Ngôi Làng Cái Gì Cũng Thiếu', cn: '第205章 · 什么都缺的村子', text: 'Người dân trong làng nhỏ mặt hốc hác, xin đổi chút phụ tùng cũ lấy đồ ăn qua ngày.', choices: [{ label: 'Đổi 6 Lương Thực lấy Linh Kiện & KP', sub: '-6 Lương Thực | +2 LK, +4 Thuốc Lá, +420 KP, +15 Uy Tín', req: { food: 6 }, effect: { food: -6, parts: 2, cigarettes: 4, kp: 420, reputation: 15 }, result: 'Hai bên đều có thứ mình cần!' }, { label: 'Lục lọi giếng khô phía sau làng', sub: '+14 Nước, +1 LK, +250 KP', effect: { water: 14, parts: 1, kp: 250, stamina: -6 }, result: 'Nước ngầm mát lạnh!' }] },
    { id: 'scav_gilded_mask', category: 'scavenge', minKm: 380, title: 'Mặt Nạ Kinh Kịch Mạ Vàng', cn: '第227章 · 鎏金脸谱面具', text: 'Giữa đống đồ diễn mục nát lấp lánh một chiếc **Mặt Nạ Mạ Vàng** không bám lấy một hạt bụi.', choices: [{ label: 'Thu giữ bán lấy KP & VL Quỷ Dị', sub: '+950 KP, +2 VL Quỷ Dị, -5 Tinh Thần', effect: { kp: 950, anomalyMat: 2, sanity: -5 }, result: 'Đồ cổ dị thường giá cao ngất!' }, { label: '[Bách Hí / Ma Thuật Sư] Hấp thu trọn linh vận sân khấu!', sub: 'Cần Bách Hí hoặc Ma Thuật Sư | +1.900 KP, +3 VL, +15 Tinh Thần', reqAny: { pathway: ['opera', 'magician'] }, effect: { kp: 1900, anomalyMat: 3, sanity: 15 }, result: 'Một nụ cười ẩn sau lớp mặt nạ vàng!' }] },
    { id: 'scav_hand_drawn_map', category: 'scavenge', minKm: 680, title: 'Bản Đồ Vẽ Tay Của Người Đi Trước', cn: '第1414章 · 手绘地图', text: 'Trên vách trạm xăng dán tấm **bản đồ vẽ tay** đánh dấu rõ các điểm bẫy và đường tắt.', choices: [{ label: 'Ghi nhớ tuyến đường tắt kéo sát đoàn xe', sub: '+1.000 KP, -14 Tụt Lại, +12 Tinh Thần', effect: { kp: 1000, gap: -14, sanity: 12 }, result: 'Tiết kiệm hàng chục km vòng vèo!' }, { label: '[Lĩnh Lộ Giả / Thợ Săn] Phát hiện thêm kho giấu đồ!', sub: 'Cần Lĩnh Lộ Giả hoặc Thợ Săn | +2.200 KP, +2 LK, +2 VL, +18 Lương Thực', reqAny: { pathway: ['guide', 'hunter'] }, effect: { kp: 2200, parts: 2, anomalyMat: 2, food: 18 }, result: 'Ký hiệu bí mật chỉ người trong nghề mới đọc ra!' }] },
    { id: 'scav_blood_money_box', category: 'scavenge', minKm: 1400, title: 'Hộp Tiền Mua Mạng', cn: '第1323章 · 买命钱', text: 'Chiếc hộp gỗ sơn đỏ nằm chỏng chơ giữa ngã ba, bên trong là những tờ **tiền mua mạng** tỏa mùi hương trầm.', choices: [{ label: 'Rút gọn đổi ra điểm Hệ Thống', sub: '+3.200 KP, +2 VL Quỷ Dị, -8 Tinh Thần', effect: { kp: 3200, anomalyMat: 2, sanity: -8 }, result: 'Hệ Thống nuốt chửng gọn lẹ không chừa một tờ!' }, { label: 'Ném đi vài đồng đổi yên ổn cả quãng đường', sub: '+18 Tinh Thần, +1.500 KP, -8 Tụt Lại', effect: { sanity: 18, kp: 1500, gap: -8 }, result: 'Đôi khi chi nhỏ lại mua được bình yên lớn.' }] },
    { id: 'scav_research_institute', category: 'scavenge', minKm: 1640, title: 'Phế Tích Viện Nghiên Cứu', cn: '第1533章 · 研究院废墟', text: 'Biển tên Viện Nghiên Cứu gãy đôi, bên trong còn đầy tủ mẫu vật, linh kiện và máy nạp điện.', choices: [{ label: 'Vơ vét pin năng lượng & VL Quỷ Dị', sub: '+45 Điện, +3 VL Quỷ Dị, +3 LK, +2.600 KP', effect: { power: 45, anomalyMat: 3, parts: 3, kp: 2600, stamina: -8 }, result: 'Kho thiết bị còn hoạt động hoàn hảo!' }, { label: '[Thợ Cơ Khí / Luyện Kim / Dược Tề] Khai thác trọn phòng lõi!', sub: 'Cần Thợ Cơ Khí, Luyện Kim hoặc Dược Tề | +5.200 KP, +5 VL, +4 LK, +2 Thuốc', reqAny: { pathway: ['mechanic', 'alchemist', 'pharmacist'] }, effect: { kp: 5200, anomalyMat: 5, parts: 4, meds: 2 }, result: 'Dân chuyên nghiệp vào kho đúng là cá gặp nước!' }] },
    { id: 'scav_grave_flowers', category: 'scavenge', minKm: 1880, title: 'Nấm Mồ Nở Đầy Hoa Tươi', cn: '第1532章 · 那坟头开满鲜花', text: 'Giữa vùng đất chết cháy xém bỗng hiện lên một nấm mồ nhỏ nở rộ hoa dại rực rỡ và thơm dịu.', choices: [{ label: 'Nghiêng mình thắp một điếu thuốc viếng người nằm xuống', sub: '-1 Thuốc Lá | +25 Tinh Thần, +20 HP, +2.500 KP', req: { cigarettes: 1 }, effect: { cigarettes: -1, sanity: 25, hp: 20, kp: 2500 }, result: 'Gió thổi nhẹ qua tóc như một lời cảm ơn.' }, { label: '[Thực Vật Gia] Thu giống hoa kháng ô nhiễm!', sub: 'Cần Thực Vật Gia | +30 Lương Thực, +25 Nước, +4.500 KP, +2 VL', req: { pathway: 'botanist' }, effect: { food: 30, water: 25, kp: 4500, anomalyMat: 2, sanity: 20 }, result: 'Kỳ tích sinh mệnh giữa tro tàn!' }, { label: 'Cúi đầu mặc niệm một giây rồi lặng lẽ rời đi', sub: '+14 Tinh Thần, +900 KP', effect: { sanity: 14, kp: 900 }, result: 'Hương hoa nhẹ vẫn vấn vương suốt dọc đường.' }] },
    { id: 'convoy_shameless_haggle', category: 'convoy', minKm: 40, title: 'Màn Mặc Cả Mặt Dày Vô Đối', cn: '第13章 · 如此臭不要脸', text: 'Tên lái buôn trong đoàn đòi giá cắt cổ cho 2 bao thuốc và mấy linh kiện gỉ sét.', choices: [{ label: 'Mặt dày trả giá một nửa ép chốt đơn!', sub: '+3 Thuốc Lá, +1 LK, +180 KP, +6 Tàn Nhẫn', effect: { cigarettes: 3, parts: 1, kp: 180, ruthlessness: 6 }, result: 'Lão buôn ngẩn người chẳng hiểu sao mình lại gật đầu!' }, { label: '[Khế Ước / Ngữ Lục] Khóa chết điều khoản có lợi tuyệt đối!', sub: 'Cần Khế Ước Giả hoặc Ngữ Lục | +5 Thuốc, +2 LK, +550 KP', reqAny: { pathway: ['contract', 'quotes'] }, effect: { cigarettes: 5, parts: 2, kp: 550, reputation: 10 }, result: 'Một câu nói khiến đối phương ngoan ngoãn móc thêm hàng!' }] },
    { id: 'convoy_be_your_dog', category: 'convoy', minKm: 260, title: '“Trần Tiên Sinh, Từ Nay Tôi Làm Chó Cho Ngài!”', cn: '第92章 · 做你的狗', text: 'Một tên sống sót tinh ranh quỳ rạp cạnh lốp xe xin theo hầu để đổi mạng sống qua vùng sương mù.', choices: [{ label: 'Sai hắn đi thu thập vặt kiếm đồ', sub: '+4 Thuốc Lá, +12 Lương Thực, +12 Nước, +450 KP, +10 Tàn Nhẫn', effect: { cigarettes: 4, food: 12, water: 12, kp: 450, ruthlessness: 10 }, result: 'Chạy việc vặt nhanh như điện!' }, { label: 'Lạnh lùng đuổi đi, không nuôi kẻ phản trắc', sub: '+10 Tinh Thần, +10 Uy Tín', effect: { sanity: 10, reputation: 10 }, result: 'Cả đoàn càng nể sự tỉnh táo của bạn.' }] },
    { id: 'convoy_campfire_night', category: 'convoy', minKm: 320, nightOnly: true, title: 'Đêm Lửa Trại Bình Yên Hiếm Hoi', cn: '第1059章 · 篝火日常', text: 'Mọi người quây quần bên đống lửa nướng chút đồ hộp, kể lại chuyện trước ngày 13/10/2030.', choices: [{ label: 'Ngồi nghe chia sẻ giữ chút hơi ấm nhân gian', sub: '+22 Tinh Thần, +12 HP, +10 Uy Tín', effect: { sanity: 22, hp: 12, reputation: 10 }, result: 'Lâu lắm rồi mới thấy đêm bớt đáng sợ như thế.' }, { label: '[Ca Cơ / Đại Mộng / Kiến Trúc] Nâng tầm đêm nghỉ cho cả đoàn!', sub: 'Cần Ca Cơ, Đại Mộng hoặc Kiến Trúc Gia | +32 Tinh Thần, +20 HP, +25 Uy Tín, +1.000 KP', reqAny: { pathway: ['singer', 'dream', 'architect'] }, effect: { sanity: 32, hp: 20, reputation: 25, kp: 1000 }, result: 'Cả khu trại ngủ một giấc ngon nhất từ đầu tận thế!' }] },
    { id: 'convoy_neon_girl_sos', category: 'convoy', minKm: 410, title: 'Thiếu Nữ Neon Kêu Cứu', cn: '第336章 · 霓虹少女的求救', text: 'Một cô gái tóc nhuộm neon vấp ngã bên lề đường gào xin giúp đỡ giữa tiếng hú quỷ dị.', choices: [{ label: 'Ném dây kéo cô ta lên thùng xe', sub: '-10 Thể Lực | +18 Uy Tín, +4 Thuốc Lá, +1 VL Quỷ Dị, +6 Tụt Lại', effect: { stamina: -10, reputation: 18, cigarettes: 4, anomalyMat: 1, gap: 6 }, result: 'Cô ta trả ơn bằng một túi đồ hiếm.' }, { label: 'Chỉ đánh dấu vị trí cho xe sau rồi lao tiếp', sub: '+650 KP, -6 Tụt Lại', effect: { kp: 650, gap: -6 }, result: 'An toàn của chính mình vẫn là ưu tiên số một.' }] },
    { id: 'convoy_fair_lesson_one', category: 'convoy', minKm: 580, title: 'Bài Học Đầu Tiên Của Đoàn Công Bằng', cn: '第637章 · 公平车队的第一课', text: 'Ở đoàn xe Công Bằng, công bằng nghĩa là: **có đóng góp mới có phần ăn, kẻ yếu tự biết giữ mồm.**', choices: [{ label: 'Góp 1 Linh Kiện lấy danh tiếng & đặc quyền', sub: '-1 LK | +25 Uy Tín, +15 Chử Triệt, +6 Thuốc Lá', req: { parts: 1 }, effect: { parts: -1, reputation: 25, npc: { chuche: 15 }, cigarettes: 6 }, result: 'Từ nay đi đâu cũng được ưu tiên!' }, { label: 'Mặc kệ lý thuyết, chỉ giữ đồ cho riêng mình', sub: '+1.000 KP, +10 Tàn Nhẫn', effect: { kp: 1000, ruthlessness: 10 }, result: 'Sức mạnh mới là công bằng thực sự.' }] },
    { id: 'convoy_eavesdrop_squad', category: 'convoy', minKm: 750, title: 'Biệt Đội Nghe Lén Nửa Đêm', cn: '第1044章 · 偷听小分队', text: 'Vài kẻ tò mò lén nấp sau lùm cây nghe ngóng chuyện mật của lãnh đạo các đoàn xe lớn!', choices: [{ label: 'Tham gia nghe lén bắt tin mật kiếm lời', sub: '+1.600 KP, +4 Thuốc Lá, +10 Tinh Thần', effect: { kp: 1600, cigarettes: 4, sanity: 10 }, result: 'Biết trước giá vật tư ngày mai để ăn chênh lệch!' }, { label: '[Radio #01257 / Nhiếp Ảnh / Linh Năng] Tóm trọn bằng chứng gốc!', sub: 'Cần Radio #01257, Nhiếp Ảnh hoặc Linh Năng | +2.800 KP, +6 Thuốc, +2 VL', reqAny: { oddity: ['radio'], pathway: ['photographer', 'psychic'] }, effect: { kp: 2800, cigarettes: 6, anomalyMat: 2, reputation: 15 }, result: 'Không một bí mật nào thoát nổi tai mắt!' }] },
    { id: 'convoy_xiaoyu_awakening', category: 'convoy', minKm: 1920, title: 'Tiểu Ngư Nhi Thức Tỉnh Siêu Phàm!', cn: '第1585章 · 小鱼儿觉醒', text: 'Cô bé **Tiểu Ngư Nhi** hay khóc nhè trong đoàn cuối cùng cũng nhận được ống dược tề Siêu Phàm và thức tỉnh thành công!', choices: [{ label: 'Gửi tặng 2 Thuốc Lá chúc mừng & tạo thiện duyên', sub: '-2 Thuốc Lá | +25 Uy Tín, +20 Tinh Thần, +4.000 KP', req: { cigarettes: 2 }, effect: { cigarettes: -2, reputation: 25, sanity: 20, kp: 4000 }, result: 'Hạt giống mới nảy mầm giữa tận thế!' }, { label: 'Chỉ gật đầu nhìn từ xa rồi lo chuẩn bị xe', sub: '+2.600 KP, +15 Tinh Thần', effect: { kp: 2600, sanity: 15 }, result: 'Con đường phía trước vẫn còn rất dài.' }] },
    { id: 'convoy_four_factions', category: 'convoy', minKm: 2350, title: 'Tứ Đại Trận Doanh Đối Đầu', cn: '第1661章 · 四大阵营', text: 'Trước cơn triều tịch lớn, **Tứ Đại Trận Doanh** tranh giành tài nguyên gay gắt bên ngoài Thành Phố Cơ Giới.', choices: [{ label: 'Đứng giữa bán vật tư cho cả hai phe ăn dày!', sub: '+7.500 KP, +4 VL Quỷ Dị, +10 Thuốc Lá', effect: { kp: 7500, anomalyMat: 4, cigarettes: 10 }, result: 'Đánh nhau cứ đánh, tiền vào túi ta trước!' }, { label: 'Ngả về phía Chử Triệt giữ ổn định liên minh', sub: '+5.500 KP, +30 Uy Tín, +25 Chử Triệt & Từ Lệ Na', effect: { kp: 5500, reputation: 30, npc: { chuche: 25, nana: 25 } }, result: 'Mặt trận thống nhất vững chắc hơn bao giờ hết!' }] },
    // === 3 NEW CH.1787 RANDOM EVENTS ===
    { id: 'anom_leaf_giant', category: 'anomaly', minKm: 2860, title: 'Lạc Diệp Cự Nhân Phủ Đầy Hương Xuyên', cn: '第1787章 · 落叶巨人', ruleHint: 'Lá vàng rơi xuống chạm vào người sẽ phủ sương lạnh lên tận tâm trí!', text: 'Hàng vạn chiếc lá vàng khô cuộn lại thành một **Lạc Diệp Cự Nhân** đang lớn nhanh như thổi, từng bước rầm rập tiến thẳng tới boong **Thành Phố Cơ Giới**!', choices: [{ label: 'Thiêu cháy lõi lá khô bằng toàn bộ hỏa lực!', sub: '-4 Thuốc Lá | +16.000 KP, +4 VL Quỷ Dị, +15 Tinh Thần', req: { cigarettes: 4 }, effect: { cigarettes: -4, kp: 16000, anomalyMat: 4, sanity: 15 }, result: 'Cột lửa vàng bùng lên quét tan mùa thu quỷ dị!' }, { label: 'Tránh trực diện, cắt lẻ từng đợt lá rụng cày KP', sub: '+12.500 KP, +3 VL Quỷ Dị, -8 HP', effect: { kp: 12500, anomalyMat: 3, hp: -8 }, result: 'Kìm chân thành công gã khổng lồ ngoài vòng phòng vệ!' }] },
    { id: 'anom_peeking_bald_giant', category: 'anomaly', minKm: 2900, title: 'Gã Đầu Hói Khổng Lồ Nhìn Trộm Sau Cao Ốc', cn: '第1787章 · 偷窥秃顶巨人', ruleHint: 'Nó to bằng tòa nhà tám tầng nhưng lại nhát như đứa trẻ — đừng chạm ánh mắt quá lâu!', text: 'Một bàn tay khô quắt bám lấy tòa nhà bảy tám tầng, rồi **một nửa cái đầu hói khổng lồ** với đôi mắt to cỡ chiếc ô tô lén lút thò ra nhìn chằm chằm về phía bạn!', choices: [{ label: 'Trừng mắt lại dọa nó rụt đầu trốn biệt!', sub: '+14.500 KP, +4 VL Quỷ Dị, +10 Tàn Nhẫn', effect: { kp: 14500, anomalyMat: 4, ruthlessness: 10, sanity: -6 }, result: 'Gã khổng lồ giật bắn mình rụt vội lại sau tòa nhà!' }, { label: 'Thu gọn khí tức chuyển hướng sang mặt trận Đông', sub: '+10.500 KP, +18 Tinh Thần, -10 Tụt Lại', effect: { kp: 10500, sanity: 18, gap: -10 }, result: 'Tạm tránh một đòn đánh úp kinh người.' }] },
    { id: 'anom_five_head_onelineskull_1792', category: 'anomaly', minKm: 2940, title: 'Lưu Tinh Chùy Năm Đầu Của Nhất Tuyến Lô', cn: '第1789-1792章 · 五头一线颅', ruleHint: 'Mỗi khi cổ nó kéo dài, thân xác lại co rút — hãy né cú đá đầu rồi đánh vào khớp cổ!', text: 'Một con **Nhất Tuyến Lô** mọc liền **5 cái cổ rắn** ngoe nguẩy trên không, cùng lúc quất 5 cái đầu rít xé gió lao về phía boong xe!', choices: [{ label: 'Đạp ga lách xuyên qua vùng nổ hố sâu!', sub: '-10 HP | +17.500 KP, +5 VL Quỷ Dị, -10 Tụt Lại', effect: { hp: -10, kp: 17500, anomalyMat: 5, gap: -10 }, result: 'Năm hố sâu nổ tung ngay sau đuôi xe!' }, { label: 'Phối hợp đội Tân Nhân Loại ghìm chân chờ viện binh', sub: '+14.000 KP, +4 VL Quỷ Dị, +18 Tinh Thần', effect: { kp: 14000, anomalyMat: 4, sanity: 18 }, result: 'Cả đội sống sót khỏi đợt quất Lưu Tinh Chùy đầu tiên!' }] },
    { id: 'convoy_clown_surgery_draft_1788', category: 'convoy', minKm: 2920, title: 'Bàn Mổ Chiến Trường — Cấy Ghép Vật Liệu Quỷ Vệ', cn: '第1788 & 1792章 · 战地改造台与新老三', text: 'Ngay sát chiến hào tuyến Bắc, **Bác Sĩ Hề** và trợ lý **Nữ Tất Đen** đang gọi tên từng người lên cáng máu: *“Cấy ghép vật liệu Quỷ Vệ — sống thêm một năm nhưng đổi lấy sức mạnh chống trời!”*', choices: [{ label: 'Đổi vài vật liệu thừa lấy dược tề hồi phục từ bàn mổ', sub: '-2 VL Quỷ Dị | +25 HP, +22 Tinh Thần, +15.000 KP', req: { anomalyMat: 2 }, effect: { anomalyMat: -2, hp: 25, sanity: 22, kp: 15000 }, result: 'Lọ huyết thanh xanh lục lạnh buốt nhưng hiệu quả đến đáng sợ!' }, { label: 'Đứng ngoài cảnh giác, chỉ hỗ trợ giữ an ninh cho đội ngũ', sub: '+12.500 KP, +20 Uy Tín, +16 Tinh Thần', effect: { kp: 12500, reputation: 20, sanity: 16 }, result: 'Không dại gì nằm lên bàn mổ của tên bác sĩ điên!' }] },
    { id: 'convoy_zhanlei_wolves', category: 'convoy', minKm: 2840, title: 'Chiêm Lỗi & Binh Đoàn Trăm Sói Trong Bóng Tối', cn: '第1787章 · 詹磊与数百恶狼', text: 'Gã bị gọi là *“nỗi nhục của Hộ Vệ Đội 13”* — **Chiêm Lỗi** (*Người Chăn Nuôi*) — không nói một lời, chỉ khẽ ngẩng đầu để lộ **hàng trăm cặp mắt sói xanh rực** trong bóng tối đổ nát!', choices: [{ label: 'Tung 3 Thuốc Lá hợp tác đánh gọng kìm cùng bầy sói!', sub: '-3 Thuốc Lá | +15.000 KP, +4 VL Quỷ Dị, +20 Uy Tín', req: { cigarettes: 3 }, effect: { cigarettes: -3, kp: 15000, anomalyMat: 4, reputation: 20 }, result: 'Chiêm Lỗi gật nhẹ đầu rồi tan biến vào bóng tối cùng cả đàn!' }, { label: '[Người Chăn Nuôi] Chỉ huy chung đàn ác lang săn Quỷ Vệ!', sub: 'Cần Người Chăn Nuôi | +24.000 KP, +6 VL Quỷ Dị, +25 Tinh Thần', req: { pathway: 'breeder' }, effect: { kp: 24000, anomalyMat: 6, sanity: 25 }, result: 'Tiếng tru đồng thanh vang khắp Thị Trấn Hương Xuyên!' }, { label: 'Gật đầu ra hiệu phối hợp từ xa giữ cánh sườn', sub: '-8 HP | +8.500 KP, +12 Uy Tín', effect: { hp: -8, kp: 8500, reputation: 12 }, result: 'Bầy sói lướt ngang qua xe mà không nhe nanh!' }] },
    // === 6 NEW V5.0 ODDITY & VARIANT RANDOM EVENTS ===
    { id: 'scav_blood_dog_altar', category: 'scavenge', minKm: 440, title: 'Đàn Tế Chó Đen & Cành Liễu Trói Oán', cn: '剥皮鬼头皮 · 缚怨柳', ruleHint: 'Vật liệu chế Kỳ Vật giai đoạn đầu cực hiếm: da đầu Quỷ Lột Da, cành liễu trói oán và máu chó đen sắp khô!', text: 'Dưới gốc liễu héo rũ bên miếu hoang bày sẵn ba gói vải đỏ ghi chép công thức rèn Kỳ Vật sơ cấp.', choices: [{ label: 'Thu gọn vật liệu rèn Kỳ Vật!', sub: '+2 VL Quỷ Dị, +900 KP, -6 Tinh Thần', effect: { anomalyMat: 2, kp: 900, sanity: -6 }, result: 'Đúng là nguyên liệu chế tạo Kỳ Vật hạng dưới 2.000!' }, { label: 'Rắc thêm 1 Thuốc Lá phong ấn mùi máu rồi vơ sạch', sub: '-1 Thuốc Lá | +3 VL Quỷ Dị, +1.200 KP, +8 Tinh Thần', req: { cigarettes: 1 }, effect: { cigarettes: -1, anomalyMat: 3, kp: 1200, sanity: 8 }, result: 'Không một con quỷ con nào ngửi thấy dấu vết!' }] },
    { id: 'scav_oddity_armory', category: 'scavenge', minKm: 520, title: 'Kho Súng Dị Thường Ven Đường', cn: '爆裂之星 · 蚀髓六瞳', ruleHint: 'Một kho súng cũ chứa đầy Kỳ Vật dạng hỏa khí — ai chọn đúng khẩu hợp tay sẽ sống lâu hơn!', text: 'Cửa sắt kho vũ khí bật hé, trên giá gỗ nằm lặng lẽ **#05829 Bộc Liệt Chi Tinh** và **#06225 Thực Tủy Lục Đồng** tỏa mùi tanh nồng.', choices: [{ label: 'Nhặt #06225 Thực Tủy Lục Đồng (Tự đúc đạn vô hạn)!', sub: 'Nhận #06225 Thực Tủy Lục Đồng + 1.100 KP', effect: { grantOddity: 'flesh_revolver', kp: 1100, anomalyMat: 1 }, result: 'Các mạch máu mảnh quấn nhẹ quanh cổ tay — mỗi sáng tự sinh thêm Nỏ Tiễn!' }, { label: 'Chỉ hốt đạn dược, linh kiện & vật liệu an toàn', sub: '+10 Nỏ Tiễn, +2 LK, +2 VL Quỷ Dị, +1.000 KP', effect: { bolts: 10, parts: 2, anomalyMat: 2, kp: 1000 }, result: 'Không muốn nuôi súng bằng máu thịt? Cứ lấy đạn thường cũng ngon!' }] },
    { id: 'anom_silent_pistol_shadow', category: 'anomaly', minKm: 640, nightOnly: true, title: 'Bóng Đen Mang Súng Vô Thanh (#06112)', cn: '无声的消失 · 编号6112', ruleHint: 'Trong bóng tối, khẩu súng đồ chơi bé bằng nửa bàn tay có thể tự bẻ quỹ đạo đạn!', text: 'Một tiếng “phụt” không hề vang lên, nhưng kính chiếu hậu đột nhiên vỡ vụn! Bóng đen bên lề đường đang nắm chặt khẩu **#06112 Vô Thanh Đích Tiêu Thất**.', choices: [{ label: 'Đạp ga lách hình chữ Z áp sát tước luôn khẩu súng!', sub: '-10 HP | Nhận #06112 Vô Thanh Đích Tiêu Thất, +1.800 KP, +1 VL', effect: { hp: -10, grantOddity: 'silent_vanish', kp: 1800, anomalyMat: 1 }, result: 'Bóng đen tan thành khói — khẩu súng nhỏ nằm gọn trong lòng bàn tay!' }, { label: 'Bật đèn pha mạnh nhất triệt tiêu uy lực bóng tối!', sub: '-8 Điện | +1.400 KP, +2 VL Quỷ Dị, +10 Tinh Thần', req: { power: 8 }, effect: { power: -8, kp: 1400, anomalyMat: 2, sanity: 10 }, result: 'Ánh sáng chói lòa khiến thứ hạng khẩu súng tụt thảm hại!' }] },
    { id: 'convoy_shy_bracelet', category: 'convoy', minKm: 760, title: 'Vòng Tay Đỏ Khiến Kẻ Lạnh Lùng Cũng Đỏ Mặt', cn: '少女的恶魔守护 · 编号2599', ruleHint: 'Tác dụng phụ hơi xấu hổ một chút… nhưng chặn được đòn đánh lén thì vẫn cực hời!', text: 'Một chiếc vòng tay đỏ kiều diễm lăn tới cạnh bánh xe — vừa nhặt lên, mặt bạn bỗng… nóng bừng đỏ ửng trước ánh mắt ngơ ngác của cả đoàn!', choices: [{ label: 'Mặt dày giữ luôn #02599 Thiếu Nữ Ác Ma Thủ Hộ!', sub: 'Nhận #02599, +1.200 KP, +10 Tinh Thần', effect: { grantOddity: 'demon_bracelet', kp: 1200, sanity: 10 }, result: 'Chử Triệt cố nhịn cười quay mặt đi. Kệ đi, mạng mình là trên hết!' }, { label: 'Nhét túi bán lại kiếm KP & Thuốc Lá', sub: '+1.600 KP, +4 Thuốc Lá, +10 Uy Tín', effect: { kp: 1600, cigarettes: 4, reputation: 10 }, result: 'Không chịu nổi tác dụng phụ thì đổi tiền tươi!' }] },
    { id: 'convoy_sword_girl_1v3', category: 'convoy', minKm: 1350, title: 'Tôn Thiến Thiến 1 Đấu 3 Với Hỏa Long Kiếm', cn: '第1236章 · 剑仙少女1V3', ruleHint: 'Thiếu Nữ Tóc Hồng cầm #03000 Hỏa Long Kiếm đang một mình ép ba tên DS4 phải lùi bước!', text: 'Lửa đỏ rực trời! **Tôn Thiến Thiến** xoay tròn thanh **Hỏa Long Kiếm (#03000)** cản đứng cả ba đối thủ hung hãn giữa hẻm núi.', choices: [{ label: 'Kề vai chiến đấu giúp cô ấy & xin lĩnh ngộ kiếm ý!', sub: '-10 HP | Nhận #03000 Hỏa Long Kiếm, +3.600 KP, +20 Tóc Hồng', effect: { hp: -10, grantOddity: 'fire_dragon_sword', kp: 3600, npc: { pinkgirl: 20 } }, result: 'Hỏa Long Kiếm cộng hưởng rực sáng! Ân oán rõ ràng!' }, { label: 'Giữ chặt tuyến sau ném tiếp tế hỗ trợ', sub: '+2.400 KP, +2 VL Quỷ Dị, +15 Tóc Hồng, +15 Uy Tín', effect: { kp: 2400, anomalyMat: 2, npc: { pinkgirl: 15 }, reputation: 15 }, result: 'Tôn Thiến Thiến mỉm cười gật đầu: “Cảm ơn nhé!”' }] },
    { id: 'anom_corpse_umbrella_fog', category: 'anomaly', minKm: 1950, title: 'Chiếc Dù Da Xác Giữa Mưa Bùa Trắng', cn: '尸伞 · 编号1756', ruleHint: 'Màu trắng của dù giống da người chết ba ngày — nhưng bung lên che được cả mưa ô nhiễm!', text: 'Giữa màn mưa lạnh lẽo, hàng trăm lá bùa trắng bay lượn quanh chiếc **Thi Tán (#01756)** mở toang lơ lửng ngay trên quốc lộ.', choices: [{ label: 'Chộp lấy cán dù chống chọi hàn khí!', sub: '-10 Tinh Thần | Nhận #01756 Thi Tán, +4.200 KP, +2 VL', effect: { sanity: -10, grantOddity: 'corpse_umbrella', kp: 4200, anomalyMat: 2 }, result: 'Bùa trắng khẽ rũ xuống che kín cả vùng trời trên nóc xe!' }, { label: 'Vòng qua rèm mưa bùa trắng giữ bình tĩnh', sub: '+2.800 KP, +12 Tinh Thần, +6 Tụt Lại', effect: { kp: 2800, sanity: 12, gap: 6 }, result: 'Không chạm vào đồ lạ cũng là một cách sống sót.' }] },
    // === 14 NEW V5.3 FULL-NOVEL AUDIT RANDOM EVENTS ===
    { id: 'scav_cat_ear_headphones_234', category: 'scavenge', minKm: 360, title: 'Tai Nghe Tai Mèo & Trĩ Sang Chi Thư!', cn: '第194 & 234章 · 猫耳耳机与痔疮之狙', ruleHint: 'Đồ Kỳ Vật đôi khi tác dụng cực mạnh… nhưng tác dụng phụ thì khó nói lắm!', text: 'Trong đống thùng hàng rơi vãi có cặp **Tai Nghe Tai Mèo** dễ thương phát sáng tím nhạt và khẩu súng **Trĩ Sang Chi Thư** khiến cả Thiết Sư cũng phải tái mặt!', choices: [{ label: 'Đóng gói đem bán lấy KP & Thuốc Lá', sub: '+1.200 KP, +4 Thuốc Lá, +1 VL Quỷ Dị', effect: { kp: 1200, cigarettes: 4, anomalyMat: 1 }, result: 'Hàng kỳ dị luôn bán rất chạy trong đoàn xe!' }, { label: 'Đeo thử Tai Nghe dò sóng xung quanh', sub: '+950 KP, +14 Tinh Thần, +10 Lương Thực', effect: { kp: 950, sanity: 14, food: 10 }, result: 'Nghe rõ tiếng bước chân quỷ dị từ tận nửa km — hơi ngượng thôi!' }] },
    { id: 'convoy_hot_spring_412', category: 'convoy', minKm: 890, title: 'Suối Nước Nóng Giữa Tận Thế — “Đồ Lưu Manh!”', cn: '第412-414章 · 温泉与流鼻血', text: 'Giữa vùng hoang vu buốt giá lại hiện ra một **suối nước nóng** bốc khói nghi ngút. Vừa nghe tiếng hét chói tai từ phía sau hòn đá, bạn lập tức… quay đầu chảy máu cam!', choices: [{ label: 'Lập tức quay lưng canh gác nghiêm túc cho cả đoàn', sub: '+20 Tinh Thần, +18 HP, +18 Uy Tín', effect: { sanity: 20, hp: 18, reputation: 18 }, result: 'Khoảnh khắc thư giãn hiếm hoi giữa hàng nghìn km máu lửa!' }, { label: 'Tranh thủ ngâm chân hồi sức & pha trà', sub: '+24 HP, +16 Tinh Thần, +1.000 KP', effect: { hp: 24, sanity: 16, kp: 1000 }, result: 'Toàn thân nhẹ nhõm hẳn!' }] },
    { id: 'convoy_jiangrou_breakup_586', category: 'convoy', minKm: 1120, title: '“Giang Nhu, Chúng Ta Chia Tay Đi!”', cn: '第586-588章 · 讨刀与前男友', text: '**Giang Đại Ma Đầu** nhìn chằm chằm thanh đao bên hông bạn rồi buông câu chấn động: *“Làm người đàn bà của lão nương… à nhầm, giao đao đây!”* Bạn lạnh lùng đáp: **“Giang Nhu, chúng ta chia tay đi!”**', choices: [{ label: 'Cả đoàn trợn mắt đồn thổi — mặt dày biến thành lợi thế!', sub: '+2.400 KP, +20 Tinh Thần, +15 Giang Nhu', effect: { kp: 2400, sanity: 20, npc: { jiangrou: 15 } }, result: 'Tự nhiên lòi đâu ra danh hiệu “bạn trai cũ của Giang Đại Ma Đầu”!' }, { label: 'Nhét 2 Thuốc Lá giảng hòa cho êm chuyện', sub: '-2 Thuốc Lá | +2.800 KP, +20 Giang Nhu', req: { cigarettes: 2 }, effect: { cigarettes: -2, kp: 2800, npc: { jiangrou: 20 } }, result: 'Đỡ ăn một nhát Diệt Sinh Đao!' }] },
    { id: 'anom_purple_raksha_wukong_631', category: 'anomaly', minKm: 1200, title: 'Tử La Sát Ấu Niên & Bóng Tề Thiên Đại Thánh', cn: '第631 & 639章 · 幼年紫罗刹与齐天大圣', ruleHint: 'Hai luồng khí tức thần thoại va chạm ngay trên phế tích!', text: 'Một bóng tím hung tợn (**Tử La Sát Ấu Niên**) lao ngang bầu trời — ngay sau lưng nó, ảo ảnh mang côn sắt vàng rực của **Tề Thiên Đại Thánh** bùng lên chấn động!', choices: [{ label: 'Đứng xa ghi nhận tàn dư linh tính', sub: '+2.800 KP, +3 VL Quỷ Dị, +10 Tinh Thần', effect: { kp: 2800, anomalyMat: 3, sanity: 10 }, result: 'Hiểu thêm một tầng của chuỗi Siêu Phàm cổ đại!' }, { label: 'Liều mình thu gom mảnh giáp rơi xuống', sub: '-10 HP | +4.000 KP, +4 VL Quỷ Dị', effect: { hp: -10, kp: 4000, anomalyMat: 4 }, result: 'Chiến lợi phẩm nặng trĩu!' }] },
    { id: 'anom_sky_heads_sea_984', category: 'anomaly', minKm: 1520, title: 'Biển Đầu Người Trên Không Trung', cn: '第984章 · 天空头颅海', ruleHint: 'Mặt đất an toàn hơn bầu trời — tuyệt đối không ngước nhìn quá lâu!', text: 'Hàng ngàn **đầu người** lơ lửng ken đặc che kín cả mây xám như một đại dương treo ngược trên đầu đoàn xe!', choices: [{ label: 'Cụp mắt nhìn đường, đạp ga vọt thật nhanh', sub: '+3.000 KP, -8 Tinh Thần, -10 Tụt Lại', effect: { kp: 3000, sanity: -8, gap: -10 }, result: 'Thoát khỏi tầm nhìn hàng vạn đôi mắt chết!' }, { label: 'Dùng hỏa khí xé đường máu xuyên qua màn đầu', sub: '-10 HP | +4.600 KP, +3 VL Quỷ Dị', effect: { hp: -10, kp: 4600, anomalyMat: 3 }, result: 'Một trận mưa tro trút xuống kính chắn gió!' }] },
    { id: 'convoy_groom_contest_993', category: 'convoy', minKm: 1560, title: 'Tuyển Phu Hội & Màn Gặp Gỡ Hạ Lộc', cn: '第993-1008章 · 选夫会与夏鹿', text: 'Bị tách khỏi đoàn, bạn vô tình lọt vào **Tuyển Phu Hội** náo nhiệt của **Hạ Lộc** — cô nàng miệng nói *“coi chừng tôi đánh anh đó”* nhưng lòng lại tốt đến lạ!', choices: [{ label: 'Mặt dày làm việc vặt kiếm bát canh rau & đồ ăn', sub: '+20 Lương Thực, +16 Nước, +2.600 KP, +12 Tinh Thần', effect: { food: 20, water: 16, kp: 2600, sanity: 12 }, result: 'Có thêm chút hơi ấm bình thường giữa thời loạn!' }, { label: 'Giả ngầu rời đi sớm để kịp hội quân', sub: '+3.200 KP, -10 Tụt Lại, +10 Uy Tín', effect: { kp: 3200, gap: -10, reputation: 10 }, result: 'Ra ngoài đi đường, thân phận đều do mình tự đặt!' }] },
    { id: 'anom_ancient_well_village_1024', category: 'anomaly', minKm: 1620, title: 'Cổ Tỉnh Thôn — Chưa Ai Từng Rời Đi', cn: '第1024-1030章 · 古井村', ruleHint: 'Miệng giếng cổ nuốt mất mọi tiếng vọng — đừng trả lời khi Thạch Cường gọi tên bạn!', text: 'Cả đoàn lạc vào **Cổ Tỉnh Thôn** vắng tanh. Một người giống hệt **Thạch Cường** đứng cạnh miệng giếng cười cứng đờ: *“Đừng đi… ở đây không ai rời đi được…”*', choices: [{ label: 'Lập tức phát lệnh rút lui cấp 1 khỏi làng!', sub: '+3.200 KP, -8 Tụt Lại, +10 Tinh Thần', effect: { kp: 3200, gap: -8, sanity: 10 }, result: 'Cả đoàn bứt tốc phá vòng lặp không gian!' }, { label: 'Phá phong ấn miệng giếng trước khi thoát', sub: '-10 HP | +5.200 KP, +4 VL Quỷ Dị', effect: { hp: -10, kp: 5200, anomalyMat: 4 }, result: 'Giếng cổ rên lên một tiếng rồi sụp lún!' }] },
    { id: 'anom_red_bride_1076', category: 'anomaly', minKm: 1660, nightOnly: true, title: 'Tân Nương Áo Đỏ Giữa Đường Đêm', cn: '第1076章 · 红色新娘', ruleHint: 'Khăn voan đỏ khẽ lay động trước gió — đừng gọi nhầm tên người quen!', text: 'Dưới ánh trăng mờ, **Tân Nương Áo Đỏ** bước lững thững giữa làn sương chặn ngang lộ trình đoàn xe.', choices: [{ label: 'Bật hết đèn pha & né sát mép đường lao qua', sub: '+3.600 KP, -8 Tinh Thần, -6 Tụt Lại', effect: { kp: 3600, sanity: -8, gap: -6 }, result: 'Gió lạnh thổi rát gáy nhưng cô ta không đuổi kịp.' }, { label: 'Tung đòn dứt khoát xé rách khăn voan đỏ!', sub: '-12 HP | +5.800 KP, +4 VL Quỷ Dị', effect: { hp: -12, kp: 5800, anomalyMat: 4 }, result: 'Ánh lửa đỏ tan biến thành sương mù loãng!' }] },
    { id: 'anom_hitchhiker_roof_1147', category: 'anomaly', minKm: 1700, nightOnly: true, title: 'Tọa Xa Quỷ Trên Nóc Xe!', cn: '第1147-1152章 · 坐车诡', ruleHint: 'Con quỷ kỳ quặc này lại… cực kỳ sợ hơi thở người sống!', text: 'Một cái đầu treo lơ lửng ngay trước kính chắn gió rồi trèo thẳng lên nóc xe! Kỳ lạ thay, cứ nghe tiếng bạn hắng giọng là nó lại rụt rè co lại!', choices: [{ label: 'Cố ý thở mạnh & gõ cửa sắt dọa nó nhảy xuống!', sub: '+4.200 KP, +16 Tinh Thần, +2 VL Quỷ Dị', effect: { kp: 4200, sanity: 16, anomalyMat: 2 }, result: 'Lần đầu tiên trên đời gặp một con quỷ… nhát hơn cả người sống!' }, { label: 'Giữ im lặng chạy đều cho nó đi nhờ qua khúc rừng', sub: '+3.200 KP, +2 LK, +6 Tụt Lại', effect: { kp: 3200, parts: 2, gap: 6 }, result: 'Qua hết rừng nó tự trượt xuống rồi lủi mất!' }] },
    { id: 'convoy_black_jailer_vlog_1250', category: 'convoy', minKm: 1780, title: 'Hắc Tâm Ngục Tốt VLOG — Ăn Cả Ba Nhà!', cn: '第1250-1279章 · 黑心狱卒VLOG', text: 'Trong khu giam, bạn đội mũ cai ngục mặt lạnh như tiền, mở phi vụ “móc nối ba phe” ăn sạch hoa hồng cả trong lẫn ngoài!', choices: [{ label: 'Bán tin hai mang hốt đậm vật tư & KP!', sub: '+5.500 KP, +8 Thuốc Lá, +3 LK, +10 Tàn Nhẫn', effect: { kp: 5500, cigarettes: 8, parts: 3, ruthlessness: 10 }, result: 'Cả ba phe đều tưởng bạn là anh em tốt của riêng mình!' }, { label: 'Lén chuyển lậu đồ tiếp tế ra ngoài cho đoàn', sub: '+4.000 KP, +25 Uy Tín, +20 Lương Thực, +20 Nước', effect: { kp: 4000, reputation: 25, food: 20, water: 20 }, result: 'Tài nguyên tuồn ra ngoài trót lọt!' }] },
    { id: 'anom_prison_labyrinth_1340', category: 'anomaly', minKm: 1860, title: 'Mê Cung Cấm Bay & Khóc Đường', cn: '第1327 & 1340-1348章 · 哭塘与迷宫', ruleHint: 'Bay cao hơn một mét là bị áp lực vô hình nghiền xuống đất — chỉ có đi bộ phá cửa!', text: 'Trước mặt là bức tường **Mê Cung** khổng lồ bên cạnh mặt nước **Khóc Đường** rỉ rả tiếng khóc. Mọi ý định bay vượt qua đều thất bại thảm hại!', choices: [{ label: 'Bám sát ký hiệu dẫn đường của Chử Triệt lần ra cửa số 1', sub: '+5.200 KP, +3 VL Quỷ Dị, +14 Tinh Thần', effect: { kp: 5200, anomalyMat: 3, sanity: 14 }, result: 'Cuối cùng cũng nhìn thấy khoảng trời ngoài mê cung!' }, { label: 'Càn quét thẳng góc tối nhặt chiến lợi phẩm rơi vãi', sub: '-12 HP | +7.200 KP, +4 VL Quỷ Dị, +2 LK', effect: { hp: -12, kp: 7200, anomalyMat: 4, parts: 2 }, result: 'Thu hoạch cực đậm giữa tường đá!' }] },
    { id: 'convoy_impeach_chuche_1528', category: 'convoy', minKm: 2180, title: 'Bãi Miễn Đội Trưởng Chử Triệt!', cn: '第1528-1530章 · 罢免褚队长', text: 'Một sự cố tình báo khiến cả lều họp nóng bừng! Bạn đập bàn tuyên bố: *“Đề nghị bãi miễn chức đội trưởng của Chử Triệt — từ nay chỉ lo dẫn đường thôi!”* Chử Triệt mặt đỏ bừng nghiến răng ken két!', choices: [{ label: 'Mặt dày nhận chức cho vui rồi trả lại sau bữa nhậu', sub: '+6.800 KP, +25 Uy Tín, +12 Tinh Thần', effect: { kp: 6800, reputation: 25, sanity: 12 }, result: 'Tất nhiên ai cũng biết cuối cùng việc khó vẫn Chử đội gánh!' }, { label: 'Dịu giọng chia lại phần thưởng giữ hòa khí đoàn xe', sub: '+5.400 KP, +25 Chử Triệt, +6 Thuốc Lá', effect: { kp: 5400, npc: { chuche: 25 }, cigarettes: 6 }, result: 'Chử Triệt hừ nhẹ một tiếng nhưng ánh mắt dịu lại.' }] },
    { id: 'scav_ghost_infant_camera_1570', category: 'scavenge', minKm: 2300, title: 'Quỷ Anh Chiếu Tương Cơ — Sa Bàn Toàn Ảnh!', cn: '第1560 & 1570章 · 鬼婴照相机', text: 'Bạn phát hiện một thiết bị **Siêu Phàm khoa kỹ** mới của Viện Nghiên Cứu (**Quỷ Mục Chiếu U Nghi**) có thể phóng chiếu bản đồ quỷ dị dạng **sa bàn 3D**!', choices: [{ label: 'Quét trọn lộ trình phía trước kéo sát đoàn xe', sub: '+7.500 KP, +3 VL Quỷ Dị, -12 Tụt Lại, +14 Tinh Thần', effect: { kp: 7500, anomalyMat: 3, gap: -12, sanity: 14 }, result: 'Mọi ổ quỷ ẩn nấp đều hiện rõ như ban ngày trên sa bàn!' }, { label: 'Tháo lõi cảm biến hiếm về nâng cấp xe', sub: '+8.200 KP, +3 LK, +40 Điện', effect: { kp: 8200, parts: 3, power: 40 }, result: 'Nguồn linh kiện cao cấp vô giá!' }] },
    { id: 'anom_ghost_wail_cannon_1600', category: 'anomaly', minKm: 2460, title: 'Pháo Quỷ Khóc & U Linh Đội Mũ', cn: '第1600-1607章 · 诡哭炮与帽子幽灵', ruleHint: 'Đợt Triều Tịch đầu tiên tràn tới như sóng biển — từng con chồng lên nhau không có điểm dừng!', text: 'Khẩu **Pháo Quỷ Khóc** gầm lên rung chuyển mặt đất giữa làn sóng quái vật chồng chất! Phía trên, **U Linh Đội Mũ** lướt qua tìm con mồi sơ hở!', choices: [{ label: 'Hòa cùng dàn hỏa lực dọn sạch đợt sóng đầu tiên!', sub: '-12 HP | +11.500 KP, +4 VL Quỷ Dị', effect: { hp: -12, kp: 11500, anomalyMat: 4 }, result: 'Tuyến phòng thủ đứng vững giữa biển quái!' }, { label: 'Nép sát vòng bảo hộ của Hạ Lộc (Tiểu Lộc) & Tiểu Ngư Nhi', sub: '+8.400 KP, +3 VL Quỷ Dị, +16 Tinh Thần', effect: { kp: 8400, anomalyMat: 3, sanity: 16 }, result: 'Giữ trọn sức lực cho trận đánh Quỷ Thần kế tiếp!' }] },
    // === 7 FINAL V5.4 SIDE-ARC RANDOM EVENTS (43/43 ARCS · 18/18 BANDS) ===
    { id: 'convoy_fox_steals_sheep_540', category: 'convoy', minKm: 1080, title: 'Hồ Ly Trộm Cừu — Gặp Đoàn Xe Mục Dương Nhân', cn: '第540-545章 · 牧羊人与谁偷了我的羊', text: '**Đoàn Xe Mục Dương Nhân** gầm rú náo loạn cả khu trại: *“Con hồ ly ranh mãnh nào lại lẻn vào trộm cừu của tao rồi?!”*', choices: [{ label: 'Chủ động trả manh mối kiếm chút phần thưởng & Uy Tín', sub: '+2.200 KP, +18 Lương Thực, +18 Uy Tín', effect: { kp: 2200, food: 18, reputation: 18 }, result: 'Lão chăn cừu hào phóng ném hẳn nửa bao đồ ăn!' }, { label: 'Cười thầm lách qua ăn ké một bữa thịt cừu nướng', sub: '+16 HP, +16 Tinh Thần, +1.800 KP', effect: { hp: 16, sanity: 16, kp: 1800 }, result: 'No nê ấm bụng giữa thảo nguyên xám!' }] },
    { id: 'convoy_liquid_armor_560', category: 'convoy', minKm: 1100, title: 'Dịch Giáp, Tiền Đồng Trầm Mặc & Thương Nhân Đen Chử Triệt', cn: '第560-567章 · 液甲 · 沉默金币与黑心褚澈', text: 'Gã thương nhân đen **Chử Triệt** bày ra ống **Dịch Giáp** bóng loáng và túi **Tiền Đồng Trầm Mặc**, miệng cười hiền như Bồ Tát nhưng giá chát như cắt cổ!', choices: [{ label: 'Đổi sòng phẳng bằng 2 Thuốc Lá kiếm lời to', sub: '-2 Thuốc Lá | +3.400 KP, +2 VL Quỷ Dị, +15 Chử Triệt', req: { cigarettes: 2 }, effect: { cigarettes: -2, kp: 3400, anomalyMat: 2, npc: { chuche: 15 } }, result: 'Hai con cáo già bắt tay cười ha hả!' }, { label: 'Lắc đầu chỉ học mót công thức chế giáp rồi đi', sub: '+2.400 KP, +2 LK, +10 Tinh Thần', effect: { kp: 2400, parts: 2, sanity: 10 }, result: 'Lần sau tự mình chế đỡ tốn đồng nào!' }] },
    { id: 'convoy_dumpling_night_604', category: 'convoy', minKm: 1160, title: 'Sự Kiện Bánh Chẻo Đêm Năm Mới', cn: '第604章 · 饺子事件', text: 'Đêm giao thừa hiếm hoi cả đoàn gói một nồi **bánh chẻo** nóng hổi — chỉ tiếc là chiếc bánh nhân đặc biệt lại... lăn vào đúng bát của bạn!', choices: [{ label: 'Cắn răng nuốt luôn cười toe toét lấy may đầu năm', sub: '+24 Tinh Thần, +16 HP, +2.000 KP, +18 Uy Tín', effect: { sanity: 24, hp: 16, kp: 2000, reputation: 18 }, result: 'Cả đoàn cười vang xua tan cái lạnh tận thế!' }, { label: 'Lén gắp sang bát Thiết Sư ngồi cạnh', sub: '+16 Tinh Thần, +15 Thiết Sư, +1.800 KP', effect: { sanity: 16, npc: { tieshi: 15 }, kp: 1800 }, result: 'Thiết Sư ăn ngon lành không hề hay biết!' }] },
    { id: 'anom_crimson_hunt_graveyard_610', category: 'anomaly', minKm: 1180, title: 'Tinh Hồng Thú Liệp & Nghĩa Trang Căn Cứ', cn: '第610-621章 · 猩红狩猎与基地墓园', ruleHint: 'Đợt săn đỏ rực buộc mọi đội phải tan ca sớm: “Hạ ban! Hạ ban!”', text: 'Cả nghĩa trang căn cứ nhuốm ánh đỏ **Tinh Hồng Thú Liệp**. Đội **Công Bằng** nhanh tay khóa sổ chuồn lẹ trước khi màn đêm đổ xuống!', choices: [{ label: 'Cùng đoàn “tan ca sớm” thoát gọn vùng săn', sub: '+3.000 KP, -10 Tụt Lại, +14 Tinh Thần', effect: { kp: 3000, gap: -10, sanity: 14 }, result: 'Tôi là người giữ chữ tín — đã hết giờ làm là rút!' }, { label: 'Quay lại vét nốt chiến lợi phẩm ở rìa nghĩa trang', sub: '-10 HP | +4.400 KP, +3 VL Quỷ Dị', effect: { hp: -10, kp: 4400, anomalyMat: 3 }, result: 'Liều một chút đổi lấy rương vật liệu ngon!' }] },
    { id: 'anom_long_neck_coastal_679', category: 'anomaly', minKm: 1220, nightOnly: true, title: 'Bạo Loạn Doanh Trại & Đàn Quỷ Cổ Dài', cn: '第674-691章 · 营地暴乱与长脖子', ruleHint: 'Chúng vừa mù vừa điếc — chỉ cần một tiếng động nhỏ là cả đàn cổ dài đổ xô về!', text: 'Bóng **Quỷ Cổ Dài** vươn qua tường rào trại ven biển trong màn đêm đặc! Một kẻ hoảng loạn làm nổ bùng cả **bạo loạn doanh trại**!', choices: [{ label: 'Tắt sạch đèn máy, nín thở chờ chúng lùi về biển', sub: '+3.400 KP, +16 Tinh Thần, +2 VL Quỷ Dị', effect: { kp: 3400, sanity: 16, anomalyMat: 2 }, result: 'Mỗi người chỉ có đúng một cơ hội phạm sai lầm — may là bạn không mắc!' }, { label: 'Mở đường máu dẹp loạn cho cả đoàn rút lui', sub: '-12 HP | +4.800 KP, +3 VL Quỷ Dị, +20 Uy Tín', effect: { hp: -12, kp: 4800, anomalyMat: 3, reputation: 20 }, result: 'Bình minh lên cùng tiếng sóng biển trở lại!' }] },
    { id: 'anom_three_uglies_705', category: 'anomaly', minKm: 1250, title: 'Tam Sửu: “Xấu Cũng Lây Được À?!”', cn: '第705-714章 · 丑还能传染与三丑', ruleHint: 'Đừng nhìn thẳng mặt lũ quỷ dị bị che mờ — lời nguyền xấu xí lây nhanh hơn cả cúm!', text: 'Một con quái vật mặt bị che mosaic nhảy bổ ra hét lên: *“Ta là một con quỷ tốt, sao các người không tin?!”* Chớp mắt cả đám đã hóa thành **Tam Sửu**!', choices: [{ label: 'Bịt mắt ném khói cắt đứt nguyền rủa truyền nhiễm!', sub: '+3.800 KP, +3 VL Quỷ Dị, +14 Tinh Thần', effect: { kp: 3800, anomalyMat: 3, sanity: 14 }, result: 'Suýt nữa thì mất luôn nhan sắc cả đời!' }, { label: 'Cắn răng liều mạng chém hạ trước khi bị lây', sub: '-10 HP, -8 Tinh Thần | +5.200 KP, +4 VL Quỷ Dị', effect: { hp: -10, sanity: -8, kp: 5200, anomalyMat: 4 }, result: 'Vừa đánh vừa cười ra nước mắt vì quá lầy!' }] },
    { id: 'anom_crescent_dune_storm_1478', category: 'anomaly', minKm: 2040, title: 'Bão Cực Đoan & Cồn Cát Trăng Khuyết', cn: '第1478-1484章 · 恶劣天气与月牙土丘', ruleHint: 'Cơn gió xé nát cả lều sắt — chỉ có neo chặt dưới Cồn Cát Trăng Khuyết mới sống tới sáng!', text: 'Bầu trời **Thành Phố Cơ Giới** phía xa chập chờn sau cơn bão cát đỏ rực chưa từng thấy! Gió gầm như muốn lật tung cả **Quái Vật Bán Tải**!', choices: [{ label: 'Neo xe khuất sau Cồn Cát Trăng Khuyết chờ bão tan', sub: '+6.200 KP, +18 Tinh Thần, +2 LK', effect: { kp: 6200, sanity: 18, parts: 2 }, result: 'Sáng hôm sau bóng Kim Tự Tháp Cơ Giới hiện rõ giữa nắng sớm!' }, { label: 'Rẽ thẳng vào gió lớn nhặt mảnh kim loại rơi xuống', sub: '-10 HP | +7.800 KP, +3 LK, +3 VL Quỷ Dị', effect: { hp: -10, kp: 7800, parts: 3, anomalyMat: 3 }, result: 'Sức người có hạn nhưng phần thưởng cực xứng!' }] }
  ];

  // 13 Canonical Novel Convoys (weights sum to 100.0)
  const ALL_CONVOYS = [
    {
      id: 'fair', name: 'Đoàn Xe Công Bằng', cn: '公平车队', icon: '⚖️', color: '#22d3ee', weight: 16,
      leader: 'Chử Triệt', doctrine: 'Có đóng góp mới có phần ăn, kẻ yếu tự biết giữ mồm.',
      bonusText: '+10% giao dịch vật tư, +5 Uy Tín khởi đầu',
      bonuses: { barterBonus: 0.1 }, startDelta: { reputation: 5 }
    },
    {
      id: 'light', name: 'Đoàn Xe Quang Minh', cn: '光明车队', icon: '☀️', color: '#fbbf24', weight: 11,
      leader: 'Trương Trọng Sơn (Lĩnh Lộ Giả DS4)', doctrine: 'Kỷ luật thép, trật tự sáng rõ giữa màn đêm.',
      bonusText: '+12% KP, tốc độ đoàn +5%, +1 Thuốc Men khởi đầu',
      bonuses: { kpBonus: 0.12, convoySpeedBonus: 0.05 }, startDelta: { meds: 1 }
    },
    {
      id: 'shepherd', name: 'Đoàn Xe Mục Dương Nhân', cn: '牧羊人车队', icon: '🐑', color: '#34d399', weight: 10,
      leader: 'Dương Hãn (Lĩnh Lộ Giả DS3)', doctrine: 'Chăn dắt đoàn người đi xuyên sương mù không để rơi một ai.',
      bonusText: 'Giảm 18% Tụt Lại, giảm 12% mất Tinh Thần',
      bonuses: { gapResist: 0.18, sanityResist: 0.12 }, startDelta: {}
    },
    {
      id: 'happy_family', name: 'Đoàn Xe Hạnh Phúc Nhất Gia Nhân', cn: '幸福一家人车队', icon: '🏡', color: '#f472b6', weight: 9,
      leader: 'Triệu Đại Ma (cùng Lâm Thanh Ca)', doctrine: 'Lấy tình thân làm lá chắn chống lại điên loạn.',
      bonusText: 'Giảm 15% mất Tinh Thần, +6 Lương Thực & +6 Nước khởi đầu',
      bonuses: { sanityResist: 0.15 }, startDelta: { food: 6, water: 6 }
    },
    {
      id: 'skull', name: 'Đoàn Xe Khô Lâu', cn: '骷髅车队', icon: '💀', color: '#ef4444', weight: 9,
      leader: 'Nhất Hào · Khô Lâu (Thợ Săn DS3)', doctrine: 'Máu đổi máu, sát phạt quyết đoán không chớp mắt.',
      bonusText: '+18% KP, +4 Nỏ Tiễn & +15 Tàn Nhẫn khởi đầu',
      bonuses: { kpBonus: 0.18 }, startDelta: { bolts: 4, ruthlessness: 15 }
    },
    {
      id: 'white_bear', name: 'Đoàn Xe Bạch Hùng', cn: '白熊车队', icon: '🐻‍❄️', color: '#93c5fd', weight: 8,
      leader: 'Hùng Vương', doctrine: 'Giáp dày xe nặng, nghiền nát bão cát lẫn băng giá.',
      bonusText: 'Giảm 18% sát thương môi trường, +2 Linh Kiện khởi đầu',
      bonuses: { damageResist: 0.18 }, startDelta: { parts: 2 }
    },
    {
      id: 'rajdhani', name: 'Đoàn Xe Rajdhani', cn: '拉贾达尼车队', icon: '🐘', color: '#fb923c', weight: 7,
      leader: 'Thương Đoàn Nam Á', doctrine: 'Vàng bạc vô giá, chỉ vật tư và thuốc lá mới nói chuyện.',
      bonusText: '+22% giao dịch vật tư, +3 Thuốc Lá & +1 VL Quỷ Dị khởi đầu',
      bonuses: { barterBonus: 0.22 }, startDelta: { cigarettes: 3, anomalyMat: 1 }
    },
    {
      id: 'opera_troupe', name: 'Đoàn Xe Hí Ban Tận Thế', cn: '末日后戏班车队', icon: '🎭', color: '#f43f5e', weight: 7,
      leader: 'Ngô Trạch Huy', doctrine: 'Biến tận thế thành sân khấu, chế Kỳ Vật ngay trên đường.',
      bonusText: 'Giảm 14% KP rèn Kỳ Vật, +1 VL Quỷ Dị & +2 Thuốc Lá khởi đầu',
      bonuses: { forgeDiscount: 0.14 }, startDelta: { anomalyMat: 1, cigarettes: 2 }
    },
    {
      id: 'living_corpse', name: 'Đoàn Xe Hoạt Thi', cn: '活尸车队', icon: '🧟', color: '#a3e635', weight: 6,
      leader: 'Khôi Lỗi Sư', doctrine: 'Cứng cỏi như xác sống, vô cảm trước nỗi kinh hoàng.',
      bonusText: 'Giảm 20% mất Tinh Thần, +12% KP, +1 VL Quỷ Dị khởi đầu',
      bonuses: { sanityResist: 0.2, kpBonus: 0.12 }, startDelta: { anomalyMat: 1 }
    },
    {
      id: 'wolf_pack', name: 'Đoàn Xe Lang Quần', cn: '狼群车队', icon: '🐺', color: '#94a3b8', weight: 6,
      leader: 'Hữu Hổ (Quyền Sư DS4 · Lang Quần)', doctrine: 'Săn bầy, tốc độ cao, đánh nhanh rút gọn.',
      bonusText: '+8% tốc độ xe, +15% sưu tầm, tốc độ đoàn +6%',
      bonuses: { speedBonus: 0.08, scavengeBonus: 0.15, convoySpeedBonus: 0.06 }, startDelta: {}
    },
    {
      id: 'brave', name: 'Đoàn Xe Dũng Giả', cn: '勇者车队', icon: '⚔️', color: '#38bdf8', weight: 4,
      leader: 'Lý Tại Hoán', doctrine: 'Dám lao thẳng vào chỗ người khác quay đầu chạy.',
      bonusText: '+16% KP, +200 KP & +3 Nỏ Tiễn khởi đầu',
      bonuses: { kpBonus: 0.16 }, startDelta: { kp: 200, bolts: 3 }
    },
    {
      id: 'scavenger_survive', name: 'Đoàn Xe Cầu Hoạt · Thập Hoang Giả', cn: '求活 / 拾荒者车队', icon: '🧰', color: '#eab308', weight: 4,
      leader: 'Lão Thập Hoang', doctrine: 'Tận dụng từng con ốc rỉ, gom sạch phế liệu bên đường.',
      bonusText: '+22% sưu tầm, giảm 10% KP nâng cấp, +2 Linh Kiện khởi đầu',
      bonuses: { scavengeBonus: 0.22, upgradeDiscount: 0.1 }, startDelta: { parts: 2 }
    },
    {
      id: 'mad_dreamer', name: 'Đoàn Xe Mạt Nhật Cuồng Tưởng Giả', cn: '末日狂想者车队', icon: '🌀', color: '#c084fc', weight: 3,
      leader: 'Cuồng Tưởng Gia', doctrine: 'Cả thế giới điên rồi thì ta cứ điên hơn thế nữa!',
      bonusText: '+15% KP, giảm 10% KP rèn Kỳ Vật, +4 Thuốc Lá & +1 VL khởi đầu',
      bonuses: { kpBonus: 0.15, forgeDiscount: 0.1 }, startDelta: { cigarettes: 4, anomalyMat: 1 }
    }
  ];

  const RANDOM_SURVIVOR_NAMES = [
    'Lâm Phong', 'Lục Minh', 'Tô Mặc', 'Cố Hàn',
    'Thẩm Dạ', 'Bạch Lạc', 'Tần Khải', 'Hạ Thanh',
    'Diệp Thần', 'Mạc Ly', 'Hứa Niên', 'Kỷ Nam'
  ];

  function getConvoyById(id) {
    return ALL_CONVOYS.find(c => c.id === id) || ALL_CONVOYS[0];
  }

  const Data = {
    GOAL_KM,
    ZONES,
    VEHICLES,
    MODULES,
    SEQUENCE_COSTS,
    SEQUENCE_BASE,
    PATHWAY_BRANCHES,
    WORLD_PATHWAYS,
    SEQUENCE_TIERS,
    PATHWAY_RARITIES,
    ALL_PATHWAYS,
    getPathwayById,
    buildPathwayTiers,
    ALL_CONVOYS,
    RANDOM_SURVIVOR_NAMES,
    getConvoyById,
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
