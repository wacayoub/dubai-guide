/* Trip content: places (with GPS), days and stops. Prices in AED. */
window.TRIP = {
  rate: 2.72,              // 1 AED ≈ 2.72 MAD (17 Nov 2026)
  allowanceUsd: 65,        // pocket money per day
  allowanceMad: 649,       // = 65 USD × 3.6725 × 2.72
  allowanceDays: 8,        // pocket money for 12–19 Dec
  start: "2026-12-13T02:00:00+04:00",
  end: "2026-12-19T07:00:00+04:00",
  hotel: {
    name: "Arjaan by Rotana – Dubai Media City",
    addrAr: "شارع الملك سلمان بن عبدالعزيز آل سعود، مدينة دبي للإعلام، بجانب محطة ترام ميديا سيتي",
    addrEn: "Arjaan by Rotana, King Salman Bin Abdulaziz Al Saud St, Dubai Media City (next to Media City Tram Station)",
    email: "Arjaan.dmc@rotana.com"
  }
};

window.PLACES = {
  hotel:      { ar: "فندق أرجان روتانا", en: "Arjaan by Rotana – Dubai Media City", lat: 25.0959964, lng: 55.1535793, img: "mediacity",
                about: "فندقك لسبع ليالٍ. الفطور مشمول (06:30–10:30 حسب منصات الحجز). تسجيل الدخول 14:00 والخروج 12:00.", link: "https://www.rotana.com/arjaanbyrotanadubaimediacity" },
  office:     { ar: "مكتب سامسونج — Butterfly Building", en: "Samsung — Butterfly Building, Al Burooj St", lat: 25.0945732, lng: 55.1548621, img: "mediacity",
                about: "مقر Samsung في مدينة دبي للإعلام. 400 متر و5 دقائق مشياً من الفندق." },
  tramMC:     { ar: "محطة ترام ميديا سيتي", en: "Media City Tram Station", lat: 25.0944919, lng: 55.1519598, img: "tram",
                about: "7 دقائق مشياً من الفندق. منها إلى النخلة وJBR والمارينا ومحطات المترو." },
  dxb:        { ar: "مطار دبي الدولي DXB", en: "Dubai International Airport", lat: 25.25281, lng: 55.3561305, img: "airport",
                about: "36 كم عن الفندق تقريباً، 30–35 دقيقة ليلاً بالتاكسي. تحقق من رقم المبنى حسب شركة الطيران." },
  gateway:    { ar: "محطة مونوريل Palm Gateway", en: "Palm Gateway Monorail", lat: 25.1005168, lng: 55.155082, img: "monorail",
                about: "بداية مونوريل النخلة، موصولة بمحطة ترام Palm Jumeirah.", price: "20 ذهاب / 30 ذهاب وإياب", link: "https://www.palmmonorail.com/ticket-prices" },
  atlantis:   { ar: "أتلانتس النخلة", en: "Atlantis The Palm", lat: 25.1304, lng: 55.1171, img: "atlantis",
                about: "الفندق الأيقوني في طرف النخلة. الواجهة البحرية والصور مجانية. بداخله Lost World Aquarium (تذكرة منفصلة، تختلف عن حوض دبي مول).", hours: "Lost World: حوالي 10/11:00–20/21:00", price: "Lost World ≈195 (يحتاج تحقق)", link: "https://www.atlantis.com/dubai" },
  view:       { ar: "ذا فيو آت ذا بالم", en: "The View at The Palm", lat: 25.1136296, lng: 55.1378115, img: "view",
                about: "منصة مشاهدة في الطابق 52 من The Palm Tower فوق Nakheel Mall. إطلالة 360° على النخلة والمارينا.", hours: "حوالي 09:00–20:30، آخر دخول ~19:30", price: "≈105 خارج الذروة / ≈160 ذروة (يحتاج تحقق)", link: "https://www.theviewpalm.ae" },
  nakheel:    { ar: "نخيل مول", en: "Nakheel Mall", lat: 25.1136296, lng: 55.1378115, img: "palm",
                about: "مول على جذع النخلة، فيه مطاعم وساحة طعام. محطة مونوريل خاصة به." },
  marinamall: { ar: "دبي مارينا مول وممشى المارينا", en: "Dubai Marina Mall & Marina Walk", lat: 25.07643, lng: 55.140504, img: "marina",
                about: "ممشى على قناة المارينا بين ناطحات السحاب. أجمل وقت عند الغروب (~17:30). محطة ترام Dubai Marina Mall." },
  sobha:      { ar: "محطة مترو صبحا ريالتي", en: "Sobha Realty Metro (ex Dubai Marina)", lat: 25.079932, lng: 55.1474849, img: "metro",
                about: "محطة الخط الأحمر الموصولة بترام Dubai Marina. اشترِ هنا بطاقة Nol Gold من مكتب التذاكر." },
  jbr:        { ar: "ذا ووك وشاطئ JBR", en: "The Walk & JBR Beach", lat: 25.0766345, lng: 55.1326685, img: "jbr",
                about: "شارع مشاة على البحر بمطاعم ومقاهٍ، وشاطئ عام. محطات ترام JBR 1 وJBR 2.", tram: "JBR 1: 25.0797, 55.1381" },
  bluewaters: { ar: "جزيرة بلوواترز", en: "Bluewaters Island", lat: 25.0806, lng: 55.1196, img: "bluewaters",
                about: "جزيرة مقابل JBR، يُعبر إليها بجسر مشاة (10–15 د). مطاعم وإطلالة على المارينا." },
  aindubai:   { ar: "عين دبي", en: "Ain Dubai", lat: 25.0797, lng: 55.1236, img: "aindubai",
                about: "أكبر عجلة مراقبة في العالم. مغلقة مؤقتاً منذ مارس 2026 حسب التقارير، بلا موعد معلن لإعادة الفتح: تحقق في الموقع الرسمي قبل الذهاب. تُرى من الخارج من Bluewaters وJBR.", hours: "مغلقة مؤقتاً (تحقق)", price: "—", link: "https://www.aindubai.com" },
  bkmetro:    { ar: "محطة برج خليفة / دبي مول", en: "Burj Khalifa/Dubai Mall Metro", lat: 25.2013981, lng: 55.2694649, img: "metro",
                about: "ممر مكيف طويل (10–15 د) إلى دبي مول." },
  mall:       { ar: "دبي مول وحوض الأحياء المائية", en: "The Dubai Mall & Dubai Aquarium", lat: 25.1975, lng: 55.2790, img: "aquarium",
                about: "أكبر مول في دبي. الحوض الكبير يُرى مجاناً من المول. Dubai Aquarium & Underwater Zoo تذكرة منفصلة.", hours: "الحوض: 10:00–21:00، آخر دخول 20:15", price: "الحوض 169 أونلاين (رسمي)", link: "https://www.thedubaiaquarium.com/tickets/book-tickets/" },
  fountain:   { ar: "نافورة دبي", en: "The Dubai Fountain", lat: 25.1956, lng: 55.2753, img: "fountain",
                about: "عرض مائي وموسيقي مجاني كل 30 دقيقة من 18:00 إلى 23:00. أفضل مكان: Burj Park أو جسر سوق البحار.", hours: "18:00–23:00 كل 30 د", price: "مجاناً" },
  burj:       { ar: "برج خليفة — At The Top", en: "Burj Khalifa — At The Top 124/125", lat: 25.1972, lng: 55.2744, img: "burj",
                about: "أعلى برج في العالم (828 م). الطابقان 124 و125. احجز وقتاً محدداً مسبقاً؛ الوقت خارج الذروة أرخص.", hours: "حتى 23:00–00:00، آخر دخول 22:15–23:00", price: "≈173 خارج الذروة / ≈250 ذروة (يحتاج تحقق)", link: "https://www.burjkhalifa.ae" },
  soukbahar:  { ar: "سوق البحار", en: "Souk Al Bahar", lat: 25.1947552, lng: 55.276637, img: "fountain",
                about: "سوق بطابع عربي بجانب النافورة، مطاعم بإطلالة على البرج." },
  kite:       { ar: "كايت بيتش", en: "Kite Beach", lat: 25.1647598, lng: 55.2076246, img: "kite",
                about: "شاطئ عام بممشى ومطاعم وأكشاك. إطلالة على برج العرب مضاءً ليلاً." },
  burjalarab: { ar: "برج العرب", en: "Burj Al Arab", lat: 25.1412, lng: 55.1853, img: "burjalarab",
                about: "فندق الشراع الشهير. يُشاهد من الخارج من كايت بيتش ومن ممرات مدينة جميرا." },
  madinat:    { ar: "سوق مدينة جميرا", en: "Souk Madinat Jumeirah", lat: 25.1331644, lng: 55.1862234, img: "madinat",
                about: "سوق تقليدي الطراز بين قنوات مائية، مع إطلالات على برج العرب. المطاعم هنا أغلى من المتوسط." },
  ghubaiba:   { ar: "محطة مترو الغبيبة", en: "Al Ghubaiba Metro (Green Line)", lat: 25.2648998, lng: 55.2890618, img: "metro",
                about: "على الخط الأخضر، قرب سوق بر دبي والفهيدي." },
  fahidi:     { ar: "حي الفهيدي التاريخي", en: "Al Fahidi Historical Neighbourhood", lat: 25.2637, lng: 55.2995, img: "fahidi",
                about: "أزقة دبي القديمة وأبراج الرياح (البستكية). المشي مجاني؛ المتاحف تغلق مساءً غالباً." },
  abraBD:     { ar: "محطة عبرة بر دبي", en: "Bur Dubai Abra Station", lat: 25.264448, lng: 55.292782, img: "abra",
                about: "عبرة خشبية تقليدية إلى ديرة بـ 1 AED (RTA).", price: "1 AED" },
  naif:       { ar: "سوق نايف", en: "Naif Souq", lat: 25.2715326, lng: 55.3051052,
                about: "سوق شعبي مغطى في ديرة، أعيد بناؤه بعد حريق 2008: عبايات، أقمشة، عطور وعود، ملابس وأحذية وألعاب بأسعار رخيصة. الفصال ضروري: ابدأ بنصف السعر تقريباً.", hours: "السبت–الخميس 08:30–23:30 · الجمعة 16:00–23:00 (حسب الأدلة)", price: "دخول مجاني" },
  abraDeira:  { ar: "محطة عبرة سوق ديرة القديم", en: "Deira Old Souq Abra Station", lat: 25.2669286, lng: 55.2974225, img: "creek",
                about: "الضفة الأخرى من الخور، مدخل سوق التوابل." },
  spicesouk:  { ar: "سوق التوابل", en: "Spice Souk", lat: 25.2684, lng: 55.2967, img: "spicesouk",
                about: "زعفران وبهارات وبخور. فاوض على السعر وقارن بين محلين أو ثلاثة." },
  goldsouk:   { ar: "سوق الذهب", en: "Gold Souk", lat: 25.2700, lng: 55.2975, img: "goldsouk",
                about: "مئات محلات الذهب. أوقات المحلات تختلف ومعظمها مفتوح مساءً." },
  alseef:     { ar: "السيف", en: "Al Seef", lat: 25.2612446, lng: 55.3056745, img: "creek",
                about: "واجهة تراثية على الخور، مطاعم ومقاهٍ ومشي ليلي." },
  maxmetro:   { ar: "محطة مترو ماكس", en: "Max Metro (ex Al Jafiliya)", lat: 25.2337019, lng: 55.2921676, img: "metro",
                about: "أقرب محطة لإطار دبي: 10–15 د مشياً أو حافلة F09 إلى البوابة 4." },
  frame:      { ar: "إطار دبي", en: "Dubai Frame", lat: 25.2354522, lng: 55.3003409, img: "frame",
                about: "إطار عملاق بارتفاع 150 م في حديقة زعبيل، بجسر زجاجي وإطلالة على دبي القديمة والجديدة.", hours: "08:00/09:00–21:00", price: "≈50 (يحتاج تحقق)", link: "https://www.dubaiframe.ae" },
  gv:         { ar: "القرية العالمية", en: "Global Village", lat: 25.0717297, lng: 55.3084159, img: "globalvillage",
                about: "أجنحة عشرات الدول، أطعمة الشوارع، عروض وهدايا. يوم الجمعة مفتوحة حتى 01:00.", hours: "الأحد–الأربعاء 16:00–00:00، الخميس–السبت حتى 01:00", price: "25 / 30 نهاية الأسبوع", link: "https://www.globalvillage.ae" },
  desert:     { ar: "سفاري صحراوي", en: "Evening Desert Safari", lat: 24.95, lng: 55.60, img: "desert",
                about: "تطعيس في الكثبان، غروب، عشاء شواء وعروض. لا مكان له في برنامجك الحالي: الأحد صار يوم التسوق.", price: "210–250 مشترك (تقدير)" },
  miracle:    { ar: "حديقة دبي المعجزة", en: "Dubai Miracle Garden", lat: 25.0601, lng: 55.2441, img: "miracle",
                about: "ملايين الزهور في تشكيلات ضخمة. الموسم 15 من أكتوبر 2026 إلى مايو 2027.", hours: "09:00–21:00 أيام الأسبوع", price: "100 (+ضريبة)", link: "https://www.dubaimiraclegarden.com" },
  falafel:    { ar: "Operation: Falafel", en: "Operation: Falafel — CNBC Building C7", lat: 25.0953739, lng: 55.1570831, img: null, about: "6 د / 400 م من المكتب. راب فلافل حوالي 28 AED." },
  taqado:     { ar: "Taqado Mexican Kitchen", en: "Taqado — DMC Building 7", lat: 25.0957437, lng: 55.1576575, img: null, about: "8 د / 550 م. Burrito Bowl حوالي 45 AED." },
  kaak:       { ar: "Kaak Al Manara", en: "Kaak Al Manara — Mastercard HQ, Al Falak St", lat: 25.0947161, lng: 55.1573546, img: null, about: "6 د / 400 م. كعك ومناقيش لبنانية." },
  joga:       { ar: "Joga", en: "Joga — DMC Building 7", lat: 25.0951511, lng: 55.1562141, img: null, about: "7 د / 500 م. سلطات وراب وبول صحي." },
  circle:     { ar: "Circle Cafe", en: "Circle Cafe — Al Falak St", lat: 25.0928343, lng: 55.1517021, img: null, about: "6 د / 450 م خلف مبنى CNN. Sandwich & Side حوالي 37." },
  outlet:     { ar: "دبي أوتلت مول", en: "Dubai Outlet Mall", lat: 25.0727502, lng: 55.4001843, img: null,
                about: "أكبر مول للمنافذ (Outlet) في دبي: ماركات الموسم الماضي بتخفيضات دائمة. على طريق العين، 35–40 دقيقة بالتاكسي من الفندق.", hours: "10:00–22:00 (الجمعة–السبت حتى 00:00)" },
  dragon:     { ar: "دراجون مارت", en: "Dragon Mart", lat: 25.1744, lng: 55.4165, img: "dragon",
                about: "سوق ضخم للبضائع الصينية بالجملة والتجزئة: حقائب، إكسسوارات، أغراض منزلية بأسعار منخفضة. الجودة متفاوتة.", hours: "حوالي 10:00–22:00" },
  moe:        { ar: "مول الإمارات", en: "Mall of the Emirates", lat: 25.118107, lng: 55.200608, img: "moe",
                about: "الأقرب لفندقك (15 د بالتاكسي أو مترو Mall of the Emirates). Carrefour، سلاسل ملابس بأسعار متوسطة، Ski Dubai." }
};

