import fs from 'node:fs';

const photos = JSON.parse(fs.readFileSync('.playwright-cli/photos.json', 'utf8'));

const CAPTIONS = {
  cairo: ["吉萨金字塔群与大漠晨光", "萨拉丁城堡 · 阿里清真寺", "大埃及博物馆 (GEM) 新馆"],
  dolomites: ["Seceda 锯齿刀锋山脊", "布莱耶斯翡翠湖 (Lago di Braies)", "三峰 (Tre Cime) 经典环线"],
  iceland: ["草帽山极光 (Kirkjufell)", "杰古沙龙冰河湖蓝冰", "斯科加瀑布 (Skógafoss)"],
  jordan: ["佩特拉卡兹尼玫瑰神殿", "瓦迪拉姆火星红沙漠", "死海盐晶海岸日落"],
  luxor: ["卡尔纳克神庙 134 根巨柱", "哈特谢普苏特女王神庙", "尼罗河西岸日出热气球"],
  dahab: ["红海金色日出海岸线", "通往达哈卜蓝洞的海岸公路", "拉斯穆罕默德玻璃水珊瑚礁"],
  cappadocia: ["格雷梅清晨百只热气球", "红谷与精灵烟囱岩峰", "乌奇萨城堡制高点俯瞰"],
  safari: ["马赛马拉角马天河之渡", "东非草原狮群晨间巡游", "安博塞利雪山与野生象群"],
  switzerland: ["劳特布龙嫩瀑布谷风光", "采尔马特马特洪峰经典视角", "格林德瓦与少女峰雪壁"],
  norway: ["罗弗敦群岛雷讷渔村", "盖朗厄尔峡湾绝壁全景", "吕瑟峡湾布道石 (Preikestolen)"],
  istanbul: ["圣索菲亚与蓝色清真寺暮色", "加拉太塔眺望博斯普鲁斯海峡", "蓝色清真寺宣礼塔穹顶"],
  socotra: ["迪克萨姆高原龙血树", "德特瓦 (Detwah) 翡翠潟湖", "阿赫尔 (Arher) 贴海白沙丘"],
  kazbegi: ["卡兹别克云端圣三一教堂", "第比利斯老城红瓦与悬崖阳台", "斯瓦涅季梅斯蒂亚石塔雪峰"],
  almaty: ["恰伦大峡谷城堡谷", "凯因迪湖水下枯树森林", "大阿拉木图翡翠高山湖"],
  nepal: ["鱼尾峰与安纳普尔纳雪壁", "博卡拉费瓦湖雪山倒影", "加德满都博达哈大佛塔"],
  madeira: ["PR1 峰顶云海步道 (Pico do Arieiro)", "法纳尔 (Fanal) 百年迷雾古林", "圣洛伦索角火山海崖"],
  morocco: ["蓝色山城舍夫沙万阶梯", "梅尔祖卡撒哈拉金色沙丘", "艾本哈杜土堡世界遗产"],
  samarkand: ["撒马尔罕雷吉斯坦蓝瓷广场", "夏伊辛达琉璃长廊", "布哈拉波伊卡扬广场与宣礼塔"],
  austria: ["哈尔施塔特明信片湖景", "德国国王湖上湖 (Obersee)", "戈绍湖 (Gosausee) 雪山倒影"],
  antalya: ["D400 公路卡普塔什悬崖海滩", "费特希耶死海蓝白潟湖", "安塔利亚老城哈德良凯旋门"],
  seychelles: ["拉迪格岛德阿让花岗岩海滩", "普拉兰岛拉齐奥白沙滩", "马埃岛巴耶拉扎尔果冻海"],
  croatia: ["杜布罗夫尼克红瓦海墙全景", "十六湖国家公园翡翠瀑布", "赫瓦尔岛亚得里亚海日落"],
  amalfi: ["阿马尔菲彩色悬崖海岸暮色", "拉韦洛 (Ravello) 云端海景露台", "西西里陶尔米纳古剧场与埃特纳火山"],
  greece: ["圣托里尼伊亚蓝白悬崖", "雅典卫城帕特农神庙石柱", "扎金索斯沉船湾碧蓝海湾"],
  maldives: ["印度洋居民岛拖尾白沙滩", "南阿里环礁野生鲸鲨共游", "马代珊瑚环礁玻璃海"],
  spain: ["格拉纳达阿尔罕布拉宫与雪山", "百米悬崖龙达新桥 (Puente Nuevo)", "马略卡岛 Caló des Moro 果冻海湾"],
  zanzibar: ["桑给巴尔农圭 (Nungwi) 白沙滩", "姆内姆巴 (Mnemba) 环礁珊瑚海", "石头城印度洋木帆船日落"],
  prague: ["布拉格查理大桥晨雾日出", "克鲁姆洛夫 (CK) 红瓦童话弯道", "波兰塔特拉山海洋之眼冰川湖"],
  trabzon: ["乌宗湖 (Uzungöl) 松林木屋", "绝壁千年苏梅拉修道院", "艾德尔 (Ayder) 高原云雾草甸"],
  armenia: ["深坑修道院与亚拉腊圣山同框", "沃罗坦大峡谷与塔特夫缆车", "高海拔塞凡湖冬日蓝冰"],
  baku: ["巴库滨海大道与火焰塔地标", "扎哈·哈迪德阿利耶夫文化中心", "巴库老城千年古城墙"],
  oman: ["瓦迪沙布 (Wadi Shab) 翡翠峡谷", "阿曼太阳山大峡谷绝壁", "塞拉莱季风季 Wadi Darbat 瀑布"],
  saudi: ["埃尔奥拉 (AlUla) 纳巴泰石墓群", "大象岩红岩荒漠暮色", "吉达 Al-Balad 千年木格窗老城"],
  southafrica: ["桌山步道远眺狮子头与大西洋", "博尔德斯海滩野生非洲企鹅", "查普曼悬崖绝美海景公路"],
  namibia: ["死亡谷 (Deadvlei) 千年枯树与红沙丘", "苏丝斯黎 (Sossusvlei) 巨型红沙丘", "埃托沙国家公园野生大象"],
  balkans: ["波黑莫斯塔尔古桥夜景", "黑山科托尔峡湾绝壁教堂", "阿尔巴尼亚 Ksamil 果冻蓝海岸"],
  tunisia: ["西迪布赛义德蓝白悬崖小镇", "埃尔杰姆古罗马斗兽场", "突尼斯撒哈拉金色沙海"],
  srilanka: ["埃拉 (Ella) 茶园高山九孔桥", "天空之城狮子岩 (Sigiriya)", "米瑞莎椰林日落与冲浪海岸"]
};

