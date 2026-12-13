/* Everything worth visiting, with ticket prices (AED; 0 = free; null = unknown).
   tag: off = official/government source, ver = resellers or guides (check before booking),
   est = estimate, press = official announcement reported in the press, closed. */
window.CATS = [
  { id: "all", ar: "الكل" },
  { id: "sight", ar: "معالم" },
  { id: "sea", ar: "شواطئ وواجهات" },
  { id: "old", ar: "تراث وأسواق" },
  { id: "museum", ar: "متاحف" },
  { id: "fun", ar: "ترفيه وحدائق" },
  { id: "mall", ar: "مولات" },
  { id: "free", ar: "مجاني" }
];

window.EXPLORE = [
  // معالم
  { k: "burj", cat: "sight", ar: "برج خليفة — At The Top", en: "Burj Khalifa", lat: 25.1972, lng: 55.2744, img: "burj", price: 173, note: "124/125 خارج الذروة؛ ≈250 وقت الذروة", hours: "حتى 23:00–00:00", tag: "ver", link: "https://www.burjkhalifa.ae", plan: "sun" },
  { k: "frame", cat: "sight", ar: "إطار دبي", en: "Dubai Frame", lat: 25.2354522, lng: 55.3003409, img: "frame", price: 50, hours: "08:00/09:00–21:00", tag: "ver", link: "https://www.dubaiframe.ae" },
  { k: "view", cat: "sight", ar: "ذا فيو آت ذا بالم", en: "The View at The Palm", lat: 25.1136296, lng: 55.1378115, img: "view", price: 105, note: "≈160 وقت الذروة", hours: "حوالي 09:00–20:30", tag: "ver", link: "https://www.theviewpalm.ae", plan: "mon" },
  { k: "aindubai", cat: "sight", ar: "عين دبي", en: "Ain Dubai", lat: 25.0797, lng: 55.1236, img: "aindubai", price: null, note: "مغلقة مؤقتاً منذ مارس 2026 حسب التقارير، بلا موعد معلن لإعادة الفتح. تحقق في aindubai.com", hours: "مغلق مؤقتاً", tag: "closed", link: "https://www.aindubai.com", plan: "tue" },
  { k: "skyviews", cat: "sight", ar: "سكاي فيوز", en: "Sky Views Observatory", lat: 25.2007, lng: 55.2732, img: "skyviews", price: 80, note: "زحليقة زجاجية بإضافة ~25", hours: "حوالي 10:00–22:00", tag: "ver", plan: "sun" },
  { k: "motf", cat: "sight", ar: "متحف المستقبل", en: "Museum of the Future", lat: 25.2192034, lng: 55.2819328, img: "motf", price: null, note: "الداخل مغلق للتجديد منذ سبتمبر 2026 حتى الربع الأول 2027؛ صورة من الخارج يوم الأحد 13:55", hours: "مغلق", tag: "closed", plan: "sun" },
  { k: "fountain", cat: "sight", ar: "نافورة دبي", en: "The Dubai Fountain", lat: 25.1956, lng: 55.2753, img: "fountain", price: 0, hours: "كل 30 د من 18:00 إلى 23:00", tag: "press", plan: "sun" },
  { k: "opera", cat: "sight", ar: "دار أوبرا دبي", en: "Dubai Opera", lat: 25.195617, lng: 55.271879, img: "opera", price: 80, note: "جولة مرشدة 60 د؛ المبنى من الخارج مجاناً", hours: "حسب الجولات", tag: "ver", plan: "sun" },
  { k: "burjalarab", cat: "sight", ar: "برج العرب (من الخارج)", en: "Burj Al Arab viewpoint", lat: 25.1412, lng: 55.1853, img: "burjalarab", price: 0, hours: "دائماً", tag: "off", plan: "mon" },
  { k: "atlantis", cat: "sight", ar: "أتلانتس (من الخارج)", en: "Atlantis The Palm", lat: 25.1304, lng: 55.1171, img: "atlantis", price: 0, hours: "دائماً", tag: "off", plan: "mon" },
  // شواطئ وواجهات
  { k: "marina", cat: "sea", ar: "ممشى دبي مارينا", en: "Dubai Marina Walk", lat: 25.0805, lng: 55.1405, img: "marina", price: 0, hours: "دائماً", tag: "off", plan: "tue" },
  { k: "jbr", cat: "sea", ar: "ذا ووك وشاطئ JBR", en: "The Walk & JBR Beach", lat: 25.0766345, lng: 55.1326685, img: "jbr", price: 0, note: "اختياري بعد القارب مساء الثلاثاء", hours: "دائماً", tag: "off", plan: null },
  { k: "bluewaters", cat: "sea", ar: "جزيرة بلوواترز", en: "Bluewaters Island", lat: 25.0806, lng: 55.1196, img: "bluewaters", price: 0, note: "تراها من قارب الداو مساء الثلاثاء", hours: "دائماً", tag: "off", plan: null },
  { k: "kite", cat: "sea", ar: "كايت بيتش", en: "Kite Beach", lat: 25.1647598, lng: 55.2076246, img: "kite", price: 0, hours: "دائماً", tag: "off", plan: null },
  { k: "lamer", cat: "sea", ar: "لا مير", en: "La Mer", lat: 25.2266634, lng: 55.2557005, img: "lamer", price: 0, note: "الشاطئ مجاني؛ قيد إعادة تطوير جزئي", hours: "دائماً", tag: "ver" },
  { k: "creekharbour", cat: "sea", ar: "خور دبي هاربر", en: "Dubai Creek Harbour", lat: 25.2075, lng: 55.3450, img: "creekharbour", price: 0, note: "ممشى وإطلالة على أفق دبي", hours: "دائماً", tag: "est" },
  // تراث وأسواق
  { k: "fahidi", cat: "old", ar: "حي الفهيدي التاريخي", en: "Al Fahidi Historical Neighbourhood", lat: 25.2637, lng: 55.2995, img: "fahidi", price: 0, hours: "المشي دائماً؛ المتاحف نهاراً", tag: "off", plan: "wed" },
  { k: "abra", cat: "old", ar: "عبرة خور دبي", en: "Dubai Creek Abra", lat: 25.264448, lng: 55.292782, img: "abra", price: 1, hours: "حوالي 06:00–00:00", tag: "off", link: "https://www.rta.ae/wps/portal/rta/ae/home/promotion/dubai-creek-abra", plan: "wed" },
  { k: "naif", cat: "old", ar: "سوق نايف", en: "Naif Souq", lat: 25.2715326, lng: 55.3051052, price: 0, note: "سوق شعبي رخيص في ديرة: عبايات من حوالي 40 AED، أقمشة، عطور وعود، ملابس وأحذية وألعاب. الفصال متوقع. خيار B يوم الخميس.", hours: "السبت–الخميس 08:30–23:30 · الجمعة 16:00–23:00", tag: "ver", metro: "Baniyas Square (الخط الأخضر) ~5 د مشياً", plan: "wed" },
  { k: "goldsouk", cat: "old", ar: "سوق الذهب", en: "Gold Souk", lat: 25.2700, lng: 55.2975, img: "goldsouk", price: 0, hours: "صباحاً ومساءً؛ تختلف حسب المحل", tag: "est", plan: "wed" },
  { k: "spicesouk", cat: "old", ar: "سوق التوابل", en: "Spice Souk", lat: 25.2684, lng: 55.2967, img: "spicesouk", price: 0, hours: "صباحاً ومساءً", tag: "est", plan: "wed" },
  { k: "alseef", cat: "old", ar: "السيف", en: "Al Seef", lat: 25.2612446, lng: 55.3056745, img: "creek", price: 0, hours: "دائماً", tag: "off", plan: "wed" },
  { k: "madinat", cat: "old", ar: "سوق مدينة جميرا", en: "Souk Madinat Jumeirah", lat: 25.1331644, lng: 55.1862234, img: "madinat", price: 0, hours: "حتى ~23:00", tag: "est", plan: "mon" },
  { k: "jmosque", cat: "old", ar: "مسجد جميرا (جولة ثقافية)", en: "Jumeirah Mosque tour", lat: 25.2338097, lng: 55.2654913, img: "jmosque", price: 35, note: "جولات 10:00 و14:00، السبت–الخميس", hours: "10:00 / 14:00", tag: "ver", plan: null },
  // متاحف
  { k: "shindagha", cat: "museum", ar: "متحف الشندغة", en: "Al Shindagha Museum", lat: 25.2685, lng: 55.2880, img: "shindagha", price: 50, note: "قرار حكومة دبي 2024", hours: "حوالي 10:00–20:00", tag: "off" },
  { k: "etihad", cat: "museum", ar: "متحف الاتحاد", en: "Etihad Museum", lat: 25.2412959, lng: 55.2692991, img: "etihad", price: 25, note: "قرار حكومة دبي 2024", hours: "حوالي 10:00–20:00", tag: "off" },
  { k: "coffee", cat: "museum", ar: "متحف القهوة", en: "Coffee Museum (Al Fahidi)", lat: 25.2632, lng: 55.3003, img: "fahidi", price: 10, note: "مع تذوق قهوة", hours: "نهاراً", tag: "ver" },
  { k: "alserkal", cat: "museum", ar: "السركال أفنيو (فنون)", en: "Alserkal Avenue", lat: 25.1431157, lng: 55.2246127, img: "alserkal", price: 0, hours: "نهاراً غالباً", tag: "est" },
  // ترفيه وحدائق
  { k: "marsa", cat: "fun", ar: "مرسى بوليفارد (الموسم 3)", en: "Marsa Boulevard – Dubai Creek", lat: 25.2232, lng: 55.3508, price: 0, note: "سوق موسمي على الخور بجانب Dubai Festival City Mall: أكثر من 20 مطعماً ومقهى محلياً، منشآت فنية، Pilates ويوغا وبادل، ومتاجر مؤقتة (Loewe). الدخول مجاني، الأكل على حسابك. افتُتح 30 أكتوبر 2026 ويستمر طوال الشتاء. الموقع على الخريطة تقريبي.", hours: "16:00–00:00 · السبت والأحد حتى 01:00 (حسب Time Out)", tag: "press", link: "https://www.alfuttaim.com/en/articles/marsa-boulevard-returns-for-season-3/" },
  { k: "gv", cat: "fun", ar: "القرية العالمية", en: "Global Village", lat: 25.0717297, lng: 55.3084159, img: "globalvillage", price: 30, note: "25 أيام الأسبوع / 30 نهاية الأسبوع", hours: "16:00–00:00 (الخميس–السبت حتى 01:00)", tag: "press", link: "https://www.globalvillage.ae", plan: "thu" },
  { k: "aquarium", cat: "fun", ar: "حوض دبي مول", en: "Dubai Aquarium & Underwater Zoo", lat: 25.1975, lng: 55.2790, img: "aquarium", price: 169, note: "أونلاين؛ 199 السعر العادي", hours: "10:00–21:00 (آخر دخول 20:15)", tag: "off", link: "https://www.thedubaiaquarium.com/tickets/book-tickets/", plan: "sun" },
  { k: "lostworld", cat: "fun", ar: "Lost World Aquarium", en: "Lost World Aquarium (Atlantis)", lat: 25.1310, lng: 55.1175, img: "atlantis", price: 195, hours: "حوالي 10/11:00–20/21:00", tag: "ver", link: "https://www.atlantis.com/dubai" },
  { k: "aquaventure", cat: "fun", ar: "أكوافنتشر (حديقة مائية)", en: "Aquaventure World", lat: 25.1338, lng: 55.1183, img: "atlantis", price: 350, note: "حوالي 214 لدى بعض البائعين", hours: "نهاراً", tag: "ver" },
  { k: "miracle", cat: "fun", ar: "حديقة دبي المعجزة", en: "Dubai Miracle Garden", lat: 25.0601, lng: 55.2441, img: "miracle", price: 100, note: "+ضريبة؛ مع حديقة الفراشات 140", hours: "09:00–21:00 أيام الأسبوع", tag: "press", link: "https://www.dubaimiraclegarden.com" },
  { k: "butterfly", cat: "fun", ar: "حديقة الفراشات", en: "Dubai Butterfly Garden", lat: 25.0618046, lng: 55.2465608, img: "butterfly", price: 60, hours: "نهاراً", tag: "ver" },
  { k: "glow", cat: "fun", ar: "دبي جاردن جلو", en: "Dubai Garden Glow", lat: 25.2340, lng: 55.2985, img: null, price: 75, hours: "10:00–21:00", tag: "ver" },
  { k: "safari", cat: "fun", ar: "دبي سفاري بارك", en: "Dubai Safari Park", lat: 25.1718302, lng: 55.445568, img: "safari", price: 50, note: "117 مع جولة الحافلة", hours: "09:00–20:00 شتاءً", tag: "press" },
  { k: "dolphin", cat: "fun", ar: "دبي دولفيناريوم", en: "Dubai Dolphinarium", lat: 25.2346463, lng: 55.3267789, img: "dolphin", price: 95, note: "بين 95 و120 حسب المصدر", hours: "حسب العروض", tag: "ver" },
  { k: "greenplanet", cat: "fun", ar: "ذا جرين بلانيت", en: "The Green Planet", lat: 25.2063658, lng: 55.2606317, img: "greenplanet", price: 102, hours: "نهاراً", tag: "ver" },
  { k: "ski", cat: "fun", ar: "سكي دبي", en: "Ski Dubai", lat: 25.1170, lng: 55.1985, img: "ski", price: 250, note: "Snow Park ≈265", hours: "10:00–23:00 (آخر تذكرة 21:30)", tag: "ver", plan: "fri" },
  { k: "img", cat: "fun", ar: "آي إم جي وورلدز", en: "IMG Worlds of Adventure", lat: 25.0823984, lng: 55.319675, img: "img", price: 340, note: "≈365 عند البوابة", hours: "نهاراً", tag: "ver" },
  { k: "szgm", cat: "sight", ar: "جامع الشيخ زايد الكبير (أبوظبي)", en: "Sheikh Zayed Grand Mosque", lat: 24.4128, lng: 54.4750, img: null, price: 10, note: "الجمعة 15:30 مع زميلك. تسجيل مسبق في الموقع الرسمي", hours: "الجمعة 14:30–20:30", tag: "ver", link: "https://www.szgmc.gov.ae", plan: "fri" },
  { k: "dhow", cat: "fun", ar: "رحلة داو في المارينا", en: "Marina Dhow Dinner Cruise", lat: 25.0805, lng: 55.1405, img: "marina", price: 150, note: "120–200 حسب القارب", hours: "حوالي 20:00–22:00", tag: "est", plan: "tue" },
  // مولات
  { k: "dubaimall", cat: "mall", ar: "دبي مول", en: "The Dubai Mall", lat: 25.1972295, lng: 55.279747, img: "fountain", price: 0, note: "الأكبر؛ Primark وBateel؛ أغلى", hours: "حوالي 10:00–00:00", tag: "est", metro: "Burj Khalifa/Dubai Mall", plan: "sun" },
  { k: "moe", cat: "mall", ar: "مول الإمارات", en: "Mall of the Emirates", lat: 25.118107, lng: 55.200608, img: "moe", price: 0, note: "الأقرب لك؛ Carrefour؛ Ski Dubai؛ مشارك في مهرجان التسوق", hours: "حوالي 10:00–22:00/00:00", tag: "est", metro: "Mall of the Emirates", plan: "fri" },
  { k: "marinamall", cat: "mall", ar: "دبي مارينا مول", en: "Dubai Marina Mall", lat: 25.07643, lng: 55.140504, img: "marina", price: 0, note: "على خط الترام؛ مريح", hours: "حوالي 10:00–22:00/00:00", tag: "est", metro: "ترام Dubai Marina Mall" },
  { k: "ibn", cat: "mall", ar: "ابن بطوطة مول", en: "Ibn Battuta Mall", lat: 25.0445472, lng: 55.1202972, img: "ibn", price: 0, note: "تسوق مساء الثلاثاء مع تخفيضات المهرجان", hours: "حوالي 10:00–22:00/00:00", tag: "est", metro: "Ibn Battuta", plan: "tue" },
  { k: "nakheel", cat: "mall", ar: "نخيل مول", en: "Nakheel Mall", lat: 25.1136296, lng: 55.1378115, img: "palm", price: 0, note: "على النخلة، تحت The View", hours: "حوالي 10:00–22:00/00:00", tag: "est", metro: "مونوريل Nakheel Mall" },
  { k: "hills", cat: "mall", ar: "دبي هيلز مول", en: "Dubai Hills Mall", lat: 25.1016938, lng: 55.2399376, img: "hills", price: 0, note: "حديث وهادئ نسبياً", hours: "حوالي 10:00–22:00/00:00", tag: "est" },
  { k: "citywalk", cat: "mall", ar: "سيتي ووك", en: "City Walk", lat: 25.2089, lng: 55.2611, img: "citywalk", price: 0, note: "مول مفتوح للمشي، مطاعم", hours: "حتى وقت متأخر", tag: "est" },
  { k: "burjuman", cat: "mall", ar: "برجمان", en: "BurJuman", lat: 25.2545229, lng: 55.303495, img: "burjuman", price: 0, note: "فوق محطة تبديل المترو؛ قرب بر دبي", hours: "حوالي 10:00–22:00/00:00", tag: "est", metro: "BurJuman" },
  { k: "deiracc", cat: "mall", ar: "سيتي سنتر ديرة", en: "City Centre Deira", lat: 25.2522653, lng: 55.3320096, img: "deiracc", price: 0, note: "مول كلاسيكي بأسعار متوسطة", hours: "حوالي 10:00–22:00/00:00", tag: "est", metro: "City Centre Deira" },
  { k: "festival", cat: "mall", ar: "دبي فستيفال سيتي مول", en: "Dubai Festival City Mall", lat: 25.2220904, lng: 55.3527947, img: "festival", price: 0, note: "على الخور؛ IKEA وماركات كثيرة", hours: "حوالي 10:00–22:00/00:00", tag: "est" },
  { k: "outlet", cat: "mall", ar: "دبي أوتلت مول", en: "Dubai Outlet Mall", lat: 25.0727502, lng: 55.4001843, img: "outlet", price: 0, note: "تخفيضات ماركات؛ بعيد على طريق العين", hours: "10:00–22:00 (الجمعة–السبت حتى 00:00)", tag: "ver" },
  { k: "dragon", cat: "mall", ar: "دراجون مارت", en: "Dragon Mart", lat: 25.1744, lng: 55.4165, img: "dragon", price: 0, note: "أرخص مكان للحقائب والأغراض؛ جودة متفاوتة. لا يستحق التاكسي (≈ 220 ذهاباً وإياباً)", hours: "حوالي 10:00–22:00", tag: "est" }
];