/* Shopping: plans + budget items (AED per unit; tiers = economy / mid / brand on sale). Estimates. */
window.SHOP = {
  plans: [
    { k: "ps5", ar: "🎮 PS5 لـ FIFA (الأولوية)", where: "Sharaf DG · Mall of the Emirates أو Dubai Marina Mall · قارن Amazon.ae وNoon", when: "الأحد 13 (أو مساء الأربعاء 16)", img: "moe", color: "#1d3f8f",
      what: "PS5 Slim مع قارئ الأقراص، ويفضَّل Bundle مع FC 26 (~2 400–2 500 AED ≈ 6 000–6 250 DH، مقابل ~7 600–8 500 DH في المغرب). + يد DualSense ثانية (~250–300 AED). لا داعي لـ Pro ولا لـ Switch. الطريق: مترو الخط الأحمر من Dubai Internet City باتجاه Centrepoint إلى محطة Mall of the Emirates (بضع محطات، ~10 د)، والمحطة موصولة بالمول بممر مكيّف. البديل: ترام إلى Dubai Marina Mall.",
      tips: ["اطلب Tax Free عند الدفع، واسترجع 5% في المطار يوم 19 قبل الجوازات (كن هناك ~04:30)", "جهاز واحد فقط واحتفظ بالفاتورة للجمارك المغربية، وصرّح بصدق أنه للاستعمال الشخصي", "ضع الجهاز في الحقيبة اليدوية (~5–6 كغ)", "الفيشة بريطانية: غيّر الكابل في المغرب أو خذ محولاً", "PS Plus Essential ضروري للعب أونلاين، يمكن شراؤه لاحقاً", "الأسعار تقديرية: تحقق يوم الشراء"] },
    { k: "outlet", ar: "ماركات بأسعار المصنع", where: "Dubai Outlet Mall", when: "الأحد صباحاً", img: null, color: "#0e7a78",
      what: "أحذية رياضية وملابس رياضية (Nike، Adidas)، جينز وبولو وقمصان (Tommy Hilfiger، Calvin Klein). ماركات الموسم الماضي بتخفيضات 25–60% حسب الأدلة.",
      tips: ["قارن السعر الأصلي على البطاقة بالسعر بعد التخفيض", "اسأل عن تخفيض إضافي عند الصندوق", "جرّب المقاسات: المقاسات الأمريكية أكبر أحياناً"] },
    { k: "dragon", ar: "الأرخص: حقيبة وأغراض", where: "Dragon Mart", when: "الأحد بعد الظهر", img: "dragon", color: "#a27a12",
      what: "حقيبة سفر كبيرة (من ~100 AED)، إكسسوارات، ساعات عادية، أغراض صغيرة وهدايا بالجملة.",
      tips: ["افحص العجلات والسحّاب والمقبض قبل الدفع", "فاوض: ابدأ بنصف السعر في المحلات الصغيرة", "لا تشترِ ماركات مقلدة"] },
    { k: "moe", ar: "مولات وعروض مهرجان التسوق", where: "Mall of the Emirates · Ibn Battuta · Dubai Marina Mall", when: "أي مساء (اختياري)", img: "moe", color: "#2f6fb0",
      what: "قمصان وسراويل عمل من سلاسل بأسعار متوسطة، عروض مهرجان دبي للتسوق (4 ديسمبر – 17 يناير). Carrefour للتمر والعطور الرخيصة.",
      tips: ["التخفيضات الكبرى للمهرجان تبدأ عادة لاحقاً في ديسمبر؛ العروض خلال رحلتك تختلف حسب المحل", "Dubai Marina Mall على خط الترام: الأسهل بعد العمل"] },
    { k: "souk", ar: "الهدايا: عطور، عود، تمر، زعفران", where: "سوق التوابل · سوق نايف · سوق العطور في ديرة · القرية العالمية", when: "الخميس والجمعة مساءً", img: "spicesouk", color: "#b0472f",
      what: "زعفران وبهارات وبخور من سوق التوابل، عود وعطور عربية، تمر من Carrefour أو الأسواق، تذكارات من القرية العالمية.",
      tips: ["قارن بين 2–3 محلات قبل الشراء", "زعفران رخيص جداً قد يكون مغشوشاً", "اطلب تغليفاً محكماً للعطور في الحقيبة"] }
  ],
  // [name, qty, economy, mid, brand-on-sale] AED per unit
  items: [
    ["PS5 Slim (قارئ أقراص) + FC 26", 1, 2400, 2450, 2500],
    ["يد DualSense إضافية", 1, 250, 280, 300],
    ["حقيبة سفر كبيرة", 1, 100, 180, 350],
    ["قميص عمل", 2, 40, 80, 120],
    ["سروال عمل", 2, 60, 100, 150],
    ["تيشيرت / بولو", 3, 25, 60, 100],
    ["جينز", 1, 60, 120, 200],
    ["حذاء رياضي", 1, 120, 200, 300],
    ["جاكيت / هودي", 1, 70, 120, 200],
    ["ساعة", 1, 80, 200, 400],
    ["عطر / عود", 2, 40, 120, 250],
    ["تمر (1 كغ)", 2, 15, 30, 60],
    ["زعفران", 1, 20, 40, 80],
    ["هدايا وتذكارات", 1, 50, 100, 200]
  ],
  tiers: ["اقتصادي", "متوسط", "ماركة بتخفيض"],
  tierWhere: ["Dragon Mart، Carrefour، الأسواق", "سلاسل المولات مع العروض", "Dubai Outlet Mall"],
  vat: "استرجاع ضريبة القيمة المضافة للسياح: 5% على المشتريات من المحلات المسجلة في نظام Planet، بحد أدنى 250 AED للفاتورة قبل الضريبة. سجّل في تطبيق Planet، احتفظ بالفواتير، وامسح الرمز في نقاط الاسترداد بمطار دبي قبل السفر. لم أجد رسوم الخدمة الحالية.",
  weight: "تحقق من وزن الأمتعة المسموح في تذكرتك قبل الشراء: الوزن الزائد في المطار قد يكلّف أكثر مما وفّرته."
};