const RAW_DESTINATIONS = [
  // ==================== S TIER (12: #00 - #11) ====================
  {
    id: "cairo", rank: 0, tier: "S", iata: "CAI", name: "埃及 · 开罗", en: "Cairo & Giza Pyramids", country: "埃及",
    coords: [30.0444, 31.2357], duration: "3–4天", budget: "¥3,000–3,800", budgetNum: 3300, flightHrs: 4,
    bestTime: "10月–次年4月", seasons: ["Q1", "Q4"], visa: "落地签 $30 USD (2027起$33)",
    awe: 5, ease: 5, tags: ["免签", "古文明", "3-4天"],
    summary: "古代世界七大奇迹唯一现存者吉萨金字塔、大埃及博物馆新馆与千年哈利利市集。",
    why: "阿布扎比直飞开罗仅 4 小时，廉航往返经常 ¥1,500–2,000，是独行者练手「3夜4天低成本跨国短途」的终极范本。",
    itinerary: [
      "<strong>Day 1：</strong>落地开罗机场银行窗口办落地签 → 萨拉丁城堡与阿里清真寺俯瞰老城日落 → 哈利利百年市集喝薄荷茶、逛 El Fishawy 百年咖啡馆。",
      "<strong>Day 2：</strong>清晨 7:45 赶第一批进吉萨金字塔群与狮身人面像（避开烈日与旅游大巴）→ 下午深度逛大埃及博物馆 (GEM) 图坦卡蒙与拉美西斯巨像大厅。",
      "<strong>Day 3：</strong>悬空教堂与科普特老区 + 埃及国家文明博物馆（皇家木乃伊厅）→ Zamalek 岛精品咖啡馆休整 → 尼罗河三角帆船日落。",
      "<strong>Day 4：</strong>早逛伊斯兰开罗 Al-Muizz 百年老街，轻松飞返阿布扎比。"
    ],
    soloGuide: {
      transport: "全程用 <strong>Uber / InDrive</strong> 绑外币卡明码标价（机场到市区约 ¥40–60，省去口角）；在埃及机场直接买 <strong>Orange / Vodafone</strong> 实体 SIM（10GB 约 ¥40），随时查车牌核对阿拉伯数字。",
      stay: "独行首选 <strong>Zamalek 岛</strong>（使馆区、安全安静、咖啡馆密布）或 <strong>Downtown 解放广场</strong>高分精品青旅（如 Wake Up! Cairo / Dahab Hostel）；吉萨景观酒店可留 1 晚拍金字塔日出。",
      hacks: "参考 <strong>r/solotravel</strong> 开罗铁律：在金字塔内对所有主动自称「官方工作人员」查票或指路的人微笑说 <em>La Shukran</em>（不用谢）径直走开；下载 <strong>VoiceMap</strong> 离线语音导览替代景区野导游；开罗地铁 3 号线已直通 Zamalek 且有女性专用车厢。"
    },
    tips: [
      "埃及机场银行窗口单次落地签贴纸 2026 年为 <strong>$30 USD 现金</strong>（开罗机场也提供 $36 刷卡通道）；官方计划 2027 年 1 月起调整至 $33 USD，行前备好平整美元现钞。",
      "吉萨景区门票与大埃及博物馆均推行无现金刷卡购票，请随身携带 Visa/Mastercard 实体卡或提前在官网买好电子票。"
    ]
  },
  {
    id: "dolomites", rank: 1, tier: "S", iata: "VCE", name: "意大利 · 多洛米蒂徒步", en: "Dolomites · Seceda & Tre Cime", country: "意大利",
    coords: [46.5750, 11.6710], duration: "4–5天", budget: "¥6,800–9,800", budgetNum: 6800, flightHrs: 6.5,
    bestTime: "6月底–9月底 (9月中最佳)", seasons: ["Q3"], visa: "申根签 (AUH本地递签)",
    awe: 5, ease: 4, tags: ["申根", "避暑", "徒步"],
    summary: "锯齿状白云石雪峰、高山缆车直达草甸与富纳斯山谷雪山孤寂教堂，地球徒步颜值天花板。",
    why: "阿布扎比 6–9 月酷热难耐时，这里正是 18–24°C 的阿尔卑斯盛夏绿野。迪拜直飞威尼斯落地仅 2 小时车程、阿布扎比直飞米兰 3.5 小时即达核心山谷，比瑞士便宜约 35% 且公共交通与缆车极其发达。",
    itinerary: [
      "<strong>Day 1：</strong>DXB 直飞威尼斯 (VCE) 坐直达大巴或提车赴西线核心小镇 Ortisei（或 AUH 飞米兰转火车到 Bolzano 再坐 350 路公交）。",
      "<strong>Day 2（西线封神）：</strong>坐缆车直上 Seceda 刀锋山拍锯齿脊线 → 徒步至 Pieralongia 牧场喝鲜奶 → 下午 Alpe di Siusi 休斯高原草甸 → 傍晚富纳斯山谷 (Val di Funes) 拍圣约翰教堂日落。",
      "<strong>Day 3（翡翠湖转场）：</strong>翻越 Passo Gardena 盘山公路 → 打卡 Lago di Braies 布莱耶斯翡翠湖（早 8 点前湖面最平）→ 入住东线 Cortina d'Ampezzo。",
      "<strong>Day 4（东线经典）：</strong>走 Tre Cime 三峰 10km 环线 + Cadini di Misurina 魔戒尖峰观景台（必去机位）。",
      "<strong>Day 5：</strong>早起走牛奶蓝冰川湖 Lago di Sorapis（往返 4h），午后返回威尼斯机场飞返阿联酋。"
    ],
    soloGuide: {
      transport: "<strong>无车独行完全可行！</strong>威尼斯机场坐 <strong>Cortina Express / ATVO</strong> 巴士 2h 直达 Cortina；入住南蒂罗尔合作民宿免费领 <strong>Südtirol Guest Pass</strong>，全省公交（350/442/444 路）与区域火车全免费，省下独行租车费与每天 €20–30 停车费。",
      stay: "西线住 <strong>Ortisei</strong>（步行即到 Seceda 与休斯高原两大缆车站，餐厅集中）；东线住 <strong>Cortina</strong> 或 <strong>Dobbiaco (Toblach)</strong>（高分青旅/单人间多，444 路公交直达三峰起点 Rifugio Auronzo）。",
      hacks: "强烈建议下载 <strong>AllTrails / Komoot</strong> 与 <strong>Südtirolmobil App</strong> 查实时班车；独行徒步优先走标记清晰的 <strong>Alta Via 1</strong> 精华段，中午直接在山屋 (Rifugio) 吃一盘 ¥110 的肉酱意面配苹果派，比山下餐厅更有氛围。"
    },
    tips: [
      "强烈避开 8 月中旬意大利 Ferragosto 全民假期（严重堵车且住宿翻倍）；6 月底–7 月中旬野花盛开、9 月中旬人少且初秋金黄层次最绝。",
      "高山缆车 6 月下旬才全面开放，买 Supersummer 多日缆车通票比单买省很多；Lago di Braies 旺季 9:30–16:00 需提前官网预约通行/公交位。"
    ]
  },
  {
    id: "iceland", rank: 2, tier: "S", iata: "KEF", name: "冰岛 · 蓝冰洞、极光与火山环岛", en: "Iceland · Glaciers, Aurora & Ring Road", country: "冰岛",
    coords: [64.1466, -21.9426], duration: "7–9天", budget: "¥13,500–19,500", budgetNum: 13500, flightHrs: 10,
    bestTime: "6–8月自驾高地 / 10–3月蓝冰洞与极光", seasons: ["Q1", "Q3", "Q4"], visa: "申根签 (AUH本地递签)",
    awe: 5, ease: 4, tags: ["申根", "避暑", "徒步", "7-9天"],
    summary: "冰火交织的外星星球：草帽山极光、瓦特纳蓝冰洞、杰古沙龙冰河湖与数百座瀑布火山。",
    why: "全球治安第一的独行天花板！从阿布扎比经伦敦/法兰克福/哥本哈根一转仅约 10–11 小时即达雷克雅未克，比从国内动辄 20+ 小时转机省下整整一天体力，无论夏看午夜太阳还是冬钻天然蓝冰洞都无可替代。",
    itinerary: [
      "<strong>Day 1：</strong>飞抵凯夫拉维克 (KEF) 提车或坐 Flybus 进雷克雅未克 → 打卡哈尔格林姆斯教堂与 Sky Lagoon 海景地热温泉解乏。",
      "<strong>Day 2（黄金圈 + 瀑布群）：</strong>辛格韦德利板块裂缝 → 间歇泉 Geysir → 黄金瀑布 → 南下塞里雅兰水帘瀑布与斯科加彩虹瀑布，住维克镇 (Vík)。",
      "<strong>Day 3（黑沙滩与冰川）：</strong>清晨拍雷尼斯黑沙滩玄武岩柱 → 索尔黑马冰川徒步 → 抵达瓦特纳冰川区住 Höfn 吃小龙虾。",
      "<strong>Day 4（蓝冰洞巅峰）：</strong>冬季钻瓦特纳天然蓝冰洞（夏季改乘水陆两栖船）→ 杰古沙龙冰河湖 (Jökulsárlón) 与钻石黑沙滩看碎冰入海。",
      "<strong>Day 5–6（斯奈山半岛）：</strong>开往「冰岛缩影」斯奈山半岛 → 草帽山瀑布 (Kirkjufellsfoss) 蹲日落与极光 → 黑教堂 Búðir 与海崖步道。",
      "<strong>Day 7–8：</strong>夏季可加玩内陆高地兰德曼纳劳卡 (Landmannalaugar) 彩色流纹岩山脉，最后返雷克雅未克飞回。"
    ],
    soloGuide: {
      transport: "<strong>独行拼车/小团神器：</strong>不自驾可在雷克雅未克报 <strong>NiceTravel / Arctic Adventures / Troll</strong> 的 2–3 天南岸+斯奈山小巴团（全程含住宿接送，极易认识欧美独行客）；若自驾，出发前在 <strong>r/VisitingIceland</strong> 或 <strong>Samferda.is</strong> 找搭子均摊四驱车油费。",
      stay: "雷克雅未克首选 <strong>KEX Hostel</strong>（旧饼干厂改造，大堂酒吧社交氛围拉满）或 <strong>Loft HI Hostel</strong>；南岸小镇选带公用厨房的 HI 青旅（如 Vík / Höfn），一晚床位 ¥300–450。",
      hacks: "餐饮省钱铁律：落地直奔粉红猪超市 <strong>Bónus</strong> 或 <strong>Krónan</strong> 采购三文鱼、Skyr 酸奶与速食汤，每天伙食压在 ¥120 以内；冰岛全境自来水是顶级冰川水直接喝；每日出行前必刷 <strong>road.is</strong>（实时封路）、<strong>vedur.is</strong>（风速与极光指数）与 <strong>SafeTravel.is</strong>。"
    },
    tips: [
      "冰岛冬季风速常达 20m/s+，开车门务必双手紧握防大风吹折铰链（基础车险不赔风损），租车强烈建议买齐含碎石/沙尘险的 Zero Excess 全险。",
      "天然蓝冰洞仅在 11 月至次年 3 月开放且必须跟持牌向导进入；极光季（9月底–3月）住郊外木屋比住市区概率高得多。"
    ]
  },
  {
    id: "jordan", rank: 3, tier: "S", iata: "AMM", name: "约旦 · 佩特拉与火星沙漠", en: "Petra · Wadi Rum · Dead Sea", country: "约旦",
    coords: [30.3285, 35.4444], duration: "4天", budget: "¥4,400–6,400", budgetNum: 4400, flightHrs: 3,
    bestTime: "3–5月、9–11月", seasons: ["Q1", "Q2", "Q4"], visa: "Jordan Pass 免落地签费",
    awe: 5, ease: 5, tags: ["免签", "古文明", "徒步", "3-4天"],
    summary: "世界新七大奇迹佩特拉玫瑰古城、《沙丘》火星沙漠星空营地与死海漂浮。",
    why: "从国内飞约旦动辄 13–18 小时且机票昂贵；从阿布扎比直飞安曼仅 3 小时，用 4 天小长假就能集齐玫瑰古城、火星荒漠与地球最低点三大奇观。",
    itinerary: [
      "<strong>Day 1：</strong>AUH 直飞安曼 (AMM) → 赴死海体验黑泥浴与漂浮日落 → 傍晚南下住佩特拉 (Wadi Musa)。",
      "<strong>Day 2（佩特拉暴走日）：</strong>清晨 6:00 第一批进蛇道 (Siq) 拍无人卡兹尼神殿 → 走后门路线或徒步爬 800 级台阶上宏伟的修道院 (Monastery) → 晚间若逢周一/三/四可看佩特拉之夜。",
      "<strong>Day 3（火星沙漠）：</strong>上午赴瓦迪拉姆 (Wadi Rum) → 报贝都因四驱皮卡深入红沙丘与天然石桥 → 入住全景星空帐篷吃地坑焖烤餐 (Zarb)。",
      "<strong>Day 4：</strong>看沙漠日出 → 沿沙漠公路返回安曼逛彩虹街吃现烤甜点 Knafeh，晚班机直飞返回。"
    ],
    soloGuide: {
      transport: "<strong>无车独行零压力：</strong>官网预订 <strong>JETT Bus</strong> 空调旅游大巴（安曼 06:30 发车直达佩特拉仅 10 JOD / ¥100，佩特拉→瓦迪拉姆有每日清晨拼车小巴 10 JOD）；安曼市区全程用 <strong>Uber / Careem</strong>。",
      stay: "佩特拉住 <strong>Nomads Hotel Petra</strong>（天台夜景赞、极易拼伴走后门路线）；安曼住 <strong>Jabal Amman / 彩虹街</strong>周边精品青旅（如 Carob Hostel）；瓦迪拉姆选评价 9.5+ 的贝都因家族营地（通常含 1 晚住宿+早晚餐+拼车吉普）。",
      hacks: "<strong>英文户外社区秘籍（Petra Back Door Route）：</strong>不想原路往返爬 800 级台阶？从 Little Petra 坐景区接驳车走后门步道进修道院，全程下坡反穿到卡兹尼神殿，风景绝美且体力省一半！安曼免费跟 <strong>GuruWalk</strong> 徒步团逛罗马剧场与城堡山。"
    },
    tips: [
      "出发前务必在官网 <a class=\"inline-link\" href=\"https://www.jordanpass.jo\" target=\"_blank\" rel=\"noopener noreferrer\">jordanpass.jo</a> 购买 Jordan Pass（70 JOD 起）：只要在约旦停留满 <strong>2 晚（3 天）及以上</strong>，即可免除 40 JOD 落地签费，并打包佩特拉（单买 50 JOD）与瓦迪拉姆门票。",
      "出行前留意中东区域实时空域与航司运行公告，优先在航司官网直订可退改机票。"
    ]
  },
  {
    id: "luxor", rank: 4, tier: "S", iata: "LXR", name: "埃及 · 卢克索神庙深度", en: "Luxor · Karnak & Valley of Kings", country: "埃及",
    coords: [25.6872, 32.6396], duration: "3–4天", budget: "¥3,500–4,800", budgetNum: 3500, flightHrs: 6.5,
    bestTime: "10月底–次年3月", seasons: ["Q1", "Q4"], visa: "落地签 $30 USD (2027起$33)",
    awe: 5, ease: 4, tags: ["免签", "古文明", "3-4天"],
    summary: "全球最大露天博物馆：帝王谷彩色法老陵墓、卡尔纳克巨柱神庙与全球最平价日出热气球。",
    why: "已刷完开罗的话，把卢克索单独切片深度玩透！从阿布扎比无直飞 LXR 航班，但可走「AUH 飞开罗转内陆 1h 抵 LXR」或「AUH 直飞红海赫尔格达/索哈杰包车 2.5–3.5h」双方案，避开 10 小时夜火车折腾。",
    itinerary: [
      "<strong>Day 1：</strong>AUH 经开罗转机抵卢克索 (LXR)（或飞索哈杰 HMB 陆路约 2.5h 抵卢克索）→ 傍晚逛金色灯光下的卢克索神庙与狮身人面像大道。",
      "<strong>Day 2（西岸巅峰）：</strong>凌晨 4:45 坐尼罗河西岸第一飞日出热气球（约 ¥350–500/人）→ 落地直奔帝王谷（强烈加购拉美西斯五/六世彩绘墓 KV9 与塞提一世墓）+ 哈特谢普苏特女王神庙 + 哈布城。",
      "<strong>Day 3（东岸震撼）：</strong>早 6:30 赶第一批进卡尔纳克神庙拍无人 134 根巨柱大厅 → 下午包车北上 1.5h 打卡色彩保存最完好的丹达拉神庙 (Dendera) → 尼罗河三角帆船日落。",
      "<strong>Day 4：</strong>漫步卢克索博物馆，轻松飞返阿布扎比。"
    ],
    soloGuide: {
      transport: "<strong>航线实操提醒：</strong>AUH 目前无直飞卢克索 (LXR) 航班，最快方案是 <strong>AUH→CAI 转 EgyptAir/Air Cairo（全程约 6.5h）</strong>，或买 AUH→索哈杰 (HMB) 廉航再提前约正规专车 2.5h 直达酒店；东西岸过河坐本地公共渡轮仅 <strong>10 埃镑 (¥1.5)</strong>，比私船便宜十倍！",
      stay: "<strong>r/solotravel 一致强推住西岸 (West Bank / Gezira)：</strong>安静无拉客、打开窗就是尼罗河与帝王谷山崖，价格比东岸便宜 30%（如 Nefertiti / Bob Marley Peace Hotel 都是独行者社交聚集地）。",
      hacks: "西岸神庙分散且无 Uber，在青旅群或前台拼 2–3 位独行客合包一天空调车（整车约 $25–30，人均不到 ¥70），或直接租电动自行车慢骑西岸农田与哈布城；热气球提前 1 天在 GetYourGuide 或青旅订 First Flight（Sunrise 班次光线最绝）。"
    },
    tips: [
      "卢克索 5–9 月酷热达 42–46°C 且神庙几乎无遮挡，务必锁在 11–3 月凉季前往。",
      "帝王谷与神庙同样全面刷卡无现金购票；想拍空无一人的卡尔纳克巨柱大厅，务必早 6:00 开门即入场。"
    ]
  },
  {
    id: "dahab", rank: 5, tier: "S", iata: "SSH", name: "埃及 · 沙姆与达哈卜深潜", en: "Dahab Blue Hole & Red Sea Diving", country: "埃及",
    coords: [28.5091, 34.5136], duration: "4天", budget: "¥3,500–4,500", budgetNum: 3500, flightHrs: 3.5,
    bestTime: "3–5月、9–11月 (全年可潜)", seasons: ["Q2", "Q4"], visa: "南西奈15天免签(须直飞SSH)",
    awe: 5, ease: 5, tags: ["免签", "潜水", "3-4天"],
    summary: "OW 潜证平价圣地：红海玻璃水珊瑚墙、达哈卜蓝洞与峡谷岸潜，顺手升 AOW。",
    why: "从迪拜直飞沙姆沙伊赫仅 3.5 小时，省去开罗往返 14 小时沙漠夜巴。达哈卜岸潜一潜仅约 ¥200–300，极具波西米亚数字游民氛围，性价比远超东南亚与大堡礁。",
    itinerary: [
      "<strong>Day 1：</strong>DXB 乘 flydubai 直飞沙姆沙伊赫 (SSH) → 约车 1h 沿红海沙漠公路抵达哈卜 (Dahab) → 潜店试装备、海边坐地毯吃炭烤海鱼。",
      "<strong>Day 2（经典两潜）：</strong>上午潜 Lighthouse 珊瑚花园适应耳压 → 下午潜 Canyon 水下光柱峡谷，感受红海 30 米能见度。",
      "<strong>Day 3（蓝洞打卡）：</strong>上午打卡 Blue Hole 蓝洞 + Bells 悬崖放流（OW 严格按深度规范沿外墙安全潜游，切勿贸然下穿拱门）→ 下午可选 Islands 珊瑚迷宫第三潜。",
      "<strong>Day 4（禁飞日）：</strong>严格遵守深潜后 24 小时禁飞准则！白天在 Lighthouse 海边咖啡馆写论文晒太阳，或前一晚夜爬西奈山看日出 → 傍晚返沙姆飞回。"
    ],
    soloGuide: {
      transport: "落地沙姆沙伊赫机场 (SSH) 别坐黑车，提前让达哈卜潜店或酒店安排接机（固定价约 $30–35/车，在潜店群里很容易拼到同航班潜友均摊）；达哈卜镇上全程步行或骑单车，去潜点由潜店皮卡免费拉过去。",
      stay: "独行潜水客强烈推荐住 <strong>Lighthouse 或 Eel Garden</strong> 区域（走路 3 分钟到所有顶级潜店与海边餐厅），首选带自家潜店与公共天台的 <strong>Rafiki Hostels / Deep Blue Divers</strong>，一个人完全不孤单。",
      hacks: "达哈卜是全球独行自由潜与水肺客大本营：直接报 <strong>Fun Dive 套餐</strong>（潜店自动帮你配同级 Buddy 潜伴），2 天 5 潜升级 PADI AOW 含证仅约 ¥1,800–2,200；海边 <strong>Everyday Café / Ralph's German Bakery</strong> 是独行数字游民办公社交据点。"
    },
    tips: [
      "<strong>免签政策精确说明：</strong>仅限乘国际航班<strong>直飞落地沙姆沙伊赫 (SSH)</strong> 且只在南西奈（沙姆/达哈卜/努韦巴/圣凯瑟琳）停留，可在入境柜台免费盖官方 <strong>Sinai Only 15 天免签章</strong>（若要飞开罗或去拉斯穆罕默德陆地以外则需贴 $30 落地签）。",
      "务必带好 OW 电子潜证、潜水日志与减压表/电脑表，最后一潜结束至起飞至少预留 24 小时。"
    ]
  },
  {
    id: "cappadocia", rank: 6, tier: "S", iata: "NAV", name: "土耳其 · 卡帕多奇亚热气球与奇岩", en: "Cappadocia · Göreme Balloons & Valleys", country: "土耳其",
    coords: [38.6431, 34.8289], duration: "3–4天", budget: "¥3,800–5,500", budgetNum: 3800, flightHrs: 5.5,
    bestTime: "4–6月、9–11月", seasons: ["Q2", "Q4"], visa: "90天免签",
    awe: 5, ease: 5, tags: ["免签", "古文明", "徒步", "3-4天"],
    summary: "地球上最具童话感的月球地貌：清晨百只热气球同时升空、千年洞穴酒店、地下城与红玫瑰谷徒步。",
    why: "90 天免签加上阿联酋经安卡拉/伊斯坦布尔短转即达内夫谢希尔 (NAV) 或开塞利 (ASR)，3–4 天即可体验热气球、洞穴酒店与绝美火山岩峡谷徒步，把卡帕独立切片玩才不赶路。",
    itinerary: [
      "<strong>Day 1：</strong>飞抵 NAV/ASR 坐机场拼车接驳进格雷梅 (Göreme) 入住洞穴酒店 → 下午走爱情谷 (Love Valley) 奇岩步道 → 傍晚登日落观景台看玫瑰谷变色。",
      "<strong>Day 2（热气球巅峰）：</strong>凌晨 5 点飞上高空看上百只热气球与火山岩日出（预留次日作为天气备选！）→ 上午补觉 → 下午徒步红谷 & 玫瑰谷 (Red & Rose Valley) 串联秘密岩洞教堂。",
      "<strong>Day 3（地下城与全景）：</strong>报绿线拼车小团探秘代林库尤 (Derinkuyu) 八层地下城 + 厄赫拉热峡谷 (Ihlara Valley) 溪谷徒步 → 登乌奇萨城堡 (Uçhisar) 制高点看全景。",
      "<strong>Day 4：</strong>早起在洞穴露台喝土耳其红茶再拍一次清晨气球群，轻松返机场飞回阿布扎比。"
    ],
    soloGuide: {
      transport: "<strong>完全无需租车！</strong>落地 NAV 或 ASR 机场直接预订 <strong>共享机场小巴 (Shuttle)</strong> 约 €10–12 送到格雷梅酒店门口；格雷梅、爱情谷、红谷、帕夏贝与乌奇萨之间完全靠双脚徒步 + 每半小时一班的 <strong>Dolmuş</strong> 本地小巴（¥6/次）无缝衔接。",
      stay: "独行必住 <strong>格雷梅 (Göreme) 镇中心山坡上的洞穴青旅/民宿</strong>（如 Sato Cave / Homestay Cave Hostel），既能步行去所有峡谷入口，清晨不用打车就能在自家露台直接拍漫天气球。",
      hacks: "<strong>英文攻略省钱干货：</strong>不要花 €50 报旅行社红线团！红线核心景点（露天博物馆、爱情谷、红玫瑰谷、乌奇萨）全在步行/公交半径内，用 <strong>AllTrails / Maps.me</strong> 自己走免费又没人催；只把预算花在 <strong>热气球 + 绿线地下城拼车团</strong> 上。热气球务必排在 <strong>抵达后的第一个清晨</strong>，一旦因风停飞还有次日补飞机会！"
    },
    tips: [
      "热气球价格淡旺季浮动大（€120–260），优先选老牌大社（Royal / Butterfly / Kapadokya Balloons），行前确认是否免费提供酒店接送与停飞全额退款。",
      "4–5 月和 9–10 月气温宜人且起飞率最高；冬季下雪配热气球极梦幻，但停飞率较高建议至少住满 3 晚。"
    ]
  },
  {
    id: "safari", rank: 7, tier: "S", iata: "NBO", name: "东非 · 肯尼亚/坦桑动物大迁徙", en: "Maasai Mara & Serengeti Safari", country: "肯尼亚 / 坦桑尼亚",
    coords: [-1.5000, 35.1400], duration: "7–9天", budget: "¥15,000–24,000", budgetNum: 15000, flightHrs: 5,
    bestTime: "7–10月过河 / 1–2月产崽", seasons: ["Q1", "Q3"], visa: "肯尼亚eTA $30 / 坦桑$50",
    awe: 5, ease: 4, tags: ["避暑", "7-9天"],
    summary: "百万角马天河之渡、非洲五霸近距离游猎与乞力马扎罗雪山下的野生象群。",
    why: "从中国飞东非往返机票常年 ¥8,000+ 且耗时 16–20 小时；阿布扎比/迪拜直飞内罗毕仅 5 小时，直接省下大几千机票和整两天舟车劳顿。",
    itinerary: [
      "<strong>高性价比线（肯尼亚 7 天 · ¥1.5–2.0万）：</strong>AUH 直飞内罗毕 → 安博塞利国家公园（2天拍乞力马扎罗雪山象群）→ 纳瓦沙湖乘船看河马与地狱之门骑行 → 马赛马拉核心保护区（3天追狮群、猎豹与马拉河角马过河）。",
      "<strong>顶配史诗线（坦桑北线 7–8 天 · ¥1.8–2.4万）：</strong>飞乞力马扎罗机场 (JRO) → 塔兰吉雷大象与猴面包树 → 塞伦盖蒂大草原（3天）→ 恩戈罗恩戈罗火山口（1天看齐非洲五霸）。"
    ],
    soloGuide: {
      transport: "<strong>独行告别昂贵单房差与包车费：</strong>直接在 <strong>SafariBookings.com</strong> 筛选 <em>Group Joining Safari</em>，或在内罗毕/阿鲁沙通过 <strong>G Adventures / Intrepid / 本地口碑社</strong> 拼 6 人陆地巡洋舰团，单人分摊后比私人团便宜 50% 以上！",
      stay: "内罗毕过渡晚住 <strong>Westlands / Karen</strong> 安全高分区（如 Wildebeest Eco Camp，专为 Safari 独行客打造的社交营地）；坦桑阿鲁沙住 <strong>Arusha Backpackers / Banana Farm</strong>，落地就能现场拼团。",
      hacks: "<strong>2026 门票避坑核算：</strong>马赛马拉已实行季节阶梯票价——<strong>7–12 月旺季 $200/12小时天，1–6 月淡季 $100/天</strong>！如果不在乎马拉河过河，5–6 月或 1–2 月去不仅门票腰斩、营地便宜 40%，动物密度依然极高；一定要确认报价是 <strong>4x4 Land Cruiser 陆巡</strong>（不是面包车）且已含全部保护区门票，并备好望远镜 + 防尘魔术头巾。"
    },
    tips: [
      "马赛马拉保护区门票已大幅调涨（7–12 月旺季 $200/人/天），预订拼团时务必核对合同是否全包 Park Fees，避免进门被二次加收。",
      "肯尼亚行前至少 5 天在官网申请 eTA ($30)；坦桑尼亚建议提前办电子签，并确认是否需出示黄热病疫苗小黄本（仅从疫区转机时要求）。"
    ]
  },
  {
    id: "switzerland", rank: 8, tier: "S", iata: "ZRH", name: "瑞士 · 少女峰与马特洪峰", en: "Zermatt Matterhorn & Jungfrau Alps", country: "瑞士",
    coords: [46.0207, 7.7491], duration: "4–5天", budget: "¥10,000–14,500", budgetNum: 10000, flightHrs: 6.5,
    bestTime: "6–9月徒步 / 1–3月滑雪", seasons: ["Q1", "Q3"], visa: "申根签 (AUH本地递签)",
    awe: 5, ease: 4, tags: ["申根", "避暑", "徒步"],
    summary: "格林德瓦梦幻山坡、劳特布龙嫩瀑布谷、采尔马特马特洪峰日照金山与湖面倒影。",
    why: "Etihad 每天从阿布扎比直飞苏黎世 (ZRH) 仅 6.5 小时，瑞士铁路无缝衔接雪山脚下完全无需租车，盛夏 48°C 飞去阿尔卑斯避暑极度治愈。",
    itinerary: [
      "<strong>Day 1：</strong>AUH 直飞苏黎世 → 火车 2h 抵因特拉肯/劳特布龙嫩 → 傍晚逛 72 条瀑布山谷与格林德瓦梦幻山坡。",
      "<strong>Day 2（少女峰区）：</strong>坐缆车上 First 山走悬崖步道 + 往返 2h 徒步巴克普湖 (Bachalpsee) → 下午去无车悬崖村米伦 (Mürren) 走北壁步道 (Northface Trail)。",
      "<strong>Day 3（马特洪峰）：</strong>乘景观火车 2.5h 抵无车环保小镇采尔马特 (Zermatt) → 坐 Gornergrat 齿轮火车 360° 近观马特洪峰与冰川。",
      "<strong>Day 4：</strong>清晨 6 点在 Kirchbrücke 桥头拍马特洪峰日照金山 → 走五湖徒步 (5-Seenweg) 拍 Stellisee 湖面倒影 → 晚返苏黎世。",
      "<strong>Day 5：</strong>逛苏黎世老城与湖畔，下午直飞回阿布扎比。"
    ],
    soloGuide: {
      transport: "<strong>全球最强独行铁路系统：</strong>下载 <strong>SBB Mobile App</strong> 开启 EasyRide 滑动上下车自动计费；4–5 天深度玩雪山，买 <strong>瑞士半价卡 (Swiss Half Fare Card, 120 CHF)</strong> + 提前在 SBB 抢 <strong>Saver Day Pass</strong>（早鸟低至 29 CHF）比买全价 Swiss Travel Pass 轻松省 ¥1,000+。",
      stay: "独行预算救星：<strong>Swiss Youth Hostels</strong> 官方青旅体系干净如星级酒店且全配厨房（强推 <strong>Grindelwald Youth Hostel</strong>、<strong>Zermatt Youth Hostel</strong> 窗外直面马特洪峰，或劳特布龙嫩的 <strong>Valley Hostel</strong>），旺季务必提前 2 个月锁床位。",
      hacks: "<strong>Rick Steves & 英文社区省钱经：</strong>别花 200+ CHF 上人挤人的少女峰顶站 (Jungfraujoch)，改为半价上 <strong>First / Schilthorn / Männlichen→Kleine Scheidegg 经典全景徒步</strong>，视野同样封神且便宜 70%；餐食靠 <strong>Coop / Migros</strong> 超市烤鸡、奶酪三明治与傍晚 5 点后半价熟食，5 天轻松省下 ¥2,000。"
    },
    tips: [
      "瑞士单人旺季住宿与高山缆车成本逐年走高，4–5 天合理单人预算在 ¥10,000–14,500（住青旅+超市控餐可压近 ¥10,000）。",
      "所有喷泉（除非标注 Kein Trinkwasser）均为冰川饮用水，带个保温壶全天免费续杯。"
    ]
  },
  {
    id: "norway", rank: 9, tier: "S", iata: "OSL", name: "挪威 · 峡湾徒步 / 罗弗敦极光", en: "Norwegian Fjords & Lofoten Aurora", country: "挪威",
    coords: [68.2086, 13.8829], duration: "5–7天", budget: "¥11,000–16,000", budgetNum: 11000, flightHrs: 9,
    bestTime: "6–8月徒步 / 10–3月极光", seasons: ["Q1", "Q3", "Q4"], visa: "申根签 (AUH本地递签)",
    awe: 5, ease: 4, tags: ["申根", "避暑", "徒步"],
    summary: "夏看午夜太阳与布道石/恶魔之舌峡湾；冬追北极圈罗弗敦红色渔屋与漫天绿光。",
    why: "从国内飞北极圈罗弗敦需转机两次耗时 18–22 小时；从迪拜直飞奥斯陆 7 小时再转约 1.8 小时国内线直落北极圈，彻底摆脱长途倒时差。",
    itinerary: [
      "<strong>冬春极光线（5–6天 · 罗弗敦）：</strong>DXB 飞奥斯陆转 Evenes (EVE) 或博德渡轮 → 沿 E10 景观公路 → 住 Reine / Hamnøy 红色渔夫木屋 → 追极光、逛 Å 镇与 Henningsvær 孤岛球场、登 Reinebringen（冬季务必配专业冰爪）。",
      "<strong>盛夏避暑线（5–6天 · 西部峡湾）：</strong>飞卑尔根/斯塔万格 → 徒步吕瑟峡湾布道石 (Pulpit Rock, 4h) + 挑战恶魔之舌 (Trolltunga, 10h) + 盖朗厄尔/松恩峡湾高山火车 (Flåm)。"
    ],
    soloGuide: {
      transport: "<strong>无车也能玩转峡湾：</strong>下载 <strong>Entur App</strong> 统筹全挪威火车/渡轮/巴士；西部峡湾可自己拆买 <strong>Norway in a Nutshell</strong> 同样路线（Vy 火车 + Flåm 渡轮分订便宜 25%）；斯塔万格有直达大巴到布道石登山口。罗弗敦冬季独行不想开冰雪山路，可直接坐 <strong>Reis Nordland 300 路公交</strong> 串联 Svolvær–Reine–Å 镇，或报当地极光摄影小巴团。",
      stay: "挪威独行住宿高性价比选 <strong>HI Norway 青旅 / DNT 挪威徒步协会山屋</strong>；罗弗敦强烈推荐住 <strong>Stamsund / Ballstad</strong> 独行友好青旅，或提前抢 Reine 淡季带厨房的单人小木屋 (Rorbu)。",
      hacks: "利用挪威 <strong>Allemannsretten（野外漫游权）</strong> 合法免费徒步；超市买 <strong>REMA 1000 / Kiwi</strong> 鲜切三文鱼、鱼饼配面包，自己做饭每天餐费可压在 ¥100 左右；挪威几乎 100% 无现金，全程 Apple Pay / Visa 即可，完全不用换克朗现金。"
    },
    tips: [
      "挪威单人旺季租车与住宿偏贵，5–7 天单人实际预算约 ¥11,000–16,000；提前 2–3 个月买 <strong>Norwegian / SAS</strong> 国内段机票能省一大笔。",
      "冬季走 Reinebringen 石阶结冰极滑，务必租赁冰爪 (Microspikes) 并携带头灯，风雪预警日果断放弃登顶。"
    ]
  },
  {
    id: "istanbul", rank: 10, tier: "S", iata: "IST", name: "土耳其 · 伊斯坦布尔纯玩", en: "Istanbul · Crossroads of Empires", country: "土耳其",
    coords: [41.0082, 28.9784], duration: "4天", budget: "¥3,500–4,800", budgetNum: 3500, flightHrs: 4.5,
    bestTime: "4–5月、9–10月", seasons: ["Q2", "Q4"], visa: "90天免签",
    awe: 5, ease: 5, tags: ["免签", "古文明", "3-4天"],
    summary: "左手欧洲右手亚洲的帝国之都：圣索菲亚穹顶、博斯普鲁斯渡轮日落与老城慢行。",
    why: "中国普通护照享受 90 天免签（180天内累计），AUH 廉航直飞仅 4.5 小时，单拎 4 天慢逛这座跨洲历史名城不赶路最纯粹。",
    itinerary: [
      "<strong>Day 1（帝国轴线）：</strong>圣索菲亚大教堂（二楼游客层）+ 蓝色清真寺（免费）+ 地下水宫 → 傍晚去苏莱曼尼耶清真寺露台免费看金角湾日落。",
      "<strong>Day 2（欧亚跨洲日）：</strong>坐约 ¥8 的本地通勤渡轮横渡博斯普鲁斯海峡去亚洲区 Kadıköy 逛集市喝精品咖啡、去 Moda 海边草坪看夕阳 → 上午顺逛彩色社区 Balat。",
      "<strong>Day 3（皇宫与新城）：</strong>托普卡帕老皇宫或多尔玛巴赫切新皇宫 → 独立大街复古电车 → Karaköy 咖啡街区与加拉太塔夜景。",
      "<strong>Day 4：</strong>香料市场与大巴扎周边老巷淘红茶与开心果，下午飞返阿布扎比。"
    ],
    soloGuide: {
      transport: "<strong>全城一张卡走天下：</strong>落地机场直接坐 <strong>M11 地铁</strong> 或 <strong>Havaist 机场大巴</strong> 进城，在地铁售票机买一张 <strong>Istanbulkart</strong>，地铁、T1 观光电车、缆车与跨洲公共渡轮 (Şehir Hatları) 全通刷！市区坚决拒绝路边招手出租车，必打车时只用 <strong>Uber（内置黄色计价车）</strong>。",
      stay: "<strong>r/solotravel 一致建议避开 Sultanahmet 夜间冷清区：</strong>独行首选 <strong>Karaköy / Galata</strong>（去老城电车 10 分钟、晚上咖啡馆与酒吧极安全热闹）或亚洲区 <strong>Kadıköy</strong>（本地年轻人聚集、物价低 30%、青旅氛围绝佳，如 Cheers Lighthouse / Bahaus / Moda 民宿）。",
      hacks: "下载 <strong>Rick Steves Audio Europe</strong> 免费听圣索菲亚、蓝色清真寺与大巴扎的英文深度语音导览；单人吃饭去本地人排队的 <strong>Lokanta（自选家常菜馆）</strong>，指菜点餐不踩坑、人均 ¥35 吃得很丰盛；警惕独立大街附近热情邀约「一起喝一杯」的陌生人（经典酒托套路）。"
    },
    tips: [
      "土耳其热门古迹外宾门票涨幅较大（托普卡帕/地下水宫/圣索菲亚等约 €25–50），建议精选 2–3 个核心场馆，其余多体验免费清真寺、海峡轮渡和街区漫步。",
      "周五中午礼拜时段清真寺暂停游客参观，排日程时避开周五 11:30–14:30。"
    ]
  },
  {
    id: "socotra", rank: 11, tier: "S", iata: "SCT", name: "也门 · 索科特拉岛", en: "Socotra · Dragon's Blood Island", country: "也门",
    coords: [12.4634, 53.8237], duration: "7–8天", budget: "¥18,000–24,000", budgetNum: 18000, flightHrs: 5.5,
    bestTime: "2–4月巅峰 (10–4月可去)", seasons: ["Q1", "Q2"], visa: "地接社代办专属纸质签",
    awe: 5, ease: 2, tags: ["徒步", "7-9天", "稀缺孤品"],
    summary: "37% 独有物种的外星地貌孤岛：巨型伞状龙血树森林、贴海白沙丘与天然悬崖泳池。",
    why: "地球上最难复制的外星孤岛秘境，而海湾地区正是前往索科特拉岛的唯一近距门户，趁在阿布扎比期间圆梦含金量拉满（综合门槛高但震撼度断层第一）。",
    itinerary: [
      "<strong>Day 1–2：</strong>经沙特吉达转乘也门航空周班抵哈迪布 (Hadibo) → Detwah 翡翠潟湖扎营 → 乘渔船前往无人 Shoab 白沙滩，沿途偶遇成群野生海豚。",
      "<strong>Day 3–4（龙血树秘境）：</strong>四驱越野车爬上 Diksam 高原与 Firhmin 森林，穿越数千棵百年龙血树 → 徒步 Wadi Dirhur 峡谷泳池。",
      "<strong>Day 5：</strong>南岸 Zahek 白沙丘 + Omak 印度洋海岸浮潜露营观银河。",
      "<strong>Day 6–7：</strong>攀爬 Arher 贴海巨型白沙丘看日出 → 徒步 Homhil 保护区泡面向阿拉伯海的天然石潭泳池 → Day 8 飞返。"
    ],
    soloGuide: {
      transport: "<strong>独行必须加入持牌拼团：</strong>岛上无独立公共交通，且机票与落地纸质签绑定，直接联系英文圈高口碑本地社（如 <strong>Socotra Eco-Tours / Welcome to Socotra / Socotra Pioneer</strong>）加入 6–10 人固定排期拼团，每人享独立帐篷且能大幅分摊越野车与向导费。",
      stay: "7 晚几乎全程为海边/高原露营（地接提供帐篷、睡垫与现做三餐），首晚或末晚通常在首府 Hadibo 简易旅馆洗澡充电；独行者自带轻薄睡袋内胆、充气枕与速干毛巾能瞬间提升睡眠幸福感。",
      hacks: "全岛无 ATM 且基本无刷卡，全团尾款与小费均须携带 <strong>2013 年后新版无折痕美元现金</strong>；岛上仅部分山脊有微弱信号，提前下好离线地图与 Kindle 电子书，带 20,000mAh 充电宝 + 车载充电头；6–9 月强季风封岛切勿预订。"
    },
    tips: [
      "<strong>2026 航线重要更新：</strong>此前 Air Arabia 从阿布扎比 (AUH) 直飞索科特拉的包机已停运；目前主力通道为经<strong>沙特吉达 (JED) 乘也门航空 (Yemenia) 周班</strong>（AUH→JED 约 2.5h，吉达飞岛上约 2.5h），机票须由持牌地接随团统一锁定。",
      "注意：若计划未来申请美国免签计划 (ESTA) 须留意也门入境记录影响，常规旅游签不受禁止但需如实申报。"
    ]
  },

  // ==================== A TIER (14: #12 - #25) ====================
  {
    id: "kazbegi", rank: 12, tier: "A", iata: "TBS", name: "格鲁吉亚 · 第比利斯与卡兹别克", en: "Tbilisi & Kazbegi Caucasus Peaks", country: "格鲁吉亚",
    coords: [42.6591, 44.6433], duration: "4天", budget: "¥3,200–4,200", budgetNum: 3200, flightHrs: 3.5,
    bestTime: "5–6月、9–10月 / 1–3月滑雪", seasons: ["Q1", "Q2", "Q4"], visa: "30天免签",
    awe: 4, ease: 5, tags: ["免签", "徒步", "3-4天"],
    summary: "高加索雪峰、云端孤傲的圣三一教堂、8000 年陶罐红酒与极低物价，周末随时起飞。",
    why: "Air Arabia Abu Dhabi 直飞第比利斯仅 3.5 小时且 30 天免签！综合震撼度虽略逊阿尔卑斯与冰岛，但性价比与便利度拉满——花 ¥3,500 玩出雪山质感，是阿布扎比周末说走就走的 A 级王者。",
    itinerary: [
      "<strong>Day 1：</strong>AUH 直飞第比利斯 (TBS) → 逛硫磺浴区、和平桥，坐缆车登纳里卡拉古堡看夜景 → 吃现烤灌汤包 (Khinkali) 配陶罐红酒。",
      "<strong>Day 2（军事大道）：</strong>沿格鲁吉亚军事大道北上 → 打卡安南努利翡翠湖古堡 + 俄格友谊纪念碑悬崖壁画 → 住卡兹别克直面雪山。",
      "<strong>Day 3（云端教堂）：</strong>清晨徒步（单程 1.5h）登海拔 2,170 米的 Gergeti 圣三一教堂拍雪峰同框 → 下午顺逛古都姆茨赫塔返回第比利斯。",
      "<strong>Day 4：</strong>上午逛干桥跳蚤市场淘复古物件，或参加红酒产区卡赫季 (Kakheti) 半日品酒团 → 傍晚直飞返回。"
    ],
    soloGuide: {
      transport: "市区打车用 <strong>Bolt / Yandex Go</strong>（10 分钟仅 ¥10–15）；去卡兹别克强烈推荐 <strong>Budget Georgia</strong> 拼车一日/两日团（约 ¥150），或在 <strong>gotrip.ge</strong> 明码标价订带司机专车沿途随停；预算极限党可去 Didube 车站坐本地 <strong>Marshrutka</strong> 小巴（15 GEL / ¥40 直达斯特潘茨明达）。",
      stay: "第比利斯独行封神据点：<strong>Fabrika Hostel</strong>（前苏联缝纫厂改造的潮人院落，满院咖啡馆与酒吧，全世界独行客云集）；卡兹别克选 Rooms Hotel 周边视野好的家庭民宿，价格仅 ¥250–350。",
      hacks: "第比利斯每天有免费的 <strong>Tbilisi Free Walking Tour</strong>（12:00 自由广场集合），逛完顺路找搭子去 <strong>Shavi Lomi / Pasanauri</strong> 拼桌点 Khachapuri 芝士船（一个人根本吃不完一整份！）；若时间多出 3 天，强烈加码更震撼的 <strong>斯瓦涅季 (Mestia–Ushguli)</strong> 徒步。"
    },
    tips: [
      "1–3 月军事大道上的古多里 (Gudauri) 滑雪场雪票约欧洲 1/3，冬季滑雪性价比极高，但暴雪天军事大道可能短暂封路。",
      "入境免签 30 天建议随身打印往返机票、酒店单与旅行保险备查。"
    ]
  },
  {
    id: "almaty", rank: 13, tier: "A", iata: "ALA", name: "哈萨克斯坦 · 阿拉木图与天山秘境", en: "Almaty · Charyn Canyon & Kaindy Lake", country: "哈萨克斯坦",
    coords: [43.2220, 76.8512], duration: "4–5天", budget: "¥3,600–5,200", budgetNum: 3600, flightHrs: 4.5,
    bestTime: "5–10月徒步 / 12–3月滑雪", seasons: ["Q1", "Q2", "Q3", "Q4"], visa: "30天互免签证",
    awe: 5, ease: 5, tags: ["免签", "徒步", "避暑", "3-4天"],
    summary: "天山北麓的雪山绿城：恰伦红岩大峡谷、凯因迪湖水下森林、科尔赛翡翠湖与平价琼布拉克雪场。",
    why: "阿布扎比 Etihad 与 Wizz/廉航系之外，Etihad 直飞阿拉木图 (ALA) 仅 4.5 小时且 <strong>30 天互免</strong>！把「美国大峡谷 + 瑞士雪山 + 冰川翡翠湖」打包在 4 天免签切片里，夏天凉爽避暑、冬天平价滑雪，全年能打。",
    itinerary: [
      "<strong>Day 1（雪山绿城）：</strong>AUH 直飞阿拉木图 (ALA) → 逛潘菲洛夫公园升天大教堂、绿色巴扎尝马肉熏肠与水果 → 傍晚坐缆车登 Kok Tobe 山顶看天山雪峰日落。",
      "<strong>Day 2（天山秘境两日团）：</strong>清晨出发赴「中亚科罗拉多」恰伦大峡谷 (Charyn Canyon) 走城堡谷 → 傍晚住萨蒂村 (Saty) 哈萨克民宿。",
      "<strong>Day 3（水下森林）：</strong>换乘苏联 UAZ 越野面包车深入凯因迪湖 (Kaindy Lake) 看倒生水中的云杉枯树林 → 下午徒步科尔赛一号湖 (Kolsai Lake) 返回阿拉木图。",
      "<strong>Day 4（高山冰川湖）：</strong>上午包车或徒步赴大阿拉木图湖 (Big Almaty Lake) 或坐缆车登海拔 3,200 米的琼布拉克 (Shymbulak) 滑雪场/高山徒步 → 晚班机飞返。"
    ],
    soloGuide: {
      transport: "市区全程用 <strong>Yandex Go</strong>（机场进城仅 ¥25，市区 ¥8–15）；去恰伦峡谷+科尔赛湖+凯因迪湖距离市区单程 300km，独行强烈推荐在 <strong>JoinMe.asia / Kolsay Tours / GetYourGuide</strong> 报 2 天 1 晚英文拼车小团（约 ¥650–850 全含车+民宿+三餐+越野换乘），性价比吊打包车。",
      stay: "独行住阿拉木图 <strong>Medeu / Dostyk 大道沿线</strong>（治安极佳、精品咖啡馆林立，步行可达缆车站与餐馆）；青旅推荐 <strong>Wanderlust Hostel / Almaty Backpackers</strong>，大堂每天都有人拼车去大阿拉木图湖。",
      hacks: "英文徒步圈宝藏路线：在阿拉木图装好 <strong>2GIS 地图</strong>（比 Google Maps 在中亚准确十倍，连公交和小径都有）+ <strong>AllTrails</strong>；去 Shymbulak 缆车坐 12 路公交从市中心直达 Medeu 站仅 ¥2；阿拉木图咖啡文化卷到飞起，单人去 <strong>JumpinGoat / Vanilla</strong> 办公写论文极惬意。"
    },
    tips: [
      "大阿拉木图湖 (BAL) 环保管制严禁普通燃油私家车直开至湖边，需坐合规电动接驳车或徒步上山（记得随身带护照原件备边防检查）。",
      "哈萨克斯坦移动支付高度普及，Visa/Mastercard 几乎全城可刷，换少量坚戈现金用于萨蒂村与绿色巴扎即可。"
    ]
  },
  {
    id: "nepal", rank: 14, tier: "A", iata: "KTM", name: "尼泊尔 · 安纳普尔纳雪山徒步", en: "Nepal · Annapurna Poon Hill & Pokhara", country: "尼泊尔",
    coords: [28.2096, 83.9856], duration: "6–8天", budget: "¥4,500–6,800", budgetNum: 4500, flightHrs: 4.5,
    bestTime: "3–4月杜鹃花季 / 10–12月通透雪季", seasons: ["Q1", "Q2", "Q4"], visa: "免签证费落地签(中国护照)",
    awe: 5, ease: 4, tags: ["免签", "徒步", "7-9天"],
    summary: "世界级喜马拉雅雪山徒步起点：博卡拉费瓦湖、布恩山/Mardi Himal 日照金山与加德满都佛塔烟火。",
    why: "Air Arabia Abu Dhabi <strong>AUH 直飞加德满都 (KTM) 仅 4.5 小时</strong>，且中国普通护照享<strong>免签证费旅游落地签</strong>！不用请 15 天假走 EBC，切片 6–8 天走布恩山 (Poon Hill) 或 Mardi Himal 轻徒步就能零距离仰望 8,000 米级雪峰，物价极低。",
    itinerary: [
      "<strong>Day 1：</strong>AUH 直飞加德满都 (KTM) → 逛泰米尔区采买徒步补给 → 傍晚去博达哈大佛塔 (Boudhanath) 绕塔看夕阳与酥油灯。",
      "<strong>Day 2：</strong>乘 25 分钟观景小飞机赴博卡拉 (Pokhara)（坐右侧靠窗拍喜马拉雅雪山连峰！）→ 泛舟费瓦湖看鱼尾峰倒影。",
      "<strong>Day 3–6（喜马拉雅 4 天精华徒步）：</strong>二选一：① <strong>Poon Hill 布恩山小环线</strong>（海拔最高 3,210m，新手友好，看安纳普尔纳+道拉吉里日出金山）；② <strong>Mardi Himal 鱼尾峰云脊线</strong>（人更少、视野更近雪壁）。每晚住山间木屋茶舍 (Teahouse)。",
      "<strong>Day 7：</strong>下山回博卡拉体验高空滑翔伞（约 ¥400）+ 湖边按摩吃尼泊尔烤饺 Momo → 飞回加德满都，Day 8 飞返阿布扎比。"
    ],
    soloGuide: {
      transport: "加德满都→博卡拉山路常修路颠簸 7–9 小时，<strong>强烈建议多花 ¥550–700 买 Buddha Air / Yeti Airlines 25 分钟短飞</strong>，省下两天宝贵假期！加德满都市区打车用 <strong>Pathao / InDrive App</strong>（比路边议价便宜一半）。",
      stay: "加德满都住 <strong>Thamel 边缘安静街区</strong>（如 Alobar1000 / Zostel Kathmandu，独行徒步客大本营）；博卡拉住 <strong>Lakeside 湖畔区</strong>（如 Kiwi Backpackers），可免费寄存大行李箱轻装进山。",
      hacks: "<strong>独行徒步合规与省钱Tips：</strong>安纳普尔纳保护区 (ACAP) 须办进山证（博卡拉旅游局当天立等可取），近年官方推行持证向导制度，独行建议在博卡拉青旅拼 1–2 个搭子合雇一名持牌英语向导（约 $25–30/天，人均分摊不到 ¥80，还能帮忙挑最佳观景茶舍）；进山自备 <strong>净水片/滤水壶</strong>，省钱又环保。"
    },
    tips: [
      "中国普通护照赴尼泊尔旅游落地签<strong>免收签证费</strong>，行前 15 天内可在官方 <a class=\"inline-link\" href=\"https://nepaliport.immigration.gov.np\" target=\"_blank\" rel=\"noopener noreferrer\">nepaliport.immigration.gov.np</a> 预填信息打印条码，落地秒通关。",
      "6–9 月为南亚雨季（云层厚、山路有蚂蟥），务必锁在 <strong>10–12 月</strong> 或 <strong>3–4 月</strong> 晴朗窗口期。"
    ]
  },
  {
    id: "madeira", rank: 15, tier: "A", iata: "FNC", name: "葡萄牙 · 马德拉岛悬崖云海", en: "Madeira · Pico do Arieiro & Fanal Forest", country: "葡萄牙",
    coords: [32.6669, -16.9241], duration: "5–6天", budget: "¥7,000–9,800", budgetNum: 7000, flightHrs: 10,
    bestTime: "4–10月 (全年如春 18–25°C)", seasons: ["Q2", "Q3", "Q4"], visa: "申根签 (AUH本地递签)",
    awe: 5, ease: 4, tags: ["申根", "徒步", "避暑"],
    summary: "「大西洋夏威夷」：云海之上的 PR1 峰脊天梯、迷雾魔法古树林、悬崖水渠步道与火山天然海泳池。",
    why: "近两年欧美徒步与独行圈爆火的欧洲隐藏王牌！全年 20°C 恒温如春，夏天完美逃离阿布扎比 48°C 酷热，物价只有冰岛与瑞士的一半，独行治安与徒步设施双满级。",
    itinerary: [
      "<strong>Day 1：</strong>AUH 经里斯本转机抵丰沙尔 (FNC) → 逛老城彩绘门街区、坐 Monte 缆车体验百年藤筐滑车 → 喝当地特色甘蔗百香果酒 Poncha。",
      "<strong>Day 2（云海封神 PR1）：</strong>日出前上 Pico do Arieiro (1,818m) 看金色云海 → 走世界级山脊步道 <strong>PR1</strong> 至最高峰 Pico Ruivo（行前核查全线或开放段通告）。",
      "<strong>Day 3（迷雾魔法森林）：</strong>西线打卡 <strong>Fanal Forest</strong> 百年月桂树雾林（上午起雾最像魔戒片场）→ 泡莫尼什港 (Porto Moniz) 黑色火山岩天然海水泳池 → 塞沙尔黑沙滩。",
      "<strong>Day 4（水渠与海角）：</strong>上午走 <strong>PR6 25 泉瀑布</strong>水渠步道 (Levada) → 下午赴东端 <strong>PR8 圣洛伦索角</strong>走火山红色海崖步道看大西洋日落。",
      "<strong>Day 5–6：</strong>出海追大西洋野生抹香鲸与海豚，或走 PR9 绿锅瀑布峡谷，飞返阿布扎比。"
    ],
    soloGuide: {
      transport: "<strong>不租车独行神器：</strong>马德拉盘山坡极陡，不想手排开陡坡的独行客强烈推荐 <strong>Pico Transfers / Do It Madeira</strong> 的 <em>Self-Guided Hike Transfer</em>（清晨从丰沙尔酒店门口接你去 PR1 起点、下午在另一端终点接回，仅 €28–35，彻底解决 A 进 B 出难题！）；丰沙尔市区用 <strong>Bolt</strong> 极便宜。",
      stay: "全岛不大，独行全程以首府 <strong>丰沙尔 (Funchal)</strong> 为唯一大本营即可（不用天天搬行李！），推荐 <strong>Santa Maria Hostel / Jaca Hostel</strong>，晚上出门走路就是海边餐厅与酒吧。",
      hacks: "<strong>英文徒步圈核心情报：</strong>出发前务必在官方 <strong>Simplifica Madeira</strong> 门户提前在线缴纳 €3/条的 PR 步道维护费（2025年起对非居民实行）；每天出门前刷 <strong>NetMadeira 实时山顶摄像头</strong>（岛上微气候极强，哪边晴天就去哪边，绝不白跑雾墙！）。"
    },
    tips: [
      "PR1 (Pico do Arieiro → Pico Ruivo) 偶尔因山体维护分段限行，出发前务必查 Visit Madeira 官网实时开放状态，备选 PR1.2 同样直抵最高峰看云海。",
      "丰沙尔机场 (FNC) 跑道侧风有名，回程经里斯本转机建议预留至少 3.5 小时衔接窗口。"
    ]
  },
  {
    id: "morocco", rank: 16, tier: "A", iata: "CMN", name: "摩洛哥 · 撒哈拉与蓝城大环线", en: "Sahara · Chefchaouen · Marrakech", country: "摩洛哥",
    coords: [35.1688, -5.2636], duration: "8–9天", budget: "¥8,400–13,000", budgetNum: 8400, flightHrs: 8,
    bestTime: "3–5月、9–11月", seasons: ["Q2", "Q4"], visa: "90天免签",
    awe: 5, ease: 4, tags: ["免签", "古文明", "7-9天"],
    summary: "北非色彩调色盘：撒哈拉红沙丘星空、蓝色山城舍夫沙万、菲斯染坊与马拉喀什夜市。",
    why: "从国内飞摩洛哥单程动辄 18–24 小时；阿布扎比 Etihad 直飞卡萨布兰卡仅 8 小时且免签 90 天，用春假或开斋节一次走完最划算。",
    itinerary: [
      "<strong>Day 1–2：</strong>AUH 直飞卡萨布兰卡 (CMN) 看海上哈桑二世清真寺 → 乘非洲首条高铁 Al Boraq 北上丹吉尔/拉巴特，转 CTM 大巴抵蓝色山城舍夫沙万 (Chefchaouen)。",
      "<strong>Day 3–4：</strong>清晨 7 点拍无人蓝城阶梯 → 南下菲斯 (Fes) 穿梭中世纪麦地那迷宫与百年皮革染坊。",
      "<strong>Day 5–6（撒哈拉高潮）：</strong>拼团翻越阿特拉斯山脉进梅尔祖卡 (Merzouga) → 骑骆驼进 Erg Chebbi 红沙丘看日落 → 住沙漠帐篷观银河。",
      "<strong>Day 7–8：</strong>经托德拉峡谷与艾本哈杜古堡抵马拉喀什 → 逛马约尔花园、巴伊亚宫、本约瑟夫神学院与德吉玛夜市 → Day 9 火车返卡萨飞回。"
    ],
    soloGuide: {
      transport: "<strong>高铁 + 官方大巴无缝串全境：</strong>城市间坐 <strong>ONCF 官网火车</strong>（卡萨–拉巴特–菲斯–马拉喀什空调准点、二等座仅 ¥50–120），去舍夫沙万坐 <strong>CTM / Supratours</strong> 空调大巴；<strong>菲斯→梅尔祖卡沙漠→马拉喀什</strong> 这段 3 天 2 晚直接报英文拼车团（€100–150 全含交通+营地+早晚餐），顺带省下枯燥回程车。",
      stay: "独行强烈住传统中庭青旅/精品 Riad：马拉喀什 <strong>Equity Point / Rodamon Riad</strong>（泳池天台社交极强）、菲斯选 <strong>蓝门 (Bab Bou Jeloud) 5 分钟内</strong> 的 Riad，避免深夜独自钻深巷。",
      hacks: "<strong>r/solotravel 摩洛哥防坑金律：</strong>老城导航一定用 <strong>Maps.me / Organic Maps</strong>（Google Maps 在菲斯麦地那常导进死胡同）；凡有人大喊「前面封路/清真寺关门跟我走」一律无视继续走；手机买 <strong>Maroc Telecom</strong> 机场卡信号最稳；集市买东西默认从报价 1/3 微笑还价。"
    },
    tips: [
      "摩洛哥景点跨度大，不建议拆成 3–4 天，攒 8–9 天走「卡萨→蓝城→菲斯→沙漠→马拉喀什」不走回头路最顺。",
      "马约尔花园 (Jardin Majorelle) 仅支持官网分时段预约电子票，务必提前 3–5 天购票。"
    ]
  },
  {
    id: "samarkand", rank: 17, tier: "A", iata: "SKD", name: "乌兹别克 · 撒马尔罕与布哈拉", en: "Samarkand Registan & Bukhara", country: "乌兹别克斯坦",
    coords: [39.6542, 66.9597], duration: "3–4天", budget: "¥3,200–4,200", budgetNum: 3200, flightHrs: 3.5,
    bestTime: "4–5月、9–10月", seasons: ["Q2", "Q4"], visa: "30天互免签证",
    awe: 5, ease: 4, tags: ["免签", "古文明", "3-4天"],
    summary: "丝绸之路蓝瓷建筑美学巅峰：雷吉斯坦广场夜灯、夏伊辛达琉璃长廊与千年布哈拉古城。",
    why: "30 天互免签证生效！果断切掉路途偏远的希瓦，只刷最核心的撒马尔罕+布哈拉（两城高铁仅 1.5h），抓饭烤串人均 ¥25，性价比与视觉冲击力双绝。",
    itinerary: [
      "<strong>Day 1：</strong>DXB 直飞撒马尔罕 (SKD) 或 AUH Air Arabia 直飞塔什干转高铁 2h → 傍晚直奔雷吉斯坦广场 (Registan) 看蓝调亮灯与 3D 灯光秀。",
      "<strong>Day 2（蓝瓷建筑震撼）：</strong>早 7 点进夏伊辛达陵墓 (Shah-i-Zinda) 拍无人蓝瓷长廊 → 比比哈努姆大清真寺 → 古尔·埃米尔帖木儿陵墓 → 吃现做手抓饭 (Plov)。",
      "<strong>Day 3（布哈拉慢城）：</strong>乘高速列车 1.5h 抵布哈拉 → 逛卡扬宣礼塔、雅克城堡、波伊卡扬广场与百年圆顶丝路集市。",
      "<strong>Day 4：</strong>高铁返回撒马尔罕或塔什干机场直飞回家。"
    ],
    soloGuide: {
      transport: "<strong>中亚最丝滑的独行高铁线：</strong>全程依靠 <strong>Afrosiyob 西班牙高速列车</strong> 串联塔什干–撒马尔罕–布哈拉（提前 45 天放票即抢！若售罄可买速度略慢的 Sharq 列车）；三城打车全用 <strong>Yandex Go</strong>，15 分钟不到 ¥10，零议价烦恼。",
      stay: "撒马尔罕住 <strong>雷吉斯坦步行 10 分钟圈</strong> 的家族庭院 B&B（如 Jahongir / Amir Hostel），布哈拉住 <strong>Lyabi-Hauz 水池广场旁</strong> 老宅民宿，每晚 ¥150–260 且含丰盛庭院早餐。",
      hacks: "独行者超友好、治安接近东亚水准！中午去本地大食堂 <strong>Besh Qozon</strong>（塔什干）或撒马尔罕抓饭中心看大锅现盛手抓饭（通常 14:00 卖完，务必赶午饭点）；入住每家酒店退房时记得收好 <strong>官方住宿登记小纸条 (Registration Slip)</strong> 备离境抽查。"
    },
    tips: [
      "Afrosiyob 高铁极抢手，务必提前 3–4 周在官方 <a class=\"inline-link\" href=\"https://eticket.railway.uz\" target=\"_blank\" rel=\"noopener noreferrer\">eticket.railway.uz</a> 购票。",
      "7–8 月酷暑达 42°C 且无遮挡，强烈锁在 4–5 月与 9–10 月。"
    ]
  },
  {
    id: "austria", rank: 18, tier: "A", iata: "MUC", name: "奥地利湖区 + 德国国王湖", en: "Hallstatt · Gosausee · Königssee", country: "奥地利 / 德国",
    coords: [47.5622, 13.6493], duration: "4–5天", budget: "¥6,000–8,500", budgetNum: 6000, flightHrs: 6.5,
    bestTime: "5–6月、9–10月秋色", seasons: ["Q2", "Q3", "Q4"], visa: "申根签 (AUH本地递签)",
    awe: 5, ease: 4, tags: ["申根", "避暑", "徒步"],
    summary: "瑞士级湖光山色、6 折物价：德国国王湖镜面雪山、哈尔施塔特、戈绍湖与萨尔茨堡。",
    why: "Etihad 从 AUH 直飞慕尼黑 (MUC) 与维也纳 (VIE) 仅 6–6.5h，flydubai 从 DXB 还可直飞萨尔茨堡 (SZG)，公共交通极其发达，独行不用租车也能玩透双国湖区。",
    itinerary: [
      "<strong>Day 1：</strong>AUH 直飞慕尼黑（或 DXB 直飞萨尔茨堡）→ 进驻贝希特斯加登 (Berchtesgaden) → 漫步魔法森林与拉姆绍小教堂。",
      "<strong>Day 2（德国国王湖）：</strong>乘第一班静音电动船进国王湖内湖 (Salet) → 徒步 15 分钟看 Obersee 上湖牛奶屋与镜面倒影，精力足继续走 40 分钟看 Fischunkelalm 牧场瀑布。",
      "<strong>Day 3（奥地利湖区）：</strong>清晨 8 点前拍无人哈尔施塔特明信片机位 → 下午乘 542 路公交前往人少景美的戈绍湖 (Gosausee) 环湖徒步。",
      "<strong>Day 4：</strong>圣沃尔夫冈湖坐蒸汽齿轮火车登沙夫山 (Schafberg) 俯瞰七湖 → 傍晚逛萨尔茨堡莫扎特老城与要塞日落。",
      "<strong>Day 5：</strong>返回慕尼黑或萨尔茨堡机场直飞回家。"
    ],
    soloGuide: {
      transport: "<strong>不租车也无比丝滑：</strong>以 <strong>萨尔茨堡 (Salzburg)</strong> 为枢纽，840 路公交 50 分钟直达德国贝希特斯加登转 841 路到国王湖；150 路公交 + 火车/轮渡 2h 直达哈尔施塔特！下载 <strong>ÖBB Scotty</strong> 与 <strong>DB Navigator</strong>，买 <strong>Bayern-Ticket 巴伐利亚州票</strong> 慕尼黑–萨尔茨堡–国王湖一票通乘。",
      stay: "强烈建议住 <strong>萨尔茨堡中央车站周边</strong>（如 Yoho International Youth Hostel，英文社区 40 年传奇青旅）或哈尔施塔特对岸的 <strong>Obertraun / Bad Ischl</strong>，避开镇内天价房与拥堵。",
      hacks: "国王湖内湖 Salet 船线每年仅 <strong>4 月底至 10 月中旬</strong> 开放，冬天只到红葱头教堂 (St. Bartholomä)；游船开到回音壁时船长会吹小号，选 <strong>右侧靠窗座位</strong> 风景最佳；哈尔施塔特坐渡轮从火车站跨湖入镇的那 10 分钟是最绝视角！"
    },
    tips: [
      "若自驾从德国进奥地利高速，务必提前在边境加油站或官网买奥地利 10 日高速票 (Vignette，约 €12)，漏买抓拍罚款 €120+。",
      "9 月下旬至 10 月中旬湖区层林尽染且游客比暑假少一半，是性价比与颜值双巅峰。"
    ]
  },
  {
    id: "antalya", rank: 19, tier: "A", iata: "AYT", name: "土耳其 · 安塔利亚与 D400 海岸", en: "Antalya · Kaş · Ölüdeniz Fethiye", country: "土耳其",
    coords: [36.5494, 29.1157], duration: "4天", budget: "¥3,800–5,200", budgetNum: 3800, flightHrs: 4.5,
    bestTime: "5–6月、9–10月", seasons: ["Q2", "Q4"], visa: "90天免签",
    awe: 5, ease: 4, tags: ["免签", "3-4天"],
    summary: "地中海最美沿海公路 D400、卡什果冻蓝海湾与费特希耶 2,000 米高空滑翔伞。",
    why: "直接飞安塔利亚 (AYT) 跳过伊斯坦布尔，把土耳其最顶级的地中海绿松石海岸切片式玩透，免签加廉航性价比极高。",
    itinerary: [
      "<strong>Day 1：</strong>直飞安塔利亚 (AYT) → 逛 Kaleiçi 悬崖老城、哈德良凯旋门与罗马海港日落。",
      "<strong>Day 2（最美 D400 公路）：</strong>沿 D400 向西行驶 → 停靠 Kaputaş 悬崖绝美海滩 → 入住文艺海滨小镇卡什 (Kaş) 看古剧场海湾日落。",
      "<strong>Day 3（滑翔伞巅峰）：</strong>赴费特希耶死海 (Ölüdeniz) → 登巴巴达格山体验 2,000 米高空双人滑翔伞俯瞰蓝白潟湖 → 下午可选跳岛或蝴蝶谷悬崖观景。",
      "<strong>Day 4：</strong>返程顺逛保存完好的阿斯潘多斯古罗马剧场 → 安塔利亚机场飞回。"
    ],
    soloGuide: {
      transport: "<strong>不自驾也能走 D400：</strong>安塔利亚客运站 (Otogar) 每天多班 <strong>Batı Antalya 海岸中巴</strong> 沿 D400 经停卡什、Kaputaş 海滩直达费特希耶（约 3.5h 仅 ¥45，坐<strong>左手靠海窗位</strong>看绝美海崖！）；当然若多人或习惯自驾，AYT 落地租车每天仅 ¥180 更灵活。",
      stay: "<strong>卡什 (Kaş)</strong> 是整条海岸最适合独行者的宝藏小镇——比费特希耶安静文艺十倍，老城全步行、海边全是潜水与徒步客（推荐住 Peninsula / Old Town 精品民宿）。",
      hacks: "喜欢徒步的话，在费特希耶直接走半天世界十大徒步线 <strong>Lycian Way（利西亚之路）</strong> 起点段（Ölüdeniz → Faralya 蝴蝶谷俯瞰点），俯瞰果冻海绝美且完全免费；在卡什可花 ¥220 拼双体船去 <strong>Kekova 沉没古城</strong> 浮潜。"
    },
    tips: [
      "费特希耶滑翔伞建议选上午 9–11 点或日落前班次，挑选老牌俱乐部（Gravity / Reaction），提前问清 GoPro 360 视频费。",
      "7–8 月地中海沿岸酷热 38°C+ 且旺季拥挤，5–6 月和 9–10 月水温舒适且酒店便宜约 40%。"
    ]
  },
  {
    id: "seychelles", rank: 20, tier: "A", iata: "SEZ", name: "塞舌尔 · 花岗岩海滩跳岛", en: "Seychelles · La Digue & Praslin", country: "塞舌尔",
    coords: [-4.3591, 55.8270], duration: "4天", budget: "¥6,400–9,000", budgetNum: 6400, flightHrs: 4.5,
    bestTime: "4–5月、10–11月", seasons: ["Q2", "Q4"], visa: "免签 + 行前在线ETA",
    awe: 5, ease: 4, tags: ["免签", "潜水", "3-4天"],
    summary: "亿年花岗岩巨石海滩、世界唯一海椰子森林、骑单车环岛偶遇百年野生巨型象龟。",
    why: "从国内几乎无直飞且往返耗时 16 小时+；阿布扎比直飞马埃岛仅 4.5 小时！放弃一晚 ¥5,000 的奢华度假村，住本地民宿配渡轮跳岛，性价比大幅提升。",
    itinerary: [
      "<strong>Day 1：</strong>AUH 直飞马埃岛 (SEZ) → 坐 Cat Cocos 高速渡轮 (1h) 直抵普拉兰岛 (Praslin) → 下午打卡世界十佳海滩 Anse Lazio。",
      "<strong>Day 2（普拉兰）：</strong>上午逛世界遗产五月谷 (Vallée de Mai) 看海椰子林 → 下午出海 Curieuse 岛近距离接触野生象龟 + St Pierre 小岛浮潜。",
      "<strong>Day 3（拉迪格巅峰）：</strong>坐 15 分钟渡轮登几乎无汽车的拉迪格岛 (La Digue) → 租单车环岛打卡德阿让海滩 (Anse Source d'Argent) 巨石与透明独木舟。",
      "<strong>Day 4：</strong>上午骑车探访人少野美的 Grand Anse & Anse Cocos 秘境海滩，下午乘渡轮回马埃岛赶晚班机直飞阿布扎比。"
    ],
    soloGuide: {
      transport: "<strong>三岛零租车独行方案：</strong>马埃岛机场坐渡轮接驳巴士直抵码头乘 <strong>Cat Cocos</strong> 高速渡轮去普拉兰/拉迪格；普拉兰岛全岛公交 <strong>SPTC</strong> 统一价 10 SCR (¥5) 刷预付卡直达 Anse Lazio；拉迪格岛全岛靠 <strong>租单车（€10/天）</strong> 探索最自由。",
      stay: "独行省钱选带小厨房的 <strong>Self-Catering Guesthouse（本地自助民宿）</strong>，拉迪格岛选 La Passe 码头步行圈内（一晚 ¥500–750），避开偏远奢华酒店的孤立感与天价餐饮。",
      hacks: "<strong>英文攻略省钱绝招：</strong>塞舌尔餐厅正餐一顿 ¥250+，但全岛遍布本地人排队的 <strong>Takeaway 盒饭铺</strong>（如拉迪格岛的 Gala Takeaway），一份刚出锅的克里奥尔鲜鱼咖喱/烤章鱼饭仅 <strong>75–100 SCR (¥40–55)</strong> 且极其地道；拉迪格岛德阿让海滩务必 <strong>早 7:30 刚开门或下午 16:30 后</strong> 去，避开一日游大军且光线柔和。"
    },
    tips: [
      "行前务必在官方 <a class=\"inline-link\" href=\"https://seychelles.govtas.com\" target=\"_blank\" rel=\"noopener noreferrer\">seychelles.govtas.com</a> 填报电子旅行授权 ETA（官方标准费约 €10，切勿误入高价代办站）。",
      "4–5 月和 10–11 月是信风交替期，海面最平、水下能见度最佳。"
    ]
  },
  {
    id: "croatia", rank: 21, tier: "A", iata: "DBV", name: "克罗地亚 · 杜城与十六湖", en: "Dubrovnik · Hvar · Plitvice Lakes", country: "克罗地亚",
    coords: [42.6507, 18.0944], duration: "5天", budget: "¥6,000–8,500", budgetNum: 6000, flightHrs: 6,
    bestTime: "5–6月、9–10月", seasons: ["Q2", "Q4"], visa: "申根签 (AUH本地递签)",
    awe: 5, ease: 4, tags: ["申根", "徒步"],
    summary: "亚得里亚海红瓦海墙古城杜布罗夫尼克（君临城取景地）与十六湖翡翠瀑布群。",
    why: "flydubai 从迪拜直飞杜布罗夫尼克 (DBV，夏秋季节) 与萨格勒布 (ZAG) 仅 6 小时！克罗地亚已入申根，一次收齐红瓦古城、果冻海岛和翡翠瀑布。",
    itinerary: [
      "<strong>Day 1–2（杜布罗夫尼克）：</strong>直飞 DBV → 买 Dubrovnik Pass 登古老城墙俯瞰红屋顶与蓝海 → 坐缆车或徒步上 Srđ 山顶看日落 → 傍晚划海上独木舟绕城墙。",
      "<strong>Day 3（跳岛与古城）：</strong>乘高速双体渡轮赴斯普利特 (Split) 逛戴克里先罗马皇宫，或中途在 Hvar 岛停靠一日。",
      "<strong>Day 4（十六湖）：</strong>北上十六湖国家公园 (Plitvice Lakes)，早 7 点第一批入园沿木栈道走 C 线穿越 16 座层叠翡翠湖泊与瀑布。",
      "<strong>Day 5：</strong>坐大巴 2h 抵萨格勒布逛失恋博物馆与老城，直飞回迪拜。"
    ],
    soloGuide: {
      transport: "<strong>全程大巴 + 渡轮无缝南进北出：</strong>杜布罗夫尼克→赫瓦尔→斯普利特坐 <strong>Krilo / Jadrolinija</strong> 高速双体渡轮（海上风景绝美，免绕波黑边境）；斯普利特→十六湖→萨格勒布用 <strong>FlixBus / Arriva</strong> 提前购票仅 €12–18。",
      stay: "杜布罗夫尼克别住昂贵城墙内（搬箱子爬阶梯极其痛苦），住城外 10 分钟步行的 <strong>Lapad / Pile</strong> 区民宿；斯普利特住 <strong>EnRoute / Backpackers Fairytale</strong> 青旅，晚上在戴克里先皇宫台阶听街头艺人演出氛围满分。",
      hacks: "<strong>Rick Steves 杜城避峰密技：</strong>用 <strong>CruiseMapper</strong> 网站查当天停靠杜城的邮轮人数，避开万人邮轮日进老城；买 <strong>24h Dubrovnik Pass (€35–40)</strong> 与单买城墙票同价却白送 6 个博物馆与市区公交；十六湖入口 1/2 均有<strong>免费官方行李寄存室</strong>，独行拖箱子中途顺玩完全不费力！"
    },
    tips: [
      "克罗地亚已全面启用欧元，十六湖国家公园旺季按小时限流入园，必须提前 2–3 周在官网买早 7–8 点场次门票。",
      "7–8 月巨型邮轮扎堆且暴晒，5–6 月和 9 月下旬海水仍暖、体验好得多。"
    ]
  },
  {
    id: "amalfi", rank: 22, tier: "A", iata: "NAP", name: "意大利 · 阿马尔菲 / 西西里", en: "Positano Amalfi Coast & Sicily", country: "意大利",
    coords: [40.6281, 14.4850], duration: "4–5天", budget: "¥6,000–8,500", budgetNum: 6000, flightHrs: 6.5,
    bestTime: "4–6月、9–10月", seasons: ["Q2", "Q4"], visa: "申根签 (AUH本地递签)",
    awe: 5, ease: 4, tags: ["申根", "徒步"],
    summary: "波西塔诺彩色悬崖、众神之路徒步与庞贝古城，或西西里陶尔米纳与埃特纳活火山。",
    why: "flydubai 直接从迪拜飞那不勒斯 (NAP) 和西西里卡塔尼亚 (CTA)，落地不用再倒半天火车，直接扎进地中海悬崖海岸。",
    itinerary: [
      "<strong>切片 A（阿马尔菲 4–5 天）：</strong>飞那不勒斯 → 住性价比高的索伦托 (Sorrento) 或萨莱诺 → D2 坐沿海渡轮打卡波西塔诺、阿马尔菲与云端小镇拉韦洛 (Ravello) → D3 徒步悬崖步道「众神之路 (Path of the Gods)」→ D4 庞贝古城遗址 + 那不勒斯百年老字号披萨。",
      "<strong>切片 B（西西里东岸 4–5 天）：</strong>DXB 直飞卡塔尼亚 (CTA) → 陶尔米纳古希腊悬崖剧场看雪顶火山与大海 → 登欧洲最高活火山埃特纳 (Etna) 徒步 → 叙拉古奥尔蒂贾岛 (Ortigia) 海滨老城。"
    ],
    soloGuide: {
      transport: "<strong>绝对不要在阿马尔菲自驾！</strong>悬崖公路极窄且停车位稀缺天价。独行最优解：住 <strong>萨莱诺 (Salerno)</strong> 或 <strong>索伦托 (Sorrento)</strong>，买 <strong>Travelmar 沿海渡轮</strong> 跳波西塔诺/阿马尔菲（看海景还不晕车！），去庞贝坐 <strong>Circumvesuviana 城际列车</strong> 仅 €3。",
      stay: "波西塔诺一晚动辄 ¥2,500+，独行住 <strong>索伦托（如 Ostello Le Sirene）</strong> 或 <strong>萨莱诺火车站旁</strong>（去阿马尔菲渡轮 35 分钟、房价便宜 60%、高铁直达那不勒斯/罗马）；西西里独行住 <strong>卡塔尼亚 / 奥尔蒂贾</strong> 极惬意。",
      hacks: "<strong>众神之路 (Sentiero degli Dei) 经典顺向走法：</strong>从 <strong>Bomerano (Agerola) → Nocelle</strong> 走（全程轻微下坡且波西塔诺海景一直在正前方！），终点坐小巴或走 1,700 级台阶下到波西塔诺海滩喝冰柠檬沙冰；那不勒斯吃披萨直接去 <strong>L'Antica Pizzeria da Michele</strong> 外带一整个玛格丽特仅 €6。"
    },
    tips: [
      "那不勒斯中央车站周边略杂乱，背包贴身背在胸前即可，老城白天和索伦托/阿马尔菲整体很安全。",
      "避开 8 月酷暑与高价房，5 月和 9 月底气候最宜人、性价比最佳。"
    ]
  },
  {
    id: "greece", rank: 23, tier: "A", iata: "ATH", name: "希腊 · 圣托里尼与雅典", en: "Santorini Oia & Athens Acropolis", country: "希腊",
    coords: [36.4618, 25.3753], duration: "4–5天", budget: "¥6,000–8,500", budgetNum: 6000, flightHrs: 5,
    bestTime: "5–6月、9–10月", seasons: ["Q2", "Q4"], visa: "申根签 (AUH本地递签)",
    awe: 5, ease: 4, tags: ["申根", "古文明"],
    summary: "爱琴海蓝白悬崖日落、火山口海景徒步与雅典卫城帕特农神庙。",
    why: "阿布扎比 Etihad 直飞雅典仅 5 小时，且夏秋季节阿联酋有直飞圣托里尼 (JTR) / 米克诺斯季节航班，直接省去耗时又易晕船的大渡轮。",
    itinerary: [
      "<strong>Day 1：</strong>AUH 直飞雅典 (ATH) → 下午登雅典卫城看帕特农神庙 + 卫城博物馆 → 晚上在 Plaka / Psyrri 老城吃烤肉卷 (Gyros) 看卫城夜景。",
      "<strong>Day 2（爱琴海）：</strong>早班 45 分钟短飞圣托里尼（或夏秋季节直飞 JTR）→ 入住视野开阔且性价比高得多的 Firostefani / Imerovigli 悬崖边看日落。",
      "<strong>Day 3（悬崖徒步）：</strong>清晨 7 点去 Oia 拍无人蓝顶教堂与风车 → 走 Fira 到 Oia 10km 悬崖火山口海景步道 → 下午黑沙滩或阿克罗蒂里遗址休整。",
      "<strong>Day 4–5：</strong>坐拼船双体帆船出海看火山口温泉与海上日落（含现烤海鲜 BBQ）→ 飞返阿布扎比。"
    ],
    soloGuide: {
      transport: "雅典机场地铁 <strong>M3 蓝线</strong> 40 分钟直达市中心；圣托里尼全岛依托 <strong>KTEL 公交</strong> 以 Fira 为枢纽发往机场、Oia、码头与黑沙滩（统一 €2 现金购票，提前查好末班车时间）；跳邻近的 <strong>米洛斯岛 (Milos) / 纳克索斯岛</strong> 用 <strong>Ferryhopper App</strong> 订船票。",
      stay: "雅典独行首选 <strong>Koukaki / Plaka</strong>（安全且走路 5 分钟到卫城，推荐 Athens Backpackers / Bedbox）；圣托里尼不必高价住 Oia 网红洞穴房，选 <strong>Fira / Firostefani</strong> 青旅或民宿（如 Caveland 复古酒窖改造青旅，独行者口碑封神），价格腰斩还方便搭公交。",
      hacks: "<strong>避开 Oia 日落人潮秘诀：</strong>在 <strong>Skaros Rock（Imerovigli）</strong> 或 <strong>Fira–Oia 步道中段</strong> 看日落视野比 Oia 城堡更震撼且几乎没人挡镜头；雅典卫城已实行<strong>分时段限流预约</strong>，务必提前在官方 <em>hhticket.gr</em> 抢早 8:00 第一场，再配合 <strong>Rick Steves 免费语音导览</strong> 沉浸式逛完。"
    },
    tips: [
      "圣托里尼 9 月中下旬至 10 月中旬海水依然温暖、夕阳极美，且避开了 7–8 月 40°C 炙烤与邮轮拥堵。",
      "如果时间充裕想避开商业化，可以把圣托里尼换成 <strong>米洛斯岛 (Milos)</strong> 的月球白岩海滩 Sarakiniko，同样惊艳且人少一半。"
    ]
  },
  {
    id: "maldives", rank: 24, tier: "A", iata: "MLE", name: "马尔代夫 · 居民岛深潜追鲸鲨", en: "Maldives · Dhigurah Whale Sharks", country: "马尔代夫",
    coords: [3.5280, 72.9270], duration: "4天", budget: "¥4,400–6,800", budgetNum: 4400, flightHrs: 4,
    bestTime: "11–4月干季 / 5–11月蝠鲼", seasons: ["Q1", "Q4"], visa: "30天免签",
    awe: 5, ease: 4, tags: ["免签", "潜水", "3-4天"],
    summary: "专为 OW 潜证定制的平价周末玩法：住居民岛出海追野生鲸鲨、魔鬼鱼与 3 公里拖尾白沙滩。",
    why: "从阿布扎比/迪拜直飞马累仅 4 小时且 30 天免签！跳过万元水屋，花 ¥5,000 住潜点核心居民岛，每天下海看鲸鲨与锤头鲨，性价比极高。",
    itinerary: [
      "<strong>Day 1：</strong>AUH/DXB 直飞马累 (MLE) → 乘快艇 1.5–2h 登南阿里环礁的 Dhigurah 居民岛（自带 3 公里无人拖尾白沙滩）。",
      "<strong>Day 2（鲸鲨 & 魔鬼鱼）：</strong>跟岛上潜店出海 2 潜：上午寻访全年出没的野生鲸鲨，下午去 Manta Point 看巨型蝠鲼盘旋清洁站。",
      "<strong>Day 3（深海珊瑚墙）：</strong>两潜沉船/珊瑚尖塔 (Thila) 看灰礁鲨、鹰鳐与海龟 → 傍晚走上 3 公里无人拖尾沙滩看印度洋日落。",
      "<strong>Day 4（禁飞缓冲）：</strong>上午沙滩浮潜休整（遵守深潜后 24h 禁飞），下午乘快艇返马累机场直飞阿联酋。"
    ],
    soloGuide: {
      transport: "<strong>居民岛快艇零难度：</strong>订好居民岛民宿后直接让老板帮你预订机场码头出发的 <strong>公共定期快艇 (Scheduled Speedboat)</strong>，单程约 $50–65（比动辄 $400 的水飞便宜 85%！），下飞机一出到达口就有人举牌接上船。",
      stay: "两大独行潜水神岛：① <strong>Dhigurah</strong>（长拖尾沙滩+全年鲸鲨+安静治愈，一晚民宿 ¥350–550）；② <strong>Maafushi / Rasdhoo</strong>（离马累仅 45–60 分钟快艇，独行拼出海团最容易，哪怕 1 个人每天也能拼到 $35–50 的半日浮潜/潜水船）。",
      hacks: "<strong>独行省钱提醒：</strong>居民岛严禁携带酒精入境（连机场免税酒都会被没收），且仅在指定 <strong>Bikini Beach</strong> 可穿泳装；带少量美元现金小面额用于潜店和本地小馆，Dhigurah 的本地小餐馆一份吞拿鱼炒饭仅 ¥30–40；务必带物理防晒衣（长袖水母服）防止浮潜晒伤后背。"
    },
    tips: [
      "行前 96 小时内务必在官方 <a class=\"inline-link\" href=\"https://imuga.immigration.gov.mv\" target=\"_blank\" rel=\"noopener noreferrer\">imuga.immigration.gov.mv</a> 免费填报入境二维码。",
      "马代部分潜点水流较强（Thila 放流潜），建议随身带象拔 (SMB) 并提前向潜导说明自己的瓶数与经验。"
    ]
  },
  {
    id: "spain", rank: 25, tier: "A", iata: "MAD", name: "西班牙 · 安达卢西亚 / 马略卡", en: "Granada Alhambra · Ronda · Mallorca", country: "西班牙",
    coords: [37.1773, -3.5986], duration: "5天", budget: "¥6,000–8,500", budgetNum: 6000, flightHrs: 7.5,
    bestTime: "3–5月、10–11月 / 岛6–9月", seasons: ["Q2", "Q4"], visa: "申根签 (AUH本地递签)",
    awe: 4, ease: 4, tags: ["申根", "古文明"],
    summary: "伊斯兰与欧洲美学交融巅峰：格拉纳达阿尔罕布拉宫、百米悬崖龙达古城，或直飞马略卡果冻海。",
    why: "Etihad 从 AUH 直飞马德里/巴塞罗那，并于 6 月中至 9 月中运营帕尔马·马略卡 (PMI) 季节直飞（每周 3 班 A321LR），西欧物价最友好、独行社交氛围无敌。",
    itinerary: [
      "<strong>切片 A（安达卢西亚 5 天 · 3–5月/10–11月）：</strong>AUH 直飞马德里转高铁 2.5h 南下 → 塞维利亚西班牙广场、王宫与弗拉门戈 → 悬崖之城龙达 (Ronda) 拍百米新桥 → 格拉纳达阿尔罕布拉宫与圣尼古拉斯观景台日落。",
      "<strong>切片 B（马略卡岛 4–5 天 · 6月中–9月中）：</strong>AUH 乘 Etihad 季节直飞 PMI → 打卡 Caló des Moro 悬崖果冻海湾 + 复古木火车去 Sóller + 瓦尔德莫萨 (Valldemossa) 山村。"
    ],
    soloGuide: {
      transport: "<strong>高铁价格战红利：</strong>西班牙高铁除了国铁 <strong>Renfe</strong>，还有廉价高铁 <strong>Iryo / Ouigo</strong>，提前在 <strong>Trainline / Omio</strong> 抢马德里→塞维利亚/科尔多瓦车票低至 €15–25！去龙达从塞维利亚坐 <strong>Damas / ALSA</strong> 巴士 2h 直达；马略卡全岛公交 <strong>TIB</strong> 直接刷 Visa 卡上下车自动计费。",
      stay: "安达卢西亚独行青旅卷出天际：塞维利亚 <strong>La Banda Rooftop Hostel</strong>（每晚天台吉他晚宴，<strong>r/solotravel</strong> 欧洲口碑前三！）、格拉纳达 <strong>ECO Hostel / Toc Hostel</strong>，床位约 ¥180–260。",
      hacks: "<strong>西班牙独行干饭外挂：</strong>格拉纳达保留着<strong>点一杯 €3 饮品免费送一份正餐级 Tapas</strong> 的传统，独行逛两三家小酒馆 ¥70 吃饱喝好！中午 13:30–15:30 吃餐厅 <strong>Menú del Día（午间三道式套餐，€12–16 含酒水）</strong> 比单点省一半。"
    },
    tips: [
      "格拉纳达阿尔罕布拉宫 (Alhambra) 的纳斯里德宫门票<strong>必须提前 2–3 个月在官网抢购</strong>，现场基本永远售罄。",
      "安达卢西亚 7–8 月可达 42°C 高温，务必留给春秋；马略卡直飞仅限 6 月中至 9 月中夏季航季。"
    ]
  },

  // ==================== B TIER (7: #26 - #32) ====================
  {
    id: "zanzibar", rank: 26, tier: "B", iata: "ZNZ", name: "坦桑尼亚 · 桑给巴尔岛", en: "Zanzibar · Nungwi & Mnemba Atoll", country: "坦桑尼亚",
    coords: [-5.7265, 39.2987], duration: "4天", budget: "¥5,000–6,800", budgetNum: 5000, flightHrs: 5.5,
    bestTime: "6–10月、12–2月", seasons: ["Q1", "Q3"], visa: "电子签 / 落地签 $50 USD",
    awe: 4, ease: 4, tags: ["免签", "避暑", "潜水", "3-4天"],
    summary: "单刷东非牛奶果冻海：4 天打卡白沙滩、石头城海鲜夜市与环礁追野生海豚。",
    why: "迪拜 flydubai 直飞桑给巴尔 (ZNZ) 5.5 小时！单刷海岛比连 Safari 团便宜近三分之二，6–10 月正是桑岛干爽凉快的黄金避暑期。",
    itinerary: [
      "<strong>Day 1：</strong>DXB 直飞桑给巴尔 (ZNZ) → 逛世界遗产石头城 (Stone Town) 雕花木门与弗雷迪故居 → 傍晚去 Forodhani 海边夜市吃现烤龙虾与桑给巴尔披萨。",
      "<strong>Day 2（潜礁追海豚）：</strong>北上住无大潮汐影响的 Nungwi / Kendwa 白沙滩 → 出海 Mnemba 环礁深潜/浮潜，高概率偶遇野生宽吻海豚。",
      "<strong>Day 3（印度洋躺平）：</strong>乘传统木帆船 (Dhow) 出海 Nakupenda 退潮白沙洲野餐，或东岸打卡礁石餐厅 The Rock。",
      "<strong>Day 4：</strong>上午最后泡一次印度洋果冻海，下午飞返迪拜。"
    ],
    soloGuide: {
      transport: "岛上无 Uber，但提前通过民宿或 <strong>Zanzibar Airport Transfers</strong> 约正规车（石头城→Nungwi 固定约 $35–40），或在青旅拼车分摊；短途去海滩可坐本地 <strong>Dala-Dala</strong> 敞篷小巴体验烟火气（仅 ¥3）。",
      stay: "独行强烈推荐 <strong>Paje（东岸，风筝冲浪与数字游民聚集地，青旅如 New Teddy's on the Beach 氛围超棒）</strong> 或 <strong>Nungwi（北岸，随时可游泳、潜店扎堆）</strong>，石头城住 1 晚即可。",
      hacks: "Forodhani 夜市摊位容易宰客，点单前先确认总价且只挑现烤热食；在海滩婉拒推销员（Beach Boys）只需礼貌说 <em>Hapana Asante</em>（不用谢谢）并继续走；全岛现金为主，多备新版美元现钞或机场 ATM 取坦桑尼亚先令。"
    },
    tips: [
      "桑给巴尔东岸退潮时海水会退走很远，想全天随时游泳优先选住西北角 Nungwi 或 Kendwa 海滩。",
      "入境桑给巴尔须购买当地强制旅游保险（约 $44，行前核查官网 <a class=\"inline-link\" href=\"https://visitzanzibar.go.tz\" target=\"_blank\" rel=\"noopener noreferrer\">visitzanzibar.go.tz</a> 最新要求）以及 $50 签证。"
    ]
  },
  {
    id: "prague", rank: 27, tier: "B", iata: "PRG", name: "捷克布拉格 + 波兰克拉科夫", en: "Prague · Český Krumlov · Krakow", country: "捷克 / 波兰",
    coords: [50.0755, 14.4378], duration: "4天", budget: "¥4,500–6,500", budgetNum: 4500, flightHrs: 6,
    bestTime: "4–6月、9–10月 / 12月圣诞", seasons: ["Q2", "Q4"], visa: "申根签 (AUH本地递签)",
    awe: 4, ease: 4, tags: ["申根", "3-4天"],
    summary: "西欧一半物价的欧洲童话切片：查理大桥晨雾、CK 红瓦小镇与塔特拉雪山冰川湖。",
    why: "Etihad 开通了 AUH 直飞布拉格 (PRG) 与华沙 (WAW) 航线，flydubai 也直飞布拉格和克拉科夫 (KRK)，是申根区最易实现低预算高质感的短途之选。",
    itinerary: [
      "<strong>切片 A（捷克 4 天）：</strong>AUH 直飞布拉格 (PRG) → D1 老城广场天文钟与莱特纳公园日落 → D2 早 6 点拍无人查理大桥晨雾 + 布拉格城堡 → D3 坐大巴 2.5h 玩童话小镇 CK (Český Krumlov) → D4 喝皮尔森生啤飞返。",
      "<strong>切片 B（波兰南线 4 天）：</strong>DXB 直飞克拉科夫 (KRK) → 中世纪古城 + 维利奇卡地下盐矿 + 南下扎科帕内 (Zakopane) 徒步塔特拉雪山海洋之眼冰川湖 (Morskie Oko)。"
    ],
    soloGuide: {
      transport: "中欧陆路交通便宜到感人：布拉格→CK 小镇坐 <strong>RegioJet（免费热饮+选座）</strong> 或 <strong>FlixBus</strong> 2.5h 仅 €7–10；布拉格市区下 <strong>PID Lítačka App</strong> 买 72h 交通通票地铁电车全包；克拉科夫→扎科帕内空调大巴 2h 仅 ¥35。",
      stay: "布拉格独行神级青旅：<strong>The RoadHouse Prague</strong>（每晚免费家庭晚餐+徒步活动，全球评分 9.7）或 <strong>Sir Toby's</strong>；克拉科夫住 <strong>Greg & Tom Beer House / Kazimierz 犹太区</strong>，安全文艺且夜生活友好。",
      hacks: "<strong>Honest Guide（YouTube 布拉格神级频道）防坑精华：</strong>绝对不要在老城景区换汇点或 Euronet 蓝黄 ATM 取现！直接刷免外币费 Visa/Mastercard（机器问选 EUR 还是 CZK/PLN 时永远选<strong>当地货币</strong>）；波兰独行省钱必吃 <strong>Bar Mleczny（牛奶吧国营食堂）</strong>，一顿热腾腾波兰饺子+甜菜汤仅 ¥30！"
    },
    tips: [
      "布拉格与克拉科夫 12 月圣诞集市氛围绝美，但白昼较短注意把户外古堡排在上午。",
      "Wizz Air 欧洲至阿联酋航线目前预计 2027 年春末评估复航，此前优先盯 Etihad 与 flydubai 促销。"
    ]
  },
  {
    id: "trabzon", rank: 28, tier: "B", iata: "TZX", name: "土耳其 · 黑海特拉布宗", en: "Trabzon · Uzungöl & Sumela", country: "土耳其",
    coords: [40.6194, 40.2939], duration: "3–4天", budget: "¥3,200–4,200", budgetNum: 3200, flightHrs: 4,
    bestTime: "6–9月 (48°C避暑神选)", seasons: ["Q3"], visa: "90天免签",
    awe: 4, ease: 5, tags: ["免签", "避暑", "徒步", "3-4天"],
    summary: "免签版瑞士平替：20°C 云海高山木屋、乌宗湖松林倒影与绝壁苏梅拉修道院。",
    why: "如果夏天不想办申根签，又想 4 小时逃离阿布扎比 48°C 酷暑，Air Arabia Abu Dhabi 直飞特拉布宗 (TZX) 加 90 天免签就是最省心的绿肺避暑切片。",
    itinerary: [
      "<strong>Day 1：</strong>AUH Air Arabia 直飞特拉布宗 (TZX) → 进山住乌宗湖 (Uzungöl) 松林木屋，感受 20°C 山间凉气。",
      "<strong>Day 2（绝壁奇迹）：</strong>清晨拍云雾乌宗湖 → 探访紧贴垂直峭壁的千年苏梅拉修道院 (Sumela Monastery) 与森林瀑布。",
      "<strong>Day 3（云端草原）：</strong>赴艾德尔高原 (Ayder) 或 Pokut / Sal 云海草甸轻徒步，品尝拉丝玉米芝士锅 (Kuymak) 与黑海红茶。",
      "<strong>Day 4：</strong>慢逛黑海海岸集市与阿塔图尔克庄园，飞返阿布扎比。"
    ],
    soloGuide: {
      transport: "<strong>无车也能玩转黑海高地：</strong>特拉布宗市中心 Meydan 广场每天早上 9–10 点发车 <strong>固定英文/阿语一日拼车小巴团</strong>（去苏梅拉修道院、乌宗湖、艾德尔高原每条线仅 ¥120–180），比独行租车跑窄雾盘山路轻松安全得多！去乌宗湖也有定期 Dolmuş 小巴直达。",
      stay: "特拉布宗市区住 <strong>Meydan 广场步行圈</strong>（最方便早起上拼车小巴）；乌宗湖选半山腰安静木屋（比湖边主街清净且能俯瞰全湖云海）。",
      hacks: "黑海山区比安塔利亚更保守质朴、英文普及率偏低，手机装好 <strong>Google Translate 离线土耳其语包</strong>；强烈推荐从艾德尔多走一小时包越野拼车上 <strong>Pokut Yaylası</strong>，住在海拔 2,000 米云海木屋群里看银河，比商业化的乌宗湖原生态十倍！"
    },
    tips: [
      "黑海山区夏季多雾多阵雨，早晚气温可降至 12–15°C，务必带防风冲锋衣与防滑鞋。",
      "7–8 月是海湾地区避暑绝对旺季，木屋与机票紧俏，建议提前 1 个月锁定。"
    ]
  },
  {
    id: "armenia", rank: 29, tier: "B", iata: "EVN", name: "亚美尼亚 · 雪山悬崖修道院", en: "Yerevan · Khor Virap & Tatev", country: "亚美尼亚",
    coords: [39.8783, 44.5761], duration: "3–4天", budget: "¥2,600–4,000", budgetNum: 2600, flightHrs: 3,
    bestTime: "5–6月、9–10月", seasons: ["Q2", "Q4"], visa: "90天免签",
    awe: 4, ease: 5, tags: ["免签", "古文明", "3-4天"],
    summary: "世界首个基督教古国：深坑修道院拍圣山亚拉腊同框、悬崖修道院与世界最长高山缆车。",
    why: "从中国几乎无直飞航线；阿布扎比 Air Arabia 直飞埃里温仅 3 小时且 90 天免签，周末花 ¥3,000 就能体验沧桑静谧的高加索秘境。",
    itinerary: [
      "<strong>Day 1：</strong>AUH 直飞埃里温 (EVN) → 爬粉红凝灰岩阶梯广场 (Cascade) 眺望亚拉腊雪山 → 共和国广场喷泉夜景、喝石榴酒吃烤肉。",
      "<strong>Day 2（经典南线）：</strong>去深坑修道院 (Khor Virap，拍亚拉腊圣山最佳机位) → 红岩峡谷 Noravank 修道院 → 乘 5.7 公里「塔特夫之翼」缆车飞越峡谷抵悬崖修道院 Tatev。",
      "<strong>Day 3（蓝湖与石柱）：</strong>前往塞凡湖 (Lake Sevan) 吃烤白鱼 → 格加尔德凿岩修道院 + 加尼神庙 + 玄武岩「石头交响曲」。",
      "<strong>Day 4：</strong>逛周末 Vernissage 艺术跳蚤市场淘手工艺品，飞返阿布扎比。"
    ],
    soloGuide: {
      transport: "<strong>独行福音 100 分：</strong>首都埃里温有极成熟的 <strong>Hyur Service / One Way Tour</strong> 每日发团英文拼车小巴（空调车+免费 WiFi+专业英文导游，Khor Virap+Noravank+Tatev 一整天大环线仅 ¥220–280！）；市区打车全程用 <strong>Yandex Go / GG App</strong>（机场进城 ¥25）。",
      stay: "住埃里温 <strong>Kentron 市中心（Cascade 或共和国广场旁）</strong>，治安在全球名列前茅、午夜独自散步毫无压力，高分精品青旅 <strong>Envoy Hostel / One Way Hostel</strong> 极易交到环高加索的独行旅友。",
      hacks: "埃里温街头遍布免费冰凉山泉饮水柱 (Pulpulak)；晚上去 <strong>Saryan 葡萄酒街</strong> 找家酒馆单点一杯 Areni 本土红酒（¥25）；若多留 1 天可去 <strong>迪利然 (Dilijan)</strong> 森林国家公园徒步（被称为亚美尼亚小瑞士）。"
    },
    tips: [
      "上午 9–11 点云量最少，是拍 Khor Virap 与背后 5,137 米亚拉腊雪山同框的黄金窗口，下午经常起云遮山。",
      "塔特夫之翼缆车每周一检修停运（冬季排期更短），排南线日程务必避开周一。"
    ]
  },
  {
    id: "baku", rank: 30, tier: "B", iata: "GYD", name: "阿塞拜疆 · 巴库与高加索滑雪", en: "Baku Flame Towers & Shahdag", country: "阿塞拜疆",
    coords: [40.4093, 49.8671], duration: "3–4天", budget: "¥2,800–4,200", budgetNum: 2800, flightHrs: 3,
    bestTime: "4–6月、9–10月 / 1–2月滑雪", seasons: ["Q1", "Q2", "Q4"], visa: "30天互免签证",
    awe: 3, ease: 5, tags: ["免签", "3-4天"],
    summary: "里海边的火焰塔、扎哈流线型文化中心、丝路古城墙与冬季高加索平价滑雪场。",
    why: "30 天互免签证生效！AUH 直飞 3 小时说走就走，周末散心拍现代建筑大片或冬天去沙赫达格平价滑雪都很舒适。",
    itinerary: [
      "<strong>Day 1：</strong>AUH 直飞巴库 (GYD) → 逛巴库老城 (Icherisheher) 少女塔与希尔万沙宫殿 → 傍晚坐缆车登高地公园看火焰塔 (Flame Towers) 灯光与里海湾夜景。",
      "<strong>Day 2（建筑与奇观）：</strong>打卡扎哈·哈迪德代表作阿利耶夫文化中心 → 下午去戈布斯坦史前岩画、泥火山奇观与拜火教神庙。",
      "<strong>Day 3（高加索一日）：</strong>冬季 (1–2月) 直奔沙赫达格 (Shahdag) 雪场平价滑雪；春秋可北上丝路古村红村 (Khinalug) 或舍基 (Sheki) 彩窗汗王宫。",
      "<strong>Day 4：</strong>里海滨海大道喝阿塞拜疆红茶配果酱、吃石榴烩羊排，直飞回阿布扎比。"
    ],
    soloGuide: {
      transport: "机场有 24 小时 <strong>Aero Express 大巴</strong>（1.3 AZN / ¥6 直达 28 May 地铁站）；市区全程 <strong>Bolt 打车</strong>（10 分钟车程仅 ¥10–15）；去戈布斯坦泥火山+火神庙直接在老城门外或 GetYourGuide 报半日拼车小团（¥150），因为泥火山最后一段土路必须换本地拉达老爷车。",
      stay: "独行选 <strong>Fountain Square（喷泉广场）或老城边缘</strong>，餐饮咖啡步行 3 分钟全覆盖，推荐 <strong>Sahil Hostel</strong>（落地窗正对里海大道，社交感与视野俱佳）。",
      hacks: "巴库极其安全干净，但千万别理会老城外热心拉你去「朋友酒吧」的陌生搭讪；去阿利耶夫文化中心尽量赶<strong>晴天上午 10 点前</strong>拍纯白曲线建筑大片；本地人爱去的 <strong>Firuze / Dolma</strong> 餐厅人均 ¥70 就能吃得很体面。"
    },
    tips: [
      "巴库号称「风城」，春秋里海边风力极大记得带防风外套。",
      "阿塞拜疆陆路口岸长期管制，与格鲁吉亚分开用周末直飞往返最省心。"
    ]
  },
  {
    id: "oman", rank: 31, tier: "B", iata: "MCT", name: "阿曼 · 峡谷泳池与塞拉莱", en: "Oman · Wadi Shab & Salalah Khareef", country: "阿曼",
    coords: [22.8390, 59.2450], duration: "3天", budget: "¥2,400–4,000", budgetNum: 2400, flightHrs: 1.5,
    bestTime: "北线11–4月 / 塞拉莱7月中–9月初", seasons: ["Q1", "Q3", "Q4"], visa: "14天免签",
    awe: 3, ease: 5, tags: ["免签", "避暑", "3-4天"],
    summary: "剔除与阿联酋重合的荒漠，仅保留翡翠峡谷洞穴泳池、太阳山绝壁步道与 7–8 月季风绿草原。",
    why: "就在阿布扎比家门口（随时可周末出发），作为不占用大假额度的放风后花园，只挑最有差异化的碧水峡谷与夏季季风绿意。",
    itinerary: [
      "<strong>冬春周末片（北线水景 · 3天）：</strong>阿布扎比直飞 1h（或自驾 4.5h）赴马斯喀特 → D2 玩 Wadi Shab（徒步 45 分钟 + 游进隐秘岩洞看洞内瀑布）+ Bimmah 天坑碧蓝泳池 → D3 逛苏丹卡布斯大清真寺与穆特拉老海滨集市，或走太阳山 (Jebel Shams) 悬崖阳台步道 (Balcony Walk)。",
      "<strong>盛夏避暑片（塞拉莱 · 7月中–9月初）：</strong>AUH Air Arabia 直飞塞拉莱 (SLL) 2h → 专看 Khareef 印度洋季风把沙漠变成 24°C 云雾绿草原、Wadi Darbat 瀑布群与悬崖喷水洞。"
    ],
    soloGuide: {
      transport: "阿曼公共交通稀疏，<strong>自驾（阿联酋驾照通用）</strong>体验最佳；若独行不想开车，马斯喀特当地 <strong>Oman Day Tours / GetYourGuide</strong> 有每天发车的 Wadi Shab + Bimmah 天坑拼团（约 ¥350），市区用 <strong>Otaxi App</strong> 明码标价。",
      stay: "马斯喀特住 <strong>Mutrah 海滨</strong> 或 <strong>Qurum 沙滩区</strong>；想体验沙漠与山谷深度，在 <strong>Nizwa 尼兹瓦老城</strong> 住一晚传统泥砖民宿，周五清早看活态百年牲畜集市。",
      hacks: "去 Wadi Shab 务必 <strong>早 7:30 前抵达渡口</strong>（坐 1 OMR 小船过河），既能避开 10 点后的烈日与大巴团，游进最后岩洞瀑布时还能独享空灵回声！记得穿防滑涉水鞋并带手机防水袋，所有贵重物品锁车里轻装上阵。"
    },
    tips: [
      "阿联酋租车自驾去阿曼，必须提前向车行申请阿曼跨境保险 (Orange Card + NOC)；14 天免签入境备好酒店单与保险单。",
      "苏丹卡布斯大清真寺仅上午 8:00–11:00（周五闭馆）对非穆斯林开放，注意长袖长裤着装。"
    ]
  },
  {
    id: "saudi", rank: 32, tier: "B", iata: "ULH", name: "沙特 · AlUla / 吉达红海深潜", en: "Saudi Arabia · AlUla Hegra & Red Sea", country: "沙特阿拉伯",
    coords: [26.6084, 37.9232], duration: "3天", budget: "¥3,200–6,000", budgetNum: 3200, flightHrs: 2.5,
    bestTime: "AlUla 11–3月 / 红海 10–5月", seasons: ["Q1", "Q4"], visa: "GCC居民年签 ~340–480 SAR",
    awe: 4, ease: 5, tags: ["潜水", "3-4天"],
    summary: "仅保留最具辨识度的纳巴泰千年石墓城 AlUla 或顺路吉达原生态红海深潜。",
    why: "沙特大部荒漠与阿联酋重合度高故列为 B 级备选；但若后续经吉达中转或周末 2.5 小时闪现，用 GCC 居民 1 年多次电子签把 AlUla 和吉达红海玩透非常顺路。",
    itinerary: [
      "<strong>精华片 A（AlUla 3天 · 11–3月）：</strong>直飞埃尔奥拉 (ULH) → 打卡联合国遗产 Hegra 纳巴泰巨石陵墓 → 世界最大镜面建筑 Maraya → 傍晚大象岩篝火星空与 AlUla 老城夜市。",
      "<strong>精华片 B（吉达红海深潜 3天 · 10–5月）：</strong>直飞吉达 (JED) 2.5h → 出海两天潜原生态红海珊瑚墙与沉船 → 晚上逛世界遗产吉达 Al-Balad 千年木格窗老城。"
    ],
    soloGuide: {
      transport: "AlUla 景点较分散，机场落地租车最方便（高速极其平整宽阔）；若不自驾，旺季可乘景区免费接驳巴士往返老城、冬日公园与大象岩，Hegra 遗址强制在 <strong>Experience AlUla 官网</strong> 买含官方巴士的导览票。吉达市区全程 <strong>Uber / Careem</strong>。",
      stay: "AlUla 奢华沙漠帐篷动辄 ¥4,000+/晚，独行预算控选 <strong>AlUla 镇上精品公寓/民宿</strong>（¥400–650），开车 15 分钟即达全部景区；吉达住 Al-Hamra 或海滨大道，打车 10 分钟逛 Al-Balad。",
      hacks: "想拍世界最大镜面音乐厅 <strong>Maraya</strong> 必须提前预订里面的餐位（Maraya Social）或演出票才能过安检闸口放行；吉达红海潜店（如 <strong>Blue Reef Divers</strong>）周五大早船潜经常满员，建议提前一周 WhatsApp 锁位。"
    },
    tips: [
      "持有剩余有效期超 3 个月的 Emirates ID 可在官方 <a class=\"inline-link\" href=\"https://ksavisa.sa\" target=\"_blank\" rel=\"noopener noreferrer\">ksavisa.sa</a> 走 GCC 居民通道申请 1 年多次电子签：基础费 300 SAR，含强制保险与税费实付总计约 <strong>340–480 SAR</strong>。",
      "大象岩 (Elephant Rock) 免费入场，下午 16:30 抵达占下沉式篝火沙坑座位看日落最绝。"
    ]
  },

  // ==================== C TIER (5: #33 - #37) ====================
  {
    id: "southafrica", rank: 33, tier: "C", iata: "CPT", name: "南非 · 开普敦与花园大道", en: "Cape Town · Garden Route · Kruger", country: "南非",
    coords: [-33.9249, 18.4241], duration: "15–20天", budget: "¥15,000–22,000", budgetNum: 15000, flightHrs: 9,
    bestTime: "11–3月盛夏 / 克鲁格5–9月", seasons: ["Q1", "Q4"], visa: "电子签 / ETA (ZAR 925/~$55)",
    awe: 5, ease: 3, tags: ["徒步", "15天+"],
    summary: "景观密度极高且汇率友好：桌山、好望角野生企鹅、花园大道自驾与克鲁格游猎。",
    why: "从中国飞开普敦需折腾 18–22 小时；从阿联酋直飞 9 小时且<strong>仅差 2 小时几乎零时差</strong>，南非兰特汇率让开普敦吃顶级牛排喝红酒只需欧美一半价。",
    itinerary: [
      "<strong>Day 1–5（开普敦）：</strong>直飞开普敦 → 徒步或坐旋转缆车登桌山 (Table Mountain) + 狮子头峰日落 → 查普曼悬崖公路赴好望角 + 博尔德斯海滩看野生非洲企鹅 → 斯泰伦博斯庄园品红酒。",
      "<strong>Day 6–11（花园大道）：</strong>赫曼努斯岸边观鲸 → 莫塞尔湾 → 奈斯纳潟湖吃现开生蚝 → 齐齐卡马国家公园吊桥与海岸森林徒步。",
      "<strong>Day 12–16（克鲁格 Safari）：</strong>内陆飞内尔斯普雷特 (MQP) 进克鲁格国家公园近距离追狮群、花豹与犀牛。"
    ],
    soloGuide: {
      transport: "<strong>英文独行圈王牌巴士 Baz Bus：</strong>不想一个人开长途的话，直接买 <strong>Baz Bus Hop-on Hop-off</strong> 通票沿花园大道从开普敦一路门对门接送到各家高分青旅！开普敦市区白天用 <strong>Uber（便宜到惊人，15 分钟仅 ¥20）</strong> + 红色观光巴士走半岛与酒庄；桌山徒步别独自走偏僻小径，选人多的 <strong>Platteklip Gorge</strong> 或跟青旅拼团上狮子头看日落。",
      stay: "开普敦独行安全黄金区：<strong>Sea Point / Green Point / Camps Bay / Gardens</strong>，强烈推荐 <strong>ONCE in Cape Town / Never@Home Green Point</strong>，前台直接帮拼好望角一日团与酒庄品酒车。",
      hacks: "<strong>安全与省钱实操：</strong>天黑后绝不独自步行（哪怕 300 米也叫 Uber 到门口），手机不边走边举在路边；提前在官网买好桌山缆车票（7 天内任意晴天可用，大风关停也不浪费）；周五晚去 <strong>Oranjezicht City Farm Market</strong> 逛集市吃生蚝看海景，氛围极安全时髦。"
    },
    tips: [
      "<strong>签证费用核实：</strong>南非最新电子签 / ETA 总费用为 <strong>ZAR 925（含 ZAR 500 ETA 服务费 + ZAR 425 签证费，折合约 $55–58 USD）</strong>，行前至少预留 3–4 周办理。",
      "南非停电 (Loadshedding) 近年大幅改善但仍建议带充电宝，花园大道自驾确保天黑前抵达酒店。"
    ]
  },
  {
    id: "namibia", rank: 34, tier: "C", iata: "WDH", name: "纳米比亚 · 红沙漠死亡谷与星野", en: "Namibia · Deadvlei, Sossusvlei & Etosha", country: "纳米比亚",
    coords: [-24.7274, 15.3424], duration: "12–16天", budget: "¥16,000–24,000", budgetNum: 16000, flightHrs: 11,
    bestTime: "5–10月干季 (动物集中、星空通透)", seasons: ["Q2", "Q3", "Q4"], visa: "电子签 e-Visa (须行前网申)",
    awe: 5, ease: 2, tags: ["15天+"],
    summary: "地球上最荒凉极致的摄影孤品：900 年枯树死亡谷、300 米红沙丘、大西洋倒沙入海与埃托沙水塘野生动物。",
    why: "从国内去纳米比亚动辄转机 25 小时+；从阿联酋经约堡/亚的斯亚贝巴一转约 11 小时直抵温得和克 (WDH)，且几乎零时差！趁有两周长假拼 4x4 越野环线，视觉震撼度直逼外星球。",
    itinerary: [
      "<strong>Day 1–2：</strong>抵达首都温得和克 (WDH) 采购补给 → 南下进纳米布兰德自然保护区（全球顶级暗夜星空保护地）。",
      "<strong>Day 3–4（苏丝斯黎巅峰）：</strong>日出前冲进 45 号红沙丘看阴阳脊线 → 乘沙漠摆渡车进入 <strong>死亡谷 (Deadvlei)</strong> 拍千年黑树与橙红沙丘绝景 → 攀登 Big Daddy 巨型沙丘。",
      "<strong>Day 5–7（大西洋倒沙入海）：</strong>赴海滨德式小镇斯瓦科普蒙德 (Swakopmund) 休整 → 鲸湾港出海看海豹与鹈鹕 + 乘四驱车深入 <strong>三明治湾 (Sandwich Harbour)</strong> 看一半黄沙一半大西洋奇观。",
      "<strong>Day 8–12（北部动物与星空）：</strong>经颓废方丹史前岩画北上 <strong>埃托沙国家公园 (Etosha)</strong>，傍晚守在营地水塘边看黑犀牛、大象与狮群轮番饮水 → 返回温得和克飞返。"
    ],
    soloGuide: {
      transport: "<strong>独行最稳方案——拼 Overland 越野卡车/小团：</strong>纳米比亚 80% 为碎石搓板路且无人区无信号，一个人租车既贵又有爆胎风险。英文独行圈最流行报 <strong>Chameleon Safaris / Wild Dog Safaris / G Adventures</strong> 的 7–12 天小团（温得和克起止，6–12 人，露营或民宿任选），比单人租车便宜一半还省心！",
      stay: "温得和克独行据点：<strong>Chameleon Backpackers / Cardboard Box</strong>（既是青旅也是拼团集散地）；苏丝斯黎务必订 <strong>公园大门内的 Sesriem Campsite 或 Sossus Dune Lodge</strong>，才能比门外游客早 1 小时进死亡谷拍无人晨光！",
      hacks: "纳米比亚元 (NAD) 与南非兰特 (ZAR) 1:1 通用且等值；全境干季昼夜温差极大（白天 28°C、凌晨 3°C），务必带轻羽绒与防沙密封袋保护相机；机场落地办 <strong>MTC 实体 SIM 卡</strong> 覆盖最好，并提前下载全境 <strong>Maps.me / Organic Maps</strong> 离线地图。"
    },
    tips: [
      "中国普通护照前往纳米比亚须提前在官方在线门户申请 <strong>电子签 (e-Visa)</strong>（建议提前 3–4 周递交，获批打印随身携带）。",
      "5–10 月是旱季最佳窗口：动物全聚集在埃托沙盐沼水塘边极易拍到，且几乎无疟疾蚊虫、夜晚银河清晰到肉眼可见。"
    ]
  },
  {
    id: "balkans", rank: 35, tier: "C", iata: "BEG", name: "巴尔干半岛免签大环线", en: "Albania · Bosnia · Serbia · Montenegro", country: "巴尔干四国",
    coords: [43.8563, 18.4131], duration: "15–20天", budget: "¥11,000–16,000", budgetNum: 11000, flightHrs: 5.5,
    bestTime: "5–6月、9–10月", seasons: ["Q2", "Q4"], visa: "塞波阿免签 + 多次签进黑山30天",
    awe: 4, ease: 4, tags: ["免签", "15天+"],
    summary: "欧洲山海颜值配东南亚物价：波黑莫斯塔尔、黑山科托尔峡湾与阿尔巴尼亚果冻海。",
    why: "无需单独为四国办签证也能玩转顶级欧洲！适合有两周空档且预算敏感时慢游，咖啡 ¥10、海景民宿 ¥200，性价比吊打西欧。",
    itinerary: [
      "<strong>Week 1（塞尔维亚 + 波黑）：</strong>DXB 直飞贝尔格莱德 → 诺维萨德多瑙河与木头村 → 过境波黑萨拉热窝（拉丁桥与奥斯曼老城）→ 莫斯塔尔碧水古桥与悬崖修道院。",
      "<strong>Week 2（黑山 + 阿尔巴尼亚）：</strong>凭有效多次签证免签进入黑山 30 天 → 爬科托尔峡湾古堡城墙与杜米托尔雪山黑湖 → 南下阿尔巴尼亚吉诺卡斯特石城、蓝眼泉与 Ksamil / Himarë 果冻蓝海岸。"
    ],
    soloGuide: {
      transport: "<strong>巴尔干跨国巴士黄金法则：</strong>全程靠城际大巴无缝串联（查时刻用 <strong>GetByBus / Busticket4.me / Gjirafa Travel</strong>），但切记 <strong>波黑与黑山车站通常只收现金</strong> 且行李放底舱需付 €1–2 小费！萨拉热窝→莫斯塔尔强烈建议坐 <strong>波黑景观火车</strong>（仅 2h、票价 ¥45，全程贴着翡翠色内雷特瓦河谷穿行）。",
      stay: "巴尔干拥有全欧洲最温暖人情味的青旅：波黑莫斯塔尔 <strong>Hostel Majdas</strong>（老板亲自带你玩瀑布修道院一日游，<strong>r/solotravel</strong> 封神榜常客！）、科托尔住 <strong>Old Town Hostel</strong>、阿尔巴尼亚住 <strong>Himarë / Shkodër (The Wanderers)</strong>。",
      hacks: "带一张 <strong>现金欧元纸币</strong> 压箱底（黑山直接用欧元，波黑/阿尔巴尼亚/塞尔维亚小店与大巴偏好现金，随时按好汇率换小额本地币）；阿尔巴尼亚北部有时间强烈去 <strong>Valbona → Theth</strong> 走一天巴尔干阿尔卑斯山谷穿越，Shkodër 青旅可一站式代订船车与行李寄存。"
    },
    tips: [
      "<strong>签证政策核实：</strong>塞尔维亚 (30天)、波黑 (90天)、阿尔巴尼亚 (90天) 均对中国普通护照免签；黑山已取消团队/有条件免签，但<strong>持有效申根、美、英等国多次签证仍可免签入境最长 30 天</strong>。",
      "跨国自驾务必提前向租车行确认跨境绿卡保险费（部分车行禁止车辆驶入阿尔巴尼亚或波黑，订车前仔细读条款）。"
    ]
  },
  {
    id: "tunisia", rank: 36, tier: "C", iata: "TUN", name: "突尼斯 · 地中海与撒哈拉平替", en: "Sidi Bou Said · El Jem · Sahara", country: "突尼斯",
    coords: [36.8698, 10.3414], duration: "15天", budget: "¥8,000–11,600", budgetNum: 8000, flightHrs: 7,
    bestTime: "4–6月、9–10月", seasons: ["Q2", "Q4"], visa: "90天免签",
    awe: 4, ease: 3, tags: ["免签", "古文明", "15天+"],
    summary: "希腊蓝白 + 摩洛哥老城 + 古罗马斗兽场三合一的超低物价北非慢度假。",
    why: "从国内飞极度冷门绕路；从阿联酋飞 7 小时即达且 90 天免签！物价亲民到惊人，慢玩半个月甚至比西欧玩 4 天还省钱。",
    itinerary: [
      "<strong>Day 1–5（北岸地中海）：</strong>突尼斯城麦地那老城 + 巴尔多马赛克博物馆 + 迦太基海边遗址 + 蓝白小镇西迪布赛义德 (Sidi Bou Said) 喝松子薄荷茶看海。",
      "<strong>Day 6–10（古罗马与中部）：</strong>打卡保存极完好的世界第三大埃尔杰姆 (El Jem) 斗兽场 → 圣城凯鲁万大清真寺 → 苏斯/哈马马特地中海海滩休整。",
      "<strong>Day 11–15（南端撒哈拉）：</strong>南下托泽尔盐湖与绿洲瀑布 → 打卡《星球大战》沙漠片场与马特马他柏柏尔人地下洞穴屋 → 杜兹 (Douz) 撒哈拉观星。"
    ],
    soloGuide: {
      transport: "<strong>超平价 Louage + 火车网络：</strong>突尼斯城→苏斯→埃尔杰姆坐 <strong>SNCFT 火车</strong>（约 ¥25–40）；其余城市间全靠本地人坐的白色 8 座共享小巴 <strong>Louage</strong>（人满即发、车费 ¥15–50、在各城 Louage Station 直接买票）；突尼斯市区用 <strong>Bolt</strong> 打车零议价。",
      stay: "突尼斯城住 <strong>Sidi Bou Said</strong> 或 <strong>La Marsa 海边富人区</strong>（安全清新、轻轨 TGM 30 分钟直达市中心），老城里选带中庭的传统 <strong>Dar 精品民宿</strong>；南部托泽尔住棕榈绿洲度假酒店淡季仅 ¥300。",
      hacks: "突尼斯比摩洛哥老城拉客温和许多，独行体验很舒适；装好 <strong>法语+阿拉伯语离线翻译</strong>（年轻一代懂英语，但火车站与小馆以法语为主）；去埃尔杰姆斗兽场直接坐火车下车步行 5 分钟即达，地下兽笼区千万别错过！"
    },
    tips: [
      "突尼斯第纳尔 (TND) 为外汇管制货币，严禁携带出境，离境前切勿换太多并保留银行换汇水单方便机场换回外币。",
      "若自驾游全境，路况平缓且油价极低（约 ¥5/升），适合自由串联南北线。"
    ]
  },
  {
    id: "srilanka", rank: 37, tier: "C", iata: "CMB", name: "斯里兰卡 · 冲浪潜鲸与茶园写论文", en: "Ella Tea Train · Weligama Surf · Yala", country: "斯里兰卡",
    coords: [6.8768, 81.0608], duration: "15–25天", budget: "¥6,500–9,500", budgetNum: 6500, flightHrs: 4.5,
    bestTime: "12–4月西南岸 / 5–9月东岸", seasons: ["Q1", "Q3", "Q4"], visa: "免费30天ETA (须行前网申)",
    awe: 4, ease: 5, tags: ["免签", "潜水", "15天+"],
    summary: "远程写论文与海边慢旅天花板：平价学冲浪、高山茶园火车、米瑞莎追蓝鲸与雅拉寻豹。",
    why: "中国公民享<strong>免费 30 天双次入境 ETA</strong>（须提前在线申请获批），AUH 坐 Air Arabia 直飞科伦坡 4.5h 往返常仅 AED 600–900，在南部海边边写论文边冲浪待三周比留在阿布扎比还省钱。",
    itinerary: [
      "<strong>Week 1（文化三角 + 高山茶园）：</strong>AUH 直飞科伦坡 → 登天空之城狮子岩 (Sigiriya) 与康提佛牙寺 → 乘高山茶园小火车穿越云雾抵达埃拉 (Ella)，打卡九孔桥与小亚当峰。",
      "<strong>Week 2（野生动物 + 冲浪躺平）：</strong>雅拉国家公园 (Yala) 或乌达瓦拉维追野生锡兰豹与象群 → 搬到南部冲浪小镇 Weligama / Hiriketiya 住一周：早上 ¥60 租板学冲浪、白天海景咖啡馆写论文、去米瑞莎 (Mirissa) 出海追蓝鲸 → 加勒荷兰古堡看日落。"
    ],
    soloGuide: {
      transport: "<strong>独行最丝滑的热带岛屿：</strong>短途全用 <strong>PickMe / Uber App</strong> 叫突突车（明码标价防宰客）；康提→埃拉茶园火车提前 30 天在官方 <em>seatreservation.railway.gov.lk</em> 抢二等/三等座（最美一段其实是 <strong>Nanu Oya → Ella</strong>，坐 3 小时不累且最出片！）；南部海滩镇间坐蓝色沿海公交或拼车转场极便宜。",
      stay: "独行数字游民天堂：<strong>Hiriketiya（马蹄形冲浪湾，满街精品冲浪咖啡馆+共享办公空间）</strong> 与 <strong>Weligama（新手冲浪圣地，推荐 Layback / Hangtime Hostel）</strong>；埃拉住半山腰茶园景观民宿每晚仅 ¥150–250。",
      hacks: "<strong>英文旅友实操秘籍：</strong>想看狮子岩全貌（含狮子岩本体入镜！），清晨 5:30 爬对面的 <strong>Pidurangala Rock</strong>（门票仅 $3，比狮子岩 $36 便宜十倍且日出视野更震撼！）；机场落地买 <strong>Dialog 电话卡</strong>（30GB 约 ¥40），海边写论文开热点很稳。"
    },
    tips: [
      "<strong>签证注意：</strong>免费 ETA 并非落地免签！登机前务必在官方 <a class=\"inline-link\" href=\"https://www.eta.gov.lk\" target=\"_blank\" rel=\"noopener noreferrer\">eta.gov.lk</a> 在线免费申请并获批打印，以免在值机柜台受阻。",
      "斯里兰卡分东西双季风区：12–4 月玩西南岸（加勒/米瑞莎/Weligama）；5–9 月暑假切去东海岸亭可马里（鸽子岛浮潜）与阿鲁加姆湾（冲浪）。"
    ]
  }
];

