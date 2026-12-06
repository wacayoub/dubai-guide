/* Duty Free + online shopping content. tag: off = official source, ver = guides/resellers, est = estimate. */
window.DUTY = {
  flight: "2026-12-19T07:00:00+04:00",
  plan: [
    { t: "02:30", h: "Taxi to DXB", d: "من الفندق. سالك مجاني 1–6 صباحاً." },
    { t: "03:00", h: "Check-in + Planet VAT refund", d: "إن كانت مشتريات المدينة في الحقيبة المشحونة، اعمل استرداد الضريبة (Planet) قبل تسليم الحقيبة. اسأل في نقطة Planet للتأكد.", tag: "ver" },
    { t: "03:45", h: "Passport control + security", d: "الجوازات والتفتيش. احتفظ ببطاقة الصعود في الهاتف وورقياً." },
    { t: "04:15", h: "Collect online order (Click & Collect)", d: "إن طلبت أونلاين: عدّاد Webshop في منطقة المغادرة، مع الجواز وبطاقة الصعود ورقم الطلب.", tag: "ver" },
    { t: "04:30", h: "Dubai Duty Free", d: "ساعة ونصف للتسوق. قارن الأسعار مع ما سجلته في المدينة قبل الشراء." },
    { t: "06:00", h: "Go to gate", d: "تحقق من رقم البوابة: بعض البوابات تحتاج قطار داخلي أو مشياً طويلاً. البوابة تُغلق عادةً 20–40 د قبل الإقلاع." },
    { t: "07:00", h: "Take-off", d: "نوم في الطائرة." }
  ],
  where: [
    { k: "T1", h: "Terminal 1", d: "Concourses C و D (حسب الأدلة). عدة فروع لـ Travelex للصرف." },
    { k: "T2", h: "Terminal 2", d: "Concourses B و E (حسب الأدلة)." },
    { k: "T3", h: "Terminal 3", d: "Concourses A و B و C (حسب الأدلة). طيران Emirates." }
  ],
  online: [
    "ادخل dubaidutyfree.com وابحث عن المنتج وأضفه للسلة.",
    "أدخل رقم رحلتك وتاريخها: يحدد الموقع عدّاد الاستلام تلقائياً حسب المبنى.",
    "ادفع بالبطاقة. احتفظ برقم الطلب في الهاتف.",
    "استلم الطلب من عدّاد Webshop / Click & Collect في المغادرة، مع الجواز وبطاقة الصعود.",
    "المصادر لا تتفق على المهلة: من 14 يوماً قبل الرحلة إلى بضع ساعات قبلها، والاستلام جاهز عادة قبل الرحلة بـ 3 ساعات. تحقق في الموقع.",
    "دليل قديم (2018) يذكر خصماً إضافياً 5% على الطلب أونلاين، لا يُجمع مع العروض الأخرى. تحقق إن كان ما زال قائماً."
  ],
  buy: [
    { h: "العطور", d: "الأكثر ذكراً كصفقة جيدة (Dior Sauvage، Hermès…). قارن مع Sephora والمولات أثناء مهرجان التسوق.", ok: true },
    { h: "الشوكولاتة والتمر والهدايا", d: "هدايا سهلة في آخر لحظة. التمر أرخص غالباً في Carrefour بالمدينة.", ok: true },
    { h: "مستحضرات التجميل", d: "عروض 20–50% أحياناً حسب الأدلة. قارن أولاً.", ok: true },
    { h: "الإلكترونيات", d: "ليست دائماً أرخص من المدينة. قارن السعر والضمان الدولي قبل الشراء.", ok: false },
    { h: "الملابس والأحذية", d: "اشترِها في Dubai Outlet Mall يوم الأحد بعد الظهر: أرخص بكثير من المطار غالباً.", ok: false }
  ],
  // Morocco customs, returning traveller (ADII guide). Verify on douane.gov.ma.
  morocco: [
    { k: "perfume", h: "عطر (Parfum)", lim: 150, unit: "ml" },
    { k: "edt", h: "ماء عطر (Eau de toilette)", lim: 250, unit: "ml" },
    { k: "gifts", h: "هدايا غير تجارية (القيمة الإجمالية)", lim: 2000, unit: "MAD" },
    { k: "tobacco", h: "تبغ مصنّع", lim: 200, unit: "g" },
    { k: "spirits", h: "مشروبات روحية", lim: 1, unit: "L" },
    { k: "wine", h: "نبيذ", lim: 1, unit: "L" }
  ],
  uae: "عند الوصول إلى الإمارات: هدايا بقيمة حتى 3,000 AED معفاة، و400 سيجارة حسب Dubai Customs (أكتوبر 2026).",
  bring: [
    "جواز السفر",
    "بطاقة الصعود (ورقية + في الهاتف)",
    "البطاقة الدولية مفعّلة + قليل من AED",
    "رقم طلب Click & Collect (إن طلبت أونلاين)",
    "فواتير مشتريات المدينة + تطبيق Planet لاسترداد الضريبة",
    "قائمة الأسعار التي سجلتها في المدينة (في هذه الصفحة)",
    "حقيبة يد بمساحة فارغة للمشتريات",
    "معرفة رقم المبنى والبوابة"
  ],
  links: [
    { n: "Dubai Duty Free (official)", u: "https://www.dubaidutyfree.com/" },
    { n: "Moroccan Customs (ADII)", u: "https://www.douane.gov.ma/" },
    { n: "UAE tourist VAT refund (FTA)", u: "https://tax.gov.ae/en/services/tourist.vat.refunds.aspx" }
  ]
};