/* tag: off = رسمي، ver = يحتاج تحقق، est = تقدير، opt = اختياري (خطة B)، co = على الشركة */
window.DAYS = [
  { id: "sun", date: "2026-12-13", label: "الأحد", dm: "13 ديسمبر", title: "يوم التسوق", sub: "Dubai Outlet Mall · Dragon Mart · Marina", hero: "shopping", cost: 460, shop: true,
    intro: "يوم كامل بلا عمل للتسوق: ماركات بأسعار المصنع في Dubai Outlet Mall، ثم حقيبة وأغراض رخيصة في Dragon Mart، ثم المساء في المارينا. ميزانية المشتريات منفصلة: افتح «خطة التسوق».",
    stops: [
      { t: "02:00", p: "dxb", title: "الهبوط في مطار دبي", desc: "الجوازات والأمتعة 45–75 دقيقة.", move: "—", dur: "1–1.5 س" },
      { t: "03:15", p: "hotel", title: "تاكسي إلى الفندق وتسجيل الدخول", desc: "موقف تاكسي RTA الرسمي. لا مترو قبل 08:00 يوم الأحد. ليلة 12 ديسمبر مدفوعة، فالغرفة جاهزة إذا أبلغت الفندق.", move: "تاكسي 30–35 د", dur: "35 د", cost: 120, tag: "est" },
      { t: "10:00", p: "hotel", title: "فطور الفندق", desc: "نَم حتى 09:30 تقريباً: الفطور حتى 10:30. خذ حقيبة ظهر فارغة للمشتريات.", move: "—", dur: "40 د", cost: 0 },
      { t: "10:45", p: "outlet", title: "تاكسي إلى Dubai Outlet Mall", desc: "يفتح 10:00. لا مترو قريب: بالمترو + الحافلة 66 يستغرق 1.5–2 ساعة، فالتاكسي أوفر للوقت.", move: "تاكسي 35–40 د", dur: "40 د", cost: 85, tag: "est" },
      { t: "11:25", p: "outlet", title: "ماركات بأسعار المصنع", desc: "رياضة وأحذية (Nike وAdidas)، جينز وبولو (Tommy Hilfiger وCalvin Klein) بتخفيضات 25–60% حسب الأدلة. ابدأ بالأحذية الرياضية والملابس الأساسية.", move: "مشي", dur: "2 س 20 د", cost: 0 },
      { t: "13:45", p: "outlet", title: "غداء في ساحة الطعام", desc: "استراحة وسط التسوق.", move: "—", dur: "45 د", cost: 45, tag: "est" },
      { t: "14:35", p: "dragon", title: "تاكسي إلى Dragon Mart", desc: "أرخص مكان للحقائب (من ~100 AED) والإكسسوارات. الجودة متفاوتة: افحص العجلات والسحّاب.", move: "تاكسي 20–25 د", dur: "25 د", cost: 40, tag: "est" },
      { t: "15:00", p: "dragon", title: "الحقيبة والأغراض الرخيصة", desc: "المبنى طوله أكثر من كيلومتر: ركّز على قسم الحقائب. اشترِ الحقيبة هنا وضع فيها مشتريات الصباح. فاوض على السعر.", move: "مشي", dur: "1 س 45 د", cost: 0 },
      { t: "16:50", p: "hotel", title: "تاكسي إلى الفندق", desc: "زحمة آخر النهار. ضع المشتريات في الغرفة وارتح ساعة.", move: "تاكسي 45–55 د", dur: "1 س 55 د", cost: 90, tag: "est" },
      { t: "18:45", p: "sobha", title: "شراء بطاقة Nol Gold", desc: "ترام إلى محطة Dubai Marina، ومنها مكتب تذاكر مترو Sobha Realty. البطاقة ~25 AED، والشحن 100.", move: "ترام Gold 15 د", dur: "30 د", cost: 25, tag: "co" },
      { t: "19:15", p: "marinamall", title: "Marina Walk وMarina Mall وعشاء", desc: "ممشى المارينا ليلاً على مهلك، صور اليخوت والأبراج، ثم عشاء: ساحة طعام Marina Mall (25–40) أو Zaroob أو Pickl. انظر «أين آكل؟».", move: "مشي", dur: "2 س 30 د", cost: 80, tag: "est" },
      { t: "21:45", p: "hotel", title: "العودة ونوم مبكر", desc: "ترام Dubai Marina Mall ← Media City.", move: "ترام Gold", dur: "25 د", cost: 6, tag: "co" },
      { t: "10:45", p: "moe", title: "بديل أقرب: Mall of the Emirates", desc: "بدل Outlet Mall إذا أردت يوماً أقل تنقلاً: 15 د بالتاكسي، Carrefour وسلاسل بأسعار متوسطة وعروض مهرجان التسوق.", move: "تاكسي 15 د", dur: "4 س", cost: 50, tag: "opt" }
    ]},
  { id: "mon", date: "2026-12-14", label: "الاثنين", dm: "14 ديسمبر", title: "JBR وبلوواترز", sub: "The Walk · Bluewaters · Marina", hero: "jbr", cost: 120,
    intro: "أول يوم عمل. المساء على البحر: ممشى JBR، ثم الجسر إلى Bluewaters تحت عين دبي (مغلقة مؤقتاً حسب التقارير، لكنها تُرى من الخارج).",
    stops: [
      { t: "06:45", p: "hotel", title: "فطور", desc: "", move: "—", dur: "40 د", cost: 0 },
      { t: "07:40", p: "office", title: "مشي إلى العمل", desc: "عبر Al Burooj St. العمل 08:00–18:00.", move: "مشي 400 م", dur: "5 د", cost: 0 },
      { t: "12:30", p: "falafel", title: "غداء: Operation: Falafel", desc: "راب فلافل. CNBC Building C7.", move: "مشي 6 د", dur: "45 د", cost: 35, tag: "est" },
      { t: "18:05", p: "jbr", title: "ترام إلى JBR 1", desc: "مشي 7 د إلى محطة Media City + انتظار الترام.", move: "ترام Gold", dur: "30 د", cost: 6, tag: "co" },
      { t: "18:35", p: "jbr", title: "The Walk وشاطئ JBR", desc: "ممشى المطاعم والشاطئ ليلاً، وقت للصور على الرمل.", move: "مشي", dur: "1 س", cost: 0 },
      { t: "19:35", p: "bluewaters", title: "الجسر إلى Bluewaters", desc: "الجسر 10–15 د مشياً، ثم الجزيرة وإطلالة المارينا وعين دبي من الأسفل.", move: "مشي 10–15 د", dur: "1 س", cost: 0 },
      { t: "20:00", p: "aindubai", title: "ركوب عين دبي (إن أُعيد فتحها)", desc: "خطة B. مغلقة مؤقتاً منذ مارس 2026 حسب التقارير: تحقق في aindubai.com قبل الذهاب.", move: "—", dur: "45 د", cost: 145, tag: "opt" },
      { t: "20:35", p: "jbr", title: "عشاء في JBR أو Bluewaters", desc: "Bluewaters غالية: الأوفر Operation: Falafel على The Walk (30–45). انظر «أين آكل؟».", move: "—", dur: "1 س", cost: 85, tag: "est" },
      { t: "21:40", p: "hotel", title: "العودة للفندق", desc: "مشي إلى ترام JBR 2 ← Media City.", move: "ترام Gold", dur: "40 د", cost: 6, tag: "co" }
    ]},
  { id: "tue", date: "2026-12-15", label: "الثلاثاء", dm: "15 ديسمبر", title: "برج خليفة ووسط المدينة", sub: "Dubai Mall · Fountain · At The Top", hero: "burj", cost: 308,
    intro: "أهم ليلة في الرحلة: حوض دبي مول، عرض النافورة، ثم قمة برج خليفة ليلاً في وقت خارج الذروة.",
    stops: [
      { t: "12:30", p: "taqado", title: "غداء: Taqado", desc: "Burrito Bowl.", move: "مشي 8 د", dur: "45 د", cost: 50, tag: "est" },
      { t: "18:05", p: "bkmetro", title: "ترام + مترو إلى برج خليفة", desc: "ترام إلى Dubai Marina، ثم الخط الأحمر من Sobha Realty باتجاه Centrepoint. عربة Gold في مقدمة القطار.", move: "ترام + مترو Gold", dur: "1 س", cost: 15, tag: "co" },
      { t: "19:05", p: "mall", title: "حوض دبي مول", desc: "من المترو ممر مكيّف طويل إلى المول (10–15 د مشياً). الحوض الكبير مجاناً من المول، وقت للصور.", move: "مشي", dur: "40 د", cost: 0 },
      { t: "19:20", p: "mall", last: "20:15", title: "Dubai Aquarium & Underwater Zoo", desc: "خطة B: النفق وحديقة الحيوانات المائية. إن أخذتها فشاهد النافورة 21:30 بدل 20:00.", move: "—", dur: "1 س", cost: 169, tag: "opt" },
      { t: "19:45", p: "fountain", title: "عرض النافورة", desc: "خذ مكاناً قبل العرض بـ 10 د (Burj Park أو جسر سوق البحار). عرض 20:00 ثم صور البرج.", move: "مشي", dur: "35 د", cost: 0 },
      { t: "20:30", p: "burj", fix: 1, title: "At The Top 124/125", desc: "احجز وقت 20:30 (كن عند المدخل في الطابق LG قبل 15 د). الطابور والمصعد والصور تأخذ ساعة وربع.", move: "مدخل من دبي مول", dur: "1 س 15 د", cost: 173, tag: "ver" },
      { t: "21:45", p: "soukbahar", title: "عشاء وعرض 22:00", desc: "الأوفر والأسرع: ساحة طعام دبي مول (25–40). عرض النافورة 22:00 من الخارج.", move: "مشي", dur: "1 س", cost: 85, tag: "est" },
      { t: "22:45", p: "hotel", title: "العودة للفندق", desc: "مترو أحمر ← Sobha Realty ← ترام. آخر مترو حوالي منتصف الليل: لا تتأخر بعد 23:00.", move: "مترو + ترام Gold", dur: "60 د", cost: 15, tag: "co" }
    ]},
  { id: "wed", date: "2026-12-16", label: "الأربعاء", dm: "16 ديسمبر", title: "النخلة وبرج العرب", sub: "The View · Atlantis · Souk Madinat", hero: "view", cost: 335,
    intro: "النخلة انتقلت إلى هنا لأن الأحد صار للتسوق. اخرج من العمل في 18:00 تماماً: آخر دخول إلى The View حوالي 19:30. ثم أتلانتس ليلاً، وعشاء في سوق مدينة جميرا أمام برج العرب.",
    stops: [
      { t: "12:30", p: "kaak", title: "غداء: Kaak Al Manara", desc: "الكعك اللبناني.", move: "مشي 6 د", dur: "45 د", cost: 40, tag: "est" },
      { t: "18:05", p: "gateway", title: "إلى Palm Gateway", desc: "حوالي 1 كم: مشياً 12–15 د، أو ترام محطة واحدة (Media City ← Palm Jumeirah) ثم الممر إلى المونوريل.", move: "ترام Gold", dur: "25 د", cost: 6, tag: "co" },
      { t: "18:30", p: "nakheel", title: "مونوريل إلى Nakheel Mall", desc: "اسأل في الشباك عن تذكرة تشمل النزول في Nakheel Mall ثم الإكمال إلى Atlantis.", move: "مونوريل", dur: "20 د", cost: 20, tag: "est" },
      { t: "19:00", p: "view", fix: 1, last: "19:30", title: "The View at The Palm", desc: "احجز وقت 19:00 مسبقاً. إطلالة النخلة مضاءة ليلاً، خذ وقتك للصور.", move: "مدخل من المول", dur: "1 س", cost: 105, tag: "ver" },
      { t: "20:05", p: "atlantis", title: "أتلانتس ليلاً", desc: "مونوريل Nakheel Mall ← Atlantis، ثم الواجهة المضاءة والصور.", move: "مونوريل 5 د", dur: "50 د", cost: 20, tag: "est" },
      { t: "21:00", p: "madinat", title: "سوق مدينة جميرا وعشاء", desc: "تاكسي، ثم السوق والقنوات وإطلالة برج العرب. المطاعم هنا أغلى قليلاً.", move: "تاكسي 15–20 د", dur: "1 س 30 د", cost: 115, tag: "est" },
      { t: "22:35", p: "hotel", title: "العودة للفندق", desc: "", move: "تاكسي 15–20 د", dur: "20 د", cost: 35, tag: "est" },
      { t: "21:00", p: "kite", title: "بديل: Kite Beach", desc: "بدل سوق مدينة جميرا: شاطئ ومطاعم أرخص وإطلالة برج العرب.", move: "تاكسي 20 د", dur: "1 س", cost: 75, tag: "opt" },
      { t: "18:20", p: "miracle", title: "بديل: Dubai Miracle Garden", desc: "بدل جميرا. تاكسي ذهاب وإياب حوالي 70.", move: "تاكسي", dur: "2.5 س", cost: 170, tag: "opt" }
    ]},
  { id: "thu", date: "2026-12-17", label: "الخميس", dm: "17 ديسمبر", title: "دبي القديمة", sub: "Al Fahidi · Abra · Souks · Al Seef", hero: "fahidi", cost: 127,
    intro: "الوجه التاريخي للمدينة: أزقة الفهيدي، عبور الخور بالعبرة بـ 1 AED، أسواق التوابل والذهب، ثم عشاء في السيف.",
    stops: [
      { t: "12:30", p: "joga", title: "غداء: Joga", desc: "Balanced Bowl أو راب.", move: "مشي 7 د", dur: "45 د", cost: 45, tag: "est" },
      { t: "18:05", p: "ghubaiba", title: "ترام + مترو إلى الغبيبة", desc: "ترام ← Sobha Realty ← الأحمر إلى BurJuman ← الأخضر إلى Al Ghubaiba.", move: "ترام + مترو Gold", dur: "65 د", cost: 15, tag: "co" },
      { t: "19:10", p: "fahidi", title: "حي الفهيدي وسوق بر دبي", desc: "أزقة البستكية وأبراج الرياح، على مهلك مع الصور.", move: "مشي", dur: "1 س 10 د", cost: 0 },
      { t: "20:20", p: "abraBD", title: "العبرة إلى ديرة", desc: "قارب خشبي تقليدي. انتظار بضع دقائق حتى يمتلئ.", move: "عبرة", dur: "15 د", cost: 1, tag: "off" },
      { t: "20:35", p: "spicesouk", title: "سوق التوابل", desc: "زعفران وبهارات. فاوض.", move: "مشي", dur: "35 د", cost: 0 },
      { t: "21:10", p: "goldsouk", title: "سوق الذهب", desc: "", move: "مشي", dur: "25 د", cost: 0 },
      { t: "21:10", p: "naif", title: "بديل: سوق نايف", desc: "بدل سوق الذهب إن أردت التسوق الرخيص: عبايات، عطور، ملابس وهدايا. 10 د مشياً من سوق التوابل. فاوض دائماً. العودة إلى محطة العبرة حوالي 12 د مشياً.", move: "مشي 10 د", dur: "35 د", cost: 0, tag: "opt" },
      { t: "21:40", p: "abraDeira", title: "العبرة عودة", desc: "", move: "عبرة", dur: "15 د", cost: 1, tag: "off" },
      { t: "21:55", p: "alseef", title: "عشاء في السيف", desc: "مشي على الخور 10–15 د. أو الأشهر والأرخص: Al Ustad Special Kabab (منذ 1978) قرب الفهيدي، 40–70. انظر «أين آكل؟».", move: "مشي", dur: "50 د", cost: 80, tag: "est" },
      { t: "22:45", p: "hotel", title: "العودة للفندق", desc: "الأخضر ← BurJuman ← الأحمر ← Sobha Realty ← ترام. آخر مترو حوالي منتصف الليل: إن تأخرت بعد 22:45 فتاكسي (~70 AED).", move: "مترو + ترام Gold", dur: "70 د", cost: 15, tag: "co" }
    ]},
  { id: "fri", date: "2026-12-18", label: "الجمعة", dm: "18 ديسمبر", title: "إطار دبي والقرية العالمية", sub: "Dubai Frame · Global Village · ليلة بيضاء", hero: "globalvillage", cost: 355,
    intro: "آخر يوم عمل، ثم ليلة بلا نوم: إطار دبي، القرية العالمية حتى منتصف الليل، الفندق، ثم المطار. جهّز حقيبتك صباحاً.",
    stops: [
      { t: "06:30", p: "hotel", title: "فطور وتجهيز الحقيبة", desc: "اترك الحقيبة في الغرفة؛ الحجز حتى ظهر 19 ديسمبر.", move: "—", dur: "—", cost: 0 },
      { t: "12:30", p: "circle", title: "غداء: Circle Cafe", desc: "Sandwich & Side أو طبق.", move: "مشي 6 د", dur: "45 د", cost: 55, tag: "est" },
      { t: "18:05", p: "maxmetro", title: "ترام + مترو إلى Max", desc: "ثم مشي 10–15 د (أو حافلة F09) إلى البوابة 4.", move: "ترام + مترو Gold", dur: "1 س 5 د", cost: 15, tag: "co" },
      { t: "19:10", p: "frame", last: "20:30", title: "إطار دبي", desc: "الجسر الزجاجي في الأعلى والصور. آخر دخول حوالي 20:30.", move: "—", dur: "1 س 10 د", cost: 50, tag: "ver" },
      { t: "20:25", p: "gv", title: "تاكسي إلى القرية العالمية", desc: "", move: "تاكسي 20–25 د", dur: "25 د", cost: 55, tag: "est" },
      { t: "20:55", p: "gv", title: "القرية العالمية", desc: "الأجنحة، عشاء من الأكشاك، هدايا. مفتوحة حتى 01:00.", move: "مشي", dur: "3 س 20 د", cost: 110, tag: "est" },
      { t: "00:15", p: "hotel", title: "تاكسي إلى الفندق", desc: "اخرج قبل الإغلاق: الطابور يطول بعد منتصف الليل.", move: "تاكسي 30–35 د", dur: "35 د", cost: 85, tag: "est" },
      { t: "00:55", p: "hotel", title: "حمّام وتسجيل الخروج", desc: "تسجيل الخروج حوالي 02:15.", move: "—", dur: "80 د", cost: 0 }
    ]},
  { id: "sat", date: "2026-12-19", label: "السبت", dm: "19 ديسمبر", title: "العودة", sub: "DXB · رحلة 07:00", hero: "airport", cost: 120,
    intro: "تاكسي ليلي بلا رسوم سالك (مجانية 1–6 صباحاً)، وصول 4 ساعات قبل الإقلاع.",
    stops: [
      { t: "02:30", p: "dxb", title: "تاكسي إلى المطار", desc: "لا مترو قبل 05:00 يوم السبت.", move: "تاكسي 25–30 د", dur: "30 د", cost: 95, tag: "est" },
      { t: "03:00", p: "dxb", title: "تسجيل الرحلة والأمن", desc: "تحقق من المبنى حسب شركة الطيران.", move: "—", dur: "90 د", cost: 25, tag: "est" },
      { t: "07:00", p: "dxb", title: "الإقلاع", desc: "نوم في الطائرة.", move: "—", dur: "—", cost: 0 }
    ]}
];