// Merge verified photos & captions
const merged = RAW_DESTINATIONS.map((d) => {
  const p = photos[d.id];
  if (!p || p.length !== 3) throw new Error(`Missing 3 photos for ${d.id}`);
  const caps = CAPTIONS[d.id];
  if (!caps || caps.length !== 3) throw new Error(`Missing 3 captions for ${d.id}`);
  const urls = p.map(x => x.url);
  return {
    ...d,
    img: urls[0],
    imgs: urls,
    captions: caps
  };
});

// Privacy & quality audit
const serialized = JSON.stringify(merged, null, 2);
for (const bad of ["澳签", "澳大利亚", "澳洲", "Australia", "Australian"]) {
  if (serialized.includes(bad)) {
    throw new Error(`PRIVACY VIOLATION: Found "${bad}" in generated destinations!`);
  }
}
for (const d of merged) {
  const allText = [d.name, d.summary, d.why, ...d.itinerary, ...d.tips, d.soloGuide.transport, d.soloGuide.stay, d.soloGuide.hacks];
  for (const t of allText) {
    if (t.includes('**') || t.includes('`')) {
      throw new Error(`Markdown leak in ${d.id}: ${t}`);
    }
  }
}

fs.writeFileSync('.playwright-cli/destinations_merged.json', serialized, 'utf8');
console.log(`SUCCESS: Generated ${merged.length} destinations (S:${merged.filter(d=>d.tier==='S').length}, A:${merged.filter(d=>d.tier==='A').length}, B:${merged.filter(d=>d.tier==='B').length}, C:${merged.filter(d=>d.tier==='C').length}) with 114 verified photos & soloGuide playbooks!`);