window.ONLINE = {
  stores: [
    { n: "Amazon.ae", what: "كل شيء، توصيل سريع", url: "https://www.amazon.ae/s?k={q}" },
    { n: "Noon", what: "كل شيء؛ مؤهل لاسترداد الضريبة للسياح", url: "https://www.noon.com/uae-en/search/?q={q}", vat: true },
    { n: "Namshi", what: "ملابس وأحذية، أكثر من 1,200 ماركة", url: "https://www.namshi.com/uae-en/search?q={q}" },
    { n: "AIVI (ex 6thStreet)", what: "ماركات ملابس ورياضة", url: "https://en-ae.aivi.com/catalogsearch/result/?q={q}" },
    { n: "Brands For Less", what: "ماركات بأسعار مخفّضة", url: "https://www.brandsforless.com/en-ae/search/?q={q}" },
    { n: "Dubai Duty Free", what: "للطلب والاستلام في المطار", url: "https://www.google.com/search?q=site%3Adubaidutyfree.com+{q}" },
    { n: "Google Shopping UAE", what: "قارن السعر بين كل المتاجر", url: "https://www.google.com/search?tbm=shop&gl=ae&q={q}" }
  ],
  quick: ["Nike shoes", "Adidas", "Tommy Hilfiger polo", "Calvin Klein jeans", "Samsonite suitcase", "Dior Sauvage", "oud perfume", "Casio watch", "dates gift box"],
  tips: [
    { h: "التوصيل إلى الفندق", t: "اكتب عنوان الفندق بالإنجليزية واسمك كما في الحجز، وأخبر الاستقبال أنك تنتظر طرداً. اطلب حتى الأربعاء 16 ديسمبر، واختر تاريخ توصيل لا يتجاوز الخميس 17 ديسمبر.", tag: "est" },
    { h: "الدفع ببطاقة مغربية", t: "مخصص التجارة الإلكترونية حوالي 20,000 MAD سنوياً حسب تعليمات 2026. ادفع بـ AED. بعض المتاجر قد ترفض البطاقات الأجنبية: جرّب أولاً بمبلغ صغير.", tag: "ver" },
    { h: "استرداد الضريبة على Noon", t: "مشتريات Noon مؤهلة لاسترداد الضريبة للسياح عبر Planet (FTA)، بحد أدنى 250 AED للفاتورة قبل الضريبة. احتفظ بالفاتورة واحمل المنتج معك عند المغادرة.", tag: "off" },
    { h: "قارن قبل الشراء", t: "استعمل Google Shopping UAE لمقارنة نفس المنتج بين المتاجر، وسجّل السعر في قائمة المراقبة أسفله.", tag: "est" }
  ]
};