window.APPS = [
  { name: "S'hail", by: "RTA Dubai", why: "مخطط المترو والترام والباص، ويحجز تاكسي RTA أيضاً", must: true, q: "S'hail RTA Dubai", pkg: "com.rta.suhail" },
  { name: "Zed", by: "Al Ghurair", why: "تاكسي RTA (DTC وNational وKabi): أكثر من 80% من تاكسيات دبي، بالعدّاد + رسوم حجز", must: true, q: "Zed Dubai Taxi", pkg: "com.zed.customer" },
  { name: "Careem", by: "Careem", why: "Hala = تاكسي RTA بالعدّاد، وأيضاً سيارات بسعر ثابت", must: true, q: "Careem", pkg: "com.careem.acma" },
  { name: "Yango", by: "Yango", why: "سعر ثابت قبل الطلب، غالباً من الأرخص: قارن", must: false, q: "Yango", pkg: "com.yandex.yango" },
  { name: "Bolt", by: "Bolt", why: "سعر ثابت قبل الطلب، قارن مع Yango", must: false, q: "Bolt", pkg: "ee.mtakso.client" },
  { name: "Uber", by: "Uber", why: "الوجهة تُحدد تلقائياً من التطبيق", must: false, q: "Uber", pkg: "com.ubercab" },
  { name: "Google Maps", by: "Google", why: "المشي والاتجاهات. حمّل خريطة دبي بدون إنترنت", must: true, q: "Google Maps", pkg: "com.google.android.apps.maps" },
  { name: "RTA Dubai", by: "RTA Dubai", why: "شحن بطاقة nol ومتابعة الرصيد", must: false, q: "RTA Dubai nol" },
  { name: "Dubai Airports", by: "Dubai Airports", why: "حالة الرحلة ورقم المبنى", must: false, q: "Dubai Airports DXB" },
  { name: "Global Village", by: "Global Village", why: "التذكرة الرسمية وتفادي المواقع المزيفة", must: false, q: "Global Village Dubai" },
  { name: "Talabat", by: "Talabat", why: "توصيل الطعام للفندق", must: false, q: "Talabat" },
  { name: "XE", by: "XE", why: "AED ↔ MAD ↔ USD ↔ EUR", must: false, q: "XE currency" }
];

