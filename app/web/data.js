/* Trip content: places (with GPS), days and stops. Prices in AED. */
window.TRIP = {
  rate: 2.75,              // 1 AED ≈ 2.75 MAD (3 Dec 2026)
  allowanceUsd: 65,        // pocket money per day
  allowanceMad: 656,       // = 65 USD × 3.6725 × 2.75
  allowanceDays: 8,        // pocket money for 12–19 Dec
  start: "2026-12-13T02:00:00+04:00",
  end: "2026-12-19T07:00:00+04:00",
  hotel: {
    name: "Media One Hotel – Dubai Media City",
    addrAr: "فندق ميديا ون، شارع الفلك، مدينة دبي للإعلام",
    addrEn: "Media One Hotel, Al Falak St, Dubai Media City",
    email: ""
  }
};

window.PLACES = {
  hotel:      { ar: "فندق ميديا ون", en: "Media One Hotel – Dubai Media City", lat: 25.0897789, lng: 55.1525559, img: "mediacity",
                about: "فندقك لسبع ليالٍ (Arjaan كان ممتلئاً). غرفة Hip Room Queen، الفطور مشمول، ≈ 491 AED لليلة مع الضرائب (≈ 3,440 AED للأسبوع). الدفع في الفندق. ساعات الفطور وتسجيل الدخول/الخروج: تحقق منها في الاستقبال. اطلب غرفة بعيدة عن المسبح (شكاوى ضجيج في التقييمات).", link: "https://www.mediaonehotel.com" },
  office:     { ar: "مكتب سامسونج — Butterfly Building", en: "Samsung — Butterfly Building, Al Burooj St", lat: 25.0945732, lng: 55.1548621, img: "mediacity",
                about: "مقر Samsung في مدينة دبي للإعلام. حوالي 600–700 متر و8–10 دقائق مشياً من الفندق (تقدير)." },
  tramMC:     { ar: "محطة ترام ميديا سيتي", en: "Media City Tram Station", lat: 25.0944919, lng: 55.1519598, img: "tram",
                about: "حوالي 7–8 دقائق مشياً من الفندق (تقدير). منها إلى النخلة وJBR والمارينا ومحطات المترو." },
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
  ski:        { ar: "سكي دبي", en: "Ski Dubai", lat: 25.1170, lng: 55.1985, img: "ski",
                about: "منحدر ثلج داخل مول الإمارات: Snow Park (تزلج بالزلاجات، تلفريك، بطاريق) ومنحدر التزلج. الملابس الشتوية مشمولة؛ القفازات عادة لا.", hours: "حوالي 10:00–23:00", price: "Snow Plus ≈275–325 (طرف ثالث)", link: "https://www.skidxb.com" },
  aquarium:   { ar: "Dubai Aquarium & Underwater Zoo", en: "Dubai Aquarium & Underwater Zoo", lat: 25.1975, lng: 55.2790, img: "aquarium",
                about: "نفق زجاجي تحت الحوض العملاق (أسماك القرش والراي)، ثم حديقة الحيوانات المائية فوقه.", hours: "10:00–21:00، آخر دخول 20:15 (مصادر أخرى حتى 23:00)", price: "Basic ≈169–199", link: "https://thedubaiaquarium.com" },
  skyviews:   { ar: "Sky Views Dubai", en: "Sky Views Observatory · Glass Slide · Edge Walk", lat: 25.2007, lng: 55.2732, img: "burj",
                about: "بين برجي Address Sky View في وسط المدينة: جسر زجاجي في الطابق 52، زحليقة زجاجية بين الطابقين 53 و52، وEdge Walk (المشي على حافة المبنى بحبل أمان، 12–65 سنة).", hours: "المرصد حوالي 10:00–22:00 (مصدر آخر: آخر دخول 19:00). Edge Walk حتى 18:30–19:00 فقط", price: "مرصد + زحليقة ≈80 · Edge Walk ≈499", link: "https://www.skyviewsdubai.com" },
  motf:       { ar: "متحف المستقبل (من الخارج)", en: "Museum of the Future", lat: 25.2192034, lng: 55.2819328, img: "motf",
                about: "أجمل مبنى في العالم حسب مجلات كثيرة، بخط عربي على الواجهة. الداخل مغلق للتجديد منذ سبتمبر 2026 حتى الربع الأول 2027، والمبنى يُرى من الخارج.", hours: "الداخل مغلق", price: "صورة من الخارج مجاناً" },
  opera:      { ar: "دار أوبرا دبي", en: "Dubai Opera", lat: 25.195617, lng: 55.271879, img: "opera",
                about: "مبنى على شكل قارب داو، بين النافورة وBoulevard. جميل من الخارج ليلاً.", hours: "المبنى من الخارج دائماً", price: "مجاناً من الخارج" },
  dhow:       { ar: "رحلة داو في المارينا", en: "Marina Dhow Dinner Cruise", lat: 25.0805, lng: 55.1405, img: "marina",
                about: "قارب خشبي تقليدي يجول في قناة المارينا وحتى عين دبي، مع عشاء بوفيه وموسيقى. الانطلاق عادة من Marina Walk قرب Marina Mall.", hours: "عادة 20:00–22:00 (يحتاج تحقق)", price: "≈100–200 حسب القارب (يحتاج تحقق)" },
  sunset:     { ar: "شاطئ أم سقيم (Sunset Beach)", en: "Umm Suqeim / Sunset Beach", lat: 25.1376, lng: 55.1898, img: "burjalarab",
                about: "شاطئ عام ملاصق لبرج العرب: أشهر صورة للبرج من الرمل. 10 د مشياً من سوق مدينة جميرا.", hours: "عام (الإضاءة الليلية تحتاج تحقق)", price: "مجاناً" },
  grandmosque: { ar: "المسجد الكبير ببر دبي", en: "Grand Mosque, Bur Dubai", lat: 25.2636, lng: 55.2972, img: "fahidi",
                about: "أطول مئذنة في دبي (حوالي 70 م)، بين حي الفهيدي وسوق القماش. يتسع لحوالي 1,200 مصلٍّ.", hours: "حسب أوقات الصلاة", price: "مجاناً · لباس محتشم" },
  alrahim:    { ar: "مسجد الرحيم (المارينا)", en: "Al Rahim Mosque, Dubai Marina", lat: 25.0745, lng: 55.1380, img: "marina",
                about: "مسجد حديث بتصميم أندلسي على ممشى المارينا، بين الأبراج واليخوت.", hours: "حسب أوقات الصلاة (الموقع الدقيق يحتاج تحقق)", price: "مجاناً" },
  jmosque:    { ar: "مسجد جميرا", en: "Jumeirah Mosque", lat: 25.2339, lng: 55.2654, img: "jmosque",
                about: "أشهر مسجد في دبي، على الطراز الفاطمي من الحجر الأبيض، ومضاء ليلاً. جولات للزوار 10:00 و14:00 (السبت–الخميس)، والصلاة مفتوحة للمسلمين في أوقاتها.", hours: "أوقات الصلاة · الجولات 10:00 و14:00", price: "مجاناً للصلاة" },
  frame:      { ar: "إطار دبي", en: "Dubai Frame", lat: 25.2354522, lng: 55.3003409, img: "frame",
                about: "إطار عملاق بارتفاع 150 م في حديقة زعبيل، بجسر زجاجي وإطلالة على دبي القديمة والجديدة.", hours: "08:00/09:00–21:00", price: "≈50 (يحتاج تحقق)", link: "https://www.dubaiframe.ae" },
  gv:         { ar: "القرية العالمية", en: "Global Village", lat: 25.0717297, lng: 55.3084159, img: "globalvillage",
                about: "أجنحة عشرات الدول، أطعمة الشوارع، عروض وهدايا. يوم الجمعة مفتوحة حتى 01:00.", hours: "الأحد–الأربعاء 16:00–00:00، الخميس–السبت حتى 01:00", price: "25 / 30 نهاية الأسبوع", link: "https://www.globalvillage.ae" },
  desert:     { ar: "سفاري صحراوي", en: "Evening Desert Safari", lat: 24.95, lng: 55.60, img: "desert",
                about: "تطعيس في الكثبان، غروب، جمل، تزلج على الرمل، عشاء شواء وعروض. الأحد 13 ديسمبر، مع الاستلام من الفندق. احجز مسبقاً مع منظم معروف التقييم.", price: "150–250 مشترك (تقدير)" },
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
  ibn:        { ar: "ابن بطوطة مول", en: "Ibn Battuta Mall", lat: 25.0445472, lng: 55.1202972, img: "ibn",
                about: "مول بستة أقسام بطابع بلدان، 10–15 د من الفندق. عروض ملابس قوية حتى 15 ديسمبر 2026. محطة مترو Ibn Battuta على الخط الأحمر.", hours: "حوالي 10:00–22:00 (الخميس–السبت حتى 00:00)" },
  moe:        { ar: "مول الإمارات", en: "Mall of the Emirates", lat: 25.118107, lng: 55.200608, img: "moe",
                about: "الأقرب لفندقك (15 د بالتاكسي أو مترو Mall of the Emirates). Carrefour، سلاسل ملابس بأسعار متوسطة، Ski Dubai." }
};

