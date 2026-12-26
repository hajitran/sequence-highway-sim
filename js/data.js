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
      name: 'Thập Bát Tầng Địa Ngục · Tầng 5',
      cn: '十八层地狱 · 第五层',
      chapters: 'Ch.1716–1786',
      startKm: 2820,
      endKm: 3150,
      convoyPace: 74,
      anomalyRate: 0.16,
      sandstormChance: 0.0,
      mistChance: 0.45,
      desc: 'Đếm ngược đỏ rực trên bầu trời dừng ở 04:01:16! Phía trước là 32 Quỷ Vệ của Thu Chi Quỷ Thần và lưỡi đao đỏ rực của Giang Đại Ma Đầu!'
    },
    {
      id: 'autumn_winter_palace',
      name: 'Thu & Đông Quỷ Thần Điện',
      cn: '秋冬诡神殿 · 序列七',
      chapters: 'Hậu Ch.1786 · DS7',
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
      rarity: 'common', weight: 6.0, category: 'Hỗ Trợ', owner: 'Ngụy Bất Đồng / Vỏ bọc Trần Dã',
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
      rarity: 'common', weight: 5.0, category: 'Chiến Đấu', owner: 'Đinh Đông / Hổ Tử Ca',
      desc: 'Chuỗi chiến đấu trực diện mạnh mẽ ngang ngửa Thái Thản, nổi tiếng với Thiết Quyền và Băng Sơn.',
      bonusText: '+14% KP chiến đấu, giảm 10% sát thương vật lý',
      bonuses: { kpBonus: 0.14, damageResist: 0.1 },
      skills: { veil: { icon: '🛡️', name: 'Thiết Bích Thủ Thế' }, strike: { icon: '👊', name: 'Băng Sơn Quyền' }, domain: { icon: '💥', name: 'Quyền Ý Hủy Thiên' } },
      steps: ['Thiết Quyền', 'Băng Sơn', 'Phá Cương Quyền Tông', 'Bạo Liệt Quyền Vương', 'Vạn Quyền Độc Tôn', 'Trấn Nhạc Quyền Thánh', 'Liệt Không Quyền Đế', 'Bất Diệt Võ Khu', 'Quyền Đạo Chí Tôn']
    },
    {
      id: 'titan', name: 'Huyết Nhục Thái Thản', cn: '血肉泰坦序列', icon: '🗿', color: '#f59e0b',
      rarity: 'common', weight: 5.0, category: 'Chiến Đấu', owner: 'Thiết Sư / Hùng Bãi',
      desc: 'Sinh mệnh lực đứng đầu toàn bộ chuỗi nhưng tỷ lệ tử vong cũng cao nhất. Chia nhánh Song Lô Cự Nhân & Khuy Thị Chi Lô.',
      bonusText: 'Giảm 20% sát thương nhận vào, +2 HP mỗi sáng',
      bonuses: { damageResist: 0.2, dailyHp: 2, kpBonus: 0.08 },
      skills: { veil: { icon: '🪨', name: 'Bất Khuất Thản Khu' }, strike: { icon: '🔨', name: 'Song Lô Bạo Kích' }, domain: { icon: '🌋', name: 'Tam Diện Cự Tượng' } },
      steps: ['Huyết Nhục Học Đồ', 'Song Lô Cự Nhân', 'Tồi Thành Cự Nhân', 'Tam Diện Cự Tượng', 'Bất Diệt Cự Thần', 'Hám Địa Ma Thần', 'Liệt Không Thái Thản', 'Vạn Nhục Chi Tổ', 'Nguyên Sơ Thái Thản']
    },
    {
      id: 'hunter', name: 'Thợ Săn', cn: '猎人序列', icon: '🏹', color: '#84cc16',
      rarity: 'common', weight: 4.5, category: 'Chiến Đấu', owner: 'Liệp Thủ Đoàn Xe',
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
      rarity: 'common', weight: 4.0, category: 'Hỗ Trợ', owner: 'Thanh Niên Lạc Đà Đoàn',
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
      rarity: 'rare', weight: 3.0, category: 'Chiến Đấu', owner: 'Dạ (Đoàn Xe Đua Thí)',
      desc: 'Càng mài lưỡi đao trong máu lửa càng sắc bén đáng sợ — khắc tinh của cả người lẫn quỷ.',
      bonusText: '+20% KP, giảm 10% chi phí rèn Kỳ Vật',
      bonuses: { kpBonus: 0.2, forgeDiscount: 0.1 },
      skills: { veil: { icon: '🌑', name: 'Tàng Phong Dưỡng Nhận' }, strike: { icon: '🗡️', name: 'Nhất Đao Đoạn Mệnh' }, domain: { icon: '🩸', name: 'Sát Ý Ma Đao' } },
      steps: ['Mài Đao Học Đồ', 'Khai Nhận Trảm Sát', 'Huyết Nhận Hành Giả', 'Trảm Quỷ Ma Sư', 'Tâm Đao Hợp Nhất', 'Tuyệt Nhận Tông Chủ', 'Phá Thần Đao Khách', 'Vĩnh Hằng Táng Nhận', 'Ma Đao Chi Thần']
    },
    {
      id: 'physician', name: 'Y Sư / Vu Y', cn: '医师 / 巫医序列', icon: '⚕️', color: '#4ade80',
      rarity: 'rare', weight: 2.8, category: 'Hỗ Trợ', owner: 'Tiền Lão Đại (Nhánh Vu Y)',
      desc: 'Cực kỳ hiếm trong các đoàn xe. Có nhánh dị hóa Vu Y và DS5 Kỳ Tích Sáng Tạo Giả có thể giành người từ tay Quỷ Dị.',
      bonusText: '+45% hiệu quả Thuốc Men, +3 HP mỗi sáng',
      bonuses: { medBonus: 0.45, dailyHp: 3, sanityResist: 0.1 },
      skills: { veil: { icon: '💊', name: 'Tịnh Hóa Ô Nhiễm' }, strike: { icon: '💉', name: 'Vu Độc Phản Phệ' }, domain: { icon: '✨', name: 'Kỳ Tích Sáng Tạo' } },
      steps: ['Y Học Sĩ', 'Bí Dược Chữa Lành', 'Vu Y Dị Biến', 'Cải Tử Hồi Sinh', 'Kỳ Tích Sáng Tạo Giả', 'Mệnh Mạch Chưởng Khống', 'Thánh Thủ Tế Thế', 'Sinh Tử Y Tôn', 'Y Đạo Chân Thần']
    },
    {
      id: 'pharmacist', name: 'Dược Tề Sư', cn: '药剂师序列', icon: '🧪', color: '#2dd4bf',
      rarity: 'rare', weight: 2.6, category: 'Hỗ Trợ', owner: 'Tiểu Sửu Y Sinh',
      desc: 'Điều chế dược tề đột biến và dung dịch cường hóa. DS5 Gen Mục Giả chạm vào bí mật tiến hóa nhân loại mới.',
      bonusText: '+30% hiệu quả Thuốc Men, +18% sưu tầm',
      bonuses: { medBonus: 0.3, scavengeBonus: 0.18, forgeDiscount: 0.08 },
      skills: { veil: { icon: '🧴', name: 'Dược Sương Hộ Thể' }, strike: { icon: '⚗️', name: 'Ăn Mòn Kịch Độc' }, domain: { icon: '🧬', name: 'Gen Mục Tái Tạo' } },
      steps: ['Điều Dược Học Đồ', 'Bí Phương Sư', 'Dị Hóa Dược Sĩ', 'Sinh Hóa Cải Tạo', 'Gen Mục Giả', 'Sinh Mệnh Trọng Tố', 'Thánh Dược Tông Chủ', 'Chân Lý Tạo Vật', 'Dược Tề Chân Thần']
    },
    {
      id: 'alchemist', name: 'Luyện Kim Thuật Sĩ', cn: '炼金术士序列', icon: '⚗️', color: '#fbbf24',
      rarity: 'rare', weight: 2.5, category: 'Kỳ Vật', owner: 'Tra Ô (Song Chuỗi)',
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
      rarity: 'rare', weight: 2.4, category: 'Siêu Phàm', owner: 'Ca Cơ Đoàn Xe',
      desc: 'Tiếng hát xua tan ô nhiễm Huyết Nguyệt, trấn an tinh thần cả đoàn xe và mê hoặc linh thể quỷ dị.',
      bonusText: 'Giảm 28% mất Tinh Thần, +15% giao dịch',
      bonuses: { sanityResist: 0.28, barterBonus: 0.15 },
      skills: { veil: { icon: '🎵', name: 'Khúc Hát Tĩnh Tâm' }, strike: { icon: '🎶', name: 'Ma Âm Phá Hồn' }, domain: { icon: '🎼', name: 'Thiên Lại Thần Khúc' } },
      steps: ['Ngâm Du Ca Giả', 'Tĩnh Tâm Thanh Âm', 'Nhiếp Hồn Ca Cơ', 'Phá Vụ Thiên Thanh', 'Tuyệt Khúc Nữ Hoàng', 'Đoạt Mệnh Ca Thánh', 'Vạn Âm Quy Nhất', 'Thần Khúc Chí Tôn', 'Thanh Âm Chi Thần']
    },
    {
      id: 'magician', name: 'Ma Thuật Sư', cn: '魔术师序列', icon: '🎩', color: '#818cf8',
      rarity: 'rare', weight: 2.4, category: 'Siêu Phàm', owner: 'Ch.882 vs Nữ Kéo Trắng',
      desc: 'Kỹ xảo đánh lừa cả quy tắc tử vong — lá bài, chiếc mũ và ảo ảnh khiến Quỷ Dị cũng bối rối.',
      bonusText: 'Giảm 20% tăng Tụt Lại, +14% KP',
      bonuses: { gapResist: 0.2, kpBonus: 0.14 },
      skills: { veil: { icon: '🃏', name: 'Hoán Đổi Ảnh Thân' }, strike: { icon: '🎴', name: 'Kỳ Tích Phi Bài' }, domain: { icon: '🎭', name: 'Sân Khấu Ảo Thuật' } },
      steps: ['Hí Pháp Sư', 'Ảo Ảnh Khôi Lỗi', 'Chuyển Dời Kỳ Tích', 'Lừa Dối Quy Tắc', 'Bí Thuật Đại Sư', 'Vô Tận Diễn Xuất', 'Mộng Huyễn Khán Giả', 'Vạn Pháp Kỳ Thuật', 'Ma Thuật Chân Thần']
    },
    {
      id: 'photographer', name: 'Nhiếp Ảnh Gia', cn: '摄影师序列', icon: '📷', color: '#38bdf8',
      rarity: 'rare', weight: 2.2, category: 'Kỳ Vật', owner: 'Ch.1170 Nhiếp Ảnh Gia',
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
      desc: 'Chuỗi đội trưởng huyền thoại dẫn dắt đoàn xe sống sót. DS1 Cảm Nguy Giả → DS2 Thần Ẩn Giả → DS3 Huyết Kính Tế Tự → DS4 Tí Hộ Đại Quan.',
      bonusText: 'Giảm 35% tăng Tụt Lại, +10% tốc độ, giảm 20% mất Tinh Thần',
      bonuses: { gapResist: 0.35, speedBonus: 0.1, sanityResist: 0.2 },
      skills: { veil: { icon: '🧭', name: 'Thần Ẩn Dẫn Đường' }, strike: { icon: '🔮', name: 'Huyết Kính Tế Tự' }, domain: { icon: '🏛️', name: 'Tí Hộ Đại Quan' } },
      steps: ['Cảm Nguy Giả', 'Thần Ẩn Giả', 'Huyết Kính Tế Tự', 'Tí Hộ Đại Quan', 'Phá Cục Giả', 'Định Mệnh Quan', 'Tuần Giới Sứ', 'Vạn Đồ Chi Chủ', 'Chung Đồ Chi Thần']
    },
    {
      id: 'symbiosis', name: 'Cộng Sinh Giả', cn: '共生序列', icon: '🧿', color: '#ec4899',
      rarity: 'epic', weight: 1.4, category: 'Kỳ Vật', owner: 'Hội Thần Nữ Cộng Sinh',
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
      rarity: 'epic', weight: 1.2, category: 'Chiến Đấu', owner: 'Ch.761 Ác Ma Chuỗi',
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
      rarity: 'epic', weight: 1.0, category: 'Kỳ Vật', owner: 'Ch.382 Thiên Mệnh',
      desc: 'Bố trận nghịch chuyển càn khôn. DS4 Thiên Mệnh có thể khóa chết cả một vùng quỷ vực rộng lớn.',
      bonusText: 'Giảm 18% KP rèn Kỳ Vật, giảm 15% sát thương',
      bonuses: { forgeDiscount: 0.18, damageResist: 0.15, sanityResist: 0.15 },
      skills: { veil: { icon: '🔮', name: 'Bát Quái Mê Trận' }, strike: { icon: '✨', name: 'Sát Trận Khởi Động' }, domain: { icon: '🌌', name: 'Thiên Mệnh Đại Trận' } },
      steps: ['Bố Trận Học Đồ', 'Bát Quái Trận Sư', 'Kỳ Môn Chưởng Khống', 'Thiên Mệnh', 'Địa Mạch Đại Trận', 'Tinh Đẩu Trận Tôn', 'Vạn Giới Tỏa Trận', 'Vũ Trụ Bàn Cờ', 'Trận Đạo Chân Thần']
    },
    {
      id: 'elemental', name: 'Nguyên Tố Thao Khống Giả', cn: '元素操控者序列', icon: '🌪️', color: '#06b6d4',
      rarity: 'epic', weight: 1.0, category: 'Chiến Đấu', owner: 'Hộ Vệ Đội · Mạt Tịch Thập Tam',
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
      rarity: 'epic', weight: 0.9, category: 'Siêu Phàm', owner: 'Ch.1033 Đại Mộng',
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
      rarity: 'epic', weight: 0.6, category: 'Chiến Đấu', owner: 'Ch.821 Thỉnh Thần',
      desc: 'Mở cửa thân xác mời cổ thần giáng lâm trong chốc lát — sức mạnh nghiền ép vượt cấp kinh người.',
      bonusText: '+30% KP chiến đấu, giảm 10% sát thương',
      bonuses: { kpBonus: 0.3, damageResist: 0.1 },
      skills: { veil: { icon: '🏮', name: 'Hương Hỏa Tàng Khí' }, strike: { icon: '👹', name: 'Mượn Lực Cổ Thần' }, domain: { icon: '⚡', name: 'Chư Thần Thượng Thân' } },
      steps: ['Thần Đồng', 'Hương Hỏa Sứ', 'Thỉnh Thần Thượng Thân', 'Bách Thần Phụng Sự', 'Cổ Thần Chi Khu', 'Chư Thần Đại Tướng', 'Vạn Thần Quy Vị', 'Tổ Thần Hàng Lâm', 'Vĩnh Hằng Thần Khu']
    },
    {
      id: 'fiend', name: 'Ma Nhân', cn: '魔人序列', icon: '👹', color: '#dc2626',
      rarity: 'epic', weight: 0.5, category: 'Chiến Đấu', owner: 'Tiểu Thập Tam',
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
      rarity: 'mythic', weight: 1.5, category: 'Truyền Thuyết', owner: 'Tôn Thiến Thiến',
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
      steps: ['Cảm Nguy Giả', 'Thần Ẩn Giả', 'Huyết Kính Tế Tự', 'Tí Hộ Đại Quan', 'Phá Cục Giả', 'Định Mệnh Quan', 'Tuần Giới Sứ', 'Vạn Đồ Chi Chủ', 'Chung Đồ Thần']
    },
    {
      id: 'sword',
      name: 'Kiếm Tiên',
      owner: 'Thiến Thiến / Na Na',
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
      role: 'Lĩnh Lộ Giả (Cảm Nguy → Thần Ẩn → Huyết Kính Tế Tự → Tí Hộ Đại Quan → Phá Cục Giả)',
      cn: '褚澈',
      avatar: '🧭',
      initialAffinity: 30,
      perkTitle: 'Cảm Nguy Dẫn Lộ',
      perkDesc: 'Giảm 15% tỉ lệ gặp Quỷ Dị ngẫu nhiên & +15% lời giao dịch.',
      desc: 'Lãnh đạo đoàn xe ngoài mặt chính nghĩa nhưng tính toán sâu không thấy đáy. Bẩn tính có tiếng: “Chử đội, ngươi bẩn thật đấy~~~”.'
    },
    {
      id: 'nana',
      name: 'Từ Lệ Na (Na Na)',
      role: 'Kiếm Tiên (Khai Phong → Ngự Khí → Ngưng Cương → Lôi Âm Cảnh)',
      cn: '徐丽娜 / 娜娜',
      avatar: '⚔️',
      initialAffinity: 25,
      perkTitle: 'Kiếm Tiên Hộ Tống',
      perkDesc: '+15% Điểm Sát Lục khi xử lý Quỷ Dị & cốt truyện.',
      desc: 'Chiến lực kiếm đạo hàng đầu đoàn xe. Ít nói, trọng thực lực, vạn kiếm quy tông xé toạc bóng tối.'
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
      name: 'Tôn Thiến Thiến (Thiếu Nữ Tóc Hồng)',
      role: 'Kiếm Tiên (Khai Phong → Ngự Khí → Ngưng Cương → Lôi Âm → DS6)',
      cn: '孙茜茜 / 粉毛少女',
      avatar: '🌸',
      initialAffinity: 15,
      perkTitle: 'Ân Oán Rõ Ràng',
      perkDesc: 'Giảm 25% sát thương Bão Cát & +10% KP chiến đấu.',
      desc: 'Cầm Hỏa Long Kiếm ngang dọc sa mạc đến tận Phù Đô. Có ân tất báo, có oán tất trả.'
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
      name: 'Từ Uyển & Lão Phạm',
      role: 'Khí Công Đại Sư (Lão Phạm) & Thể Lai Quỷ Dị (Từ Uyển)',
      cn: '徐婉 & 范老头',
      avatar: '🧬',
      initialAffinity: 10,
      perkTitle: 'Phá Thời Gian',
      perkDesc: 'Giảm 30% mất Tinh Thần ở Vực Thẳm (>= 2.600 km) & +1 HP/h khi cắm trại.',
      desc: 'Lão Phạm mặt tỉnh bơ đẩy Bác Sĩ Hề làm lá chắn; Từ Uyển lai giữa thực vật, quỷ dị và người.'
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
    '“Đừng hỏi Thần là gì... giết một vị rồi tự ngồi lên là biết!”',
    'Cảnh báo đỏ: Tứ Đại Quỷ Thần đồng loạt hàng lâm! Con đường lên Danh Sách 9 chính thức mở máu!',
    'Trùng Động #00002 đang hút ngược cả mặt đường... Này Quái Vật Bán Tải, đạp ga tông thẳng đi!',
    'Zzz... Trên đỉnh của Danh Sách 9... dường như còn có một đôi mắt mang tên: DANH SÁCH 0...'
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
          label: 'Cùng Na Na chém mở đường máu!',
          sub: '-3 Nỏ Tiễn | +18 Uy Tín, +750 KP, +1 VL Quỷ Dị, +20 Na Na',
          req: { bolts: 3 },
          effect: { bolts: -3, hp: -12, kp: 750, anomalyMat: 1, reputation: 18, npc: { nana: 20 }, cigarettes: 4 },
          result: 'Kiếm quang lạnh lẽo của Na Na chẻ đôi con Khôi Lỗi Lưng Gù!'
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
      id: 'story_sandstorm_scorpion',
      category: 'story',
      trigger: { km: 660 },
      title: 'Bão Cát & Bọ Cạp Mặt Người',
      cn: '第68-73章 · 人面蝎',
      ruleHint: 'Da mặt Bọ Cạp Mặt Người là vật liệu Kỳ Vật cực hiếm!',
      text: 'Cát đỏ quất rát mặt. Cô gái tóc hồng vung đao chém bay một con **Bọ Cạp Mặt Người**, gầm lên: “Có ngon thì đừng chạy!”',
      choices: [
        {
          label: 'Cùng Thiếu Nữ Tóc Hồng & Na Na giết sạch đầu đàn!',
          sub: '+1.500 KP, +2 VL Quỷ Dị, +25 Tóc Hồng, +6 Thuốc Lá',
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
          sub: '+1.800 KP, +2 VL Quỷ Dị, thăng hạng #02001!',
          effect: { kp: 1800, anomalyMat: 2, upgradeOddityRank: { cleaver: 1 }, sanity: -6 },
          result: 'Mắt dao sáng rực như điên!'
        },
        {
          label: 'Tranh thủ hốt hòm đồ bọn đoàn xe khác bỏ chạy đánh rơi!',
          sub: '+1.500 KP, +4 LK, +20 Lương Thực, +20 Nước, +8 Thuốc Lá',
          effect: { kp: 1500, parts: 4, food: 20, water: 20, cigarettes: 8 },
          result: 'Kẻ khác hoảng loạn là lúc Trần Dã giàu lên!'
        }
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
      id: 'story_oasis_city',
      category: 'story',
      trigger: { km: 980 },
      title: 'Ốc Đảo Truyền Thuyết — Còi Báo Động Phòng Không',
      cn: '第300-406章 · 传说绿洲',
      ruleHint: '“Đừng tới Ốc Đảo!” — Lúc còi hú là lúc đạp lút ga!',
      text: 'Mới sáng còn đua xe vui vẻ, tối đến **còi báo động phòng không** đã xé nát cả thành phố Ốc Đảo!\n\nPhía trước là **Đinh Phó Thành Chủ (Huyết Nguyệt Chi Tử DS4)** săn lùng kẻ giữ *Huyết Nguyệt Chi Chủ*; phía sau **Chử Triệt** đang tiến tới **Tí Hộ Đại Quan**! “Vĩnh Chú khai mở!” — **Tăng Ác** rống lên trạng thái thứ ba (#01997)!',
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
      id: 'story_cloud_corpse_forest',
      category: 'story',
      trigger: { km: 1540 },
      title: 'Vân Trung Bí Văn & Kiếm Tiên DS5 Lôi Âm Cảnh',
      cn: '第841-1141章 · 云中与人头尸林',
      ruleHint: 'Kiếm Tiên DS5 · Kiếm Tôn Lôi Âm Cảnh là cây đinh thép chém rách Rừng Thi Đầu Người!',
      text: 'Giữa bầu trời Vân Trung, sấm rền nổ tung! **Tôn Thiến Thiến & Na Na** chạm tới **Kiếm Tiên DS5 · Kiếm Tôn Lôi Âm Cảnh**.\n\nBên dưới, hàng vạn đầu người treo trên cành khô đồng loạt mở mắt nhìn lên...',
      choices: [
        {
          label: 'Cùng Na Na dọn sạch lối ra Rừng Thi!',
          sub: '+3.500 KP, +3 VL Quỷ Dị, +20 Na Na, +12 Thuốc Lá',
          effect: { kp: 3500, anomalyMat: 3, npc: { nana: 20 }, cigarettes: 12, hp: -10 },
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
          effect: { grantOddity: ['obsession', 'crossbow'], upgradeOddityRank: { crossbow: 2 }, kp: 9000, anomalyMat: 3 },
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
    // === 6 NEW AUTHOR-STYLE ENDGAME STORY EVENTS (DS6 -> DS9 THÀNH THẦN!) ===
    {
      id: 'story_33_autumn_guards',
      category: 'story',
      trigger: { km: 3020 },
      title: 'Tầng 5 — Khai Chiến 32 Quỷ Vệ Của Thu Thần!',
      cn: '续篇 · 秋神三十二诡卫',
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
      id: 'story_winter_god_hunt',
      category: 'story',
      trigger: { km: 3320 },
      title: 'Săn Bắt Đông Chi Quỷ Thần — Đoạt Mảnh Thần Cách!',
      cn: '续篇 · 围猎冬之诡神',
      ruleHint: 'Mảnh Thần Cách (#00002) giảm 35% KP đột phá Danh Sách 7, 8, 9!',
      text: 'Đông Chi Quỷ Thần căm thù nhân loại tới tận xương tủy — nó muốn đông cứng cả đồng hồ sống còn!\n\nNhưng nó quên mất một chuyện.\n\n**Trần Dã chưa bao giờ thích bị động chờ chết.**\n\nDùng **Bác Sĩ Hề** làm mồi nhử, **Na Na** và **Giang Nhu** chém đứt hai cánh băng, **Quái Vật Bán Tải** gầm vang đâm nát ngai tuyết! Một khối tinh thể lạnh buốt rực sáng rơi ra giữa không trung:\n\n**【Phát hiện Kỳ Vật #00002: Mảnh Thần Cách!】**',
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
          label: 'Liên thủ cùng Kiếm Thần Na Na & Giang Nhu trước khi bước lên Thần Vị!',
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
        { label: 'Bắn nỏ thường vào ả', sub: '-2 Nỏ Tiễn, -16 HP, -12 Tinh Thần, +200 KP', effect: { bolts: -2, hp: -16, sanity: -12, kp: 200 }, result: 'Mũi tên xuyên qua không khí! Bạn bị quẹt lạnh.' }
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
        { label: 'Thả khói 3 Thuốc Lá cắt đứt sóng âm', sub: '-3 Thuốc Lá | +850 KP, +12 Tinh Thần', req: { cigarettes: 3 }, effect: { cigarettes: -3, kp: 850, sanity: 12 }, result: 'Lướt qua an toàn!' }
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
        { label: 'Tăng tốc bắn Hỏa Khí', sub: '-3 Nỏ Tiễn | +2.800 KP, +1 VL, -10 HP', req: { bolts: 3 }, effect: { bolts: -3, kp: 2800, anomalyMat: 1, hp: -10 }, result: 'Đuổi bay tên trinh sát nham hiểm!' }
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
        { label: 'Đốt 3 Thuốc Lá rút lui an toàn', sub: '-3 Thuốc Lá | +2.500 KP, -10 Tinh Thần', req: { cigarettes: 3 }, effect: { cigarettes: -3, kp: 2500, sanity: -10 }, result: 'Thoát khỏi vùng đóng băng thời gian!' }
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
        { label: 'Thả khói giả chết lách qua bên hông', sub: '-4 Thuốc Lá | +5.500 KP, -6 Tinh Thần', req: { cigarettes: 4 }, effect: { cigarettes: -4, kp: 5500, sanity: -6 }, result: 'Một chiêu cũ nhưng vẫn cực kỳ hiệu quả!' }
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
        { label: 'Trả 6 Thuốc Lá cho xong chuyện', sub: '-6 Thuốc Lá | +8.000 KP', req: { cigarettes: 6 }, effect: { cigarettes: -6, kp: 8000 }, result: 'Giữ thể lực cho trận đánh Quỷ Thần!' }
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
    { id: 'human_bandit_ambush', category: 'convoy', minKm: 150, title: 'Nhóm Cướp Chặn Đường Thu Phí', cn: '劫匪路障', text: 'Vài gã cầm gậy sắt chặn ngang hẻm núi: “Đưa 3 bao thuốc hoặc bỏ xe!”', choices: [{ label: 'Tấn công phủ đầu cày KP!', sub: '-2 Nỏ Tiễn | +1.150 KP, +4 Thuốc, +2 LK, +15 Lương Thực', req: { bolts: 2 }, effect: { bolts: -2, hp: -8, kp: 1150, cigarettes: 4, parts: 2, food: 15, ruthlessness: 8 }, result: 'Dọn sạch nhóm cướp trong nửa phút!' }, { label: 'Ném 3 Thuốc Lá rồi chạy thẳng', sub: '-3 Thuốc Lá | An toàn', req: { cigarettes: 3 }, effect: { cigarettes: -3 }, result: 'Giữ nguyên khoảng cách đoàn xe.' }, { label: '[#05172 Bật Lửa] Bật lửa hồng khiến thủ lĩnh đứng hình!', sub: 'Cần Bật Lửa #05172 | +950 KP, +3 Thuốc, +1 LK', req: { oddity: 'lighter' }, effect: { kp: 950, cigarettes: 3, parts: 1, sanity: 6 }, result: 'Bọn cướp nhìn nhau ngơ ngác trước ánh lửa hồng, bạn đạp ga vọt mất!' }, { label: 'Gọi Thiết Sư & Na Na nghiền nát!', sub: 'Cần Na Na/Thiết Sư >= 30 | +700 KP, +3 Thuốc, +10 Uy Tín', reqAny: { npc: { nana: 30, tieshi: 30 } }, effect: { kp: 700, cigarettes: 3, reputation: 10 }, result: 'Cả bọn quỳ rạp van xin!' }] },
    { id: 'human_broken_car', category: 'convoy', minKm: 90, title: 'Xe Trong Đoàn Bị Hỏng', cn: '机械师显身手', text: 'Chiếc SUV chở vật tư chết máy bốc khói: “Trần Dã, xem giúp đi!”', choices: [{ label: 'Giả vờ mày mò rồi dùng Hệ Thống khắc phục', sub: '-8 Thể Lực | +20 Uy Tín, +4 Thuốc, +10 Lương Thực, +10 Chử Triệt', effect: { stamina: -8, reputation: 20, cigarettes: 4, food: 10, npc: { chuche: 10 } }, result: 'Mọi người càng tin bạn là Thợ Cơ Khí thực thụ!' }, { label: 'Lấy cớ hết phụ tùng, chỉ nhận đổi Linh Kiện', sub: '+2 LK, +2 Thuốc, +5 Uy Tín', effect: { parts: 2, cigarettes: 2, reputation: 5 }, result: 'Hốt gọn phụ tùng hiếm!' }] },
    { id: 'human_chuche_ration', category: 'convoy', minKm: 130, title: 'Phân Chia Vật Tư Đoàn Xe', cn: '分配物资', text: 'Chử Triệt mở khoang hậu SUV chia chiến lợi phẩm hôm qua.', choices: [{ label: 'Đòi đúng phần của Thợ Cơ Khí!', sub: '+14 Lương Thực, +12 Nước, +3 Thuốc, +1 LK', effect: { food: 14, water: 12, cigarettes: 3, parts: 1 }, result: 'Chử Triệt gật đầu nể trọng.' }, { label: 'Nhường bớt đồ ăn đổi Uy Tín & Thuốc Lá', sub: '+18 Uy Tín, +5 Thuốc, +10 Chử Triệt', effect: { reputation: 18, cigarettes: 5, npc: { chuche: 10 } }, result: 'Thu về cả thuốc lá giấu kỹ.' }] },
    { id: 'human_straggler_plea', category: 'convoy', minKm: 60, title: 'Người Sống Sót Xin Đi Nhờ', cn: '掉队求救', text: 'Một người đàn ông xe gãy trục nằm cạnh lề đường vẫy tay thảm thiết.', choices: [{ label: 'Kéo lên thùng xe đổi vật tư', sub: '-12 Thể Lực | +3 Thuốc, +1 LK, +15 Uy Tín, +6 Tụt Lại', effect: { stamina: -12, cigarettes: 3, parts: 1, reputation: 15, gap: 6 }, result: 'Ông ta trao toàn bộ đồ nghề để cảm tạ.' }, { label: 'Tàn nhẫn lướt qua — Không tụt lại!', sub: '+8 Tàn Nhẫn, +5 Tinh Thần', effect: { ruthlessness: 8, sanity: 5 }, result: 'Bạn không quay đầu lại.' }] },
    { id: 'human_rival_convoy', category: 'convoy', minKm: 420, title: 'Gặp Gỡ Đoàn Xe Di Cư Khác', cn: '遭遇其他车队', text: 'Đèn pha của một đoàn xe lạ rọi sáng bên sườn đồi.', choices: [{ label: 'Đổi 3 Thuốc Lá lấy 2 VL Quỷ Dị hiếm', sub: '-3 Thuốc Lá | +2 VL, +1 LK', req: { cigarettes: 3 }, effect: { cigarettes: -3, anomalyMat: 2, parts: 1 }, result: 'Giao dịch chớp nhoáng!' }, { label: 'Thám thính tình báo tuyến đường', sub: '+15 Tinh Thần, +450 KP, +10 Uy Tín', effect: { sanity: 15, kp: 450, reputation: 10 }, result: 'Nắm rõ ổ quỷ dị phía trước.' }, { label: 'Đánh úp nếu dám liều!', sub: '-3 Nỏ Tiễn | +1.600 KP, +6 Thuốc, +2 LK, -12 HP', req: { bolts: 3 }, effect: { bolts: -3, hp: -12, kp: 1600, cigarettes: 6, parts: 2, ruthlessness: 12 }, result: 'Thu hoạch đậm rồi rút vào màn đêm!' }] },
    { id: 'human_pinkgirl_trade', category: 'convoy', minKm: 520, title: 'Giao Dịch Cùng Thiếu Nữ Tóc Hồng', cn: '粉毛少女', text: 'Cô gái tóc hồng ném bọc vải nhỏ lên ghế phụ: “Hàng hợp với kiểu người lạnh lùng như anh.”', choices: [{ label: 'Mua bằng 2 Thuốc Lá & 10 Lương Thực', sub: '-2 Thuốc, -10 Lương Thực | +1 VL, +650 KP, +15 Tóc Hồng', req: { cigarettes: 2, food: 10 }, effect: { cigarettes: -2, food: -10, anomalyMat: 1, kp: 650, npc: { pinkgirl: 15 } }, result: 'Mảnh xương quỷ dị còn ấm nóng — quá hời!' }, { label: 'Mời cô ấy 1 điếu thuốc giao hảo', sub: '-1 Thuốc | +12 Tóc Hồng, +10 Tinh Thần', req: { cigarettes: 1 }, effect: { cigarettes: -1, sanity: 10, npc: { pinkgirl: 12 } }, result: 'Cô ấy bật cười rít một hơi khói dài.' }] },
    { id: 'human_qiangzi_scheme', category: 'convoy', minKm: 210, title: 'Trò Đểu Của Cường Tử & Giai Giai', cn: '心机挑拨', text: 'Giai Giai bóng gió trước cả đoàn rằng bạn “giấu thuốc men không chia”.', choices: [{ label: 'Chĩa thẳng nỏ tay khiến cả hai im bặt!', sub: '+12 Tàn Nhẫn, +12 Uy Tín, +380 KP', effect: { ruthlessness: 12, reputation: 12, kp: 380, npc: { qiangzi: -20 } }, result: 'Không một kẻ nào dám hó hé!' }, { label: 'Vạch trần chúng trộm nước sáng nay', sub: '+20 Uy Tín, +2 Thuốc, +10 Tinh Thần', effect: { reputation: 20, cigarettes: 2, sanity: 10, npc: { qiangzi: -25 } }, result: 'Cả đoàn đồng loạt quay lưng mắng chửi!' }, { label: '[#01257 Radio] Phát lại đoạn ghi âm âm mưu của chúng!', sub: 'Cần Radio #01257 | +30 Uy Tín, +4 Thuốc, +700 KP', req: { oddity: 'radio' }, effect: { reputation: 30, cigarettes: 4, kp: 700, npc: { qiangzi: -40 } }, result: 'Bằng chứng không thể chối cãi! Cả đoàn khinh bỉ ra mặt!' }] },
    { id: 'convoy_silent_council_loan', category: 'convoy', minKm: 2000, title: 'Khoản Vay Của Nghị Hội Trầm Mặc', cn: '第1728章 · 沉默议会的贷款', ruleHint: 'Gã trưởng lão lòe loẹt thích cho vay giá cắt cổ...', text: 'Một trưởng lão **Nghị Hội Trầm Mặc** mỉm cười chặn xe: “Khách quý muốn mượn vốn lên Danh Sách Cao không?”', choices: [{ label: 'Đổi sòng phẳng: 4 Thuốc Lá → 4.500 KP!', sub: '-4 Thuốc Lá | +4.500 KP, +1 VL Quỷ Dị', req: { cigarettes: 4 }, effect: { cigarettes: -4, kp: 4500, anomalyMat: 1 }, result: 'Giao dịch gọn lẹ — không dính nợ miệng sói!' }, { label: '[#01257 Radio] Nghe thấu bẫy khế ước — ép giá gấp đôi!', sub: 'Cần Radio #01257 | +7.500 KP, +2 VL Quỷ Dị', req: { oddity: 'radio' }, effect: { kp: 7500, anomalyMat: 2, sanity: 10 }, result: 'Lão trưởng lão tái mặt vội bỏ tiền bịt miệng rồi lủi mất!' }, { label: 'Cười khẩy từ chối: Ta có Hệ Thống riêng rồi!', sub: '+12 Tinh Thần, +1.500 KP', effect: { sanity: 12, kp: 1500 }, result: 'Trưởng lão nhún vai rút vào bóng tối.' }] }
  ];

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