window.CHECKLIST = [
  "إرسال بريد الوصول المتأخر إلى الفندق وانتظار التأكيد",
  "سؤال الشركة عن تعويض Nol وتاكسي المطار",
  "حجز The View — الأربعاء 19:00",
  "التحقق من وزن الأمتعة المسموح في التذكرة (للمشتريات)",
  "تنزيل تطبيق Planet لاسترجاع ضريبة المشتريات",
  "حجز برج خليفة At The Top — الثلاثاء 20:30",
  "محوّل كهرباء نوع G (المقبس البريطاني) + شاحن متنقل",
  "تذكرة القرية العالمية للجمعة من الموقع الرسمي",
  "التأكد من مبنى المطار للوصول والمغادرة",
  "تفعيل البطاقة للدفع الدولي + 300 AED نقداً",
  "تنزيل S'hail وZed وCareem وYango وخريطة دبي بدون إنترنت",
  "التحقق من التأشيرة والجواز",
  "شحن بطاقة Nol (أو شراؤها في المطار) قبل أول ترام",
  "قبل الاثنين: التحقق في aindubai.com هل أُعيد فتح عين دبي"
];

/* Where to eat: famous and affordable, per day. Prices = AED per person, estimates from guides (Dec 2026). */
window.FOOD = [
  { day: "lunch", title: "غداء أيام العمل (الاثنين–الجمعة)", area: "Media City · مشياً من المكتب", items: [
    { n: "Operation: Falafel", what: "راب فلافل أو صحن حمص", lo: 28, hi: 40, q: "Operation Falafel CNBC Building Dubai Media City", p: "falafel" },
    { n: "Kaak Al Manara", what: "كعك لبناني محشو ومناقيش", lo: 25, hi: 40, q: "Kaak Al Manara Dubai Media City", p: "kaak" },
    { n: "Circle Cafe", what: "Sandwich & Side", lo: 37, hi: 55, q: "Circle Cafe Al Falak Street Dubai Media City", p: "circle" },
    { n: "Taqado", what: "Burrito Bowl مكسيكي", lo: 40, hi: 50, q: "Taqado Dubai Media City", p: "taqado" },
    { n: "Joga", what: "بول وسلطات وراب", lo: 40, hi: 50, q: "Joga Dubai Media City", p: "joga" } ],
    tip: "الفطور مشمول في الفندق: كُل جيداً صباحاً فيكفيك غداء خفيف." },
  { day: "sun", title: "الأحد · التسوق والمارينا", area: "Outlet Mall · Marina", items: [
    { n: "Dubai Outlet Mall food court", what: "غداء سريع وسط التسوق", lo: 25, hi: 45, q: "Dubai Outlet Mall food court" },
    { n: "Dubai Marina Mall food court", what: "الأوفر في المارينا: سلاسل كثيرة", lo: 25, hi: 40, q: "Dubai Marina Mall food court" },
    { n: "Zaroob (Marina)", what: "أكل شارع شامي مشهور: شاورما، مناقيش، فلافل", lo: 40, hi: 70, q: "Zaroob Dubai Marina" },
    { n: "Pickl", what: "برغر دجاج مقلي، سلسلة دبي المشهورة", lo: 40, hi: 60, q: "Pickl Dubai Marina" } ],
    tip: "كلما اقتربت من الماء ارتفع السعر: شارع واحد للداخل يوفّر كثيراً." },
  { day: "mon", title: "الاثنين · JBR وBluewaters", area: "The Walk · JBR", items: [
    { n: "Operation: Falafel (The Walk JBR)", what: "نفس السلسلة الرخيصة على الممشى", lo: 30, hi: 45, q: "Operation Falafel The Walk JBR" },
    { n: "Seven Hot Pot (JBR 1)", what: "هوت بوت مفتوح (بوفيه)", lo: 60, hi: 60, q: "Seven Hot Pot JBR Dubai" } ],
    tip: "مطاعم Bluewaters غالية: تمشَّ وصوّر هناك، وكُل في JBR." },
  { day: "tue", title: "الثلاثاء · دبي مول", area: "Downtown", items: [
    { n: "Dubai Mall food court", what: "عشرات الخيارات بسعر معقول، أسرع من المطاعم", lo: 25, hi: 40, q: "The Dubai Mall food court" } ],
    tip: "مطاعم الجلوس حول النافورة تبدأ من 100+ للشخص." },
  { day: "wed", title: "الأربعاء · النخلة وجميرا", area: "Nakheel Mall · Souk Madinat", items: [
    { n: "Nakheel Mall food court", what: "كُل خفيفاً قبل The View أو بعد أتلانتس", lo: 25, hi: 40, q: "Nakheel Mall food court Palm Jumeirah" },
    { n: "Saravana Bhavan (Souk Madinat)", what: "أكل هندي نباتي رخيص (دوسا وثالي): مذكور في سوق مدينة، تحقق", lo: 30, hi: 50, q: "Saravana Bhavan Souk Madinat Jumeirah", ver: 1 } ],
    tip: "سوق مدينة جميرا أغلى مكان في الأسبوع (حوالي 115 للعشاء). الإطلالة على برج العرب مجانية." },
  { day: "thu", title: "الخميس · دبي القديمة (الأرخص والأشهر)", area: "Bur Dubai · Al Fahidi · Deira", items: [
    { n: "Al Ustad Special Kabab", what: "كباب إيراني منذ 1978، مؤسسة في بر دبي. جرّب الكوبيده", lo: 40, hi: 70, q: "Al Ustad Special Kabab Bur Dubai" },
    { n: "Arabian Tea House", what: "فناء تراثي في الفهيدي: شاي، فطائر، أطباق إماراتية. مقابل بريد المصلى", lo: 20, hi: 60, q: "Arabian Tea House Al Fahidi" },
    { n: "Al Mallah", what: "شاورما ومشاوي شامية، حصص كبيرة", lo: 18, hi: 35, q: "Al Mallah restaurant Dubai", ver: 1 } ],
    tip: "أرخص مناطق دبي للأكل. Al Ustad بدل عشاء السيف يوفّر حوالي 30 AED." },
  { day: "fri", title: "الجمعة · القرية العالمية", area: "Global Village", items: [
    { n: "أكشاك القرية العالمية", what: "أكل من كل البلدان: لقيمات، كباب تركي، أكل شارع", lo: 30, hi: 60, q: "Global Village Dubai" } ],
    tip: "تجوّل وجرّب أكثر من كشك بحصص صغيرة." }
];