/* Shopping: one best place per item, on the route (research 7 Dec 2026). AED per unit; tiers = cheapest / best value / brand. Estimates. */
window.SHOP = {
  plans: [
    { k: "moe", ar: "👕🧴 كل التسوق الكبير: Mall of the Emirates (الأحد صباحاً)", where: "Mall of the Emirates · 15 د بالتاكسي من الفندق", when: "الأحد 14:05–16:05 (بعد Ski Dubai)", img: "moe", color: "#0e7a78",
      what: "مكان واحد لكل شيء: الملابس (Adidas وNike وSun & Sand Sports وسلاسل الملابس)، Carrefour للحقيبة والعطور (Lattafa 55–80) والتمور وAl Nassma، Swiss Arabian (Shaghaf Oud ≈ 189)، وPS5 اختياري. ثم تاكسي إلى الفندق مع المشتريات.",
      tips: ["اطلب Tax Free للفواتير فوق 250 AED", "احتفظ بالفواتير: من 500 AED تدخل سحب مهرجان دبي للتسوق في المحلات المشاركة", "إن أردت عروض ملابس أقوى: Ibn Battuta (عروض حتى 15 ديسمبر حسب إعلانات المول) بديل قريب", "لا تشترِ العطور العربية من المحلات السياحية"] },
    { k: "bag", ar: "🧳 الحقيبة: Worldline GM ✅ اشتُريت", where: "المغرب (تمّ) · Carrefour Mall of the Emirates للثانية عند الحاجة", when: "تمّ · الأحد 15:05 للثانية", img: null, color: "#a27a12",
      what: "✅ اشتُريت: Worldline GM بـ 547 DH (≈ 199 AED): مقبض ألمنيوم بأنبوبين، عجلات مزدوجة، قفل TSA، ضمان سنة على المقبض والعجلات ومقابض الحمل. احتفظ بالإيصال. حقيبة ثانية للعودة فقط إن لزمت: Senator KH134 75 سم في Carrefour ≈ 129 AED (≈ 355 MAD) بالتخفيض.",
      tips: ["تحقق من حمولة تذكرة العودة (غالباً 23 كغ)", "الأسعار من موقع Carrefour: المخزون والتخفيض في المحل قد يختلفان", "افحص العجلات والسحّاب والمقبض قبل الدفع", "احتفظ بالإيصال"] },
    { k: "ps5", ar: "🎮 PS5 (اختياري)", where: "Mall of the Emirates: Sharaf DG · Virgin · Jumbo", when: "الأحد، إن وُجد بالسعر", img: "moe", color: "#1d3f8f",
      what: "القاعدة: نسخة الشرق الأوسط الرسمية بقارئ أقراص بـ 2,500 AED أو أقل (≈ 6,875 MAD، مقابل 8,790–8,800 DH جديداً في المغرب). بين 2,500 و2,600 فقط مع يد ثانية أو لعبة. فوق 2,600، أو نسخة دولية، أو غير متوفر: لا تشترِ. FC 27 ≈ 214 على Noon، DualSense رسمي ≈ 339.",
      tips: ["اتصل بالمحلات قبل الأحد لمعرفة المخزون", "الفيشة بريطانية: كابل أوروبي (شكل 8) من المغرب ≈ 20–30 DH", "اطلب Tax Free واحتفظ بالفاتورة للجمارك، وضع الجهاز في الحقيبة اليدوية", "عُد إلى الفندق بالتاكسي مع الجهاز"] },
    { k: "goldsouk", ar: "🥇 الذهب والبخور والزعفران: ديرة (الخميس)", where: "سوق الذهب · سوق العطور والتوابل", when: "الخميس مساءً", img: "goldsouk", color: "#b0472f",
      what: "قلادة الاسم عيار 18، حوالي 2 غ: ≈ 850–950 AED مع الضريبة (18K ≈ 347.50 AED للغرام في 7 ديسمبر). البخور 20–60، الزعفران ≈ 13 AED للغرام.",
      tips: ["سعر الغرام ثابت: فاوض على أجرة الصنعة فقط", "اطلب فاتورة بالوزن والعيار والتوصيل إلى الفندق", "زعفران تحت 11 AED للغرام غالباً مغشوش", "سحب الذهب في المهرجان: من 1,500 AED عند الصاغة المشاركين"] },
    { k: "dubaimall", ar: "🌴 Bateel وPrimark: دبي مول (الثلاثاء)", where: "The Dubai Mall", when: "الثلاثاء بعد At The Top", img: "fountain", color: "#6b4fa0",
      what: "Bateel Midas من ≈ 50 AED (للتغليف الفاخر فقط؛ التمور العادية أرخص في Lulu). Primark (فُتح مارس 2026): ملابس بسيطة رخيصة نسبياً. FIX من Careem Quik (≈ 68) عند 14:00 أو 17:00.",
      tips: ["التخفيضات الكبرى للمهرجان تبدأ 26 ديسمبر، بعد سفرك", "العطر الفرنسي: قارن Sephora (Sauvage ≈ 445) بـ Duty Free يوم السبت"] }
  ],
  // [name, qty, cheapest, best value, brand] AED per unit
  items: [
    ["حقيبة 28 إنش (Carrefour)", 1, 235, 235, 348],
    ["قلادة اسم ذهب 18K (~2 غ)", 1, 850, 900, 950],
    ["عطر Lattafa (Carrefour)", 6, 55, 67, 80],
    ["Swiss Arabian Shaghaf Oud (علبة زوجين)", 1, 189, 189, 189],
    ["تمر سكري / مجهول (1 كغ، Lulu)", 4, 35, 40, 50],
    ["Bateel Midas", 2, 50, 50, 70],
    ["Al Nassma شوكولاتة الإبل", 6, 32, 33, 40],
    ["بخور", 4, 20, 40, 60],
    ["زعفران (1 غ)", 3, 13, 13, 15],
    ["شوكولاتة FIX", 2, 68, 68, 68],
    ["ملابس (Mall of the Emirates، حسب الحاجة)", 1, 300, 500, 800],
    ["PS5 + FC 27 + يد ثانية (اختياري)", 0, 3050, 3050, 3050]
  ],
  tiers: ["الأرخص", "أفضل قيمة", "ماركة"],
  tierWhere: ["Carrefour وLulu والأسواق", "مكان واحد لكل شيء على طريقك", "ماركات وعلب فاخرة"],
  vat: "استرجاع الضريبة للسياح (Planet): بحد أدنى 250 AED للفاتورة. Planet تحتفظ بحوالي 13% من الضريبة + 3.60 AED لكل معاملة، فتسترجع تقريباً 40 AED عن كل 1,000 AED. سجّل في تطبيق Planet، احتفظ بالفواتير والجواز، وامسح الرمز في المطار قبل الجوازات.",
  weight: "تحقق من وزن الأمتعة المسموح في تذكرتك قبل الشراء: الوزن الزائد في المطار قد يكلّف أكثر مما وفّرته. ادفع دائماً بالدرهم الإماراتي وليس بالدرهم المغربي عند جهاز الدفع."
};

