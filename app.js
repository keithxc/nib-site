(() => {
  "use strict";

  /* =========================================================================
     1. 32 Public-Domain World History Artworks (exact 4x8 atlas order 0..31)
     ========================================================================= */
  const ARTWORKS = [
    { i: 0,  t: "Papyrus of Ani", zh: "阿尼纸草书", r: "africa", region: "Africa · Egypt", date: "c. 1200 BCE", url: "https://commons.wikimedia.org/wiki/File:Papyrus_of_Ani.jpg" },
    { i: 1,  t: "Nebamun Hunting Fowl in the Marshes", zh: "内巴蒙沼泽捕禽图", r: "africa", region: "Africa · Egypt", date: "c. 1390–1350 BCE", url: "https://commons.wikimedia.org/wiki/File:Tomb_of_Nebamun.jpg" },
    { i: 2,  t: "Artisans in the Tomb of Nebamun & Ipuki", zh: "底比斯工匠壁画", r: "africa", region: "Africa · Egypt", date: "c. 1400–1300 BCE", url: "https://commons.wikimedia.org/wiki/File:Artisan_et_sculpteur_%C3%A9gyptiens_-_tombe_de_Nebamun_et_Ipuki_%C3%A0_Th%C3%A8bes_-_18e_dynastie..jpg" },
    { i: 3,  t: "John the Evangelist", zh: "福音传道者约翰（埃塞俄比亚手抄本）", r: "africa", region: "Africa · Ethiopia", date: "c. 1540", url: "https://commons.wikimedia.org/wiki/File:Ethiopian_-_John_the_Evangelist_-_Walters_W850153V_-_Open_Reverse.jpg" },
    { i: 4,  t: "Founding of Tenochtitlan (Codex Mendoza 2r)", zh: "特诺奇蒂特兰建城图", r: "americas", region: "Americas · Mexico", date: "c. 1541–1542", url: "https://commons.wikimedia.org/wiki/File:Codex_Mendoza_folio_2r.jpg" },
    { i: 5,  t: "Everyday Life (Codex Mendoza 60r)", zh: "阿兹特克日常（门多萨手抄本）", r: "americas", region: "Americas · Mexico", date: "c. 1541–1542", url: "https://commons.wikimedia.org/wiki/File:Codex_Mendoza_folio_60r.jpg" },
    { i: 6,  t: "Education (Codex Mendoza 61r)", zh: "阿兹特克教育图", r: "americas", region: "Americas · Mexico", date: "c. 1541–1542", url: "https://commons.wikimedia.org/wiki/File:Codex_Mendoza_folio_61r.jpg" },
    { i: 7,  t: "Dresden Codex, Page 9", zh: "德累斯顿玛雅手抄本", r: "americas", region: "Americas · Maya", date: "c. 1250", url: "https://commons.wikimedia.org/wiki/File:Dresden_p_9_large.jpg" },
    { i: 8,  t: "Bahram Gur and Azadeh Hunting", zh: "列王纪·巴赫拉姆古尔狩猎", r: "west-south-asia", region: "West Asia · Iran", date: "1331", url: "https://commons.wikimedia.org/wiki/File:Bahram_Gur_and_Azadeh_in_hunting_place%2C_Istanbul_Shahnameh%2C_Shiraz_1331.jpg" },
    { i: 9,  t: "A Sultan and His Court (Shahnameh)", zh: "苏丹与宫廷（列王纪）", r: "west-south-asia", region: "West Asia · Iran", date: "c. 1330", url: "https://commons.wikimedia.org/wiki/File:A_Sultan_and_His_Court_Persian_miniature_from_Shahnameh_%28Book_of_Kings%29_by_Ferdowsi_Around_1330_Topkapi_museum%2C_Istanbul.jpg" },
    { i: 10, t: "Isfandiyar with Gurgsar", zh: "伊斯凡迪亚尔与古尔格萨尔", r: "west-south-asia", region: "West Asia · Iran", date: "1330", url: "https://commons.wikimedia.org/wiki/File:ShahnamehGurgsar.jpg" },
    { i: 11, t: "Construction of the Fort of Kharnaq", zh: "哈尔纳克城堡修建图（比赫扎德）", r: "west-south-asia", region: "West Asia · Herat", date: "c. 1494–1495", url: "https://commons.wikimedia.org/wiki/File:Kamal-ud-din_Bihzad_-_Construction_of_the_fort_of_Kharnaq.jpg" },
    { i: 12, t: "Princely Couple, Ajanta Cave 1", zh: "阿旃陀第 1 窟壁画", r: "west-south-asia", region: "South Asia · India", date: "6th century", url: "https://commons.wikimedia.org/wiki/File:Ajanta_painting.jpg" },
    { i: 13, t: "Kalaka and the Saka King", zh: "西印度细密画（约 1400）", r: "west-south-asia", region: "South Asia · India", date: "c. 1400", url: "https://commons.wikimedia.org/wiki/File:Westindischer_Maler_um_1400_001.jpg" },
    { i: 14, t: "Painted Ceiling, Ajanta Cave 1", zh: "阿旃陀石窟藻井壁画", r: "west-south-asia", region: "South Asia · India", date: "5th century", url: "https://commons.wikimedia.org/wiki/File:Ajanta%2C_ceiling_of_Cave_1.jpg" },
    { i: 15, t: "Kalpasutra Folio", zh: "古吉拉特劫经泥金手卷", r: "west-south-asia", region: "South Asia · Gujarat", date: "c. 1450", url: "https://commons.wikimedia.org/wiki/File:Kalpasutra_folio.jpg" },
    { i: 16, t: "Along the River During the Qingming Festival", zh: "清明上河图", r: "east-asia", region: "East Asia · China", date: "12th century", url: "https://commons.wikimedia.org/wiki/File:Alongtheriver_QingMing.jpg" },
    { i: 17, t: "The Night Revels of Han Xizai", zh: "韩熙载夜宴图", r: "east-asia", region: "East Asia · China", date: "12th c. (after 10th c.)", url: "https://commons.wikimedia.org/wiki/File:Gu_Hongzhong%27s_Night_Revels_1.jpg" },
    { i: 18, t: "The Tale of Genji, Suzumushi (004)", zh: "源氏物语绘卷·铃虫", r: "east-asia", region: "East Asia · Japan", date: "12th century", url: "https://commons.wikimedia.org/wiki/File:Genji_emaki_01003_004.jpg" },
    { i: 19, t: "The Tale of Genji (Gotoh 007)", zh: "源氏物语绘卷（五岛本 007）", r: "east-asia", region: "East Asia · Japan", date: "12th century", url: "https://commons.wikimedia.org/wiki/File:Genji_emaki_01003_007.jpg" },
    { i: 20, t: "The Tale of Genji (Gotoh 010)", zh: "源氏物语绘卷（五岛本 010）", r: "east-asia", region: "East Asia · Japan", date: "12th century", url: "https://commons.wikimedia.org/wiki/File:Genji_emaki_01003_010.jpg" },
    { i: 21, t: "William, Duke of Normandy (Bayeux Tapestry)", zh: "贝叶挂毯·诺曼底公爵威廉", r: "europe", region: "Europe · Normandy", date: "11th century", url: "https://commons.wikimedia.org/wiki/File:Bayeux_Tapestry_WillelmDux.jpg" },
    { i: 22, t: "May (Très Riches Heures du duc de Berry)", zh: "贝里公爵豪华时祷书·五月", r: "europe", region: "Europe · France", date: "1412–1416", url: "https://commons.wikimedia.org/wiki/File:Fr%C3%A8res_Limbourg_-_Tr%C3%A8s_Riches_Heures_du_duc_de_Berry_-_mois_de_mai_-_Google_Art_Project.jpg" },
    { i: 23, t: "Effects of Good Government (Lorenzetti)", zh: "善政的寓言（洛伦采蒂）", r: "europe", region: "Europe · Siena", date: "14th century", url: "https://commons.wikimedia.org/wiki/File:Ambrogio_Lorenzetti_Allegory_of_Good_Govt.jpg" },
    { i: 24, t: "Niccolò da Tolentino Leads the Florentine Troops", zh: "圣罗马诺之战（乌切洛）", r: "europe", region: "Europe · Florence", date: "1450s", url: "https://commons.wikimedia.org/wiki/File:Paolo_Uccello_-_Niccol%C3%B2_da_Tolentino_Leads_the_Florentine_Troops_-_WGA23214.jpg" },
    { i: 25, t: "Scenes from the New Testament: Lamentation", zh: "哀悼基督（乔托）", r: "europe", region: "Europe · Assisi", date: "1290s", url: "https://commons.wikimedia.org/wiki/File:Giotto_di_Bondone_-_Scenes_from_the_New_Testament_-_Lamentation_-_WGA09159.jpg" },
    { i: 26, t: "The School of Athens (Raphael)", zh: "雅典学院（拉斐尔）", r: "europe", region: "Europe · Rome", date: "1511", url: "https://commons.wikimedia.org/wiki/File:Raphael_School_of_Athens.jpg" },
    { i: 27, t: "Buddha Descending from Tavatimsa Heaven", zh: "佛陀降凡图（泰国古画）", r: "se-oceania", region: "SE Asia · Thailand", date: "18th century", url: "https://commons.wikimedia.org/wiki/File:Thai_-_Buddha_Descending_from_Tavatimsa_Heaven_-_Walters_2010126.jpg" },
    { i: 28, t: "Ramakien Drawing", zh: "拉玛坚叙事画卷", r: "se-oceania", region: "SE Asia · Thailand", date: "c. 1850–1870", url: "https://commons.wikimedia.org/wiki/File:Thai_-_Ramakien_Drawing_-_Walters_20101228.jpg" },
    { i: 29, t: "The Arrest of Diponegoro (Raden Saleh)", zh: "蒂博尼哥罗被捕（拉登·萨利赫）", r: "se-oceania", region: "SE Asia · Java", date: "1857", url: "https://commons.wikimedia.org/wiki/File:Raden_Saleh_-_Diponegoro_arrest.jpg" },
    { i: 30, t: "The Death of Captain Cook", zh: "库克船长之死", r: "se-oceania", region: "Oceania · Hawaii", date: "1784", url: "https://commons.wikimedia.org/wiki/File:Death_of_Captain_Cook.jpg" },
    { i: 31, t: "Tahiti Revisited (William Hodges)", zh: "重访塔希提（威廉·霍奇斯）", r: "se-oceania", region: "Oceania · Tahiti", date: "1776", url: "https://commons.wikimedia.org/wiki/File:William_Hodges_-_Tahiti_Revisited_-_WGA11447.jpg" }
  ];

  /* =========================================================================
     2. Six-Language i18n Dictionary (Bookkeeping & receipt tracking focus)
     ========================================================================= */
  const I18N = {
    en: {
      pageTitle: "Nib — Offline Receipt & Expense Tracker for iPhone & iPad",
      brandTag: "$0.99 · Offline",
      backHome: "Home",
      backHomeFull: "← Back to keithxc.github.io",
      navAction: "Action Button",
      navWH: "World History",
      navThemes: "Themes",
      navAnalytics: "OCR & Stats",
      navMarkdown: "Markdown",
      navSupport: "Support",
      navPrivacy: "Privacy",
      ctaDownloadShort: "App Store · $0.99",
      barBackdrop: "Backdrop",
      swatchWH: "World History",
      swatchPhoto: "Monet Veil",
      swatchMist: "Mist",
      swatchSand: "Sand",
      swatchSky: "Sky",
      swatchBlush: "Blush",
      swatchLilac: "Lilac",
      swatchPaper: "Paper",
      motionPause: "Pause motion",
      motionPlay: "Play motion",
      schemeToDark: "Dark mode",
      schemeToLight: "Light mode",
      heroEyebrow: "iPhone & iPad · $0.99 One-Time · 100% On-Device",
      heroTitle: "Pay. Press Once. Expense Logged.",
      heroLead: "Bind iPhone’s top-left Action Button to Nib. One silent press screenshots any payment screen, extracts amounts and merchants locally with Apple Vision OCR, and saves your ledger as clean yearly Markdown files — with 32 museum paintings gliding calmly behind every entry.",
      ctaAppStore: "Download on the App Store · $0.99",
      ctaShortcut: "Get Action Button Shortcut",
      heroCaption: "iPad Pro 13\" Landscape + iPhone 17 Pro in Cosmic Orange (World History Light) and Deep Blue (World History Dark) — click to zoom.",
      m1Label: "One-time purchase · zero subscriptions or paywalls",
      m2Label: "Accounts, cloud servers, ads, or third-party SDKs",
      m3Label: "Public-domain museum artworks drifting behind your ledger",
      m4Label: "Interface languages + unified 5-language local OCR pack",
      actionEyebrow: "Top-Left iPhone Action Button",
      actionTitle: "One Physical Press After Paying. Zero App Switching.",
      actionDesc: "No typing at the checkout counter. Assign Nib’s official Apple Shortcut to iPhone’s top-left Action Button: whenever a receipt or payment confirmation appears on screen, one press silently captures it into Pending and runs Apple Vision OCR entirely on your phone.",
      step1Title: "Install Nib’s 1-Tap iCloud Shortcut",
      step1Desc: "Add the official shortcut directly to Apple Shortcuts — zero configuration or third-party scripts.",
      step2Title: "Bind to iPhone’s Top-Left Action Button",
      step2Desc: "Open Settings → Action Button → Shortcut → select Nib. Works from any app or payment screen.",
      step3Title: "Confirm in One Tap, Stored in Markdown",
      step3Desc: "Review parsed amount, merchant, currency, and category chips in Pending — one tap books the entry and auto-prunes the original receipt photo after 7 days.",
      ocrVideoTitle: "Live On-Device Vision OCR Flow",
      ocrVideoSub: "Captured on iPhone 17 Pro — Pending inbox to one-tap booking.",
      proof1Title: "Pending Queue",
      proof1Sub: "Silent Action Button captures wait neatly until you’re ready.",
      proof2Title: "Instant English Vision OCR",
      proof2Sub: "Amounts, dates, and merchants appear as tappable chips.",
      proof3Title: "Mixed-Language Travel Receipts",
      proof3Sub: "One local pack parses JPY/EN/ZH/JA/KO receipts side by side.",
      whEyebrow: "Signature Theme · Curated From 《史人》 (HH)",
      whTitle: "World History, Gently in Motion.",
      whDesc: "Thirty-two center-cropped public-domain masterpieces — from ancient Egypt and the Qingming Scroll to the Tale of Genji, Bayeux Tapestry, and Raphael’s School of Athens — glide in opposing rows at a meditative 2 points per second behind a crisp archival veil, in both Light and Dark mode.",
      whVid1Title: "Gallery Parchment (Light)",
      whVid1Sub: "Warm #FAF8F3 paper veil keeps tabular figures effortless to scan.",
      whVid2Title: "Expansive iPad Pro 13\" Wall",
      whVid2Sub: "Fixed 3 source pixels per point — more canvas reveals more history.",
      whVid3Title: "Obsidian Museum (Dark)",
      whVid3Sub: "Deep #111114 obsidian veil for calm late-night bookkeeping.",
      whSpec1Title: "2 pt/s Opposing Rows",
      whSpec1Desc: "A single 12 Hz low-frequency layer clock moves only transforms — zero layout thrash, zero battery drain.",
      whSpec2Title: "Battery & Motion Aware",
      whSpec2Desc: "Automatically pauses in Low Power Mode, when backgrounded, or whenever iOS Reduce Motion is enabled.",
      whSpec3Title: "Adaptive Contrast Veil",
      whSpec3Desc: "Automatically lifts veil opacity to 96% when iOS Increase Contrast is turned on so every digit stays razor sharp.",
      catalogTitle: "All 32 Public-Domain Museum Artworks",
      catalogCreditPrefix: "Reused directly from ",
      catalogCreditSuffix: " (PD-Art / Wikimedia Commons).",
      filterAll: "All 32",
      filterEastAsia: "East Asia (5)",
      filterEurope: "Europe (6)",
      filterAfrica: "Africa (4)",
      filterWSAsia: "West & South Asia (8)",
      filterAmericas: "Americas (4)",
      filterSEOceania: "SE Asia & Oceania (5)",
      themesEyebrow: "Eight Distinct Looks · Light & Dark Adaptive",
      themesTitle: "Try Nib’s Real Themes Right on This Page.",
      themesDesc: "Switch between the moving World History gallery, your own photos behind a soft adjustable veil, five calm solid tints, or custom colors. Click “Preview on this page” inside any theme to transform this site’s live background just like Nib on iOS.",
      tabWH: "World History",
      tabMonet: "Custom Photo Veil",
      tabMist: "Mist",
      tabSand: "Sand",
      tabSky: "Sky",
      tabBlush: "Blush",
      tabLilac: "Lilac",
      tabSettings: "Settings & Motion",
      previewOnPage: "Preview on this page",
      tWHTitle: "World History · Light & Dark",
      tWHDesc: "Nib’s default signature atmosphere: 32 curated museum paintings gliding behind a warm paper or obsidian veil, with Light and Dark modes automatically matched to your system.",
      tMonetTitle: "Custom Photo Veil (Monet Water Lilies)",
      tMonetDesc: "Import any favorite artwork or personal photo. Nib strips EXIF/location metadata locally, resizes safely, and applies an adjustable 65%–96% veil so numbers stay crystal clear.",
      tMistTitle: "Mist Green · Calm Sage Tint",
      tMistDesc: "Soft botanical green tint (#E6F0E8 in Light, deep calibrated sage in Dark) that preserves Nib’s hairline legibility across iPhone and iPad.",
      tSandTitle: "Warm Sand · Paper Notebook",
      tSandDesc: "Sunlit cream parchment (#F5EDDE) designed for effortless daytime scanning.",
      tSkyTitle: "Pale Sky · Airy Daylight",
      tSkyDesc: "Crisp morning blue (#E6EDF7) paired with Nib’s high-contrast tabular numerals.",
      tBlushTitle: "Blush · Soft Rose",
      tBlushDesc: "Gentle warm rose (#F7E8EB) calibrated to stay quiet behind your expenses.",
      tLilacTitle: "Lilac · Quiet Lavender",
      tLilacDesc: "Muted lavender tint (#F0E8F7) that shifts gracefully into deep plum obsidian in Dark mode.",
      tSetTitle: "Fine-Grained Background Studio",
      tSetDesc: "Toggle Gentle Motion on or off, pick from 5 built-in presets or any custom RGB color, adjust photo veil density, or reset to World History with one tap.",
      analyticsEyebrow: "iPhone & iPad Analytics · Multi-Currency",
      analyticsTitle: "Clear Trends, Heatmaps & Frozen Historical Rates.",
      analyticsDesc: "Explore six-month spending bars, category shares, and a daily spending heatmap across iPhone and iPad Pro 13\" landscape split view — with foreign receipts converted using that transaction date’s historical rate.",
      ipadLandTitle: "iPad Pro 13\" Landscape Split Analytics",
      ipadLandSub: "Six-month chart, category breakdown, and daily amount calendar side by side.",
      ipadDarkTitle: "Dark Mode Analytics on iPad",
      ipadDarkSub: "Zero eye strain with obsidian World History glass surfaces.",
      an1Title: "Monthly & 6-Month Trends",
      an1Sub: "Compare Expense, Income, and Balance by week, month, or year.",
      an2Title: "Obsidian Dark Statistics",
      an2Sub: "Every chart and income blue accent adapts automatically.",
      an3Title: "Daily Spending Heatmap",
      an3Sub: "Spot high-spend days at a glance and tap any date to inspect.",
      an4Title: "Fast Manual Keypad",
      an4Sub: "Instant glass keypad & category chips whenever there’s no receipt.",
      mdEyebrow: "Plain Text Ownership · Zero Lock-In",
      mdTitle: "Your Ledger Is One Clean Markdown File Per Year.",
      mdDesc: "Store your books in iCloud Drive, On My iPhone, or straight inside your Obsidian vault. Every edit uses crash-safe write-ahead logging and rotating backups — readable in any text editor fifty years from now.",
      priv1Strong: "100% On-Device Vision OCR:",
      priv1Text: "Screenshots and photos never leave your device; original images auto-delete 7 days after booking (configurable).",
      priv2Strong: "Frozen Historical Exchange Rates:",
      priv2Text: "Optional USD-base ECB table from Frankfurter — Nib sends zero amounts, entries, or chosen currencies, and never revalues past entries.",
      priv3Strong: "Zero Accounts, Zero Trackers:",
      priv3Text: "No sign-in, no subscription server, no analytics SDK, and even this website loads zero third-party fonts or trackers.",
      copyMdBtn: "Copy sample Markdown",
      copiedMdBtn: "Copied!",
      ctaTitle: "Own Your Expense Tracker Forever.",
      ctaDesc: "One-time purchase for iPhone and iPad. No subscriptions, no accounts, no cloud lock-in.",
      footerArtCredit: "World History Artworks via 《史人》 (HH)",
      swipeHint: "Swipe horizontally to explore →",
      showAllArt: "Show all 32 artworks",
      showFewerArt: "Show fewer artworks"
    },

    "zh-Hans": {
      pageTitle: "Nib — iPhone 与 iPad 离线截图记账 · 世界简史主题",
      brandTag: "$0.99 · 买断离线",
      backHome: "主页",
      backHomeFull: "← 返回 keithxc.github.io 主页",
      navAction: "操作按钮",
      navWH: "世界简史",
      navThemes: "多款主题",
      navAnalytics: "识别与统计",
      navMarkdown: "Markdown 账本",
      navSupport: "支持",
      navPrivacy: "隐私政策",
      ctaDownloadShort: "App Store · $0.99",
      barBackdrop: "实时体验 Nib 界面背景",
      swatchWH: "世界简史",
      swatchPhoto: "莫奈照片雾幕",
      swatchMist: "雾绿",
      swatchSand: "沙色",
      swatchSky: "浅蓝",
      swatchBlush: "藕粉",
      swatchLilac: "淡紫",
      swatchPaper: "原纸张色",
      motionPause: "暂停画卷漂移",
      motionPlay: "继续画卷漂移",
      schemeToDark: "深色模式",
      schemeToLight: "浅色模式",
      heroEyebrow: "iPhone & iPad · $0.99 一次性买断 · 纯本地离线",
      heroTitle: "付完即按，一秒入账。",
      heroLead: "把 iPhone 左上角实体「操作按钮」绑定到 Nib：付款后轻按一次，静默截屏进入待确认队列，Apple Vision 本地识别金额、币种与商户，写入每年一份的纯文本 Markdown 账本——32 幅人类文明名画在数字背后缓缓流动。",
      ctaAppStore: "前往 App Store 下载 · $0.99",
      ctaShortcut: "一键获取操作按钮快捷指令",
      heroCaption: "iPad Pro 13\" 横屏统计 + 宇宙橙 iPhone 17 Pro（世界简史浅色）+ 深空蓝 iPhone 17 Pro（世界简史深色）——点击图片查看大图。",
      m1Label: "一次性买断 · 永久无订阅、无内购、无广告",
      m2Label: "账号、云端服务器、统计跟踪与第三方 SDK",
      m3Label: "32 幅公有领域博物馆名画在账本背后缓慢漂移",
      m4Label: "10 种界面语言 · 单一本地规则包同时支持 5 国小票",
      actionEyebrow: "iPhone 左上角实体操作按钮",
      actionTitle: "付款后轻按左上角，无需切 App 即可记账。",
      actionDesc: "告别结账台前手忙脚乱打字。将 Nib 官方 Apple 快捷指令绑定到 iPhone 左上角操作按钮：无论停留在微信、支付宝、Apple Pay 还是网页小票，轻按一下即静默送入待确认队列，全程本地 Apple Vision OCR 解析。",
      step1Title: "一键安装官方 iCloud 快捷指令",
      step1Desc: "点击即可直接添加到系统「快捷指令」App，无需任何复杂配置或第三方脚本。",
      step2Title: "绑定到 iPhone 左上角操作按钮",
      step2Desc: "打开系统「设置 → 操作按钮 → 快捷指令 → 选择 Nib」，任何付款界面一按即录。",
      step3Title: "待确认一点入账，原图 7 天自动清理",
      step3Desc: "金额、商户、原币种与分类标签均已自动提取；入账后原截图默认 7 天后自动删除释放空间。",
      ocrVideoTitle: "真实 Apple Vision 本地识别演示",
      ocrVideoSub: "iPhone 17 Pro 实录：从待确认队列到一键确认入账。",
      proof1Title: "待确认收件箱",
      proof1Sub: "操作按钮静默捕获的截图整齐排队，空闲时逐条或批量确认。",
      proof2Title: "全本地英文小票识别",
      proof2Sub: "金额与商户自动提炼为可点选胶囊标签，精准不乱改。",
      proof3Title: "旅行多语种混合小票",
      proof3Sub: "同一份本地规则同时识别简繁中、日、韩、英文（如东京拉面 ¥1,480 JPY）。",
      whEyebrow: "标志性默认主题 · 精选自《史人》(HH)",
      whTitle: "世界简史，在账本背后缓缓流动。",
      whDesc: "精选 32 幅公有领域人类文明传世名画——从古埃及纸草书、清明上河图、韩熙载夜宴图、源氏物语绘卷，到贝叶挂毯与拉斐尔《雅典学院》——以 3 源像素/点精准铺陈，相邻行以每秒 2 点的静谧节奏反向缓行，浅色如古纸画廊，深色如静夜美术馆。",
      whVid1Title: "浅色 · 纸张画廊",
      whVid1Sub: "温暖 #FAF8F3 纸面雾幕，让等宽细体数字一目了然。",
      whVid2Title: "iPad Pro 13\" 全景画卷",
      whVid2Sub: "固定比例不拉伸，屏幕越大，展开的人类历史长卷越壮阔。",
      whVid3Title: "深色 · 黑曜石美术馆",
      whVid3Sub: "深邃 #111114 夜间雾幕，深夜对账沉静护眼。",
      whSpec1Title: "每秒 2 点反向缓行",
      whSpec1Desc: "单一 12 Hz 低频时钟仅更新图层位移，零布局重排，轻盈省电。",
      whSpec2Title: "省电与减弱动态感应",
      whSpec2Desc: "开启低电量模式、退至后台或系统「减弱动态效果」时自动静默暂停。",
      whSpec3Title: "高对比度自适应雾幕",
      whSpec3Desc: "检测到系统「增强对比度」时自动将雾幕提升至 96%，数字始终锐利可读。",
      catalogTitle: "内置 32 幅公有领域传世名画一览",
      catalogCreditPrefix: "画作矩阵复用自 ",
      catalogCreditSuffix: "（PD-Art 公有领域 · Wikimedia Commons）。",
      filterAll: "全部 32 幅",
      filterEastAsia: "东亚（5）",
      filterEurope: "欧洲（6）",
      filterAfrica: "非洲（4）",
      filterWSAsia: "西亚与南亚（8）",
      filterAmericas: "美洲（4）",
      filterSEOceania: "东南亚与大洋洲（5）",
      themesEyebrow: "多款风格主题 · 全系自适应浅色与深色",
      themesTitle: "就在本页，实时试穿 Nib 的全部主题。",
      themesDesc: "在流动的「世界简史」画卷、可调雾幕的自定义相册照片、五款柔和纯色（雾绿/沙色/浅蓝/藕粉/淡紫）以及任意自定义取色间随心切换。点击下方任意主题中的「应用到本页预览」，即刻体验与 Nib 应用内一致的视觉氛围。",
      tabWH: "世界简史",
      tabMonet: "相册照片雾幕",
      tabMist: "雾绿",
      tabSand: "沙色",
      tabSky: "浅蓝",
      tabBlush: "藕粉",
      tabLilac: "淡紫",
      tabSettings: "外观设置",
      previewOnPage: "应用到本页预览",
      tWHTitle: "世界简史 · 浅色与深色双境",
      tWHDesc: "Nib 默认招牌主题：32 幅文明画卷在暖纸或黑曜石雾幕后静静漂移，随系统自动切换日夜观感。",
      tMonetTitle: "自定义相册照片（莫奈《睡莲》示例）",
      tMonetDesc: "导入任意你喜欢的名画或照片，本机自动剔除 EXIF 与地理位置信息，支持 65%–96% 雾幕自由调节，既赏心悦目又清晰易读。",
      tMistTitle: "雾绿 · 清雅植物青",
      tMistDesc: "柔和雾绿色调（浅色 #E6F0E8，深色自动校准为深墨青），iPhone 与 iPad 均保持极简细线层次。",
      tSandTitle: "沙色 · 温润手账纸",
      tSandDesc: "暖阳手账米沙色（#F5EDDE），日间翻看账目自然舒缓。",
      tSkyTitle: "浅蓝 · 澄澈晴空",
      tSkyDesc: "轻盈天光浅蓝（#E6EDF7），衬托 Nib 等宽数字干净利落。",
      tBlushTitle: "藕粉 · 淡雅柔粉",
      tBlushDesc: "克制温柔的藕粉色调（#F7E8EB），低饱和不抢数字焦点。",
      tLilacTitle: "淡紫 · 静谧薰衣草",
      tLilacDesc: "淡紫微光（#F0E8F7），深色模式下悄然转入沉静暗紫。",
      tSetTitle: "细腻的外观控制面板",
      tSetDesc: "一键开关「轻缓漂移」、切换五款预设色或自定义取色、滑动调节照片雾幕浓度，或随时恢复默认世界简史。",
      analyticsEyebrow: "iPhone 与 iPad 多维统计 · 多币种冻结历史汇率",
      analyticsTitle: "清晰趋势、日历热力图与多币种精准折算。",
      analyticsDesc: "在 iPhone 与 iPad Pro 13\" 横屏双栏视图下，一览近六个月支出柱状图、分类占比与每日金额热力图；外币小票按交易日历史汇率折算并永久锁定入账金额。",
      ipadLandTitle: "iPad Pro 13\" 横屏双栏统计",
      ipadLandSub: "近六月趋势、分类明细与每日金额日历同屏舒展呈现。",
      ipadDarkTitle: "iPad 深色模式统计视图",
      ipadDarkSub: "黑曜石世界简史叠加毛玻璃统计卡片，层次通透。",
      an1Title: "按周 / 月 / 年趋势统计",
      an1Sub: "支出、收入与结余一键切换，等宽对齐对比一目了然。",
      an2Title: "深色模式统计图表",
      an2Sub: "图表柱体与收入蓝随外观自动适配高对比度配色。",
      an3Title: "每日消费热力图",
      an3Sub: "消费波峰一眼识别，点按任意日期直达当日明细。",
      an4Title: "极速手动记账键盘",
      an4Sub: "没有小票时，半透明磨砂数字键盘与分类胶囊同样顺手。",
      mdEyebrow: "纯文本所有权 · 永不被软件锁死",
      mdTitle: "你的全部账本，就是每年一份清爽的 Markdown。",
      mdDesc: "账本可直接存放在 iCloud 云盘、本机，或直接指定到你的 Obsidian 笔记库。采用崩溃安全 WAL 日志与双备份轮转写入，哪怕五十年后用任意记事本也能完整打开。",
      priv1Strong: "100% 本机 Apple Vision 识别：",
      priv1Text: "截图与照片绝不上传云端；已入账原图默认 7 天后自动删除（可自定义保留天数）。",
      priv2Strong: "多币种历史汇率隐私保护：",
      priv2Text: "仅按需从 Frankfurter 公开接口拉取以 USD 为基准的完整汇率表，绝不上传金额、账目或你所选币种，且永不重估历史账目。",
      priv3Strong: "零账号、零跟踪、零第三方字体：",
      priv3Text: "无需登录、无订阅后端、无统计 SDK，连本官网也遵循隐私政策不加载任何第三方脚本与外部字体。",
      copyMdBtn: "复制示例 Markdown",
      copiedMdBtn: "已复制！",
      ctaTitle: "一次买断，长久安心记账。",
      ctaDesc: "支持 iPhone 与 iPad。没有订阅费，没有账号门槛，账本永远属于你自己。",
      footerArtCredit: "世界简史名画素材源自《史人》(HH)",
      swipeHint: "左右滑动查看更多 →",
      showAllArt: "展开全部 32 幅名画",
      showFewerArt: "收起名画列表"
    },

    "zh-Hant": {
      pageTitle: "Nib — iPhone 與 iPad 離線截圖記帳 · 世界簡史主題",
      brandTag: "$0.99 · 買斷離線",
      backHome: "主頁",
      backHomeFull: "← 返回 keithxc.github.io 主頁",
      navAction: "動作按鈕",
      navWH: "世界簡史",
      navThemes: "多款主題",
      navAnalytics: "辨識與統計",
      navMarkdown: "Markdown 帳本",
      navSupport: "支援",
      navPrivacy: "隱私權政策",
      ctaDownloadShort: "App Store · $0.99",
      barBackdrop: "即時體驗 Nib 介面背景",
      swatchWH: "世界簡史",
      swatchPhoto: "莫內照片霧幕",
      swatchMist: "霧綠",
      swatchSand: "沙色",
      swatchSky: "淺藍",
      swatchBlush: "藕粉",
      swatchLilac: "淡紫",
      swatchPaper: "原紙張色",
      motionPause: "暫停畫卷漂移",
      motionPlay: "繼續畫卷漂移",
      schemeToDark: "深色模式",
      schemeToLight: "淺色模式",
      heroEyebrow: "iPhone & iPad · $0.99 一次性買斷 · 純本機離線",
      heroTitle: "付完即按，一秒入帳。",
      heroLead: "將 iPhone 左上角實體「動作按鈕」綁定至 Nib：付款後輕按一下，靜默截圖送入待確認佇列，Apple Vision 本機辨識金額、幣別與商戶，寫入每年一份純文字 Markdown 帳本——32 幅人類文明名畫在數字背後緩緩流動。",
      ctaAppStore: "前往 App Store 下載 · $0.99",
      ctaShortcut: "一鍵取得動作按鈕捷徑",
      heroCaption: "iPad Pro 13\" 橫向統計 + 宇宙橙 iPhone 17 Pro（世界簡史淺色）+ 深空藍 iPhone 17 Pro（世界簡史深色）——點擊放大檢視。",
      m1Label: "一次性買斷 · 無訂閱、無廣告、無隱藏收費",
      m2Label: "帳號、雲端伺服器、追蹤分析或第三方 SDK",
      m3Label: "32 幅公有領域博物館名畫在帳本背後靜謐流動",
      m4Label: "10 種介面語言 · 單一規則包同時支援 5 語小票",
      actionEyebrow: "iPhone 左上角實體動作按鈕",
      actionTitle: "付款後輕按左上角，無需切換 App。",
      actionDesc: "將 Nib 官方 Apple 捷徑綁定至 iPhone 左上角動作按鈕：無論任何付款畫面，輕按一下即可靜默截圖進入待確認佇列，全程於本機由 Apple Vision 完成辨識。",
      step1Title: "一鍵安裝官方 iCloud 捷徑",
      step1Desc: "直接加入 Apple「捷徑」App，無需繁瑣設定。",
      step2Title: "綁定至 iPhone 左上角動作按鈕",
      step2Desc: "開啟「設定 → 動作按鈕 → 捷徑 → 選擇 Nib」。",
      step3Title: "一點確認入帳，原圖 7 天自動清理",
      step3Desc: "金額、商戶與分類標籤自動建議，確認後即寫入 Markdown 帳本。",
      ocrVideoTitle: "真實 Apple Vision 本機辨識流程",
      ocrVideoSub: "iPhone 17 Pro 實錄：待確認佇列至一鍵入帳。",
      proof1Title: "待確認收件匣",
      proof1Sub: "動作按鈕靜默擷取的截圖整齊待命。",
      proof2Title: "本機英文收據辨識",
      proof2Sub: "金額與商戶自動呈現為可點擊膠囊標籤。",
      proof3Title: "跨國旅遊多語收據",
      proof3Sub: "單一規則包同時支援中、日、韓、英混合小票。",
      whEyebrow: "招牌預設主題 · 精選自《史人》(HH)",
      whTitle: "世界簡史，靜靜流動於數字背後。",
      whDesc: "精選 32 幅公有領域傳世名畫——從古埃及紙草書、清明上河圖、源氏物語繪卷到貝葉掛毯與《雅典學院》——以每秒 2 點的節奏反向緩行，淺色如古紙畫廊，深色如靜夜美術館。",
      whVid1Title: "淺色 · 紙張畫廊",
      whVid1Sub: "溫潤 #FAF8F3 紙面霧幕，細體等寬數字清晰好讀。",
      whVid2Title: "iPad Pro 13\" 全景畫卷",
      whVid2Sub: "固定比例鋪展，更大畫布展現更多歷史名作。",
      whVid3Title: "深色 · 黑曜石美術館",
      whVid3Sub: "沉靜 #111114 深色霧幕，夜間記帳倍感舒適。",
      whSpec1Title: "每秒 2 點反向緩行",
      whSpec1Desc: "低頻 12 Hz 時鐘僅更新圖層位移，流暢省電。",
      whSpec2Title: "智慧省電與減少動態",
      whSpec2Desc: "低耗電模式、背景閒置或系統減少動態時自動暫停。",
      whSpec3Title: "高對比自適應霧幕",
      whSpec3Desc: "開啟增強對比時自動調升至 96% 霧幕確保清晰度。",
      catalogTitle: "全部 32 幅公有領域博物館名畫",
      catalogCreditPrefix: "名畫素材複用自 ",
      catalogCreditSuffix: "（PD-Art · Wikimedia Commons）。",
      filterAll: "全部 32 幅",
      filterEastAsia: "東亞（5）",
      filterEurope: "歐洲（6）",
      filterAfrica: "非洲（4）",
      filterWSAsia: "西亞與南亞（8）",
      filterAmericas: "美洲（4）",
      filterSEOceania: "東南亞與大洋洲（5）",
      themesEyebrow: "多款風格主題 · 支援淺色與深色",
      themesTitle: "即刻於本頁預覽 Nib 的全部主題。",
      themesDesc: "在世界簡史、自訂照片霧幕、五款柔和純色與自選色彩間自由切換，點擊「套用至本頁預覽」感受 Nib 內部真實風格。",
      tabWH: "世界簡史",
      tabMonet: "相簿照片霧幕",
      tabMist: "霧綠",
      tabSand: "沙色",
      tabSky: "淺藍",
      tabBlush: "藕粉",
      tabLilac: "淡紫",
      tabSettings: "外觀設定",
      previewOnPage: "套用至本頁預覽",
      tWHTitle: "世界簡史 · 淺色與深色",
      tWHDesc: "32 幅傳世名畫於溫潤紙面與深邃黑曜石霧幕後緩緩漂移。",
      tMonetTitle: "自訂相簿照片霧幕（莫內《睡蓮》）",
      tMonetDesc: "匯入喜愛的照片或名畫，本機剔除 EXIF 位置資訊並可自由調整 65%–96% 霧幕。",
      tMistTitle: "霧綠 · 柔和青翠",
      tMistDesc: "清新低飽和霧綠色調，日夜皆宜。",
      tSandTitle: "沙色 · 溫暖手帳紙",
      tSandDesc: "如日光灑落的手帳紙色，閱讀輕鬆。",
      tSkyTitle: "淺藍 · 澄淨天光",
      tSkyDesc: "俐落清爽的淡藍色調，突顯等寬數字層次。",
      tBlushTitle: "藕粉 · 淡雅柔粉",
      tBlushDesc: "克制柔和的玫瑰紙色，細膩不喧賓奪主。",
      tLilacTitle: "淡紫 · 靜謐薰衣草",
      tLilacDesc: "淡雅薰衣草調，深色模式自然化為沉靜暗紫。",
      tSetTitle: "細膩外觀自訂面板",
      tSetDesc: "自由切換輕緩漂移、五款純色預設、自訂取色與霧幕濃度。",
      analyticsEyebrow: "iPhone 與 iPad 統計 · 多幣別歷史匯率",
      analyticsTitle: "清晰趨勢、熱力圖與鎖定歷史匯率。",
      analyticsDesc: "支援近六個月柱狀趨勢、分類佔比與每日熱力圖，外幣消費依交易日歷史匯率折算並永久鎖定。",
      ipadLandTitle: "iPad Pro 13\" 橫向雙欄統計",
      ipadLandSub: "趨勢圖、分類細項與每日消費日曆同屏呈現。",
      ipadDarkTitle: "iPad 深色模式統計",
      ipadDarkSub: "深色世界簡史與毛玻璃卡片相得益彰。",
      an1Title: "週 / 月 / 年多維趨勢",
      an1Sub: "支出、收入與結餘清楚分明。",
      an2Title: "黑曜石深色統計",
      an2Sub: "自動對應高對比度配色與收入藍。",
      an3Title: "每日消費熱力圖",
      an3Sub: "一眼鎖定高消費日，點選直達明細。",
      an4Title: "流暢手動記帳鍵盤",
      an4Sub: "無小票時同樣輕快順手。",
      mdEyebrow: "純文字所有權 · 永久自主掌控",
      mdTitle: "每年一份乾淨俐落的 Markdown 帳本。",
      mdDesc: "可儲存於 iCloud 雲碟、本機或直接放進 Obsidian 筆記庫。採崩潰安全日誌與雙備份機制，永久可讀。",
      priv1Strong: "100% 本機 Apple Vision 辨識：",
      priv1Text: "收據與截圖永不上傳；原圖於入帳 7 天後自動刪除（可調整）。",
      priv2Strong: "多幣別歷史匯率零隱私外洩：",
      priv2Text: "按需下載以 USD 為基準之公開匯率表，不傳送任何金額或所選幣別。",
      priv3Strong: "零帳號、零追蹤：",
      priv3Text: "免登入、無訂閱伺服器、無第三方 SDK 與外部字體。",
      copyMdBtn: "複製範例 Markdown",
      copiedMdBtn: "已複製！",
      ctaTitle: "一次買斷，安心記帳長長久久。",
      ctaDesc: "支援 iPhone 與 iPad。無訂閱、無帳號，帳本永遠屬於你。",
      footerArtCredit: "世界簡史名畫素材源自《史人》(HH)",
      swipeHint: "左右滑動查看更多 →",
      showAllArt: "展開全部 32 幅名畫",
      showFewerArt: "收合名畫列表"
    },

    ja: {
      pageTitle: "Nib — iPhone & iPad オフラインレシート家計簿",
      brandTag: "$0.99 · 買い切り",
      backHome: "ホーム",
      backHomeFull: "← keithxc.github.io ホームへ戻る",
      navAction: "アクションボタン",
      navWH: "世界史テーマ",
      navThemes: "テーマ一覧",
      navAnalytics: "OCR と統計",
      navMarkdown: "Markdown",
      navSupport: "サポート",
      navPrivacy: "プライバシー",
      ctaDownloadShort: "App Store · $0.99",
      barBackdrop: "Nib の背景をここで体験",
      swatchWH: "世界史",
      swatchPhoto: "モネ写真ベール",
      swatchMist: "ミスト",
      swatchSand: "サンド",
      swatchSky: "スカイ",
      swatchBlush: "ブラッシュ",
      swatchLilac: "ライラック",
      swatchPaper: "紙色",
      motionPause: "動きを一時停止",
      motionPlay: "動きを再開",
      schemeToDark: "ダーク",
      schemeToLight: "ライト",
      heroEyebrow: "iPhone & iPad · $0.99 買い切り · 完全オフライン",
      heroTitle: "払ったら、ひと押しで記帳。",
      heroLead: "iPhone 左上のアクションボタンに Nib を割り当てれば、決済画面をワンプレスで静かにキャプチャ。端末内の Apple Vision OCR が金額と店名を読み取り、年ごとのプレーンな Markdown 帳簿へ保存します。背後では 32 点のパブリックドメイン名画が静かに流れます。",
      ctaAppStore: "App Store で入手 · $0.99",
      ctaShortcut: "アクションボタン用ショートカット",
      heroCaption: "iPad Pro 13\" 横画面 + iPhone 17 Pro（世界史ライト & ダーク）— クリックで拡大。",
      m1Label: "買い切り · サブスクリプションや広告なし",
      m2Label: "アカウント・外部サーバー・トラッカーなし",
      m3Label: "帳簿の背後で静かに流れる 32 点の博物館名画",
      m4Label: "10 言語 UI · 5 言語同時対応のローカル OCR パック",
      actionEyebrow: "iPhone 左上のアクションボタン",
      actionTitle: "支払い直後にひと押し。アプリ切替は不要。",
      actionDesc: "レジ前での手入力は不要。公式ショートカットを左上のアクションボタンに設定すれば、決済画面や領収書をひと押しで「保留」へ送り、Apple Vision が端末内で即座に解析します。",
      step1Title: "公式 iCloud ショートカットを追加",
      step1Desc: "ワンタップで Apple ショートカットへ登録できます。",
      step2Title: "左上のアクションボタンに割り当て",
      step2Desc: "設定 → アクションボタン → ショートカット → Nib を選択。",
      step3Title: "ワンタップで記帳、画像は 7 日後自動削除",
      step3Desc: "金額・店名・カテゴリ候補を確認して保存。元画像は 7 日後に自動整理されます。",
      ocrVideoTitle: "端末内 Apple Vision OCR デモ",
      ocrVideoSub: "iPhone 17 Pro 実機キャプチャ：保留からワンタップ記帳まで。",
      proof1Title: "保留インボックス",
      proof1Sub: "アクションボタンで撮った明細がきれいに並びます。",
      proof2Title: "ローカル英語レシート解析",
      proof2Sub: "金額や店名をタップ可能なチップで提示。",
      proof3Title: "多言語レシートもそのまま",
      proof3Sub: "日・英・中・韓の混在レシートを 1 つのルールパックでローカル解析。",
      whEyebrow: "象徴テーマ · 《史人》(HH) より収録",
      whTitle: "静かに流れる、32 点の世界史ギャラリー。",
      whDesc: "古代エジプトのパピルス、清明上河図、源氏物語絵巻、バイユーのタペストリー、ラファエロ『アテネの学堂』など 32 点のパブリックドメイン名画が、毎秒 2 ポイントの穏やかな速度で交互に流れます。",
      whVid1Title: "ライト · 紙のギャラリー",
      whVid1Sub: "柔らかな #FAF8F3 のベールで等幅数字がくっきり見やすい。",
      whVid2Title: "iPad Pro 13\" 大画面キャンバス",
      whVid2Sub: "画面が広いほど、より多くの名画が穏やかに広がります。",
      whVid3Title: "ダーク · 黒曜石ミュージアム",
      whVid3Sub: "深い #111114 のベールで夜の家計整理も目に優しい。",
      whSpec1Title: "毎秒 2pt の穏やかな逆方向移動",
      whSpec1Desc: "低負荷な 12Hz クロックでレイヤー変換のみ更新。省電力設計。",
      whSpec2Title: "省電力・視差効果を減らすに連動",
      whSpec2Desc: "低電力モードや iOS の「視差効果を減らす」設定時は自動で一時停止。",
      whSpec3Title: "高コントラスト自動補正",
      whSpec3Desc: "コントラストを上げる設定時はベール濃度を 96% に引き上げます。",
      catalogTitle: "収録 32 点のパブリックドメイン名画",
      catalogCreditPrefix: "アートワーク出典: ",
      catalogCreditSuffix: "（PD-Art · Wikimedia Commons）。",
      filterAll: "すべて (32)",
      filterEastAsia: "東アジア (5)",
      filterEurope: "ヨーロッパ (6)",
      filterAfrica: "アフリカ (4)",
      filterWSAsia: "西・南アジア (8)",
      filterAmericas: "アメリカ大陸 (4)",
      filterSEOceania: "東南アジア・オセアニア (5)",
      themesEyebrow: "8 つのテーマ · ライト / ダーク対応",
      themesTitle: "このページで Nib のテーマをそのまま試す。",
      themesDesc: "世界史、写真ベール、5 色の穏やかなソリッドカラー、カスタムカラーに対応。「このページでプレビュー」を押すと背景がリアルタイムに切り替わります。",
      tabWH: "世界史",
      tabMonet: "写真ベール",
      tabMist: "ミスト",
      tabSand: "サンド",
      tabSky: "スカイ",
      tabBlush: "ブラッシュ",
      tabLilac: "ライラック",
      tabSettings: "背景設定",
      previewOnPage: "このページでプレビュー",
      tWHTitle: "世界史 · ライト＆ダーク",
      tWHDesc: "32 点の博物館名画が和紙と黒曜石のベール越しにゆっくり漂います。",
      tMonetTitle: "カスタム写真ベール（モネ『睡蓮』）",
      tMonetDesc: "お気に入りの写真を取り込み、EXIF 位置情報を端末内で除去。ベール濃度を 65%–96% で調整可能。",
      tMistTitle: "ミストグリーン",
      tMistDesc: "落ち着いたセージグリーンで長時間の確認も快適。",
      tSandTitle: "ウォームサンド",
      tSandDesc: "温かみのある紙ノート調の背景色。",
      tSkyTitle: "ペールスカイ",
      tSkyDesc: "澄んだ朝の空色と明瞭な等幅数字。",
      tBlushTitle: "ブラッシュ",
      tBlushDesc: "控えめで柔らかいローズトーン。",
      tLilacTitle: "ライラック",
      tLilacDesc: "静かなラベンダー色。ダークモードでは深いプラム調に変化。",
      tSetTitle: "きめ細かな背景スタジオ",
      tSetDesc: "穏やかな動きの ON/OFF、プリセット色、カスタムカラー、写真ベールを一括管理。",
      analyticsEyebrow: "iPhone & iPad 統計 · 多通貨ヒストリカルレート",
      analyticsTitle: "トレンド・ヒートマップ・確定済み過去レート。",
      analyticsDesc: "6 か月推移、カテゴリ内訳、日別ヒートマップを iPad Pro 13\" 横画面でも一覧。外貨決済は取引日の歴史レートで換算し、元通貨も併記して固定します。",
      ipadLandTitle: "iPad Pro 13\" 横画面 2 カラム統計",
      ipadLandSub: "グラフ、カテゴリ別割合、日別カレンダーを同時に表示。",
      ipadDarkTitle: "iPad ダークモード統計",
      ipadDarkSub: "黒曜石の世界史背景と透き通るカード表示。",
      an1Title: "週・月・年トレンド",
      an1Sub: "支出・収入・収支をワンタップで比較。",
      an2Title: "ダークモード統計",
      an2Sub: "グラフと収入ブルーも自動で最適化。",
      an3Title: "日別支出ヒートマップ",
      an3Sub: "支出の多い日を一目で把握。",
      an4Title: "高速手入力キーパッド",
      an4Sub: "レシートがない時もグラス調キーパッドで即記帳。",
      mdEyebrow: "プレーンテキスト所有 · ロックインなし",
      mdTitle: "あなたの帳簿は、年ごとの美しい Markdown。",
      mdDesc: "iCloud Drive、端末内、または Obsidian の Vault にそのまま保存。クラッシュ耐性のある書き込みとローテーションバックアップを備えています。",
      priv1Strong: "100% 端末内 Vision OCR：",
      priv1Text: "画像は一切アップロードされず、記帳から 7 日後に自動削除（変更可）。",
      priv2Strong: "プライバシー重視の為替取得：",
      priv2Text: "必要時のみ USD 基準の公開過去レート表を取得。金額や選択通貨は送信しません。",
      priv3Strong: "アカウント・トラッキングゼロ：",
      priv3Text: "ログイン不要、外部 SDK なし、この公式サイトも外部フォントを読み込みません。",
      copyMdBtn: "Markdown 例をコピー",
      copiedMdBtn: "コピーしました！",
      ctaTitle: "買い切りで、ずっと自分の家計簿。",
      ctaDesc: "iPhone・iPad 対応。サブスクなし、アカウント不要、データは手元に。",
      footerArtCredit: "世界史アートワーク出典：《史人》(HH)",
      swipeHint: "横にスワイプして見る →",
      showAllArt: "全 32 点の名画を表示",
      showFewerArt: "表示を減らす"
    },

    ko: {
      pageTitle: "Nib — iPhone & iPad 오프라인 영수증 가계부",
      brandTag: "$0.99 · 평생 소장",
      backHome: "홈",
      backHomeFull: "← keithxc.github.io 홈으로",
      navAction: "동작 버튼",
      navWH: "세계사 테마",
      navThemes: "테마 갤러리",
      navAnalytics: "OCR 및 통계",
      navMarkdown: "Markdown",
      navSupport: "지원",
      navPrivacy: "개인정보",
      ctaDownloadShort: "App Store · $0.99",
      barBackdrop: "Nib 실시간 배경 체험",
      swatchWH: "세계사",
      swatchPhoto: "모네 사진 베일",
      swatchMist: "미스트",
      swatchSand: "샌드",
      swatchSky: "스카이",
      swatchBlush: "블러시",
      swatchLilac: "라일락",
      swatchPaper: "종이색",
      motionPause: "움직임 일시정지",
      motionPlay: "움직임 재생",
      schemeToDark: "다크 모드",
      schemeToLight: "라이트 모드",
      heroEyebrow: "iPhone & iPad · $0.99 일회성 구매 · 100% 온디바이스",
      heroTitle: "결제 후 한 번 누르면 기록 끝.",
      heroLead: "iPhone 왼쪽 상단 동작 버튼에 Nib을 연결하세요. 버튼 한 번으로 결제 화면을 조용히 캡처하고, 기기 내 Apple Vision OCR이 금액과 가맹점을 인식해 연간 Markdown 파일로 저장합니다. 장부 뒤로는 32점의 박물관 명화가 잔잔히 흐릅니다.",
      ctaAppStore: "App Store에서 다운로드 · $0.99",
      ctaShortcut: "동작 버튼 단축어 받기",
      heroCaption: "iPad Pro 13\" 가로 통계 + iPhone 17 Pro (세계사 라이트 & 다크) — 클릭하여 확대.",
      m1Label: "일회성 구매 · 구독이나 광고 없음",
      m2Label: "계정, 클라우드 서버, 추적 SDK 없음",
      m3Label: "장부 뒤로 잔잔히 흐르는 32점의 퍼블릭 도메인 명화",
      m4Label: "10개 언어 UI · 5개 언어 통합 로컬 OCR 팩",
      actionEyebrow: "iPhone 왼쪽 상단 동작 버튼",
      actionTitle: "결제 직후 버튼 한 번. 앱 전환 없이 기록.",
      actionDesc: "계산대에서 직접 입력할 필요가 없습니다. 공식 단축어를 왼쪽 상단 동작 버튼에 지정하면 결제 화면에서 한 번 누르는 것만으로 대기함에 담기고 온디바이스 Vision OCR이 즉시 분석합니다.",
      step1Title: "공식 iCloud 단축어 설치",
      step1Desc: "탭 한 번으로 Apple 단축어 앱에 추가됩니다.",
      step2Title: "왼쪽 상단 동작 버튼에 연결",
      step2Desc: "설정 → 동작 버튼 → 단축어 → Nib 선택.",
      step3Title: "한 번의 탭으로 장부 기록, 원본 7일 후 자동 삭제",
      step3Desc: "인식된 금액·가맹점·카테고리를 확인하고 저장하세요.",
      ocrVideoTitle: "온디바이스 Apple Vision OCR 시연",
      ocrVideoSub: "iPhone 17 Pro 실기 녹화: 대기함에서 원탭 기록까지.",
      proof1Title: "대기함 인박스",
      proof1Sub: "동작 버튼으로 캡처한 영수증이 깔끔하게 대기합니다.",
      proof2Title: "로컬 영문 영수증 인식",
      proof2Sub: "금액과 상호명이 탭 가능한 칩으로 자동 추출됩니다.",
      proof3Title: "다국어 해외여행 영수증",
      proof3Sub: "하나의 로컬 규칙 팩으로 한·중·일·영 혼합 영수증을 인식합니다.",
      whEyebrow: "시그니처 테마 · 《史人》(HH) 수록",
      whTitle: "장부 뒤로 고요히 흐르는 세계사 명화.",
      whDesc: "고대 이집트 파피루스, 청명상하도, 겐지모노가타리 두루마리, 바이외 태피스트리, 라파엘로의 아테네 학당 등 32점의 명화가 초당 2포인트 속도로 반대 방향을 그리며 잔잔히 이동합니다.",
      whVid1Title: "라이트 · 종이 갤러리",
      whVid1Sub: "따뜻한 #FAF8F3 종이 베일 위로 고정폭 숫자가 선명합니다.",
      whVid2Title: "iPad Pro 13\" 와이드 캔버스",
      whVid2Sub: "화면이 넓어질수록 더 많은 인류 명화가 펼쳐집니다.",
      whVid3Title: "다크 · 옵시디언 뮤지엄",
      whVid3Sub: "깊은 #111114 다크 베일로 밤에도 눈이 편안합니다.",
      whSpec1Title: "초당 2pt 양방향 이동",
      whSpec1Desc: "12Hz 저전력 클록으로 레이어 이동만 갱신하여 배터리를 아낍니다.",
      whSpec2Title: "저전력·동작 줄이기 자동 연동",
      whSpec2Desc: "저전력 모드, 백그라운드, 동작 줄이기 설정 시 자동으로 멈춥니다.",
      whSpec3Title: "고대비 베일 자동 보정",
      whSpec3Desc: "iOS 대비 증가 설정 시 베일 불투명도를 96%로 높여 가독성을 지킵니다.",
      catalogTitle: "32점의 퍼블릭 도메인 박물관 명화",
      catalogCreditPrefix: "작품 출처: ",
      catalogCreditSuffix: " (PD-Art · Wikimedia Commons).",
      filterAll: "전체 32점",
      filterEastAsia: "동아시아 (5)",
      filterEurope: "유럽 (6)",
      filterAfrica: "아프리카 (4)",
      filterWSAsia: "서·남아시아 (8)",
      filterAmericas: "아메리카 (4)",
      filterSEOceania: "동남아·오세아니아 (5)",
      themesEyebrow: "8가지 테마 · 라이트/다크 자동 대응",
      themesTitle: "이 페이지에서 Nib 테마를 바로 체험해 보세요.",
      themesDesc: "세계사 갤러리, 나만의 사진 베일, 5가지 차분한 단색 틴트를 자유롭게 바꿔 볼 수 있습니다.",
      tabWH: "세계사",
      tabMonet: "사진 베일",
      tabMist: "미스트",
      tabSand: "샌드",
      tabSky: "스카이",
      tabBlush: "블러시",
      tabLilac: "라일락",
      tabSettings: "배경 설정",
      previewOnPage: "이 페이지에 적용",
      tWHTitle: "세계사 · 라이트 & 다크",
      tWHDesc: "32점의 명화가 종이와 흑요석 베일 뒤에서 잔잔히 흐릅니다.",
      tMonetTitle: "사용자 사진 베일 (모네 수련)",
      tMonetDesc: "원하는 사진을 불러오면 위치 메타데이터(EXIF)를 로컬에서 제거하고 65%–96% 베일을 입힙니다.",
      tMistTitle: "미스트 그린",
      tMistDesc: "차분한 세이지 그린 톤으로 숫자가 편안하게 읽힙니다.",
      tSandTitle: "웜 샌드",
      tSandDesc: "햇살 받은 종이 노트 느낌의 따뜻한 베이지.",
      tSkyTitle: "페일 스카이",
      tSkyDesc: "맑은 하늘빛 배경과 선명한 고정폭 숫자.",
      tBlushTitle: "블러시",
      tBlushDesc: "눈에 부담 없는 은은한 로즈 톤.",
      tLilacTitle: "라일락",
      tLilacDesc: "고요한 라벤더 빛으로 다크 모드에서도 자연스럽습니다.",
      tSetTitle: "세밀한 배경 설정 스튜디오",
      tSetDesc: "잔잔한 움직임 켜기/끄기, 5가지 프리셋, 커스텀 색상과 사진 베일을 조절하세요.",
      analyticsEyebrow: "iPhone & iPad 통계 · 다중 통화 과거 환율",
      analyticsTitle: "명확한 추세, 히트맵, 고정 과거 환율.",
      analyticsDesc: "6개월 지출 추이, 카테고리 비중, 일별 히트맵을 iPad Pro 13\" 가로 분할 화면에서도 확인하세요. 외화 지출은 거래일 과거 환율로 환산 후 고정됩니다.",
      ipadLandTitle: "iPad Pro 13\" 가로 2단 통계",
      ipadLandSub: "6개월 차트, 카테고리 분석, 일별 지출 캘린더를 한눈에.",
      ipadDarkTitle: "iPad 다크 모드 통계",
      ipadDarkSub: "옵시디언 세계사 배경과 유리 질감 통계 카드.",
      an1Title: "주 / 월 / 연별 추세",
      an1Sub: "지출, 수입, 잔액을 한눈에 비교.",
      an2Title: "다크 모드 통계",
      an2Sub: "차트와 수입 블루 강조색이 자동 최적화됩니다.",
      an3Title: "일별 소비 히트맵",
      an3Sub: "지출이 몰린 날짜를 직관적으로 확인하세요.",
      an4Title: "빠른 수동 입력 키패드",
      an4Sub: "영수증이 없을 때도 즉시 기록할 수 있습니다.",
      mdEyebrow: "순수 텍스트 소유권 · 종속성 제로",
      mdTitle: "당신의 가계부는 연도별 깔끔한 Markdown 파일.",
      mdDesc: "iCloud Drive, 기기 내 저장소 또는 Obsidian 볼트에 직접 저장하세요. 안전 로그와 이중 백업으로 영구 보관됩니다.",
      priv1Strong: "100% 온디바이스 Vision OCR:",
      priv1Text: "영수증 이미지는 기기 밖으로 나가지 않으며 기록 7일 후 자동 삭제됩니다.",
      priv2Strong: "프라이버시 중심 과거 환율:",
      priv2Text: "필요 시 USD 기준 공개 환율표만 내려받으며 금액이나 선택 통화를 전송하지 않습니다.",
      priv3Strong: "계정·추적·외부 폰트 없음:",
      priv3Text: "로그인과 구독 서버가 없고 이 웹사이트도 외부 폰트나 트래커를 쓰지 않습니다.",
      copyMdBtn: "샘플 Markdown 복사",
      copiedMdBtn: "복사됨!",
      ctaTitle: "한 번 구매로 평생 내 소유의 가계부.",
      ctaDesc: "iPhone과 iPad 지원. 구독 없음, 계정 없음, 완전한 파일 소유.",
      footerArtCredit: "세계사 명화 출처: 《史人》(HH)",
      swipeHint: "좌우로 스와이프하여 보기 →",
      showAllArt: "32점 명화 모두 보기",
      showFewerArt: "접기"
    },

    de: {
      pageTitle: "Nib — Offline-Beleg- & Ausgaben-Tracker für iPhone & iPad",
      brandTag: "$0.99 · Offline",
      backHome: "Start",
      backHomeFull: "← Zurück zu keithxc.github.io",
      navAction: "Aktionstaste",
      navWH: "Weltgeschichte",
      navThemes: "Themes",
      navAnalytics: "OCR & Statistik",
      navMarkdown: "Markdown",
      navSupport: "Support",
      navPrivacy: "Datenschutz",
      ctaDownloadShort: "App Store · $0.99",
      barBackdrop: "Nib-Hintergrund live testen",
      swatchWH: "Weltgeschichte",
      swatchPhoto: "Monet-Schleier",
      swatchMist: "Nebelgrün",
      swatchSand: "Sand",
      swatchSky: "Himmel",
      swatchBlush: "Rosé",
      swatchLilac: "Flieder",
      swatchPaper: "Papier",
      motionPause: "Bewegung pausieren",
      motionPlay: "Bewegung starten",
      schemeToDark: "Dunkelmodus",
      schemeToLight: "Hellmodus",
      heroEyebrow: "iPhone & iPad · $0.99 Einmalkauf · 100 % Lokal",
      heroTitle: "Bezahlen. Ein Druck. Gebucht.",
      heroLead: "Belege die Aktionstaste oben links am iPhone mit Nib: Ein stiller Druck erfasst jeden Zahlungsbildschirm, liest Betrag und Händler lokal per Apple Vision OCR und speichert dein Haushaltsbuch als saubere jährliche Markdown-Datei — vor 32 sanft ziehenden Museumsgemälden.",
      ctaAppStore: "Im App Store laden · $0.99",
      ctaShortcut: "Aktionstasten-Kurzbefehl laden",
      heroCaption: "iPad Pro 13\" Querformat + iPhone 17 Pro (Weltgeschichte Hell & Dunkel) — zum Vergrößern klicken.",
      m1Label: "Einmalkauf · keine Abos, keine Werbung",
      m2Label: "Konten, Cloud-Server, Tracker oder Fremd-SDKs",
      m3Label: "Gemeinfreie Museumsgemälde im sanften Hintergrund",
      m4Label: "10 UI-Sprachen · 5-sprachiges lokales OCR-Regelpaket",
      actionEyebrow: "iPhone-Aktionstaste oben links",
      actionTitle: "Ein Tastendruck nach dem Bezahlen. Kein App-Wechsel.",
      actionDesc: "Kein Tippen an der Kasse. Verknüpfe Nibs offiziellen Kurzbefehl mit der Aktionstaste oben links: Ein Druck legt den Beleg still im Posteingang ab und startet Apple Vision OCR direkt auf dem Gerät.",
      step1Title: "Offiziellen iCloud-Kurzbefehl installieren",
      step1Desc: "Mit einem Tipp direkt zu Apple Kurzbefehle hinzufügen.",
      step2Title: "Auf die Aktionstaste oben links legen",
      step2Desc: "Einstellungen → Aktionstaste → Kurzbefehl → Nib wählen.",
      step3Title: "Mit einem Tipp buchen, Original nach 7 Tagen löschen",
      step3Desc: "Betrag, Händler und Kategorie-Chips prüfen und als Markdown speichern.",
      ocrVideoTitle: "Lokales Apple Vision OCR in Aktion",
      ocrVideoSub: "Aufgenommen auf dem iPhone 17 Pro — vom Posteingang zur Buchung.",
      proof1Title: "Ausstehend-Posteingang",
      proof1Sub: "Stille Aufnahmen der Aktionstaste warten ordentlich auf Bestätigung.",
      proof2Title: "Sofortiges lokales OCR",
      proof2Sub: "Beträge und Händler erscheinen als antipppbare Chips.",
      proof3Title: "Mehrsprachige Reisebelege",
      proof3Sub: "Ein lokales Paket erkennt EN/ZH/JA/KO-Belege nahtlos nebeneinander.",
      whEyebrow: "Signatur-Theme · Kuratiert aus 《史人》 (HH)",
      whTitle: "Weltgeschichte, sanft in Bewegung.",
      whDesc: "32 gemeinfreie Meisterwerke — vom Papyrus des Ani und der Qingming-Rolle über das Genji-Monogatari und den Teppich von Bayeux bis zu Raffaels Schule von Athen — gleiten gegenläufig mit ruhigen 2 pt/s hinter einem Papier- oder Obsidian-Schleier.",
      whVid1Title: "Hell · Galerie-Pergament",
      whVid1Sub: "Warmer #FAF8F3-Schleier für mühelos lesbare Monospace-Zahlen.",
      whVid2Title: "iPad Pro 13\" Panorama-Wand",
      whVid2Sub: "Fester Maßstab — mehr Display offenbart mehr Weltgeschichte.",
      whVid3Title: "Dunkel · Obsidian-Museum",
      whVid3Sub: "Tiefer #111114-Schleier für ruhige Abendbuchungen.",
      whSpec1Title: "2 pt/s gegenläufige Reihen",
      whSpec1Desc: "Ein einziger 12-Hz-Takt bewegt nur Layer-Transforms — extrem sparsam.",
      whSpec2Title: "Akku- & Bewegungsbewusst",
      whSpec2Desc: "Pausiert automatisch im Stromsparmodus, im Hintergrund und bei „Bewegung reduzieren“.",
      whSpec3Title: "Adaptiver Kontrast-Schleier",
      whSpec3Desc: "Erhöht bei „Kontrast erhöhen“ automatisch die Schleierdichte auf 96 %.",
      catalogTitle: "Alle 32 gemeinfreien Museumsgemälde",
      catalogCreditPrefix: "Wiederverwendet aus ",
      catalogCreditSuffix: " (PD-Art · Wikimedia Commons).",
      filterAll: "Alle 32",
      filterEastAsia: "Ostasien (5)",
      filterEurope: "Europa (6)",
      filterAfrica: "Afrika (4)",
      filterWSAsia: "West- & Südasien (8)",
      filterAmericas: "Amerika (4)",
      filterSEOceania: "SO-Asien & Ozeanien (5)",
      themesEyebrow: "Acht Themes · Hell & Dunkel adaptiv",
      themesTitle: "Teste Nibs echte Themes direkt auf dieser Seite.",
      themesDesc: "Wechsle zwischen Weltgeschichte, eigenem Fotoschleier, fünf ruhigen Farbtönen oder Wunschfarbe — ein Klick verwandelt diese Website live.",
      tabWH: "Weltgeschichte",
      tabMonet: "Foto-Schleier",
      tabMist: "Nebelgrün",
      tabSand: "Sand",
      tabSky: "Himmel",
      tabBlush: "Rosé",
      tabLilac: "Flieder",
      tabSettings: "Einstellungen",
      previewOnPage: "Auf dieser Seite testen",
      tWHTitle: "Weltgeschichte · Hell & Dunkel",
      tWHDesc: "32 Museumsgemälde hinter warmem Papier oder tiefem Obsidian.",
      tMonetTitle: "Eigener Foto-Schleier (Monet Seerosen)",
      tMonetDesc: "Importiere jedes Foto; Nib entfernt EXIF/Ortsdaten lokal und bietet 65–96 % Schleierdichte.",
      tMistTitle: "Nebelgrün",
      tMistDesc: "Ruhiges Salbeigrün mit kristallklarer Nib-Typografie.",
      tSandTitle: "Warmer Sand",
      tSandDesc: "Sanfter Notizbuch-Ton für entspanntes Lesen am Tag.",
      tSkyTitle: "Heller Himmel",
      tSkyDesc: "Luftiges Morgenblau mit scharfen Monospace-Beträgen.",
      tBlushTitle: "Rosé",
      tBlushDesc: "Dezenter Rosaton ohne Ablenkung von den Zahlen.",
      tLilacTitle: "Flieder",
      tLilacDesc: "Ruhiges Lavendel, im Dunkelmodus tiefes Pflaumen-Obsidian.",
      tSetTitle: "Präzises Erscheinungsbild-Studio",
      tSetDesc: "Sanfte Bewegung, 5 Farbtöne, eigene RGB-Farben und Schleierregler an einem Ort.",
      analyticsEyebrow: "iPhone & iPad Statistik · Mehrwährung",
      analyticsTitle: "Klare Trends, Heatmap & historische Kurse.",
      analyticsDesc: "Sechs-Monats-Balken, Kategorien und tägliche Ausgaben-Heatmap im iPad Pro 13\" Split-View — Fremdwährungen werden zum historischen Tageskurs eingefroren.",
      ipadLandTitle: "iPad Pro 13\" Querformat-Statistik",
      ipadLandSub: "Trends, Kategorien und Tageskalender nebeneinander.",
      ipadDarkTitle: "iPad Dunkelmodus-Statistik",
      ipadDarkSub: "Obsidian-Weltgeschichte mit transparenten Glaskarten.",
      an1Title: "Wochen-, Monats- & Jahrestrends",
      an1Sub: "Ausgaben, Einnahmen und Saldo klar im Blick.",
      an2Title: "Obsidian-Dunkelstatistik",
      an2Sub: "Diagramme und Einnahmen-Blau passen sich automatisch an.",
      an3Title: "Tägliche Ausgaben-Heatmap",
      an3Sub: "Ausgabenspitzen sofort erkennen und direkt antippen.",
      an4Title: "Schnelles manuelles Tastenfeld",
      an4Sub: "Glas-Nummernfeld & Kategorie-Chips für Buchungen ohne Beleg.",
      mdEyebrow: "Klartext-Eigentum · Kein Lock-in",
      mdTitle: "Dein Haushaltsbuch: Eine saubere Markdown-Datei pro Jahr.",
      mdDesc: "Speichere in iCloud Drive, lokal oder direkt in deinem Obsidian-Vault — mit absturzsicherem Schreib-Log und Backups.",
      priv1Strong: "100 % lokales Vision OCR:",
      priv1Text: "Screenshots verlassen nie dein Gerät; Originale werden nach 7 Tagen automatisch gelöscht.",
      priv2Strong: "Datenschutzfreundliche Kurse:",
      priv2Text: "Optionaler USD-Referenzkurs von Frankfurter ohne Beträge, Einträge oder Wunschwährungen zu senden.",
      priv3Strong: "Null Konten, null Tracker:",
      priv3Text: "Kein Login, kein Abo-Server, kein Analyse-SDK — selbst diese Website lädt keine externen Schriften.",
      copyMdBtn: "Beispiel-Markdown kopieren",
      copiedMdBtn: "Kopiert!",
      ctaTitle: "Einmal kaufen. Für immer dir.",
      ctaDesc: "Für iPhone und iPad. Keine Abos, keine Konten, reine Markdown-Dateien.",
      footerArtCredit: "Weltgeschichte-Gemälde über 《史人》 (HH)",
      swipeHint: "Zum Entdecken wischen →",
      showAllArt: "Alle 32 Gemälde zeigen",
      showFewerArt: "Weniger anzeigen"
    }
  };

  /* =========================================================================
     3. Two-State Dark Mode Toggle (strictly per dark-mode-toggle guide)
     ========================================================================= */
  const colorMeta = document.querySelector('meta[name="color-scheme"]');
  const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");

  function getStoredScheme() {
    try {
      const v = localStorage.getItem("color-scheme");
      return v === "light" || v === "dark" ? v : null;
    } catch {
      return null;
    }
  }

  function applyColorSchemeMeta(stored) {
    if (colorMeta) {
      colorMeta.content = stored || "light dark";
    }
  }

  function toggleColorScheme() {
    const systemScheme = darkMedia.matches ? "dark" : "light";
    const currentRendered = getStoredScheme() || systemScheme;
    const target = currentRendered === "dark" ? "light" : "dark";
    if (target === systemScheme) {
      try { localStorage.removeItem("color-scheme"); } catch {}
      applyColorSchemeMeta(null);
    } else {
      try { localStorage.setItem("color-scheme", target); } catch {}
      applyColorSchemeMeta(target);
    }
  }

  document.querySelectorAll("[data-scheme-toggle]").forEach((btn) => {
    btn.addEventListener("click", toggleColorScheme);
  });

  window.addEventListener("storage", (event) => {
    if (event.key === "color-scheme") {
      applyColorSchemeMeta(getStoredScheme());
    }
  });

  /* =========================================================================
     4. Exact Nib World History Live Wall Canvas + Theme Switcher + Motion Sync
     ========================================================================= */
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  const whCanvas = document.getElementById("wh-wall-canvas");

  let activeTheme = root.dataset.nibTheme || "world-history";
  let userPausedMotion = reducedMotionQuery.matches;
  let currentLang = root.lang || "en";

  // Exact NibWorldHistoryLayout constants from NibBackground.swift
  const WH_PAINT_W = 512 / 3;
  const WH_PAINT_H = 320 / 3;
  const WH_GAP = 12 / 3;
  const WH_STRIDE_X = WH_PAINT_W + WH_GAP;
  const WH_STRIDE_Y = WH_PAINT_H + WH_GAP;
  const WH_TOP = -WH_PAINT_H * 0.3;
  const WH_SPEED = 2; // pt per active second
  const WH_CYCLE = WH_STRIDE_X * 32;

  let whDistance = 0;
  let whLastTs = null;
  let whAtlas = null;
  let whRaf = 0;
  let whLastDrawTs = 0;

  function whPhase(row, distance) {
    const bounded = Number.isFinite(distance) ? distance % WH_CYCLE : 0;
    const phase = row * 0.43 + (row % 2 === 0 ? bounded : -bounded) / WH_STRIDE_X;
    const start = Math.floor(phase);
    return { start, left: -(phase - start) * WH_STRIDE_X };
  }

  function whArtwork(row, start, col) {
    const idx = (row * 7 + start + col) % 32;
    return (idx + 32) % 32;
  }

  function resizeWhCanvas() {
    if (!whCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    whCanvas.width = Math.max(1, Math.floor(w * dpr));
    whCanvas.height = Math.max(1, Math.floor(h * dpr));
    drawWhWall();
  }

  function drawWhWall() {
    if (!whCanvas || !whAtlas) return;
    const ctx = whCanvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = whCanvas.width / dpr;
    const h = whCanvas.height / dpr;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.fillStyle = getComputedStyle(root).getPropertyValue("--paper").trim() || "#FAF8F3";
    ctx.fillRect(0, 0, w, h);

    const cellW = whAtlas.naturalWidth / 4;
    const cellH = whAtlas.naturalHeight / 8;
    const rowCount = Math.ceil((h - WH_TOP) / WH_STRIDE_Y) + 1;
    const colCount = Math.ceil(w / WH_STRIDE_X) + 2;

    for (let r = 0; r < rowCount; r++) {
      const y = WH_TOP + r * WH_STRIDE_Y;
      const { start, left } = whPhase(r, whDistance);
      for (let c = 0; c < colCount; c++) {
        const art = whArtwork(r, start, c);
        const sx = (art % 4) * cellW;
        const sy = Math.floor(art / 4) * cellH;
        const dx = left + c * WH_STRIDE_X;
        ctx.drawImage(whAtlas, sx, sy, cellW, cellH, dx, y, WH_PAINT_W, WH_PAINT_H);
      }
    }
    ctx.restore();
  }

  function shouldAnimateWh() {
    return (
      Boolean(whCanvas && whAtlas) &&
      activeTheme === "world-history" &&
      !userPausedMotion &&
      !document.hidden
    );
  }

  function tickWh(ts) {
    whRaf = 0;
    if (!shouldAnimateWh()) {
      whLastTs = null;
      return;
    }
    // 12 fps gentle cadence matching NibWorldHistoryMotion
    if (whLastDrawTs === 0 || ts - whLastDrawTs >= 83) {
      if (whLastTs !== null && ts >= whLastTs) {
        whDistance = (whDistance + ((ts - whLastTs) / 1000) * WH_SPEED) % WH_CYCLE;
      }
      whLastTs = ts;
      whLastDrawTs = ts;
      drawWhWall();
    }
    whRaf = requestAnimationFrame(tickWh);
  }

  function syncMotionEngine() {
    const paused = userPausedMotion;
    const dict = I18N[currentLang] || I18N.en;
    document.querySelectorAll("[data-motion-toggle]").forEach((btn) => {
      const labelEl = btn.querySelector("[data-motion-label]");
      const iconPause = btn.querySelector("[data-icon-pause]");
      const iconPlay = btn.querySelector("[data-icon-play]");
      if (labelEl) labelEl.textContent = paused ? dict.motionPlay : dict.motionPause;
      if (iconPause) iconPause.hidden = paused;
      if (iconPlay) iconPlay.hidden = !paused;
    });

    // Also sync demo looping videos with explicit pause/play button (WCAG 2.2.2)
    document.querySelectorAll("[data-video-stage]").forEach((stage) => {
      const video = stage.querySelector("video[data-demo-loop]");
      if (!video) return;
      if (paused) {
        video.removeAttribute("autoplay");
        video.pause();
      } else {
        video.setAttribute("autoplay", "");
        if (video.readyState >= 2) {
          video.play().catch(() => {});
        }
      }
      updateVideoStageBadge(stage, paused);
    });

    if (shouldAnimateWh()) {
      if (!whRaf) {
        whLastTs = null;
        whRaf = requestAnimationFrame(tickWh);
      }
    } else {
      if (whRaf) {
        cancelAnimationFrame(whRaf);
        whRaf = 0;
      }
      whLastTs = null;
    }
  }

  function updateVideoStageBadge(stage, isPaused) {
    stage.classList.toggle("is-paused", isPaused);
    const btn = stage.querySelector("[data-video-toggle]");
    if (!btn) return;
    const dict = I18N[currentLang] || I18N.en;
    btn.setAttribute("aria-label", isPaused ? dict.motionPlay : dict.motionPause);
    const pIcon = btn.querySelector("[data-v-pause]");
    const plIcon = btn.querySelector("[data-v-play]");
    if (pIcon) pIcon.hidden = isPaused;
    if (plIcon) plIcon.hidden = !isPaused;
  }

  document.querySelectorAll("[data-video-stage]").forEach((stage) => {
    const video = stage.querySelector("video[data-demo-loop]");
    if (!video) return;
    const toggleOne = () => {
      if (video.paused) {
        video.play().catch(() => {});
        updateVideoStageBadge(stage, false);
      } else {
        video.pause();
        updateVideoStageBadge(stage, true);
      }
    };
    stage.addEventListener("click", (event) => {
      event.preventDefault();
      toggleOne();
    });
    video.addEventListener("play", () => updateVideoStageBadge(stage, false));
    video.addEventListener("pause", () => updateVideoStageBadge(stage, true));
  });

  if (whCanvas) {
    const img = new Image();
    img.decoding = "async";
    img.src = "assets/world-history-atlas.webp";
    img.onload = () => {
      whAtlas = img;
      root.classList.add("wh-canvas-ready");
      resizeWhCanvas();
      syncMotionEngine();
    };
    window.addEventListener("resize", resizeWhCanvas, { passive: true });
    document.addEventListener("visibilitychange", syncMotionEngine);
  }

  document.querySelectorAll("[data-motion-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      userPausedMotion = !userPausedMotion;
      syncMotionEngine();
    });
  });

  reducedMotionQuery.addEventListener("change", (event) => {
    if (event.matches) {
      userPausedMotion = true;
    }
    syncMotionEngine();
  });

  function setNibTheme(theme) {
    activeTheme = theme;
    root.dataset.nibTheme = theme;
    document.querySelectorAll("[data-theme-swatch]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.themeSwatch === theme));
    });
    if (theme === "world-history" && whAtlas) {
      drawWhWall();
    }
    syncMotionEngine();
  }

  document.querySelectorAll("[data-theme-swatch]").forEach((btn) => {
    btn.addEventListener("click", () => setNibTheme(btn.dataset.themeSwatch));
  });

  document.querySelectorAll("[data-preview-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setNibTheme(btn.dataset.previewTheme);
      const bar = document.getElementById("nib-appearance-bar");
      if (bar) bar.scrollIntoView({ behavior: reducedMotionQuery.matches ? "auto" : "smooth", block: "nearest" });
    });
  });

  /* =========================================================================
     5. Mobile Navigation Drawer (strictly per navigation-drawer guide)
     ========================================================================= */
  const drawer = document.getElementById("nav-drawer");
  const drawerOpenBtn = document.getElementById("drawer-open");
  const drawerCloseBtn = document.getElementById("drawer-close");

  if (drawer && drawerOpenBtn && drawerCloseBtn) {
    const scroller = drawer.querySelector(".Drawer-scroller");
    const sheet = drawer.querySelector(".Drawer-sheet");

    async function openDrawer() {
      drawer.showModal();
      if (!CSS.supports("scroll-initial-target", "nearest")) {
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      }
      scroller.scrollTo({ left: 0, behavior: "auto" });
    }

    function closeDrawer() {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
    }

    function onDrawerOpened() {
      drawerOpenBtn.setAttribute("aria-expanded", "true");
    }

    function onDrawerClosed() {
      if (drawer.open) drawer.close();
      drawerOpenBtn.setAttribute("aria-expanded", "false");
    }

    const visibleThreshold = 1 / Math.max(window.innerWidth, 1);
    const drawerObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1);
        if (!entry) return;
        if (entry.intersectionRatio < visibleThreshold) onDrawerClosed();
        if (entry.intersectionRatio === 1) onDrawerOpened();
      },
      { root: drawer, threshold: [visibleThreshold, 1] }
    );
    drawerObserver.observe(sheet);

    if (!CSS.supports("animation-timeline: scroll()")) {
      scroller.addEventListener("scroll", () => {
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / Math.max(sheet.offsetWidth, 1)));
        drawer.style.setProperty("--drawer-backdrop", String(ratio));
      });
    }

    drawerOpenBtn.addEventListener("click", openDrawer);
    drawerCloseBtn.addEventListener("click", closeDrawer);
    drawer.addEventListener("click", (event) => {
      if (!sheet.contains(event.target)) closeDrawer();
    });
    drawer.addEventListener("cancel", (event) => {
      if (event.cancelable) {
        event.preventDefault();
        closeDrawer();
      }
    });
    drawer.querySelectorAll("a[href]").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });
  }

  /* =========================================================================
     6. Accessible Theme Tabs (strictly per tabs guide)
     ========================================================================= */
  const tablist = document.querySelector(".theme-tablist");
  if (tablist) {
    const tabs = Array.from(tablist.querySelectorAll('button[role="tab"], button[id^="tab-"]'));
    const panels = tabs.map((t) => document.querySelector(`[role="tabpanel"][aria-labelledby="${t.id}"]`));

    function selectTab(selected, shouldScroll) {
      tabs.forEach((tab, idx) => {
        const active = tab === selected;
        tab.setAttribute("aria-selected", String(active));
        tab.toggleAttribute("focusgroupstart", active);
        const panel = panels[idx];
        if (!panel) return;
        if (active) {
          panel.hidden = false;
          panel.setAttribute("tabindex", "0");
        } else {
          panel.hidden = "until-found";
          panel.removeAttribute("tabindex");
        }
      });
      if (shouldScroll && selected.scrollIntoView) {
        try {
          selected.scrollIntoView({ block: "nearest", inline: "nearest", container: "nearest" });
        } catch {
          selected.scrollIntoView({ block: "nearest", inline: "nearest" });
        }
      }
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => selectTab(tab, true));
      tab.addEventListener("focus", () => selectTab(tab, true));

      // Lightweight native keyboard support for browsers without focusgroup yet
      tab.addEventListener("keydown", (event) => {
        if (Object.hasOwn(HTMLElement.prototype, "focusGroup")) return;
        let nextIdx = null;
        if (event.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIdx = 0;
        else if (event.key === "End") nextIdx = tabs.length - 1;
        if (nextIdx !== null) {
          event.preventDefault();
          tabs[nextIdx].focus();
        }
      });
    });

    // Find-in-page sync for hidden="until-found"
    panels.forEach((panel, idx) => {
      if (!panel) return;
      panel.addEventListener("beforematch", () => {
        selectTab(tabs[idx], true);
      });
    });

    // Edge-fade fallback when scroll-driven animations are unsupported
    if (!CSS.supports("animation-timeline", "scroll()") && tabs.length > 1) {
      const first = tabs[0];
      const last = tabs[tabs.length - 1];
      const fadeObs = new IntersectionObserver(
        (entries) => {
          for (const { target, intersectionRatio } of entries) {
            tablist.classList.toggle(target === first ? "more-start" : "more-end", intersectionRatio < 1);
          }
        },
        { root: tablist, threshold: 1, rootMargin: "1px" }
      );
      fadeObs.observe(first);
      fadeObs.observe(last);
    }
  }

  /* =========================================================================
     7. Native Lightbox <dialog closedby="any"> + Safari fallback
     ========================================================================= */
  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    const lbImg = document.getElementById("lightbox-img");
    const lbCaption = document.getElementById("lightbox-caption");

    document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        lbImg.src = trigger.dataset.lightboxSrc;
        lbImg.alt = trigger.dataset.lightboxAlt || "";
        lbCaption.textContent = trigger.dataset.lightboxCaption || trigger.dataset.lightboxAlt || "";
        lightbox.showModal();
      });
    });

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      lightbox.addEventListener("click", (event) => {
        if (event.target !== lightbox) return;
        const rect = lightbox.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) lightbox.close();
      });
    }
  }

  /* =========================================================================
     8. Lazy Video IntersectionObserver Fallback + Reduced Motion Sync
     ========================================================================= */
  const supportsLazyMedia = Object.hasOwn(HTMLMediaElement.prototype, "loading");
  if (!supportsLazyMedia) {
    const lazyVideos = document.querySelectorAll('video[loading="lazy"]');
    if (lazyVideos.length > 0) {
      const mediaObserver = new IntersectionObserver(
        (entries, observer) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const media = entry.target;
            if (media.dataset.poster) {
              media.poster = media.dataset.poster;
              delete media.dataset.poster;
            }
            if (media.dataset.preload) {
              media.preload = media.dataset.preload;
              delete media.dataset.preload;
            }
            for (const source of media.querySelectorAll("source[data-src]")) {
              source.src = source.dataset.src;
              delete source.dataset.src;
            }
            media.load();
            if (!userPausedMotion && media.hasAttribute("autoplay")) {
              media.play().catch(() => {});
            }
            observer.unobserve(media);
          }
        },
        { rootMargin: "200px 0px" }
      );

      lazyVideos.forEach((media) => {
        if (media.hasAttribute("poster")) {
          media.dataset.poster = media.getAttribute("poster");
          media.removeAttribute("poster");
        }
        if (media.hasAttribute("preload") && media.getAttribute("preload") !== "none") {
          media.dataset.preload = media.getAttribute("preload");
        }
        media.preload = "none";
        media.querySelectorAll("source[src]").forEach((s) => {
          s.dataset.src = s.getAttribute("src");
          s.removeAttribute("src");
        });
        mediaObserver.observe(media);
      });
    }
  }

  /* =========================================================================
     9. Interactive 32-Painting World History Museum Catalog
     ========================================================================= */
  const artGrid = document.getElementById("art-catalog-grid");
  const catalogMoreWrap = document.getElementById("catalog-more-wrap");
  const catalogMoreBtn = document.getElementById("catalog-more-btn");
  let activeRegion = "all";
  let artCatalogExpanded = false;

  function syncCatalogMoreBtn(itemCount) {
    if (!artGrid || !catalogMoreWrap || !catalogMoreBtn) return;
    const hasMore = itemCount > 8;
    catalogMoreWrap.classList.toggle("has-more", hasMore);
    artGrid.classList.toggle("is-collapsed", hasMore && !artCatalogExpanded);
    const dict = I18N[currentLang] || I18N.en;
    catalogMoreBtn.textContent = artCatalogExpanded ? dict.showFewerArt : dict.showAllArt;
  }

  function renderArtCatalog() {
    if (!artGrid) return;
    const useZh = currentLang === "zh-Hans" || currentLang === "zh-Hant";
    const items = activeRegion === "all" ? ARTWORKS : ARTWORKS.filter((a) => a.r === activeRegion);
    const frag = document.createDocumentFragment();
    items.forEach((art) => {
      const col = art.i % 4;
      const row = Math.floor(art.i / 4);
      const posX = (col / 3) * 100;
      const posY = (row / 7) * 100;

      const link = document.createElement("a");
      link.className = "art-item";
      link.href = art.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      const thumb = document.createElement("div");
      thumb.className = "art-thumb";
      thumb.style.backgroundPosition = `${posX}% ${posY}%`;
      thumb.setAttribute("aria-hidden", "true");

      const meta = document.createElement("div");
      meta.className = "art-meta";

      const title = document.createElement("span");
      title.className = "art-title";
      title.textContent = useZh ? art.zh : art.t;

      const sub = document.createElement("span");
      sub.className = "art-sub";
      sub.textContent = `${art.region} · ${art.date}`;

      meta.append(title, sub);
      link.append(thumb, meta);
      frag.append(link);
    });
    artGrid.replaceChildren(frag);
    syncCatalogMoreBtn(items.length);
  }

  if (catalogMoreBtn) {
    catalogMoreBtn.addEventListener("click", () => {
      artCatalogExpanded = !artCatalogExpanded;
      const count = activeRegion === "all" ? ARTWORKS.length : ARTWORKS.filter((a) => a.r === activeRegion).length;
      syncCatalogMoreBtn(count);
    });
  }

  document.querySelectorAll("[data-art-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRegion = btn.dataset.artFilter;
      document.querySelectorAll("[data-art-filter]").forEach((b) => {
        b.setAttribute("aria-pressed", String(b === btn));
      });
      renderArtCatalog();
    });
  });

  /* =========================================================================
     10. Copy Sample Markdown Button
     ========================================================================= */
  const copyMdBtn = document.getElementById("copy-md-btn");
  const mdCodeEl = document.getElementById("sample-md-code");
  if (copyMdBtn && mdCodeEl) {
    copyMdBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(mdCodeEl.textContent);
        const dict = I18N[currentLang] || I18N.en;
        copyMdBtn.textContent = dict.copiedMdBtn;
        setTimeout(() => {
          copyMdBtn.textContent = (I18N[currentLang] || I18N.en).copyMdBtn;
        }, 1800);
      } catch {}
    });
  }

  /* =========================================================================
     11. Six-Language i18n Switcher
     ========================================================================= */
  const langSelect = document.getElementById("lang-select");
  const isLandingPage = document.body.dataset.page === "landing";

  function normalizeLang(raw) {
    if (!raw) return null;
    const lower = String(raw).toLowerCase();
    if (lower.startsWith("zh-hant") || lower.startsWith("zh-tw") || lower.startsWith("zh-hk") || lower.startsWith("zh-mo")) return "zh-Hant";
    if (lower.startsWith("zh")) return "zh-Hans";
    if (lower.startsWith("ja")) return "ja";
    if (lower.startsWith("ko")) return "ko";
    if (lower.startsWith("de")) return "de";
    if (lower.startsWith("en")) return "en";
    return null;
  }

  function applyLanguage(lang, persist) {
    const resolved = I18N[lang] ? lang : "en";
    currentLang = resolved;
    root.lang = resolved;
    if (langSelect && langSelect.value !== resolved) {
      langSelect.value = resolved;
    }
    if (persist) {
      try { localStorage.setItem("nib-site-lang", resolved); } catch {}
    }

    const dict = I18N[resolved];
    if (isLandingPage && dict.pageTitle) {
      document.title = dict.pageTitle;
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });

    // Point Privacy & Support links to zh or en pages appropriately
    const isZh = resolved === "zh-Hans" || resolved === "zh-Hant";
    document.querySelectorAll("[data-link-privacy]").forEach((a) => {
      a.href = isZh ? "privacy.html" : "privacy-en.html";
    });
    document.querySelectorAll("[data-link-support]").forEach((a) => {
      a.href = isZh ? "support.html" : "support-en.html";
    });

    renderArtCatalog();
    syncMotionEngine();
  }

  if (isLandingPage) {
    const params = new URLSearchParams(window.location.search);
    const paramLang = normalizeLang(params.get("lang"));
    let storedLang = null;
    try { storedLang = normalizeLang(localStorage.getItem("nib-site-lang")); } catch {}
    const forcedLang = normalizeLang(document.body.dataset.defaultLang);
    let browserLang = null;
    if (!forcedLang && navigator.languages) {
      for (const l of navigator.languages) {
        const hit = normalizeLang(l);
        if (hit) { browserLang = hit; break; }
      }
    }
    const initialLang = paramLang || forcedLang || storedLang || browserLang || "en";
    applyLanguage(initialLang, Boolean(paramLang));

    if (langSelect) {
      langSelect.addEventListener("change", () => {
        applyLanguage(langSelect.value, true);
      });
    }
  } else {
    syncMotionEngine();
  }
})();