/* Temporary: hotel search 12–19 Dec 2026. Price levels are rough December estimates, not quotes. lvl: 1 near budget, 2 borderline, 3 usually above. */
window.HOTELSRCH = {
  checkin: "2026-12-12", checkout: "2026-12-19", nights: 7, budgetUsd: 150,
  list: [
    { k: "avani", n: "Avani+ Palm View Dubai Hotel & Suites", st: 5, area: "Dubai Media City", lat: 25.0987809, lng: 55.1567688, lvl: 1, bf: "الفطور غالباً إضافي (~125 AED). اختر سعراً «Breakfast included».", note: "5 نجوم ملاصق لمكتبك تقريباً، وعادة أرخص من فنادق 5 نجوم الأخرى." },
    { k: "pullman", n: "Pullman Dubai Jumeirah Lakes Towers", st: 5, area: "JLT", lat: 25.0798234, lng: 55.1499296, lvl: 2, bf: "أسعار مع الفطور متوفرة عادة.", note: "قرب محطة مترو DMCC، والترام قريب." },
    { k: "taj", n: "Taj Jumeirah Lakes Towers", st: 5, area: "JLT", lat: 25.0803893, lng: 55.1541773, lvl: 2, bf: "تحقق من خيار الفطور.", note: "فندق هادئ على البحيرة." },
    { k: "movenpick", n: "Mövenpick Hotel Jumeirah Lakes Towers", st: 5, area: "JLT", lat: 25.0658825, lng: 55.1381325, lvl: 1, bf: "فطور Mövenpick مشهور؛ اختر سعراً يشمله.", note: "أبعد قليلاً، قرب مترو Jumeirah Lakes Towers." },
    { k: "bonnington", n: "Bonnington Jumeirah Lakes Towers", st: 5, area: "JLT", lat: 25.0673661, lng: 55.1419057, lvl: 1, bf: "أسعار مع الفطور متوفرة عادة.", note: "متصل بمحطة مترو JLT." },
    { k: "radbarsha", n: "Radisson Blu Hotel, Dubai Barsha Heights", st: 5, area: "Barsha Heights (ex Media Rotana)", lat: 25.0996943, lng: 55.1793175, lvl: 1, bf: "بعض الأسعار تشمل الفطور.", note: "قرب مترو Dubai Internet City؛ 10 د تاكسي للمكتب." },
    { k: "grandmil", n: "Grand Millennium Dubai", st: 5, area: "Barsha Heights", lat: 25.0979, lng: 55.1776, lvl: 1, bf: "أسعار مع الفطور متوفرة عادة.", note: "قرب مترو Dubai Internet City." },
    { k: "royalcentral", n: "Royal Central Hotel The Palm", st: 5, area: "Palm Jumeirah", lat: 25.1259127, lng: 55.153129, lvl: 2, bf: "تحقق من خيار الفطور.", note: "على النخلة، 15 د تاكسي للمكتب." },
    { k: "mediaone", n: "Media One Hotel", st: 4, area: "Dubai Media City", lat: 25.0897789, lng: 55.1525559, lvl: 1, bf: "أسعار مع الفطور متوفرة عادة.", note: "4 نجوم فقط، لكن مشياً إلى المكتب." },
    { k: "lemeridien", n: "Le Méridien Mina Seyahi Beach Resort & Waterpark", st: 5, area: "Al Sufouh (شاطئ)", lat: 25.0919543, lng: 55.1471757, lvl: 3, bf: "منتجع؛ الفطور غالباً مشمول في عروض المنتجع.", note: "شاطئ خاص، قريب جداً، لكن ديسمبر غالي." },
    { k: "westin", n: "The Westin Dubai Mina Seyahi Beach Resort", st: 5, area: "Al Sufouh (شاطئ)", lat: 25.0929939, lng: 55.148868, lvl: 3, bf: "تحقق من خيار الفطور.", note: "منتجع شاطئي قريب جداً، غالباً فوق الميزانية." },
    { k: "hiltonpalm", n: "Hilton Dubai Palm Jumeirah", st: 5, area: "Palm Jumeirah", lat: 25.1055436, lng: 55.147101, lvl: 3, bf: "تحقق من خيار الفطور.", note: "شاطئ على جذع النخلة، غالباً فوق الميزانية." },
    { k: "dukes", n: "Dukes The Palm, a Royal Hideaway Hotel", st: 5, area: "Palm Jumeirah", lat: 25.1120798, lng: 55.1377278, lvl: 3, bf: "تحقق من خيار الفطور.", note: "شوهد بحوالي 500 USD في ديسمبر على Expedia." },
    { k: "arjaan", n: "Arjaan by Rotana – Dubai Media City", st: 4, area: "Dubai Media City", lat: 25.0959964, lng: 55.1535793, lvl: 1, bf: "حجزك الحالي مع الفطور.", note: "المرجع: حجزك الحالي (شقق فندقية)." }
  ]
};