window.MONEY = {
  usdPeg: 3.6725,       // AED per USD, fixed peg
  eurAed: 4.00,         // AED per EUR, mid-market (open.er-api.com, 1 Dec 2026)
  checked: "30 Nov – 1 Dec 2026",
  // Morocco: Bank Al-Maghrib banknote rates (MAD per unit). "buy" = bank buys from you, "sell" = bank sells to you.
  bam: { USD: { buy: 9.1423, sell: 10.6249 }, EUR: { buy: 9.9853, sell: 11.6045 }, AED: { buy: 2.489, sell: 2.8926 } },
  // Dubai exchange houses, cash (AED per unit). Source: fxrates.ae, 30 Nov 2026 evening.
  dubai: [
    { who: "Al Ansari Exchange", cur: "USD", buy: 3.655, sell: 3.676 },
    { who: "Al Ansari Exchange", cur: "MAD", buy: 0.345, sell: 0.422 },
    { who: "Al Fardan Exchange", cur: "USD", buy: 3.64, sell: 3.69 },
    { who: "Al Fardan Exchange", cur: "EUR", buy: 3.92, sell: 4.08 }
  ],
  // Where exactly to exchange, following the itinerary
  spots: [
    { day: "sun", name: "محل صرافة في دبي مول", where: "The Dubai Mall", lat: 25.1972295, lng: 55.279747, note: "الصرف الرئيسي: الأحد 12:30 بعد الأكواريوم. صرف حوالي 300 AED نقداً. ابحث في دليل المول عن Al Ansari أو Al Fardan وقارن السعر.", main: true, ver: 1 },
    { day: "fri", name: "Al Ansari Exchange (Metro Link) – Mall of the Emirates", where: "Mall of the Emirates, Level 1 near Parking C", lat: 25.118107, lng: 55.200608, note: "الجمعة مساءً إن احتجت نقداً إضافياً للتسوق.", ver: 1 },
    { day: "tue", name: "Al Ansari Exchange – Dubai Marina Mall Branch", where: "Dubai Marina Mall (Marina Promenade)", lat: 25.076503, lng: 55.140374, phone: "+971 4 395 7127", note: "مساء الثلاثاء. قارن مع المكتب المجاور." },
    { day: "tue", name: "Redha Al Ansari Exchange – Dubai Marina", where: "Dubai Marina Mall, PM-013", lat: 25.0764874, lng: 55.1406725, phone: "+971 4 430 8970", note: "شركة مختلفة في نفس المول: قارن السعر بين المكتبين قبل الصرف." },
    { day: "tue", name: "Al Ansari Exchange – The Beach JBR Branch", where: "The Beach, JBR (Kiosk TB-14)", lat: 25.075773, lng: 55.131419, phone: "+971 4 385 6226", note: "إن ذهبت إلى The Walk بعد القارب." },
    { day: "mon", name: "Al Ansari Exchange – Palm Jumeirah Mall Branch", where: "Nakheel Mall, Lower Ground", lat: 25.1140258, lng: 55.1387339, note: "مساء الاثنين قبل The View." },
    { day: "sun", name: "Travelex – DXB Terminal 1 / 3 Arrivals", where: "Dubai International Airport", lat: 25.2497144, lng: 55.3512297, note: "مفتوح 24 ساعة لكن أسعار المطار أسوأ. لا تصرف هنا إلا عند الضرورة: تاكسي RTA يقبل البطاقة.", airport: true }
  ],
  tips: [
    { h: "الأرخص غالباً: البطاقة الدولية بعملة AED", t: "فعّل المخصص السياحي من تطبيق بنكك (100,000 MAD سنوياً حسب تعليمات الصرف 2026). عند الدفع اختر AED دائماً وارفض التحويل إلى MAD عند الجهاز (DCC). سعر بنكك على البطاقة لم أستطع التحقق منه: اسأله قبل السفر.", tag: "ver" },
    { h: "للنقد: اشترِ AED أو USD في المغرب، وليس EUR", t: "بأسعار اليوم، الحصول على 1 AED يكلّف تقريباً 2.89 MAD (AED من المغرب) أو 2.91 MAD (USD ثم Al Ansari) مقابل 2.96 MAD (EUR ثم Al Fardan). الدولار مربوط بـ AED، لذلك يضيع فيه أقل.", tag: "ver" },
    { h: "Al Ansari يشتري MAD نقداً", t: "Al Ansari يشتري MAD نقداً بسعر 0.345 AED. لكن إخراج الأوراق النقدية المغربية من المغرب له سقف قانوني: تحقق منه قبل حمل مبلغ كبير.", tag: "ver" },
    { h: "لا تصرف أكثر من حاجتك", t: "بيع AED المتبقية في المغرب يتم بسعر شراء 2.489 MAD فقط، أي خسارة حوالي 14% مقارنة بسعر الشراء.", tag: "off" },
    { h: "كم نقداً؟", t: "حوالي 300 AED للعبرة والأسواق والمقاهي الصغيرة والإكراميات. الباقي بالبطاقة.", tag: "est" }
  ]
};