/* tag: off = رسمي، ver = يحتاج تحقق، est = تقدير، opt = اختياري (خطة B)، co = على الشركة */
window.DAYS = [
  { id: "sun", date: "2026-12-13", label: "الأحد", dm: "13 ديسمبر", title: "سكي دبي والتسوق ثم المارينا", sub: "Ski Dubai · Mall of the Emirates · JBR · Dhow Cruise", hero: "ski", cost: 535, shop: true,
    intro: "يومك الحر الوحيد، كله في مكانين قريبين. الصباح في مول الإمارات: التزلج في الثلج داخل Ski Dubai أولاً (قبل أن تحمل المشتريات)، ثم غداء وكل التسوق الكبير. مساءً أقرب منطقة للفندق بالترام: غروب الشمس على شاطئ JBR، الجسر إلى Bluewaters، ثم عشاء في قارب داو تقليدي بين أبراج المارينا. العودة 22:20 لأن العمل غداً 08:00.",
    stops: [
      { t: "02:00", p: "dxb", title: "الهبوط في مطار دبي", desc: "الجوازات والأمتعة 45–75 دقيقة.", move: "—", dur: "1–1.5 س" },
      { t: "03:15", p: "hotel", title: "تاكسي إلى Media One وتسجيل الدخول", desc: "موقف تاكسي RTA الرسمي (رسوم الانطلاق من المطار 20، ولا سالك بين 01:00 و06:00). ليلة 12 ديسمبر محجوزة، فالغرفة جاهزة. ⏰ اضبط منبّه الفجر (≈ 05:30) قبل النوم. اطلب طابقاً عالياً بعيداً عن المسبح والمصعد. 🧾 على حساب الشركة: اطلب الإيصال من السائق أو من التطبيق.", move: "تاكسي 30–35 د", dur: "35 د", cost: 90, tag: "co" },
      { t: "09:45", p: "hotel", title: "فطور", desc: "نَم حتى 09:15. خذ جوارب طويلة.", move: "—", dur: "40 د", cost: 0 },
      { t: "10:30", p: "moe", title: "ترام + مترو إلى Mall of the Emirates", desc: "💳 اشترِ Nol Gold (25، فيها 19 رصيد) واركب عربة Gold Class في مقدمة القطار والترام من آلة محطة ترام Media City أو مكتب محطة مترو Sobha Realty. ترام إلى Sobha Realty ثم المترو الأحمر باتجاه Centrepoint حتى Mall of the Emirates، والمحطة متصلة بالمول. إن لم تجد آلة تبيع Nol في محطة الترام: تاكسي 15 د (≈35).", move: "ترام + مترو 30 د", dur: "30 د", cost: 35, tag: "ver" },
      { t: "11:00", p: "ski", fix: 1, title: "⛷️ التزلج في الثلج: Ski Dubai", desc: "تذكرة Snow Plus (≈275–325 حسب البائع): Snow Park كاملاً (زلاجات، تلفريك، بطاريق إن توفرت) + إضافة واحدة تختارها: ساعتان على المنحدر (لمن يعرف التزلج فقط) أو جولتان على Snow Bullet (زيبلاين فوق الثلج). ✅ للمبتدئ: اختر Snow Bullet. ⚠️ الدرس غير مشمول: إن أردت تعلّم التزلج فاحجز درس المبتدئين منفصلاً (سعره غير متحقق). الجاكيت والبنطلون والحذاء مشمولة؛ القفازات عادة لا (تُشترى هناك). يفتح 10:00 (09:00 في نهاية الأسبوع). ⚠️ احجز مسبقاً، وبعض البائعين لا يستردون المبلغ.", move: "مشي", dur: "2 س 30 د", cost: 275, tag: "ver" },
      { t: "13:30", p: "moe", title: "غداء أمام Ski Dubai", desc: "ساحة الطعام (25–40).", move: "مشي", dur: "35 د", cost: 40, tag: "est" },
      { t: "14:05", p: "moe", title: "👕 الملابس والصرف", desc: "Adidas وNike وSun & Sand Sports وسلاسل الملابس. اطلب Tax Free فوق 250 AED واحتفظ بالفواتير. 💱 اصرف ≈ 300 AED نقداً، ودولارات الفندق (≈ 950 USD) إن أردت الدفع بالدرهم، في Al Ansari Exchange (Metro Link) بالطابق 1 قرب مواقف C، على طريقك من المترو. قارن بسعر الربط 3.6725.", move: "مشي", dur: "1 س", cost: 0, tag: "ver" },
      { t: "15:05", p: "moe", title: "🧴 Carrefour: العطور والتمور", desc: "🧳 الحقيبة الكبيرة اشتُريت من المغرب (Worldline GM). حقيبة ثانية فقط إن لم تتسع المشتريات وتذكرتك تسمح: Senator KH134 75 سم ≈ 129 AED بالتخفيض (تحقق). Lattafa ×6 (55–80)، Al Nassma ×6 (≈ 32)، تمور سكري أو مجهول (35–40 للكيلو). ثم Swiss Arabian: Shaghaf Oud (≈ 189، تحقق من الفرع). 🎮 PS5 اختياري: فقط ≤ 2,500 AED نسخة الشرق الأوسط.", move: "مشي", dur: "1 س", cost: 0, tag: "ver" },
      { t: "16:05", p: "hotel", title: "تاكسي إلى الفندق وراحة", desc: "اترك المشتريات في الغرفة واسترح نصف ساعة.", move: "تاكسي 15 د", dur: "55 د", cost: 35, tag: "est" },
      { t: "17:00", p: "jbr", title: "ترام إلى JBR", desc: "من محطة Media City (قرب الفندق) إلى JBR 1. ادفع ببطاقة Nol Gold واركب عربة Gold.", move: "ترام 20 د", dur: "20 د", cost: 10, tag: "est" },
      { t: "17:20", p: "jbr", title: "🌅 الغروب على شاطئ JBR وThe Walk", desc: "الغروب حوالي 17:30 فوق البحر وعين دبي. 📿 صلِّ المغرب بعده في أقرب مصلّى (The Beach أو ابحث mosque في Google Maps). ثم ممشى المحلات والمطاعم.", move: "مشي 3 د", dur: "55 د", cost: 0 },
      { t: "18:15", p: "bluewaters", title: "الجسر إلى Bluewaters", desc: "10–15 د مشياً، وعين دبي من الأسفل مضاءة. الركوب نفسه مغلق منذ مارس 2026 حسب التقارير: تحقق في aindubai.com.", move: "مشي 15 د", dur: "45 د", cost: 0 },
      { t: "19:05", p: "alrahim", title: "🕌 صلاة العشاء في مسجد الرحيم ثم ممشى المارينا", desc: "من Bluewaters عبر JBR إلى Marina Walk بين اليخوت والأبراج المضاءة. صلِّ العشاء (حوالي 18:50) في مسجد الرحيم على الممشى قبل القارب. وجبة خفيفة فقط: العشاء في القارب.", move: "مشي 20 د", dur: "40 د", cost: 0 },
      { t: "19:45", p: "dhow", fix: 1, title: "⛵ عشاء في قارب داو", desc: "قارب خشبي تقليدي في قناة المارينا حتى عين دبي، مع بوفيه عشاء. السعر ≈120–350 حسب الشركة. ⚠️ احجز مسبقاً، وتأكد من رصيف الانطلاق (عادة قرب Marina Mall) ووقت الصعود (غالباً 19:45–20:00) وأن العشاء مشمول.", move: "مشي", dur: "2 س", cost: 130, tag: "ver" },
      { t: "22:00", p: "hotel", title: "ترام إلى الفندق ونوم", desc: "من محطة Dubai Marina Mall. العمل غداً 08:00.", move: "ترام 20 د", dur: "20 د", cost: 10, tag: "est" }
    ]},
  { id: "mon", date: "2026-12-14", label: "الاثنين", dm: "14 ديسمبر", title: "القرية العالمية", sub: "Global Village · 90 دولة في مكان واحد", hero: "globalvillage", cost: 260,
    intro: "أول يوم عمل. قدّم الحلويات المغربية للفريق. المساء في مكان واحد: تاكسي مباشر إلى القرية العالمية، أكل من كل البلدان، ثم تاكسي مباشر إلى الفندق. أيام الأسبوع أقل زحاماً وأرخص (25).",
    stops: [
      { t: "06:45", p: "hotel", title: "فطور", desc: "خذ معك علبة الحلويات المغربية للمكتب.", move: "—", dur: "40 د", cost: 0 },
      { t: "07:40", p: "office", title: "مشي إلى العمل", desc: "عبر Al Burooj St. العمل 08:00–18:00. 🍪 قدّم الحلويات المغربية للفريق.", move: "مشي ≈ 650 م", dur: "10 د", cost: 0 },
      { t: "12:30", p: "falafel", title: "غداء: Operation: Falafel", desc: "راب فلافل. CNBC Building C7.", move: "مشي 6 د", dur: "45 د", cost: 35, tag: "est" },
      { t: "18:05", p: "gv", title: "تاكسي مباشر إلى القرية العالمية", desc: "من باب المكتب (Careem Hala أو Zed). المترو والحافلة أطول من ساعة: التاكسي أريح.", move: "تاكسي 30–35 د", dur: "35 د", cost: 65, tag: "est" },
      { t: "18:45", p: "gv", title: "🌍 القرية العالمية: جولة وعشاء", desc: "الأجنحة وأكل الأكشاك (جرّب بحصص صغيرة من أكثر من بلد). 🍩 لا تفوّت اللقيمات الإماراتية بدبس التمر وشاي الكرك والعروض والألعاب النارية إن وُجدت. هدايا رخيصة إن أردت، وفاوض دائماً. التذكرة ≈ 25 من الموقع الرسمي أو التطبيق.", move: "مشي", dur: "3 س", cost: 90, tag: "est" },
      { t: "21:50", p: "hotel", title: "تاكسي إلى الفندق ونوم", desc: "من موقف تاكسي القرية.", move: "تاكسي 30 د", dur: "30 د", cost: 70, tag: "est" }
    ]},
  { id: "tue", date: "2026-12-15", label: "الثلاثاء", dm: "15 ديسمبر", title: "متحف المستقبل وبرج خليفة ودبي مول", sub: "Museum of the Future · At The Top · Dubai Fountain · Dubai Opera · Dubai Mall", hero: "burj", cost: 273, shop: true,
    intro: "في الطريق: صورة لمتحف المستقبل مضاءً (محطتان بعد برج خليفة). ثم أشهر مكان في دبي، كله في مكان واحد: برج خليفة والنافورة ودبي مول متصلة مشياً. وضعته في بداية الأسبوع عمداً: إن تعطّل شيء (طقس، حجز) فأنت هنا مرة أخرى يوم الجمعة.",
    stops: [
      { t: "12:30", p: "taqado", title: "غداء: Taqado", desc: "Burrito Bowl.", move: "مشي 8 د", dur: "45 د", cost: 50, tag: "est" },
      { t: "18:05", p: "motf", title: "ترام + مترو إلى Emirates Towers", desc: "ترام Media City ← Sobha Realty ← الأحمر باتجاه Centrepoint إلى Emirates Towers (تمر على Burj Khalifa). اركب عربة Gold.", move: "ترام + مترو", dur: "50 د", cost: 0, tag: "co" },
      { t: "18:55", p: "motf", title: "📸 متحف المستقبل من الخارج", desc: "المبنى بجانب المحطة، مضاء بالخط العربي ليلاً. الداخل مغلق للتجديد حتى الربع الأول 2027: صورة فقط.", move: "مشي 3 د", dur: "15 د", cost: 0, tag: "off" },
      { t: "19:10", p: "bkmetro", title: "مترو محطتين إلى برج خليفة", desc: "الأحمر في الاتجاه المعاكس لـ Centrepoint من Emirates Towers إلى Burj Khalifa/Dubai Mall، ثم الممر المكيّف إلى المول (15–20 د مشياً).", move: "مترو + مشي", dur: "35 د", cost: 0, tag: "co" },
      { t: "20:00", p: "burj", fix: 1, title: "🏙️ At The Top 124/125", desc: "⚠️ احجز وقت 20:00 مسبقاً (بعد الغروب أرخص من وقت الذروة). المدخل من الطابق السفلي في دبي مول: كن هناك 19:45. المدينة مضاءة ليلاً.", move: "مدخل من دبي مول", dur: "1 س 15 د", cost: 173, tag: "ver" },
      { t: "21:15", p: "fountain", title: "⛲ عرض النافورة", desc: "شاهد عرض 21:30 (العروض كل 30 دقيقة حتى 23:00). أفضل مكان: جسر بحيرة البرج أو أمام Souk Al Bahar.", move: "مشي 5 د", dur: "20 د", cost: 0 },
      { t: "21:35", p: "opera", title: "🎭 دار أوبرا دبي من الخارج", desc: "على شكل قارب داو، 5 د مشياً من النافورة عبر Boulevard. صورة وعودة.", move: "مشي 5 د", dur: "15 د", cost: 0 },
      { t: "21:50", p: "mall", title: "🌴 دبي مول: Bateel وعشاء", desc: "الحوض الضخم من الخارج (ستدخل نفقه يوم الجمعة). Bateel Midas ×2 (من ≈ 50)، نظرة على Primark، ثم ساحة الطعام (25–40).", move: "مشي 10 د", dur: "45 د", cost: 50, tag: "est" },
      { t: "22:40", p: "hotel", title: "العودة بالمترو والترام", desc: "الأحمر من Burj Khalifa/Dubai Mall إلى Sobha Realty ثم الترام.", move: "مترو + ترام", dur: "55 د", cost: 0, tag: "co" }
    ]},
  { id: "wed", date: "2026-12-16", label: "الأربعاء", dm: "16 ديسمبر", title: "النخلة وبرج العرب", sub: "The View · Atlantis · Souk Madinat · Sunset Beach", hero: "view", cost: 335,
    intro: "الساحل جنوب الفندق مباشرة. اخرج من العمل في 18:00 تماماً: آخر دخول إلى The View حوالي 19:30. النخلة من الأعلى، ثم أتلانتس ليلاً، وعشاء في سوق مدينة جميرا أمام برج العرب، ثم صورة البرج من شاطئ أم سقيم. تاكسي العودة 15 دقيقة.",
    stops: [
      { t: "12:30", p: "kaak", title: "غداء: Kaak Al Manara", desc: "الكعك اللبناني.", move: "مشي 6 د", dur: "45 د", cost: 40, tag: "est" },
      { t: "18:05", p: "gateway", title: "إلى Palm Gateway", desc: "ترام محطة واحدة (Media City ← Palm Jumeirah) ثم الممر إلى المونوريل، أو مشياً 12–15 د.", move: "ترام", dur: "25 د", cost: 0, tag: "co" },
      { t: "18:30", p: "nakheel", title: "مونوريل إلى Nakheel Mall", desc: "اسأل عن تذكرة تشمل النزول في Nakheel Mall ثم الإكمال إلى Atlantis.", move: "مونوريل", dur: "20 د", cost: 20, tag: "est" },
      { t: "19:00", p: "view", fix: 1, last: "19:30", title: "🌴 The View at The Palm", desc: "⚠️ احجز وقت 19:00 مسبقاً. النخلة كاملة مضاءة من الطابق 52.", move: "مدخل من المول", dur: "1 س", cost: 105, tag: "ver" },
      { t: "20:05", p: "atlantis", title: "أتلانتس ليلاً", desc: "مونوريل Nakheel Mall ← Atlantis، ثم الواجهة المضاءة والصور. ثم تاكسي من مدخل أتلانتس إلى سوق مدينة جميرا (15–20 د).", move: "مونوريل 5 د", dur: "40 د", cost: 20, tag: "est" },
      { t: "21:00", p: "madinat", title: "سوق مدينة جميرا وبرج العرب", desc: "السوق والقنوات وأجمل إطلالة على برج العرب المضاء. 🎄 سوق عيد الميلاد هنا من 4 إلى 27 ديسمبر، الدخول مجاني (حسب منشور، تحقق). عشاء هنا (أغلى قليلاً) أو صوّر فقط وكُل في Nakheel Mall قبلها.", move: "تاكسي 15–20 د", dur: "1 س 20 د", cost: 115, tag: "est" },
      { t: "22:20", p: "sunset", title: "📸 شاطئ أم سقيم: برج العرب من الرمل", desc: "10 د مشياً من سوق مدينة جميرا إلى الشاطئ العام بجانب البرج. الصورة الشهيرة للبرج مضاءً. إن كان الشاطئ مظلماً أو مغلقاً، صوّر من الرصيف أمامه.", move: "مشي 10 د", dur: "25 د", cost: 0, tag: "ver" },
      { t: "22:50", p: "hotel", title: "العودة للفندق", desc: "تاكسي من شارع جميرا أمام الشاطئ.", move: "تاكسي 15–20 د", dur: "20 د", cost: 35, tag: "est" }
    ]},
  { id: "thu", date: "2026-12-17", label: "الخميس", dm: "17 ديسمبر", title: "دبي القديمة والأسواق", sub: "Al Seef · Grand Mosque · Abra · Gold Souk", hero: "fahidi", cost: 116, shop: true,
    intro: "دبي الحقيقية قبل الأبراج: ممشى السيف، كلها مشياً حول الخور: حي الفهيدي، العبرة الخشبية بدرهم واحد، سوق التوابل والعطور، وسوق الذهب لطلب القلادة. عشاء في أشهر مطعم كباب في دبي. اطلب توصيل القلادة إلى الفندق يوم الجمعة.",
    stops: [
      { t: "12:30", p: "joga", title: "غداء: Joga", desc: "Balanced Bowl أو راب.", move: "مشي 7 د", dur: "45 د", cost: 45, tag: "est" },
      { t: "18:05", p: "ghubaiba", title: "ترام + مترو إلى بر دبي", desc: "ترام ← Sobha Realty ← الأحمر باتجاه Centrepoint إلى BurJuman ← الأخضر إلى Sharaf DG (محطة واحدة). اركب عربة Gold.", move: "ترام + مترو", dur: "55 د", cost: 0, tag: "co" },
      { t: "19:00", p: "alseef", title: "🏮 السيف", desc: "ممشى تراثي على الخور: بيوت من الحجر المرجاني ومقاهٍ وإضاءة ليلية. 5–10 د مشياً من محطة Sharaf DG.", move: "مشي 10 د", dur: "25 د", cost: 0 },
      { t: "19:25", p: "fahidi", title: "حي الفهيدي التاريخي", desc: "أزقة البيوت القديمة وأبراج الهواء.", move: "مشي 5 د", dur: "25 د", cost: 0 },
      { t: "19:50", p: "grandmosque", title: "🕌 المسجد الكبير ببر دبي", desc: "أطول مئذنة في دبي، على طريقك إلى العبرة. صلِّ العشاء هنا إن لم تصلِّها، ثم سوق القماش حتى محطة العبرة.", move: "مشي 5 د", dur: "20 د", cost: 0 },
      { t: "20:10", p: "abraDeira", title: "⛵ العبرة إلى ديرة", desc: "قارب خشبي تقليدي عبر الخور. ادفع نقداً.", move: "عبرة", dur: "10 د", cost: 1, tag: "off" },
      { t: "20:20", p: "spicesouk", title: "🧴 سوق التوابل والعطور", desc: "البخور 20–60، الزعفران ≈ 13 AED للغرام (تحت 11 غالباً مغشوش)، دهن العود (فاوض 30–50%).", move: "مشي", dur: "35 د", cost: 0 },
      { t: "20:55", p: "goldsouk", title: "🥇 سوق الذهب: اطلب قلادة الاسم", desc: "عيار 18، حوالي 2 غ: ≈ 850–950 AED مع الضريبة. سعر الغرام ثابت حسب السوق: فاوض على أجرة الصنعة فقط. اطلب فاتورة بالوزن والعيار، والتوصيل إلى Media One يوم الجمعة.", move: "مشي 5 د", dur: "35 د", cost: 0 },
      { t: "21:30", p: "fahidi", title: "العبرة ثم عشاء Al Ustad Special Kabab", desc: "عبرة العودة إلى بر دبي ثم تاكسي قصير أو مشي إلى Al Ustad: كباب إيراني منذ 1978 (40–70). جرّب الكوبيده.", move: "عبرة + تاكسي قصير", dur: "1 س", cost: 70, tag: "est" },
      { t: "22:30", p: "hotel", title: "العودة للفندق", desc: "مترو BurJuman ← الأحمر ← Sobha Realty ← ترام (60 د)، أو تاكسي (~70) إن تأخرت. رتّب الحقائب الليلة: الجمعة ستعود متأخراً.", move: "مترو + ترام", dur: "1 س", cost: 0, tag: "co" }
    ]},
  { id: "fri", date: "2026-12-18", label: "الجمعة", dm: "18 ديسمبر", title: "مسجد جميرا والأكواريوم وSky Views", sub: "Jumeirah Mosque · Dubai Aquarium · Sky Views", hero: "jmosque", cost: 494,
    intro: "آخر ليلة: صلاة العشاء في مسجد جميرا المضاء، أشهر مساجد دبي، ثم 15 دقيقة إلى دبي مول: نفق الأكواريوم تحت أسماك القرش، والزحليقة الزجاجية في Sky Views أمام برج خليفة. التنقل كله بالتاكسي لتوفير الوقت. رتّب الحقائب ليلة الخميس. 🔁 إن فاتك برج خليفة يوم الثلاثاء فأعده الليلة بدل Sky Views.",
    stops: [
      { t: "06:30", p: "hotel", title: "فطور", desc: "", move: "—", dur: "40 د", cost: 0 },
      { t: "12:25", p: "office", title: "🕌 صلاة الجمعة 12:45", desc: "وقت موحّد في كل مساجد الإمارات منذ يناير 2026. اذهب مبكراً لتسمع الخطبة. اسأل زملاءك عن أقرب مسجد للمكتب، أو ابحث في Google Maps عن mosque: لم أتحقق من مسجد بعينه في Media City.", move: "مشي/تاكسي قصير", dur: "50 د", cost: 0, tag: "ver" },
      { t: "13:20", p: "circle", title: "غداء: Circle Cafe", desc: "Sandwich & Side أو طبق.", move: "مشي 6 د", dur: "40 د", cost: 55, tag: "est" },
      { t: "14:00", p: "office", title: "🍫 اطلب شوكولاتة FIX", desc: "من Careem Quik إلى المكتب (قطعتان، ~68 AED للقطعة، الكمية تنزل عند 14:00 و17:00) وتنفد بسرعة.", move: "—", dur: "10 د", cost: 0, tag: "ver" },
      { t: "18:05", p: "jmosque", title: "تاكسي إلى مسجد جميرا", desc: "من باب المكتب عبر شارع الشيخ زايد أو شارع جميرا.", move: "تاكسي 25–30 د", dur: "30 د", cost: 50, tag: "est" },
      { t: "18:40", p: "jmosque", title: "🕌 صلاة العشاء في مسجد جميرا", desc: "المسجد مضاء ليلاً. العشاء حوالي 18:50 (تحقق من التقويم). لباس محتشم. صوّر الواجهة من الساحة بعد الصلاة.", move: "—", dur: "35 د", cost: 0, tag: "ver" },
      { t: "19:15", p: "aquarium", title: "تاكسي إلى دبي مول", desc: "اطلب النزول عند مدخل Grand Parking أو Fashion Avenue.", move: "تاكسي 15–20 د", dur: "20 د", cost: 30, tag: "est" },
      { t: "19:35", p: "aquarium", fix: 1, last: "20:15", title: "🦈 Dubai Aquarium & Underwater Zoo", desc: "النفق الزجاجي تحت الحوض العملاق، ثم حديقة الحيوانات المائية. ⚠️ آخر دخول 20:15 حسب الموقع الرسمي سابقاً (مصادر أخرى حتى 22:15): احجز أونلاين.", move: "مشي", dur: "1 س", cost: 169, tag: "ver" },
      { t: "20:40", p: "skyviews", fix: 1, title: "🛝 Sky Views: الزحليقة والجسر الزجاجي", desc: "مرصد الطابق 52 والزحليقة الزجاجية في الهواء (≈80 مع الزحليقة). ⚠️ مصدر يقول المرصد حتى 22:00 وآخر يقول آخر دخول 19:00: تحقق قبل الحجز.", move: "مشي 12 د", dur: "55 د", cost: 80, tag: "ver" },
      { t: "21:35", p: "mall", title: "عشاء سريع في دبي مول", desc: "ساحة الطعام (25–40). النافورة رأيتها يوم الثلاثاء: إن صادفت عرض 22:00 فشاهده في طريقك.", move: "مشي 10 د", dur: "30 د", cost: 40, tag: "est" },
      { t: "22:05", p: "hotel", title: "تاكسي مباشر إلى الفندق", desc: "من موقف تاكسي دبي مول.", move: "تاكسي 25 د", dur: "25 د", cost: 70, tag: "est" },
      { t: "22:30", p: "hotel", title: "🧳 آخر ترتيب ونوم", desc: "تأكد من وصول القلادة. اليدوية: PS5، القلادة، الشوكولاتة. المسجلة: العطور ملفوفة، Bateel، الملابس، الزعفران. سدّد فاتورة Media One الليلة (≈ 3,440 AED) واطلب الفاتورة باسمك للشركة. نوم 23:00، الاستيقاظ 02:00.", move: "—", dur: "30 د", cost: 0 }
    ]},
  { id: "sat", date: "2026-12-19", label: "السبت", dm: "19 ديسمبر", title: "العودة", sub: "DXB · Tax Free · Duty Free · رحلة 07:00", hero: "airport", cost: 85,
    intro: "تاكسي ليلي بلا رسوم سالك. وصول 4 ساعات قبل الإقلاع لاسترجاع الضريبة والمنطقة الحرة.",
    stops: [
      { t: "02:00", p: "hotel", title: "الاستيقاظ", desc: "", move: "—", dur: "30 د", cost: 0 },
      { t: "02:30", p: "dxb", title: "تاكسي إلى المطار", desc: "لا مترو قبل 05:00 يوم السبت. ⚠️ تحقق من رقم المبنى حسب شركة الطيران.", move: "تاكسي 25–30 د", dur: "30 د", cost: 85, tag: "est" },
      { t: "03:00", p: "dxb", title: "تسجيل الحقائب والأمن", desc: "", move: "—", dur: "30 د", cost: 0 },
      { t: "03:30", p: "dxb", title: "استرجاع الضريبة (Planet)", desc: "امسح الفواتير في نقطة Planet.", move: "—", dur: "30 د", cost: 0 },
      { t: "04:00", p: "dxb", title: "🧴 Dubai Duty Free", desc: "عطر لزوجتك: قارن بسعر Sephora في المدينة (Sauvage ≈ 445). Gift Sets أوفر. تخفيض 25% السنوي عادة يوم 20 ديسمبر، بعد سفرك بيوم. لا تفتح الكيس المختوم قبل المغرب.", move: "—", dur: "2 س", cost: 0 },
      { t: "06:15", p: "dxb", title: "البوابة", desc: "", move: "—", dur: "45 د", cost: 0 },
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
  "سؤال الشركة عن تعويض Nol وتاكسي العودة إلى المطار (تاكسي الوصول على الشركة: احتفظ بالإيصال)",
  "حجز Ski Dubai Snow Plus (اختر Snow Bullet) — الأحد 11:00",
  "حجز عشاء قارب الداو في المارينا — الأحد 19:45 (مع العشاء)",
  "حجز Dubai Aquarium — الجمعة 19:35 (والتحقق من آخر دخول)",
  "حجز Sky Views مع الزحليقة — الجمعة 20:40 (والتحقق من آخر دخول)",
  "حجز The View — الأربعاء 19:00",
  "التحقق من وزن الأمتعة المسموح في التذكرة (للمشتريات)",
  "تنزيل تطبيق Planet لاسترجاع ضريبة المشتريات",
  "حجز برج خليفة At The Top — الثلاثاء 20:00",
  "محوّل كهرباء نوع G (المقبس البريطاني) + شاحن متنقل",
  "تذكرة القرية العالمية للاثنين من الموقع الرسمي أو التطبيق",
  "التأكد من مبنى المطار للوصول والمغادرة",
  "تفعيل البطاقة للدفع الدولي + 300 AED نقداً",
  "تنزيل S'hail وCareem (Quik وHala) وNoon وZed وخريطة دبي بدون إنترنت",
  "التحقق من التأشيرة والجواز",
  "Nol Gold (25 AED) من محطة ترام Media City أو مترو Sobha Realty صباح الأحد، واشحنها بـ 100 (الرحلة بضعف ثمن Silver)",
  "قبل الأحد: التحقق في aindubai.com هل أُعيد فتح عين دبي",
  "إن أردت PS5: الاتصال بـ Sharaf DG وVirgin وJumbo لمعرفة المخزون، وشراء كابل أوروبي (شكل 8) في المغرب",
  "شراء الحلويات المغربية للزملاء — 11 ديسمبر"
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
  { day: "sun", title: "الأحد · مول الإمارات وسكي دبي ثم JBR", area: "Al Barsha · JBR · Marina", items: [
    { n: "Mall of the Emirates food court", what: "غداء سريع أمام Ski Dubai", lo: 25, hi: 40, q: "Mall of the Emirates food court" },
    { n: "عشاء قارب الداو", what: "بوفيه مشمول في التذكرة عادة: تأكد عند الحجز", lo: 100, hi: 200, q: "Dubai Marina dhow cruise dinner", ver: 1 } ],
    tip: "وجبة خفيفة فقط قبل القارب: العشاء فيه." },
  { day: "mon", title: "الاثنين · القرية العالمية", area: "Global Village", items: [
    { n: "أكشاك القرية العالمية", what: "أكل من كل البلدان: كباب تركي، أكل شارع", lo: 30, hi: 60, q: "Global Village Dubai" },
    { n: "🍩 لقيمات + شاي كرك", what: "حلوى إماراتية مقلية بدبس التمر، وشاي بالحليب والهيل: الذوق الإماراتي الذي يُسأل عنه", lo: 10, hi: 25, q: "Luqaimat Global Village Dubai" } ],
    tip: "جرّب أكثر من كشك بحصص صغيرة." },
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
    tip: "أرخص مناطق دبي للأكل. Al Ustad هو عشاء البرنامج." },
  { day: "fri", title: "الجمعة · دبي مول", area: "Downtown", items: [
    { n: "Dubai Mall food court", what: "عشرات السلاسل، الأسرع قبل التاكسي", lo: 25, hi: 40, q: "Dubai Mall food court" } ],
    tip: "عشاء سريع ثم الفندق: الطائرة 07:00." }
];

/* Temporary: hotel search 12–19 Dec 2026. Price levels are rough December estimates, not quotes. lvl: 1 near budget, 2 borderline, 3 usually above. */
window.HOTELSRCH = {
  checkin: "2026-12-12", checkout: "2026-12-19", nights: 7, budgetUsd: 150,
  list: [
    { k: "avani", n: "Avani+ Palm View Dubai Hotel & Suites", st: 5, area: "Dubai Media City", lat: 25.0987809, lng: 55.1567688, lvl: 1, bf: "الفطور غالباً إضافي (~125 AED). اختر سعراً «Breakfast included».", note: "5 نجوم ملاصق لمكتبك تقريباً، وعادة أرخص من فنادق 5 نجوم الأخرى." },
,
    { k: "pullman", n: "Pullman Dubai Jumeirah Lakes Towers", st: 5, area: "JLT", lat: 25.0798234, lng: 55.1499296, lvl: 2, bf: "أسعار مع الفطور متوفرة عادة.", note: "قرب محطة مترو DMCC، والترام قريب." },
    { k: "taj", n: "Taj Jumeirah Lakes Towers", st: 5, area: "JLT", lat: 25.0803893, lng: 55.1541773, lvl: 2, bf: "تحقق من خيار الفطور.", note: "فندق هادئ على البحيرة." },
    { k: "movenpick", n: "Mövenpick Hotel Jumeirah Lakes Towers", st: 5, area: "JLT", lat: 25.0658825, lng: 55.1381325, lvl: 1, bf: "فطور Mövenpick مشهور؛ اختر سعراً يشمله.", note: "أبعد قليلاً، قرب مترو Jumeirah Lakes Towers." },
    { k: "bonnington", n: "Bonnington Jumeirah Lakes Towers", st: 5, area: "JLT", lat: 25.0673661, lng: 55.1419057, lvl: 1, bf: "أسعار مع الفطور متوفرة عادة.", note: "متصل بمحطة مترو JLT." },
    { k: "radbarsha", n: "Radisson Blu Hotel, Dubai Barsha Heights", st: 5, area: "Barsha Heights (ex Media Rotana)", lat: 25.0996943, lng: 55.1793175, lvl: 1, bf: "بعض الأسعار تشمل الفطور.", note: "قرب مترو Dubai Internet City؛ 10 د تاكسي للمكتب." },
    { k: "grandmil", n: "Grand Millennium Dubai", st: 5, area: "Barsha Heights", lat: 25.0979, lng: 55.1776, lvl: 1, bf: "أسعار مع الفطور متوفرة عادة.", note: "قرب مترو Dubai Internet City." },
    { k: "royalcentral", n: "Royal Central Hotel The Palm", st: 5, area: "Palm Jumeirah", lat: 25.1259127, lng: 55.153129, lvl: 2, bf: "تحقق من خيار الفطور.", note: "على النخلة، 15 د تاكسي للمكتب." },
    { k: "mediaone", n: "Media One Hotel", st: 4, area: "Dubai Media City", lat: 25.0897789, lng: 55.1525559, lvl: 1, bf: "أسعار مع الفطور متوفرة عادة.", note: "حجزك الحالي: Hip Room Queen مع الفطور، ≈ 491 AED لليلة." },
    { k: "lemeridien", n: "Le Méridien Mina Seyahi Beach Resort & Waterpark", st: 5, area: "Al Sufouh (شاطئ)", lat: 25.0919543, lng: 55.1471757, lvl: 3, bf: "منتجع؛ الفطور غالباً مشمول في عروض المنتجع.", note: "شاطئ خاص، قريب جداً، لكن ديسمبر غالي." },
    { k: "westin", n: "The Westin Dubai Mina Seyahi Beach Resort", st: 5, area: "Al Sufouh (شاطئ)", lat: 25.0929939, lng: 55.148868, lvl: 3, bf: "تحقق من خيار الفطور.", note: "منتجع شاطئي قريب جداً، غالباً فوق الميزانية." },
    { k: "hiltonpalm", n: "Hilton Dubai Palm Jumeirah", st: 5, area: "Palm Jumeirah", lat: 25.1055436, lng: 55.147101, lvl: 3, bf: "تحقق من خيار الفطور.", note: "شاطئ على جذع النخلة، غالباً فوق الميزانية." },
    { k: "dukes", n: "Dukes The Palm, a Royal Hideaway Hotel", st: 5, area: "Palm Jumeirah", lat: 25.1120798, lng: 55.1377278, lvl: 3, bf: "تحقق من خيار الفطور.", note: "شوهد بحوالي 500 USD في ديسمبر على Expedia." },
    { k: "arjaan", n: "Arjaan by Rotana – Dubai Media City", st: 4, area: "Dubai Media City", lat: 25.0959964, lng: 55.1535793, lvl: 1, bf: "كان ممتلئاً.", note: "اخترته أولاً لكنه ممتلئ، فبقي الحجز في Media One." }
  ]
};
