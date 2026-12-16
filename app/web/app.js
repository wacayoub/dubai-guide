(function () {
  "use strict";
  var T = window.TRIP, P = window.PLACES, D = window.DAYS, M = window.MEDIA || {};
  var X = window.EXPLORE || [], CATS = window.CATS || [], MONEY = window.MONEY || { usdPeg: 3.6725, tips: [] };
  var app = document.getElementById("app");
  (function () { var h = null; try { h = JSON.parse(load("hotelSel") || "null"); } catch (e) {}
    if (h && h.lat && h.k !== "mediaone") { P.hotel.lat = h.lat; P.hotel.lng = h.lng; P.hotel.en = h.n; P.hotel.ar = h.n; P.hotel.about = "فندقك الجديد (اخترته في صفحة حجز الفندق)."; P.hotel.link = null; T.hotel.name = h.n; T.hotel.addrEn = h.n + ", " + h.area + ", Dubai"; T.hotel.addrAr = h.n + " — " + h.area; } })();
  var maps = [];
  var showB = load("showB") === "1";
  var DAY_COLORS = { sun: "#0e7a78", mon: "#2f6fb0", tue: "#b0472f", wed: "#7a4fb0", thu: "#a27a12", fri: "#c0397a", sat: "#5d6f72" };
  var CAT_COLORS = { sight: "#b0472f", sea: "#2f6fb0", old: "#a27a12", museum: "#7a4fb0", fun: "#c0397a", mall: "#0e7a78" };
  var TAGS = { off: ["رسمي", "t-off"], ver: ["يحتاج تحقق", "t-ver"], est: ["تقدير", "t-est"], opt: ["خطة B", "t-opt"], co: ["على الشركة", "t-co"], press: ["إعلان رسمي/صحافة", "t-off"], closed: ["مغلق", "t-ver"] };
  var LUNCH = { falafel: 1, taqado: 1, kaak: 1, joga: 1, circle: 1 };
  var ICON = {
    back: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
    nav: '<svg viewBox="0 0 24 24"><path d="M3 11l18-8-8 18-2-8z"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.3-7-11a7 7 0 0 1 14 0c0 4.7-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>',
    loc: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="7"/></svg>',
    ext: '<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    copy: '<svg viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    walk: '<svg viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6 3 3v3M7 12l3-4 4 1 2 3M12 15l-1-6"/></svg>',
    rail: '<svg viewBox="0 0 24 24"><rect x="6" y="3" width="12" height="13" rx="3"/><path d="M6 11h12M9 20l-2 2M15 20l2 2M9 16v4M15 16v4"/></svg>',
    car: '<svg viewBox="0 0 24 24"><path d="M5 16l1.5-5a2 2 0 0 1 2-1.5h7a2 2 0 0 1 2 1.5L19 16"/><rect x="3" y="16" width="18" height="4" rx="1.5"/><path d="M7 20v1.5M17 20v1.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>'
  };

  function load(k) { try { return localStorage.getItem("dg-" + k); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem("dg-" + k, v); } catch (e) {} }
  /* ---------- Nol card class: Silver or Gold, always the user's choice ---------- */
  var NOL = load("nol") === "gold" ? "gold" : "silver";
  var NOLF = { silver: [3, 5, 7.5], gold: [6, 10, 15] };
  function applyNol() { (window.DAYS || []).concat(typeof D !== "undefined" ? D : []).forEach(function (d) { d.stops.forEach(function (s) { if (s.nol) s.cost = s.nol[NOL === "gold" ? 1 : 0]; }); }); }
  function nolSw() { return '<span class="nolsw">' + ["silver", "gold"].map(function (k) { return '<button class="btn sm' + (NOL === k ? "" : " ghost") + '" data-nol="' + k + '">💳 ' + (k === "gold" ? "Gold" : "Silver") + "</button>"; }).join("") + "</span>"; }
  function nolHtml() {
    var s = NOLF.silver, g = NOLF.gold;
    return '<section class="sec"><div class="sec-h"><h2>💳 بطاقة Nol: Silver أو Gold</h2><span>اختيارك يُحفظ</span></div><div class="card">' + nolSw() +
      '<div class="tblwrap" style="margin-top:10px"><table class="t"><tr><th>الرحلة</th><th>Silver</th><th>Gold</th></tr>' +
      "<tr><td>البطاقة</td><td class=\"num\">25 (19 رصيد)</td><td class=\"num\">25 (19 رصيد)</td></tr>" +
      "<tr><td>داخل منطقة واحدة</td><td class=\"num\">" + s[0] + '</td><td class="num">' + g[0] + "</td></tr>" +
      "<tr><td>منطقتان متجاورتان</td><td class=\"num\">" + s[1] + '</td><td class="num">' + g[1] + "</td></tr>" +
      "<tr><td>أكثر من منطقتين</td><td class=\"num\">" + s[2] + '</td><td class="num">' + g[2] + "</td></tr>" +
      "<tr><td>العربة</td><td>العادية</td><td>Gold Class في المقدمة، أهدأ</td></tr></table></div>" +
      '<p class="fine" style="margin:10px 0 0">بالدرهم الإماراتي لكل رحلة (حسب أدلة 2026، تحقق في S\'hail). الترام والمترو في رحلة واحدة خلال 30 د = أجرة واحدة. الأحد على حسابك: Silver ≈ 27 · Gold ≈ 48 مع البطاقة. الاثنين–الجمعة على الشركة. ⚠️ لا تدخل عربة Gold ببطاقة Silver: غرامة.</p></div></section>';
  }
  function setNol(k) { NOL = k === "gold" ? "gold" : "silver"; save("nol", NOL); applyNol(); var y = window.scrollY; route(); window.scrollTo(0, y); toast("بطاقة Nol: " + (NOL === "gold" ? "Gold" : "Silver")); }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-nol]"); if (b) { e.preventDefault(); setNol(b.getAttribute("data-nol")); } });
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(n) { return Math.round(n).toLocaleString("en-US"); }
  function fmt1(n) { return (Math.round(n * 10) / 10).toLocaleString("en-US"); }
  function mad(aed) { return aed * T.rate; }
  function usd(aed) { return aed / MONEY.usdPeg; }
  /* Every price in three currencies: AED · MAD · USD */
  function money(aed, cls) {
    if (aed === 0) return '<span class="money free">Free · مجاني</span>';
    if (aed == null) return '<span class="money">السعر غير معروف</span>';
    return '<span class="money ' + (cls || "") + '"><b>' + fmt(aed) + ' AED</b><i>' + fmt(mad(aed)) + ' MAD</i><i>' + fmt(usd(aed)) + " USD</i></span>";
  }
  function moneyRange(lo, hi) {
    function r(a, b) { var x = fmt(a), y = fmt(b); return x === y ? x : x + "–" + y; }
    return '<span class="money"><b>' + r(lo, hi) + ' AED</b><i>' + r(mad(lo), mad(hi)) + ' MAD</i><i>' + r(usd(lo), usd(hi)) + " USD</i></span>";
  }
  function imgOf(key) { return key && M[key] ? M[key].img : null; }
  function photo(key) { var src = imgOf(key); return src ? '<img src="' + src + '" alt="" loading="lazy" decoding="async">' : ""; }
  function creditOf(key) { var m = M[key]; return m && m.credit ? "صورة: " + m.credit : ""; }
  function personal(s) { return s.cost > 0 && s.tag !== "co" && s.tag !== "opt"; }
  function dayTotal(d) { return d.stops.reduce(function (a, s) { return a + (personal(s) ? s.cost : 0); }, 0); }
  function mode(s) { return /تاكسي|سيارة/.test(s.move) ? "driving" : /ترام|مترو|مونوريل|عبرة|باص/.test(s.move) ? "transit" : "walking"; }
  function dirUrl(lat, lng, m) { return "https://www.google.com/maps/dir/?api=1&destination=" + lat + "," + lng + "&travelmode=" + (m || "walking"); }
  function dirTo(key, m) { var p = P[key]; return dirUrl(p.lat, p.lng, m); }
  function searchUrl(lat, lng) { return "https://www.google.com/maps/search/?api=1&query=" + lat + "," + lng; }
  function toast(msg) { var t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 2200); }
  function copy(text) {
    var done = function () { toast("تم النسخ"); };
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast("انسخ النص يدوياً"); }
      ta.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
  }

  /* ---------- distances & transport estimates ---------- */
  function km(a, b) {
    var R = 6371, dLat = (b.lat - a.lat) * Math.PI / 180, dLng = (b.lng - a.lng) * Math.PI / 180;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(x));
  }
  function round5(n) { return Math.max(5, Math.round(n / 5) * 5); }
  /* RTA taxi: flag 5 day / 5.5 night (street), 25 from DXB, ~2.2 AED/km, min 12. Careem/Uber ~ +15–30%. */
  function taxiEst(a, b, hour, fromAirport) {
    var road = km(a, b) * 1.35, night = hour >= 22 || hour < 6;
    var flag = fromAirport ? 25 : (night ? 5.5 : 5);
    var lo = Math.max(12, flag + 2.14 * road), hi = Math.max(12, flag + 2.45 * road);
    var salik = road > 8 && !(hour >= 1 && hour < 6);
    var mins = round5(road / (road > 10 ? (night ? 70 : 48) : (night ? 35 : 25)) * 60 + 4);
    return { lo: Math.round(lo), hi: Math.round(hi + (salik ? 6 : 0)), mins: mins, km: road, salik: salik };
  }
  function walkEst(a, b) { var d = km(a, b) * 1.3; return { km: d, mins: Math.max(2, Math.round(d / 4.8 * 60)) }; }
  function parseMin(dur) { var m = /(\d+)\s*د/.exec(dur || ""), h = /(\d+(?:\.\d+)?)\s*س/.exec(dur || ""); return (h ? parseFloat(h[1]) * 60 : 0) + (m ? +m[1] : 0); }

  function endT(s) {
    var m = parseMin(s.dur); if (!m) return "";
    var p = s.t.split(":"), x = (+p[0] * 60 + +p[1] + m) % 1440;
    return ("0" + Math.floor(x / 60)).slice(-2) + ":" + ("0" + x % 60).slice(-2);
  }
  /* Public transport estimate: Dubai Tram (Marina/JBR/Media City), Red line, Green line (old Dubai). */
  var NO_RAIL = { bluewaters: 1, aindubai: 1, atlantis: 1, view: 1, nakheel: 1, kite: 1, burjalarab: 1, madinat: 1, gv: 1, desert: 1, miracle: 1, outlet: 1, dragon: 1 };
  var STN_WALK = { bluewaters: 10, aindubai: 10, frame: 12, mall: 12, fountain: 15, burj: 12, soukbahar: 15, naif: 8, alseef: 10, fahidi: 5, goldsouk: 6, spicesouk: 5, jbr: 3, marinamall: 3, hotel: 7, office: 5 };
  function zoneOf(p) { return p.lat < 25.105 && p.lng < 55.165 ? "tram" : p.lat > 25.255 && p.lng > 55.285 && p.lng < 55.33 ? "green" : "red"; }
  function railEst(a, b, h) {
    if ((a.key && NO_RAIL[a.key]) || (b.key && NO_RAIL[b.key])) return { ok: false, why: "لا ترام ولا مترو قريب" };
    if (h < 6 || h >= 24) return { ok: false, why: "المترو والترام متوقفان الآن" };
    var za = zoneOf(a), zb = zoneOf(b), tr = za === zb ? 0 : (za === "green" || zb === "green") && (za === "tram" || zb === "tram") ? 2 : 1;
    var road = km(a, b) * 1.3, speed = za === "tram" && zb === "tram" ? 18 : 38;
    var mins = 10 + (STN_WALK[a.key] || 0) + (STN_WALK[b.key] || 0) + road / speed * 60 + tr * 8;
    return { ok: true, mins: round5(mins), tr: tr, line: tr === 0 ? (za === "tram" ? "ترام" : "مترو") : za === "tram" || zb === "tram" ? "ترام + مترو" : "مترو" };
  }
  /* Which way is best: walk if short, else rail unless it is much longer / too many changes, else taxi. */
  function legRec(a, b, h, mv, co) {
    var w = walkEst(a, b), t = taxiEst(a, b, h, a.key === "dxb"), r = railEst(a, b, h);
    var tm = /تاكسي\s*(\d+)(?:–(\d+))?\s*د/.exec(mv || ""); if (tm) t.mins = +(tm[2] || tm[1]);
    if (w.mins > 15 && /مونوريل/.test(mv || "")) r = { ok: true, mins: 10, tr: 0, line: "Monorail", fixed: "20 AED" };
    else if (w.mins > 15 && /عبرة/.test(mv || "")) r = { ok: true, mins: 10, tr: 0, line: "Abra", fixed: "1 AED" };
    var best;
    if (w.mins <= 20 || ((/^مشي/.test(mv || "") || !mv || mv === "—") && w.mins <= 30)) best = "walk";
    else if (r.ok && (r.fixed || r.mins <= t.mins + (co ? 30 : 12) - (r.tr >= 2 && !co ? 10 : 0))) best = "rail";
    else best = "taxi";
    return { walk: w, taxi: t, rail: r, best: best };
  }
  function legOptions(fromKey, s, hour) {
    var a = placeObj(fromKey), b = placeObj(s.p); if (!a || !b || km(a, b) < 0.15) return null;
    var rec = legRec(a, b, hour, s.move, s.tag === "co");
    if (rec.rail.ok && !rec.rail.fixed && /ترام|مترو/.test(s.move || "") && /^(ترام|مترو|العودة)/.test(s.title) && parseMin(s.dur)) {
      rec.rail.mins = parseMin(s.dur);
      if (rec.best !== "walk") rec.best = rec.rail.mins <= rec.taxi.mins + (s.tag === "co" ? 30 : 12) - (rec.rail.tr >= 2 && s.tag !== "co" ? 10 : 0) ? "rail" : "taxi";
    }
    return { from: fromKey, rec: rec, opts: goOptions(P[fromKey], P[s.p], hour, s.move, s.tag === "co", fromKey === "dxb") };
  }
  /* One tappable line under each stop: the planned way (or the cheapest) + "Go" sheet. */
  function legHtml(leg, s) {
    if (!leg || !leg.opts.length) return "";
    var R = leg.rec, co = s.tag === "co", chips = [];
    function chip(kind, ic, label, mins, price) {
      return '<span class="lgo ' + (R.best === kind ? "rec" : "alt") + '">' + ICON[ic] + "<b>" + label + "</b><i>" + (mins ? mins + " د" : "") + (price ? " · " + price : "") + "</i>" + (R.best === kind ? "<u>✓ الأنسب</u>" : "") + "</span>";
    }
    if (R.walk.km <= 2.5) chips.push(chip("walk", "walk", "مشياً", R.walk.mins, "مجاني"));
    if (R.rail.ok && (R.walk.mins > 20 || R.rail.fixed)) chips.push(chip("rail", "rail", R.rail.line + (R.rail.tr ? " (" + R.rail.tr + " تبديل)" : ""), R.rail.mins, R.rail.fixed || (co ? "Gold · الشركة؟" : "Gold 6–15 AED")));
    else if (!R.rail.ok && R.walk.mins > 20) chips.push('<span class="lgo alt">' + ICON.rail + "<b>ترام / مترو</b><i>" + R.rail.why + "</i></span>");
    if (R.walk.mins > 10 && km(P[leg.from], P[s.p]) > 0.6) chips.push(chip("taxi", "car", "تاكسي", R.taxi.mins, R.taxi.lo + "–" + R.taxi.hi + " AED"));
    return '<button class="legline lg2" data-go="' + s.p + '" data-from="' + leg.from + '" data-h="' + parseInt(s.t, 10) + '" data-mv="' + esc(s.move || "") + '" data-co="' + (co ? 1 : "") + '">' +
      '<span class="lgs">' + (chips.filter(function (c) { return c.indexOf('lgo rec') > 0; })[0] || chips[0] || "") + '<em class="lgm">خيارات أخرى ‹</em></span></button>';
  }

  /* ---------- route geometry: stations + coloured segments (schematic straight lines) ---------- */
  var RMAP = {};
  var STN = { mctram: [25.0960, 55.1535, "محطة ترام Dubai Media City"], mttram: [25.0868, 55.1468, "محطة ترام Marina Towers ⚠️ موقع تقريبي"], pjtram: [25.1011, 55.1586, "محطة ترام Palm Jumeirah"], sobha: [25.07994, 55.14754, "ترام Dubai Marina + مترو Sobha Realty"], mmtram: [25.07588, 55.14167, "ترام Dubai Marina Mall"], moem: [25.1211, 55.2007, "مترو Mall of the Emirates"], moebus: [25.12017, 55.19963, "محطة باصات Mall of the Emirates"], imkt: [25.11477, 55.19089, "مترو InsuranceMarket"], burjm: [25.2549, 55.3045, "مترو BurJuman (تبديل)"], sdg: [25.25821, 55.29748, "مترو Sharaf DG"], ibnm: [25.0447, 55.1190, "مترو Ibn Battuta"], bdabra: [25.26469, 55.29304, "محطة عبرة بر دبي"], gsm: [25.2722, 55.3018, "مترو Gold Souk"], alras: [25.2688, 55.2942, "مترو Al Ras ⚠️ موقع تقريبي"], unionm: [25.2662, 55.3130, "مترو Union (تبديل)"], baniyas: [25.2694, 55.3077, "مترو Baniyas Square ⚠️ موقع تقريبي"], rigga: [25.26335, 55.32389, "مترو Al Rigga"] };
  function ptOf(k) { if (STN[k]) return [STN[k][0], STN[k][1]]; var p = P[k]; return p ? [p.lat, p.lng] : null; }
  function legSegs(s, fromKey) {
    var cur = ptOf(fromKey), out = []; if (!cur || !s.steps) return out;
    s.steps.forEach(function (x, i) { var end = x[4] ? ptOf(x[4]) : (i === s.steps.length - 1 ? ptOf(s.p) : null); if (!end) return; out.push({ m: x[0], a: cur, b: end, k: x[4] }); cur = end; });
    return out;
  }
  function drawSegs(map, segs) {
    var all = [];
    segs.forEach(function (g) {
      var k = STEP[g.m] || STEP.walk, w = g.m === "walk";
      if (!w) L.polyline([g.a, g.b], { color: "#fff", weight: 8, opacity: .9 }).addTo(map);
      L.polyline([g.a, g.b], { color: k[1], weight: w ? 3 : 5, opacity: .95, dashArray: w ? "2 7" : null }).addTo(map);
      if (g.k && STN[g.k]) L.circleMarker(g.b, { radius: 5, color: "#fff", weight: 2, fillColor: k[1], fillOpacity: 1 }).bindTooltip(STN[g.k][2]).addTo(map);
      all.push(g.a, g.b);
    });
    return all;
  }
  function bindRouteMaps() {
    app.querySelectorAll("details.route").forEach(function (dt) {
      function init() {
        var el = dt.querySelector(".rmap"); if (!el || el._m || !dt.open || !window.L) return;
        var r = RMAP[el.getAttribute("data-rmap")]; if (!r) return;
        try {
          var m = baseMap(el); el._m = m;
          var pts = drawSegs(m, legSegs(r.s, r.from)), a = ptOf(r.from), z = ptOf(r.s.p);
          if (a) { L.circleMarker(a, { radius: 7, color: "#fff", weight: 3, fillColor: "#0e7a78", fillOpacity: 1 }).bindTooltip(P[r.from] ? P[r.from].ar : "").addTo(m); pts.push(a); }
          if (z) { L.circleMarker(z, { radius: 8, color: "#fff", weight: 3, fillColor: "#d6202f", fillOpacity: 1 }).bindTooltip(P[r.s.p].ar).addTo(m); pts.push(z); }
          if (pts.length) m.fitBounds(L.latLngBounds(pts).pad(0.25), { maxZoom: 16 });
          setTimeout(function () { m.invalidateSize(); }, 60);
        } catch (e) {}
      }
      dt.addEventListener("toggle", init); init();
    });
  }
  /* ---------- Google-Maps-style step list for a leg ---------- */
  var STEP = { walk: ["🚶", "#8a9a9c", "مشي"], tram: ["🚋", "#e07b00", "ترام"], red: ["🚇", "#d6202f", "المترو الأحمر"], green: ["🚇", "#16a04a", "المترو الأخضر"], bus: ["🚌", "#1e6fd9", "باص"], mono: ["🚝", "#7b4bb7", "مونوريل"], abra: ["⛵", "#8a5a2b", "عبرة"], taxi: ["🚕", "#d9a400", "تاكسي"] };
  function stepsHtml(s, fromKey, state) {
    RMAP[s._i] = { s: s, from: fromKey };
    var st = s.steps, tot = st.reduce(function (a, x) { return a + (x[3] || 0); }, 0), a = fromKey && P[fromKey], b = P[s.p];
    var tm = st.some(function (x) { return x[0] === "taxi"; }) ? "driving" : st.every(function (x) { return x[0] === "walk"; }) ? "walking" : "transit";
    var url = "https://www.google.com/maps/dir/?api=1" + (a ? "&origin=" + a.lat + "," + a.lng : "") + "&destination=" + b.lat + "," + b.lng + "&travelmode=" + tm;
    var chain = st.map(function (x) { var k = STEP[x[0]] || STEP.walk; return x[0] === "walk" ? '<span class="rcw">🚶<i>' + (x[3] || "") + "</i></span>" : '<span class="rcm" style="background:' + k[1] + '">' + k[0] + "</span>"; }).join('<span class="rca">‹</span>');
    var rows = st.map(function (x, i) { var k = STEP[x[0]] || STEP.walk; return '<li class="rs-' + x[0] + '" style="--c:' + k[1] + '"><span class="rdot">' + k[0] + '</span><div><b>' + esc(x[1]) + "</b>" + (x[2] ? "<small>" + esc(x[2]) + "</small>" : "") + "</div><em>" + (x[3] ? x[3] + " د" : "") + "</em></li>"; }).join("");
    return '<details class="route"' + (state ? " open" : "") + '><summary><span class="rch">' + chain + '</span><span class="rtot">≈ ' + tot + ' د</span></summary>' +
      '<ol class="rsteps"><li class="rs-from"><span class="rdot">●</span><div><b>' + esc(a ? a.ar : "أنت") + "</b></div><em>" + esc(s.t) + "</em></li>" + rows + '<li class="rs-to"><span class="rdot">📍</span><div><b>' + esc(b.ar) + "</b></div><em dir=\"ltr\">" + toT(toMin(s.t) + tot) + "</em></li></ol>" +
      '<div class="rmap" data-rmap="' + s._i + '"><div class="mapnote">الخريطة تحتاج إنترنت.</div></div>' +
      '<a class="btn sm ghost rmaps" href="' + url + '">🗺️ افتح نفس الطريق في Google Maps</a></details>';
  }
  /* ---------- "Go": compare every way, then open the right app ---------- */
  var APPS_GO = {
    maps: { n: "Google Maps", pkg: "com.google.android.apps.maps" },
    shail: { n: "S'hail", pkg: "com.rta.suhail" },
    zed: { n: "Zed", pkg: "com.zed.customer" },
    careem: { n: "Careem", pkg: "com.careem.acma" },
    uber: { n: "Uber", pkg: "com.ubercab" },
    yango: { n: "Yango", pkg: "com.yandex.yango" },
    bolt: { n: "Bolt", pkg: "ee.mtakso.client" }
  };
  /* RTA app bookings (Nov 2025 rules): booking fee 7.5 peak / 4 off-peak / 4.5 night, minimum 13. Street hail: no booking fee. */
  function bookFee(h) { return (h >= 8 && h < 10) || (h >= 16 && h < 20) ? 7.5 : (h >= 22 || h < 6) ? 4.5 : 4; }
  function goOptions(a, b, h, mv, co, fromAirport) {
    var opts = [], dist = km(a, b), w = walkEst(a, b), t = taxiEst(a, b, h, fromAirport);
    var plan = /تاكسي|سيارة/.test(mv || "") ? "car" : /ترام|مترو|مونوريل|عبرة/.test(mv || "") ? "rail" : "walk";
    if (w.km <= 2.5) opts.push({ k: "walk", ic: "walk", name: "مشياً", time: w.mins + " د · " + fmt1(w.km) + " كم", lo: 0, hi: 0, apps: ["walk"], plan: plan === "walk" });
    if (/مونوريل/.test(mv || "")) opts.push({ k: "mono", ic: "rail", name: "Palm Monorail", time: "10 د", lo: 20, hi: 20, note: "30 ذهاب وإياب", apps: ["transit"], plan: true });
    if (/عبرة/.test(mv || "")) opts.push({ k: "abra", ic: "rail", name: "Abra", time: "5–10 د", lo: 1, hi: 1, apps: ["transit"], plan: true });
    if (dist > 0.8) opts.push({ k: "metro", ic: "rail", name: "Metro / Tram / Bus (nol)", time: "حسب المسار", lo: co ? 0 : NOLF[NOL][0], hi: co ? 0 : NOLF[NOL][2], note: co ? "على الشركة (الاثنين–الجمعة) · " + (NOL === "gold" ? "Gold" : "Silver") : (NOL === "gold" ? "Gold ≈ 6–15" : "Silver ≈ 3–7.5") + " حسب المناطق", apps: ["transit", "shail"], plan: plan === "rail" && !/مونوريل|عبرة/.test(mv || "") });
    if (dist > 0.6) {
      var f = bookFee(h);
      opts.push({ k: "street", ic: "car", name: "تاكسي من الشارع", time: t.mins + " د · " + fmt1(t.km) + " كم", lo: t.lo, hi: t.hi, note: fromAirport ? "طابور التاكسي في المطار" : "بدون رسوم حجز · أشِر لتاكسي كريمي/أحمر السقف", apps: ["card", "drive"], plan: plan === "car" });
      opts.push({ k: "rta", ic: "phone", name: "تاكسي RTA بالتطبيق (Zed · Hala)", time: t.mins + " د", lo: Math.max(13, Math.round(t.lo + f)), hi: Math.max(13, Math.round(t.hi + f)), note: "نفس العدّاد + رسوم حجز " + f + " AED", apps: ["zed", "careem", "shail"] });
      opts.push({ k: "yb", ic: "phone", name: "Yango / Bolt", time: t.mins + " د", lo: Math.max(10, Math.round(t.lo * 0.85)), hi: Math.round(t.hi * 1.2 + 3), note: "سعر ثابت قبل الطلب · غالباً الأرخص بين التطبيقات", apps: ["yango", "bolt"] });
      opts.push({ k: "uc", ic: "phone", name: "Uber / Careem", time: t.mins + " د", lo: Math.max(13, Math.round(t.lo * 1.1 + 3)), hi: Math.round(t.hi * 1.35 + 4), note: "سعر ثابت قبل الطلب", apps: ["uber", "careem"] });
    }
    opts.sort(function (x, y) { return x.lo - y.lo || x.hi - y.hi; });
    return opts;
  }
  function appBtn(id, dest) {
    var label = { walk: "Google Maps", transit: "Google Maps", drive: "Google Maps", card: "بطاقة السائق" }[id] || APPS_GO[id].n;
    return '<button class="appb' + (id === "card" ? " ghost" : "") + '" data-app="' + id + '">' + esc(label) + "</button>";
  }
  function goSheet(dest, from, h, mv, co) {
    var fromAirport = from && from.key === "dxb";
    var opts = from ? goOptions(from, dest, h, mv, co, fromAirport) : [];
    var cheapest = opts.length ? opts[0] : null;
    var rb = from ? legRec(from, dest, h, mv, co).best : null, bestK = rb === "walk" ? /^walk$/ : rb === "rail" ? /^(metro|mono|abra)$/ : /^street$/;
    var html = '<div class="sheet go"><div class="bd"><span class="grab2"></span><div class="lbl">اذهب إلى</div><h2 dir="ltr" class="enh">' + esc(dest.en) + "</h2>" +
      (from ? '<div class="arsub">من <bdi dir="ltr">' + esc(from.en) + "</bdi> · " + fmt1(km(from, dest) * 1.35) + " كم تقريباً · الأسعار تقدير (ديسمبر 2026)</div>" : "") +
      '<p class="gohint">اختر الوسيلة واضغط على التطبيق: يُفتح مباشرة، واسم الوجهة يُنسخ لتلصقه.</p><div class="golist">' +
      opts.map(function (o) {
        var price = o.hi === 0 ? '<span class="money free">' + (o.note && /الشركة/.test(o.note) ? "على الشركة" : "مجاني") + "</span>" : o.lo === o.hi ? money(o.lo) : moneyRange(o.lo, o.hi);
        return '<div class="gorow' + (o === cheapest ? " best" : "") + '"><div class="gotop"><span class="oi">' + ICON[o.ic] + '</span><div class="ot"><b>' + esc(o.name) +
          (o === cheapest ? ' <small class="chip t-off">الأرخص</small>' : "") + (o.plan ? ' <small class="chip t-co">في الخطة</small>' : "") + (rb && bestK.test(o.k) ? ' <small class="chip t-best">✓ الأنسب</small>' : "") + "</b><small>" + esc(o.time) + (o.note ? " · " + esc(o.note) : "") + "</small></div></div>" +
          price + '<div class="appbs">' + o.apps.map(function (a) { return appBtn(a, dest); }).join("") + "</div></div>";
      }).join("") +
      (opts.length ? "" : '<div class="gorow"><div class="appbs">' + appBtn("transit") + appBtn("drive") + appBtn("card") + "</div></div>") +
      '</div><p class="fine">التاكسي من الشارع هو الأرخص بين التاكسيات (لا رسوم حجز). Zed وHala (داخل Careem) وS\'hail يحجزون نفس تاكسي RTA بالعدّاد + رسوم حجز. Yango وBolt وUber يعطون سعراً ثابتاً: قارنه قبل التأكيد.</p>' +
      '<button class="btn ghost" style="width:100%;margin-top:10px" data-close>إغلاق</button></div></div>';
    var bg = sheet(html);
    bg.querySelectorAll("[data-app]").forEach(function (b) {
      b.onclick = function () { launch(b.getAttribute("data-app"), dest); };
    });
  }
  function destName(dest) { return dest.en + ", Dubai"; }
  function launch(id, dest) {
    var ll = dest.lat + "," + dest.lng, url;
    if (id === "card") return driverCard(dest);
    if (id === "walk") url = "google.navigation:q=" + ll + "&mode=w";
    else if (id === "drive") url = "google.navigation:q=" + ll + "&mode=d";
    else if (id === "transit") url = dirUrl(dest.lat, dest.lng, "transit");
    else if (id === "uber") url = "https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[latitude]=" + dest.lat + "&dropoff[longitude]=" + dest.lng + "&dropoff[nickname]=" + encodeURIComponent(dest.en);
    else url = "dgopen://app?pkg=" + APPS_GO[id].pkg + "&name=" + encodeURIComponent(APPS_GO[id].n);
    if (id !== "walk" && id !== "drive" && id !== "transit") {
      copyQuiet(destName(dest));
      toast(id === "uber" ? "يُفتح Uber والوجهة محددة" : "تم نسخ الوجهة · الصقها في " + APPS_GO[id].n);
    }
    setTimeout(function () { location.href = url; }, 250);
  }
  function copyQuiet(text) {
    try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text); return; } } catch (e) {}
    var ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {} ta.remove();
  }
  function driverCard(dest) {
    sheet('<div class="sheet"><div class="bd drvbig"><div class="lbl">Please take me to</div><div class="en" dir="ltr">' + esc(dest.en) + "</div>" +
      (dest.ar ? '<div class="ar">' + esc(dest.ar) + "</div>" : "") + (dest.addr ? '<div class="en sm" dir="ltr">' + esc(dest.addr) + "</div>" : "") +
      '<div class="ll" dir="ltr">' + dest.lat.toFixed(5) + ", " + dest.lng.toFixed(5) + "</div>" +
      '<div class="appbs"><button class="appb" id="dcMap">اعرض الخريطة للسائق</button><button class="appb ghost" id="dcCp">نسخ</button></div>' +
      '<button class="btn ghost" style="width:100%;margin-top:14px" data-close>إغلاق</button></div></div>');
    document.getElementById("dcMap").onclick = function () { location.href = searchUrl(dest.lat, dest.lng); };
    document.getElementById("dcCp").onclick = function () { copy(destName(dest)); };
  }
  function placeObj(key) { var p = P[key]; return p ? { key: key, lat: p.lat, lng: p.lng, en: p.en, ar: p.ar, addr: key === "hotel" ? T.hotel.addrEn : null } : null; }
  /* From where I am now (GPS), else from a fallback place. */
  function goFromHere(dest, fallbackKey, mv) {
    var h = new Date(Date.now() + 4 * 36e5).getUTCHours();
    var fb = placeObj(fallbackKey || "hotel");
    if (GPS.pos && Date.now() - GPS.pos.ts < 120000) return goSheet(dest, GPS.pos, h, mv);
    if (!navigator.geolocation) return goSheet(dest, fb, h, mv);
    toast("جارٍ تحديد موقعك…");
    var done = false, timer = setTimeout(function () { if (!done) { done = true; goSheet(dest, fb, h, mv); } }, 4000);
    navigator.geolocation.getCurrentPosition(function (pos) {
      if (done) return; done = true; clearTimeout(timer);
      goSheet(dest, { lat: pos.coords.latitude, lng: pos.coords.longitude, en: "My location" }, h, mv);
    }, function () { if (!done) { done = true; clearTimeout(timer); goSheet(dest, fb, h, mv); } }, { enableHighAccuracy: false, timeout: 3500, maximumAge: 120000 });
  }

  /* ---------- timeline in Dubai time ---------- */
  var FLOW = [];
  D.forEach(function (d) { d.stops.forEach(function (s, i) { s._i = i; s.t0 = s.t; }); });
  function buildFlow() {
    FLOW = [];
    D.forEach(function (d) {
      var prev = 0;
      d.stops.forEach(function (s) {
        if (s.tag === "opt") return;
        var ts = Date.parse(d.date + "T" + s.t + ":00+04:00");
        if (prev && ts < prev) ts += 864e5;
        prev = ts; s._ts = ts;
        FLOW.push({ day: d, stop: s, ts: ts });
      });
    });
    FLOW.sort(function (a, b) { return a.ts - b.ts; });
  }

  /* ---------- leaving work earlier / later: re-time the evening ---------- */
  var WORK = { mon: 1, tue: 1, wed: 1, thu: 1 };
  var EXIT = {}; try { EXIT = JSON.parse(load("exit") || "{}"); } catch (e) {}
  function toMin(t) { var p = t.split(":"); return +p[0] * 60 + +p[1]; }
  function toT(m) { m = ((m % 1440) + 1440) % 1440; return ("0" + Math.floor(m / 60)).slice(-2) + ":" + ("0" + m % 60).slice(-2); }
  function applyExit(d) {
    d.stops = d.stops.filter(function (s) { return !s._brk; });
    d.stops.forEach(function (s) { s.t = s.t0; s._warn = null; s._slack = 0; });
    d._delta = 0;
    var cfg = EXIT[d.id]; if (!cfg || !WORK[d.id]) return;
    var start = d.stops.findIndex(function (s) { return s.t0 === "17:00" && s.p === "hotel"; }); if (start < 0) return;
    var base = cfg.t - 1020, delta = base + (cfg.b ? cfg.b - 60 : 0); d._delta = delta;
    if (cfg.b) d.stops[start].dur = cfg.b + " د";
    var ev = d.stops.slice(start), anchor = ev.filter(function (s) { return s.fix; })[0] || null, lastEnd = 0;
    ev.forEach(function (s) {
      if (anchor && (s === anchor || toMin(s.t0) >= toMin(anchor.t0))) return;
      var m = toMin(s.t0) + (s === ev[0] ? base : delta); s.t = toT(m);
      if (s.tag !== "opt") lastEnd = Math.max(lastEnd, m + parseMin(s.dur));
      if (s.last && m > toMin(s.last)) s._warn = "آخر دخول حوالي " + s.last + ": قد لا تلحق";
    });
    if (anchor) {
      var am = toMin(anchor.t0);
      if (lastEnd > am) anchor._warn = "قد تتأخر عن حجزك " + anchor.t0 + ": اختصر المحطات قبله أو غيّر الحجز";
      else if (am - lastEnd >= 10) anchor._slack = am - lastEnd;
    }
    if (false) d.stops.splice(start, 0, { _brk: true, _i: "h", t: toT(cfg.t + 5), t0: toT(cfg.t + 5), p: "hotel", title: "الفندق: دش وراحة", desc: "اترك أغراض العمل، دش وغيّر ملابسك، وارتح قليلاً. خذ الشاحن المتنقل والماء.", move: "مشي 5 د", dur: cfg.b + " د", cost: 0 });
  }
  /* ---------- running late: shift one stop and the rest of the day ---------- */
  var LATE = {}; try { LATE = JSON.parse(load("late") || "{}"); } catch (e) {}
  function applyLate(d) {
    d._late = null;
    var c = LATE[d.id]; if (!c || !c.m) return;
    var start = d.stops.findIndex(function (s) { return String(s._i) === String(c.i); }); if (start < 0) return;
    d._late = { m: c.m, t: d.stops[start].t, title: d.stops[start].title };
    var ev = d.stops.slice(start), anchor = null, lastEnd = 0;
    for (var j = 1; j < ev.length; j++) if (ev[j].fix) { anchor = ev[j]; break; }
    var am = anchor ? toMin(anchor.t) : 0;
    ev.forEach(function (s) {
      if (anchor && (s === anchor || toMin(s.t) >= am)) return;
      var m = toMin(s.t) + c.m; s.t = toT(m);
      if (s.tag !== "opt") lastEnd = Math.max(lastEnd, m + parseMin(s.dur));
      if (s.last && m > toMin(s.last)) s._warn = "آخر دخول حوالي " + s.last + ": قد لا تلحق";
    });
    if (anchor) {
      if (lastEnd > am) anchor._warn = "قد تتأخر عن حجزك " + anchor.t + ": اختصر المحطة التي قبله أو اتصل لتغيير الموعد";
      else if (am - lastEnd >= 10) anchor._slack = am - lastEnd;
    }
  }
  var _applyExit = applyExit;
  applyExit = function (d) { _applyExit(d); applyLate(d); };
  function dubaiNowMin() { var n = new Date(Date.now() + 4 * 36e5); return n.getUTCHours() * 60 + n.getUTCMinutes(); }
  function lateSheet(d, s) {
    var bg = sheet('<div class="sheet"><div class="bd" style="padding:18px 16px"><div class="lbl">⏱️ تأخرت؟</div><h2 style="font-size:19px;margin:4px 0 6px">' + esc(s.title) + ' <small dir="ltr" style="color:var(--muted);font-size:14px">' + s.t + "</small></h2>" +
      '<p class="fine">اختر كم تأخرت عن الوقت المعروض: يتأخر هذا المشوار وكل ما بعده. الحجوزات الثابتة (احجز) لا تتحرك، وسأنبّهك إن كنت ستتأخر عنها.</p>' +
      '<div class="lategrid">' + [10, 15, 20, 30, 45, 60].map(function (m) { return '<button data-lm="' + m + '">+' + m + " د</button>"; }).join("") +
      '<button class="lnow" data-lm="now">🚶 أنا أنطلق الآن: ابدأ من هذه اللحظة</button></div>' +
      (LATE[d.id] ? '<button class="btn ghost" style="width:100%;margin-bottom:8px" data-lm="0">↩️ رجوع إلى الوقت الأصلي</button>' : "") +
      '<button class="btn ghost" style="width:100%" data-close>إغلاق</button></div></div>');
    bg.querySelectorAll("[data-lm]").forEach(function (b) {
      b.onclick = function () {
        var v = b.getAttribute("data-lm"), old = LATE[d.id], cfg = null;
        if (v === "0") cfg = null;
        else {
          var oldStart = old ? d.stops.findIndex(function (x) { return String(x._i) === String(old.i); }) : -1, here = d.stops.indexOf(s);
          var keep = old && oldStart >= 0 && here >= oldStart ? old.m : 0;
          delete LATE[d.id]; applyExit(d);
          var base = toMin(s.t), m;
          if (v === "now") { m = Math.round((dubaiNowMin() - base) / 5) * 5; if (m > 720) m -= 1440; if (m < -720) m += 1440; }
          else m = keep + +v;
          cfg = m ? { i: s._i, m: m } : null;
        }
        if (cfg) LATE[d.id] = cfg; else delete LATE[d.id];
        save("late", JSON.stringify(LATE)); applyExit(d); buildFlow(); bg.remove(); day(d.id, true);
        toast(cfg ? (cfg.m > 0 ? "تأخر البرنامج " + cfg.m + " د" : "تقدّم البرنامج " + (-cfg.m) + " د") : "رجع البرنامج الأصلي");
      };
    });
  }
  function bindLate(d) {
    app.querySelectorAll("[data-late]").forEach(function (b) {
      b.onclick = function () { var s = d.stops.filter(function (x) { return String(x._i) === b.getAttribute("data-late"); })[0]; if (s) lateSheet(d, s); };
    });
    var r = document.getElementById("lateReset");
    if (r) r.onclick = function () { delete LATE[d.id]; save("late", JSON.stringify(LATE)); applyExit(d); buildFlow(); day(d.id, true); toast("رجع البرنامج الأصلي"); };
  }
  applyNol(); D.forEach(applyExit); buildFlow();
  function dubaiDate(ts) { return new Date(ts + 4 * 36e5).toISOString().slice(0, 10); }
  function todayId() { var k = dubaiDate(Date.now()); var d = D.filter(function (x) { return x.date === k; })[0]; return d ? d.id : null; }
  var DONE = {}; try { DONE = JSON.parse(load("done") || "{}"); } catch (e) {}
  function isDone(d, s) { return !!DONE[d.id + ":" + s._i]; }
  function toggleDone(d, s) { var k = d.id + ":" + s._i; if (DONE[k]) delete DONE[k]; else DONE[k] = 1; save("done", JSON.stringify(DONE)); }
  function progress(d) {
    var list = d.stops.filter(function (s) { return s.tag !== "opt"; });
    return { done: list.filter(function (s) { return isDone(d, s); }).length, all: list.length };
  }

  /* ---------- maps ---------- */
  function killMaps() { maps.forEach(function (m) { try { m.remove(); } catch (e) {} }); maps = []; }
  function baseMap(el) {
    var map = L.map(el, { zoomControl: false, attributionControl: true });
    var errs = 0, note = el.querySelector(".mapnote");
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' })
      .on("tileerror", function () { if (++errs > 2 && note) note.style.display = "block"; }).addTo(map);
    if (!navigator.onLine && note) note.style.display = "block";
    map.on("popupopen", function (e) {
      e.popup.getElement().querySelectorAll("[data-place],[data-x]").forEach(function (b) {
        b.onclick = function (ev) { ev.preventDefault(); if (b.hasAttribute("data-x")) openExplore(b.getAttribute("data-x")); else openPlace(b.getAttribute("data-place")); };
      });
    });
    maps.push(map);
    map.on("dragstart", function () { map._follow = false; });
    setTimeout(function () { gpsMark(map); }, 0);
    return map;
  }
  function pinIcon(label, color, small) {
    var s = small ? 24 : 30;
    return L.divIcon({ className: "", iconSize: [s, s], iconAnchor: [s / 2, s], popupAnchor: [0, -s + 2],
      html: '<div class="pin' + (small ? " sm" : "") + '" style="background:' + color + '"><span>' + label + "</span></div>" });
  }
  var meMarker = null;
  /* ---------- live GPS ---------- */
  var GPS = { pos: null, watch: null, on: load("gpsOn") === "1" };
  function gpsStart(silent) {
    if (!navigator.geolocation) { toast("تحديد الموقع غير متاح"); return; }
    if (GPS.watch != null) return;
    if (!silent) toast("تشغيل GPS…");
    GPS.on = true; save("gpsOn", "1"); gpsUpdate();
    GPS.watch = navigator.geolocation.watchPosition(function (p) {
      GPS.pos = { lat: p.coords.latitude, lng: p.coords.longitude, acc: Math.round(p.coords.accuracy || 0), ts: Date.now(), en: "My location" };
      gpsUpdate();
    }, function () { if (!silent) toast("لم يُسمح بتحديد الموقع: فعّل الموقع في الهاتف"); gpsStop(); }, { enableHighAccuracy: true, maximumAge: 10000, timeout: 30000 });
  }
  function gpsStop() {
    if (GPS.watch != null) { try { navigator.geolocation.clearWatch(GPS.watch); } catch (e) {} }
    GPS.watch = null; GPS.pos = null; GPS.on = false; save("gpsOn", "0");
    maps.forEach(function (m) { if (m._me) { try { m._me.remove(); m._acc.remove(); } catch (e) {} m._me = null; } });
    gpsUpdate();
  }
  function distTxt(k) { return k < 1 ? Math.round(k * 1000 / 10) * 10 + " م" : fmt1(k) + " كم"; }
  function gpsMark(map) {
    if (!GPS.pos) return;
    var ll = [GPS.pos.lat, GPS.pos.lng];
    if (!map._me) {
      map._acc = L.circle(ll, { radius: GPS.pos.acc || 30, color: "#1a73e8", weight: 1, fillOpacity: .12 }).addTo(map);
      map._me = L.marker(ll, { icon: L.divIcon({ className: "", iconSize: [16, 16], html: '<div class="me"></div>' }), zIndexOffset: 1000 }).addTo(map);
    } else { map._me.setLatLng(ll); map._acc.setLatLng(ll).setRadius(GPS.pos.acc || 30); }
    if (map._follow) map.setView(ll, Math.max(map.getZoom() || 15, 15));
  }
  function gpsUpdate() {
    maps.forEach(gpsMark);
    fillDist();
    var c = document.getElementById("gpscard"); if (c) c.outerHTML = gpsCardHtml();
  }
  function fillDist() {
    document.querySelectorAll("[data-dist]").forEach(function (el) {
      if (!GPS.pos) { el.textContent = ""; return; }
      var p = el.getAttribute("data-dist").split(","), k = km(GPS.pos, { lat: +p[0], lng: +p[1] });
      el.textContent = "📍 " + distTxt(k) + " منك" + (k * 1.3 <= 2.5 ? " · " + walkEst(GPS.pos, { lat: +p[0], lng: +p[1] }).mins + " د مشياً" : "");
    });
  }
  function distSpan(p) { return '<span class="gdist" data-dist="' + p.lat + "," + p.lng + '"></span>'; }
  function nearestPlaces(n) {
    var all = [], seen = {};
    Object.keys(P).forEach(function (k) { var p = P[k]; all.push({ key: k, en: p.en, lat: p.lat, lng: p.lng, x: 0 }); seen[p.en] = 1; });
    X.forEach(function (x) { if (!seen[x.en]) all.push({ key: x.k, en: x.en, lat: x.lat, lng: x.lng, x: 1 }); });
    all.forEach(function (o) { o.d = km(GPS.pos, o); });
    var out = [];
    all.sort(function (a, b) { return a.d - b.d; }).forEach(function (o) { if (out.length < n && !out.some(function (q) { return km(q, o) < 0.08; })) out.push(o); });
    return out;
  }
  function gpsRow(label, key, p) {
    var k = km(GPS.pos, p), t = taxiEst(GPS.pos, p, new Date(Date.now() + 4 * 36e5).getUTCHours(), false), w = walkEst(GPS.pos, p);
    return '<div class="grow"><div><small>' + label + '</small><b dir="ltr">' + esc(p.en) + '</b><span>' + distTxt(k) + (w.km <= 2.5 ? " · مشياً " + w.mins + " د" : "") + (k > 0.6 ? " · تاكسي ≈" + t.mins + " د" : "") + '</span></div><button class="btn sm" data-go="' + key + '" data-from="here">' + ICON.nav + "اذهب</button></div>";
  }
  function gpsCardHtml() {
    if (!GPS.on) return '<div class="gps" id="gpscard"><div class="gh"><b>📍 GPS</b><button class="btn sm" data-gps="on">تشغيل</button></div><p>اعرف أين أنت الآن، وكم تبعد عن محطتك التالية والفندق، وما أقرب الأماكن إليك.</p></div>';
    if (!GPS.pos) return '<div class="gps" id="gpscard"><div class="gh"><b>📍 GPS</b><button class="btn sm ghost" data-gps="off">إيقاف</button></div><p>جارٍ تحديد موقعك… (تأكد أن الموقع مفعّل في الهاتف)</p></div>';
    var near = nearestPlaces(4), now = Date.now(), nxt = null;
    for (var i = 0; i < FLOW.length; i++) if (FLOW[i].ts > now) { nxt = FLOW[i]; break; }
    var h = '<div class="gps" id="gpscard"><div class="gh"><b>📍 أنت الآن قرب <bdi dir="ltr">' + esc(near[0].en) + "</bdi></b>" + '<button class="btn sm ghost" data-gps="off">إيقاف</button></div>' +
      '<p class="acc">' + distTxt(near[0].d) + " منه · دقة ±" + GPS.pos.acc + " م</p>";
    if (nxt && now >= FLOW[0].ts - 864e5) h += gpsRow("التالي " + nxt.stop.t + " · " + esc(nxt.stop.title), nxt.stop.p, P[nxt.stop.p]);
    if (near[0].key !== "hotel" || near[0].d > 0.2) h += gpsRow("الفندق", "hotel", P.hotel);
    h += '<div class="gnear"><small>قريب منك:</small>' + near.slice(near[0].d < 0.2 ? 1 : 0, 4).map(function (o) { return '<button ' + (o.x ? 'data-x="' : 'data-place="') + o.key + '"><bdi dir="ltr">' + esc(o.en) + "</bdi> · " + distTxt(o.d) + "</button>"; }).join("") + "</div>";
    return h + '<a class="btn ghost sm" style="width:100%;margin-top:8px" href="#map">' + ICON.pin + "اعرض موقعي على الخريطة</a></div>";
  }
  function locate(map) {
    map._follow = true;
    if (GPS.pos) { gpsMark(map); map.setView([GPS.pos.lat, GPS.pos.lng], 16); return; }
    gpsStart();
    toast("جارٍ تحديد موقعك…");
  }
  function popupPlace(key, sub) {
    var p = P[key];
    return "<b>" + esc(p.en) + "</b>" + (sub ? '<br><span style="color:#5d6f72">' + esc(sub) + "</span>" : "") +
      '<div class="pop-acts"><button class="btn sm" data-place="' + key + '">تفاصيل</button><button class="btn sm ghost" data-go="' + key + '" data-from="here">اذهب</button></div>';
  }

  /* ---------- screens ---------- */
  function setTab(t) { document.querySelectorAll("#tabs a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-t") === t); }); }
  function dayCard(d) {
    var tot = dayTotal(d), today = todayId() === d.id, pr = progress(d);
    return '<a class="dcard' + (today ? " today" : "") + '" href="#day-' + d.id + '">' + photo(d.hero) +
      '<span class="pill num" dir="ltr">' + fmt(tot) + " AED · " + fmt(mad(tot)) + " MAD</span>" +
      '<div class="in"><div class="d">' + d.label + " · " + d.dm + (today ? " · اليوم" : "") + "</div><h3>" + esc(d.title) +
      '</h3><div class="s">' + esc(d.sub) + "</div>" +
      (pr.done ? '<div class="mini"><div style="width:' + Math.round(pr.done / pr.all * 100) + '%"></div></div>' : "") + "</div></a>";
  }

  function nowCard() {
    var now = Date.now(), first = FLOW[0], last = FLOW[FLOW.length - 1];
    if (now < first.ts) {
      var ms = first.ts - now, dd = Math.floor(ms / 864e5), hh = Math.floor(ms % 864e5 / 36e5), mm = Math.floor(ms % 36e5 / 6e4);
      return '<div class="now"><div class="lbl">العدّ التنازلي للهبوط في دبي</div><h3>الأحد 13 ديسمبر · 02:00</h3>' +
        '<div class="count"><div><b>' + dd + '</b><span>يوم</span></div><div><b>' + hh + '</b><span>ساعة</span></div><div><b>' + mm +
        '</b><span>دقيقة</span></div></div><div class="row"><a class="btn" href="#day-sun">برنامج أول يوم</a><a class="btn ghost" href="#more">قائمة التحضير</a></div></div>';
    }
    if (now > last.ts + 36e5) return '<div class="now"><div class="lbl">انتهت الرحلة</div><h3>عودة سالمة إلى المغرب</h3></div>';
    var cur = null, nxt = null;
    for (var i = 0; i < FLOW.length; i++) { if (FLOW[i].ts <= now) cur = FLOW[i]; else { nxt = FLOW[i]; break; } }
    var h = '<div class="now">', tdy = todayId(), hm = new Date(now + 4 * 36e5).getUTCHours();
    if (tdy && WORK[tdy] && hm >= 12 && hm < 19) h += '<a class="exq" href="#day-' + tdy + '">🕔 خرجت من العمل باكراً أو متأخراً؟ عدّل المساء ‹</a>';
    if (cur) h += '<div class="lbl">الآن · ' + cur.day.label + "</div><h3>" + esc(cur.stop.title) + '</h3><div class="meta">' + esc(P[cur.stop.p].en) + " · منذ " + cur.stop.t + "</div>";
    if (nxt) {
      var mins = Math.round((nxt.ts - now) / 6e4);
      h += '<div class="lbl" style="margin-top:10px">التالي · ' + nxt.stop.t + " (بعد " + (mins >= 60 ? Math.floor(mins / 60) + " س " : "") + (mins % 60) + " د)</div><h3>" + esc(nxt.stop.title) + '</h3><div class="meta">' + esc(nxt.stop.move) + "</div>" +
        '<div class="row"><button class="btn" data-go="' + nxt.stop.p + '" data-from="here" data-mv="' + esc(nxt.stop.move || "") + '">' + ICON.nav + "اذهب الآن</button><a class=\"btn ghost\" href=\"#day-" + nxt.day.id + '">برنامج اليوم</a></div>';
    }
    return h + "</div>";
  }

  function dayMini(d) {
    var tot = dayTotal(d), today = todayId() === d.id;
    return '<a class="dmini' + (today ? " today" : "") + '" href="#day-' + d.id + '">' + photo(d.hero) + '<span><small>' + d.label + " · " + d.dm + (today ? " · اليوم" : "") + "</small><b>" + esc(d.title) + '</b><em dir="ltr">' + fmt(tot) + " AED · " + fmt(mad(tot)) + " MAD</em></span></a>";
  }
  function tile(href, ic, title, sub, attr) {
    return '<a class="tile" href="' + href + '"' + (attr || "") + '><i>' + ic + "</i><b>" + title + "</b>" + (sub ? "<small>" + sub + "</small>" : "") + "</a>";
  }
  function convHtml(p) {
    return '<section class="sec"><div class="sec-h"><h2>💱 محوّل العملات</h2><span dir="ltr">1 AED = ' + T.rate + " MAD · 1$ = " + MONEY.usdPeg + " AED</span></div>" +
      '<div class="card conv3"><label>AED<input id="' + p + '-aed" type="number" inputmode="decimal" value="100"></label><label>MAD<input id="' + p + '-mad" type="number" inputmode="decimal"></label><label>USD<input id="' + p + '-usd" type="number" inputmode="decimal"></label></div></section>';
  }
  function bindConv(p) {
    var a = document.getElementById(p + "-aed"), m = document.getElementById(p + "-mad"), u = document.getElementById(p + "-usd");
    if (!a) return;
    function r2(n) { return Math.round(n * 100) / 100; }
    function from(which) {
      var v = parseFloat(which.value) || 0, aed = which === a ? v : which === m ? v / T.rate : v * MONEY.usdPeg;
      if (which !== a) a.value = r2(aed);
      if (which !== m) m.value = r2(mad(aed));
      if (which !== u) u.value = r2(usd(aed));
    }
    [a, m, u].forEach(function (el) { el.oninput = function () { from(el); }; el.onfocus = function () { el.select(); }; });
    from(a);
  }
  function home() {
    var totA = D.reduce(function (a, d) { return a + dayTotal(d); }, 0);
    var picks = X.filter(function (x) { return !x.plan && x.cat !== "mall" && x.tag !== "closed" && imgOf(x.img); }).slice(0, 8);
    var tdy = todayId();
    app.innerHTML = '<div class="screen"><header class="hero home slim">' + photo("dubai") + '<span class="credit">' + esc(creditOf("dubai")) + "</span>" +
      '<div class="in"><div class="eyebrow">دليلك في دبي · 13–19 ديسمبر</div><h1>دبي</h1><p><bdi>Media One Hotel</bdi> · Media City</p></div></header>' +
      nowCard() +
      '<div class="quick"><button data-go="hotel" data-from="here">' + ICON.car + '<b>إلى الفندق</b></button><button data-go="office" data-from="here">' + ICON.rail + '<b>إلى العمل</b></button><button data-drv="hotel">' + ICON.pin + '<b>بطاقة السائق</b></button><a href="#map">' + ICON.nav + '<b>الخريطة</b></a></div>' +
      '<div class="wrap">' + convHtml("h") +
      '<section class="sec"><div class="sec-h"><h2>' + (tdy ? "برنامج الأيام" : "برنامج الرحلة") + '</h2><a href="#days">الكل ‹</a></div><div class="hscroll">' + D.map(dayMini).join("") + "</div></section>" +
      '<section class="sec"><div class="sec-h"><h2>دليلك العملي</h2></div><div class="tiles">' +
      tile("#shop", "🛍️", "التسوق", "الجمعة · Mall of the Emirates") +
      tile("#food", "🍽️", "أين آكل؟", "لبناني · يمني · مصري · إماراتي") +
      tile("#money", "💱", "الصرف", "أرخص سعر") +
      tile("#budget", "💰", "الميزانية", fmt(mad(totA)) + " MAD") +
      tile("#more", "✅", "التحضير", checklistCount()) +
      tile("#dutyfree", "✈️", "Duty Free", "السبت والجمارك") +
      tile("#online", "📦", "أونلاين", "Amazon · Noon") +
      tile("#explore", "🧭", "اكتشف", X.length + " مكاناً") +
      tile("#more", "📱", "التطبيقات", "Careem · RTA") +
      "</div></section>" +
      '<section class="sec"><div class="sec-h"><h2>أماكن أخرى تستحق</h2><a href="#explore">الكل ‹</a></div>' +
      '<div class="hscroll">' + picks.map(function (x) {
        return '<button class="pcard" data-x="' + x.k + '">' + photo(x.img) + '<span><b>' + esc(x.en) + "</b><small>" + (x.price === 0 ? "مجاني" : x.price ? fmt(x.price) + " AED · " + fmt(mad(x.price)) + " MAD" : "") + "</small></span></button>";
      }).join("") + "</div></section>" +
      '<section class="sec">' + gpsCardHtml() + "</section></div></div>";
    bindConv("h");
  }

  function daysList() {
    app.innerHTML = '<div class="screen"><div class="wrap" style="padding-top:18px"><div class="sec-h"><h2 style="font-size:24px">البرنامج يوماً بيوم</h2><span>7 أيام</span></div><div class="days">' + D.map(dayCard).join("") + "</div></div></div>";
  }

  function day(id, keepScroll) {
    RMAP = {};
    var idx = D.findIndex(function (d) { return d.id === id; }); if (idx < 0) return home();
    var d = D[idx], tot = dayTotal(d), pr = progress(d);
    var visible = d.stops.filter(function (s) { return showB || s.tag !== "opt"; });
    if (d._delta) {
      var key = function (s) { var m = toMin(s.t); return m < 300 && d.id !== "sun" && d.id !== "sat" ? m + 1440 : m; };
      visible = visible.map(function (s, i) { return [s, i]; }).sort(function (x, y) { return key(x[0]) - key(y[0]) || x[1] - y[1]; }).map(function (x) { return x[0]; });
    }
    var order = [], num = {};
    visible.forEach(function (s) { if (!(s.p in num)) { order.push(s.p); num[s.p] = order.length; } });
    var now = Date.now(), curStop = null, nextStop = null;
    FLOW.forEach(function (f) { if (f.day === d) { if (f.ts <= now) curStop = f.stop; else if (!nextStop) nextStop = f.stop; } });
    var hasB = d.stops.some(function (s) { return s.tag === "opt"; });
    var transit = d.stops.filter(function (s) { return s.tag === "co"; }).reduce(function (a, s) { return a + s.cost; }, 0);

    var h = '<div class="screen"><header class="hero sm">' + photo(d.hero) +
      '<a class="back" href="#days" aria-label="رجوع">' + ICON.back + "</a>" + '<span class="credit">' + esc(creditOf(d.hero)) + "</span>" +
      '<div class="in"><div class="eyebrow">' + d.label + " · " + d.dm + " 2026</div><h1>" + esc(d.title) + '</h1><p dir="ltr" style="text-align:right">' + esc(d.sub) + "</p></div></header>" +
      '<nav class="dchips">' + D.map(function (x) { return '<a href="#day-' + x.id + '"' + (x === d ? ' class="on"' : "") + ">" + x.label + "<small>" + x.dm.split(" ")[0] + "</small></a>"; }).join("") + "</nav>" +
      '<div class="daysum"><div><span>مصروفك اليوم</span>' + money(tot, "lg") + '</div><div><span>المواصلات (الشركة)</span>' + money(transit) + "</div></div>" +
      '<div class="prog"><div class="bar"><div style="width:' + Math.round(pr.done / pr.all * 100) + '%"></div></div><span>' + pr.done + " من " + pr.all + " تم</span></div>" +
      '<div class="intro">' + esc(d.intro) + '<div class="ichips">' + (d.shop ? '<a href="#shop">🛍️ التسوق</a>' : "") + (FOODDAY[d.id] ? '<a href="#food-' + FOODDAY[d.id] + '">🍽️ أين آكل؟</a>' : "") + (d.id === "sat" || d.id === "fri" ? '<a href="#dutyfree">✈️ Duty Free</a>' : "") + '<a href="#map">🗺️ الخريطة</a></div></div>' +
      (d._late ? '<div class="latebar">⏱️ <span>البرنامج ' + (d._late.m > 0 ? "مؤخَّر" : "مقدَّم") + ' <b>' + Math.abs(d._late.m) + ' د</b> ابتداءً من «' + esc(d._late.title) + '»</span><button id="lateReset">↩️ الأصلي</button></div>' : "") +
      (WORK[d.id] ? '<details class="fold"' + (EXIT[d.id] ? " open" : "") + '><summary>🕔 خرجت من العمل باكراً أو متأخراً؟</summary>' + exitBox(d) + "</details>" : "") +
      '<section class="agenda"><div class="agh"><b>جدول اليوم</b><span>اضغط على أي سطر للتفاصيل</span></div><ol>' +
      visible.map(function (s) {
        var pl = P[s.p], e = endT(s), st = s === curStop ? " now" : s === nextStop ? " next" : "";
        return '<li class="' + (isDone(d, s) ? "done" : "") + st + (s.tag === "opt" ? " opt" : "") + '" data-jump="' + s._i + '"><span class="at" dir="ltr">' + s.t + (e ? "<small>" + e + "</small>" : "") + '</span>' +
          '<span class="ap"><b>' + esc(s.title) + (s.tag === "opt" ? ' <em class="chip t-opt">B</em>' : "") + (s._warn ? ' <em class="chip t-ver">⚠️</em>' : "") + (s._brk ? ' <em class="chip t-co">جديد</em>' : "") + (st === " now" ? ' <em class="chip t-co">الآن</em>' : st === " next" ? ' <em class="chip t-off">التالي</em>' : "") + '</b><small><span class="pn">' + num[s.p] + '</span><bdi dir="ltr">' + esc(pl.en) + "</bdi></small></span></li>";
      }).join("") + "</ol></section>" +
      '<div class="map" id="dmap"><div class="mapnote">الخريطة تحتاج إنترنت. الأرقام والاتجاهات تعمل.</div><button class="mapbtn" style="top:10px;left:10px" id="dloc" aria-label="موقعي">' + ICON.loc + "</button></div>" +
      '<div class="switch">' + (hasB ? '<label><input type="checkbox" id="showB"' + (showB ? " checked" : "") + "> الخطة B</label>" : "<span></span>") +
      "</div>" +

      '<ol class="tl">';
    var prevKey = d.id === "sun" ? null : "hotel";
    visible.forEach(function (s) {
      var pl = P[s.p], ik = /^(ترام|مترو|تاكسي|العودة|مشي)/.test(s.title) ? null : pl.img, tag = TAGS[s.tag], done = isDone(d, s);
      var from = prevKey && LUNCH[prevKey] && !LUNCH[s.p] ? "office" : prevKey;
      var hour = parseInt(s.t, 10);
      s._from = from;
      var leg = from && s.tag !== "opt" ? legOptions(from, s, hour) : (from && s.tag === "opt" ? legOptions(from, s, hour) : null);
      var state = s === curStop ? "now" : s === nextStop ? "next" : "";
      var et = endT(s);
      h += '<li class="stop' + (done ? " done" : "") + (s.tag === "opt" ? " optional" : "") + '" id="st-' + s._i + '">' +
        '<div class="tm"><b>' + s.t + "</b>" + (et ? '<small class="te">' + et + "</small>" : "") + '<i class="dot ' + state + '"></i></div><div class="col">' +
        (s.steps ? stepsHtml(s, from, state) : legHtml(leg, s)) +
        '<div class="sc' + (state ? " " + state : "") + '">' +
        (imgOf(ik) ? '<div class="ph">' + photo(ik) + '<span class="num-b">' + num[s.p] + "</span>" + (state === "now" ? '<span class="st">الآن</span>' : state === "next" ? '<span class="st nx">التالي</span>' : "") + "</div>" : "") +
        '<div class="bd"><div class="when" dir="ltr">' + s.t + (et ? " → " + et : "") + (s.dur && s.dur !== "—" ? '<span>' + esc(s.dur) + "</span>" : "") + "</div>" +
        '<h3 class="enh">' + (imgOf(ik) ? "" : '<span class="nb">' + num[s.p] + "</span>") + '<bdi dir="ltr">' + esc(pl.en) + "</bdi></h3>" + '<div class="arn">' + esc(pl.ar) + " " + distSpan(pl) + "</div>" +
        '<div class="act">' + esc(s.title) + "</div>" + (s._warn ? '<p class="warn">⚠️ ' + esc(s._warn) + "</p>" : "") + (s._slack ? '<p class="slack">⏳ لديك حوالي ' + s._slack + " د إضافية قبل هذا الحجز: تجوّل أو صوّر على مهلك.</p>" : "") + (s.t !== s.t0 ? '<p class="moved">كان ' + s.t0 + "</p>" : "") + (s.desc ? '<details class="more"><summary>التفاصيل والنصائح</summary><p>' + esc(s.desc) + "</p></details>" : "") +
        '<div class="tags">' + (s.cost > 0 ? money(s.cost) : '<span class="money free">مجاني / مشمول</span>') + (tag ? '<span class="chip ' + tag[1] + '">' + tag[0] + "</span>" : "") + (s.nol || (s.tag === "co" && /ترام|مترو/.test(s.move || "")) ? nolSw() : "") + "</div>" +
        '<div class="acts"><button class="btn sm donebtn' + (done ? " on" : "") + '" data-done="' + s._i + '">' + ICON.check + (done ? "تم" : "تم؟") + "</button>" +
        '<button class="btn sm gobtn" data-go="' + s.p + '" data-from="' + (from || "") + '" data-h="' + hour + '" data-mv="' + esc(s.move || "") + '" data-co="' + (s.tag === "co" ? 1 : "") + '">' + ICON.nav + "اذهب</button>" +
        '<button class="btn sm ghost latebtn" data-late="' + s._i + '">⏱️ تأخرت</button>' +
        '<button class="btn sm ghost" data-place="' + s.p + '">' + ICON.info + "</button>" +
        '<button class="btn sm ghost" data-focus="' + s.p + '">' + ICON.pin + "</button></div>" +
        "</div></div></div></li>";
      if (s.tag !== "opt") prevKey = s.p;
    });
    h += '</ol><details class="fold fine"><summary>كيف أحسب المواصلات؟</summary><p class="fine">اضغط «اذهب» لمقارنة كل الوسائل وفتح التطبيق المناسب. أسعار التاكسي تقديرية: 5–5.5 AED بداية (25 من المطار) + 2.1–2.5 AED/كم، حد أدنى 12 من الشارع و13 بالتطبيق + رسوم حجز 4–7.5، وسالك 4–6 خارج 1–6 صباحاً.</p></details><div class="daynav">' +
      (idx > 0 ? '<a class="btn ghost" href="#day-' + D[idx - 1].id + '">→ ' + D[idx - 1].label + "</a>" : "") +
      (idx < D.length - 1 ? '<a class="btn" href="#day-' + D[idx + 1].id + '">' + D[idx + 1].label + " ←</a>" : "") + "</div></div>";
    var y = window.scrollY;
    killMaps();
    app.innerHTML = h;
    window.scrollTo(0, keepScroll ? y : 0);

    var el = document.getElementById("dmap"), map = baseMap(el), color = DAY_COLORS[d.id], markers = {}, pts = [], focus = [];
    var BASE = { hotel: 1, office: 1, tramMC: 1, falafel: 1, taqado: 1, kaak: 1, joga: 1, circle: 1 };
    order.forEach(function (k) {
      var p = P[k], ll = [p.lat, p.lng]; pts.push(ll); if (!BASE[k]) focus.push(ll);
      markers[k] = L.marker(ll, { icon: pinIcon(num[k], k === "hotel" ? "#c9963a" : color) }).addTo(map).bindPopup(popupPlace(k));
    });
    if (pts.length > 1) L.polyline(pts, { color: color, weight: 2, opacity: .3, dashArray: "4 8" }).addTo(map);
    visible.forEach(function (s) { if (s.steps && s._from && s.tag !== "opt") drawSegs(map, legSegs(s, s._from)); });
    var frame = focus.length >= 2 ? focus : pts;
    if (frame.length) map.fitBounds(L.latLngBounds(frame).pad(0.3), { maxZoom: 15 });
    document.getElementById("dloc").onclick = function () { locate(map); };
    bindExit(d);
    bindRouteMaps();
    bindLate(d);
    var cb = document.getElementById("showB");
    if (cb) cb.onchange = function () { showB = cb.checked; save("showB", showB ? "1" : "0"); day(id, true); };
    app.querySelectorAll("[data-jump]").forEach(function (b) {
      b.onclick = function () { var t = document.getElementById("st-" + b.getAttribute("data-jump")); if (t) { t.scrollIntoView({ behavior: "smooth", block: "start" }); } };
    });
    app.querySelectorAll("[data-done]").forEach(function (b) {
      b.onclick = function () { var k = b.getAttribute("data-done"), st = d.stops.filter(function (x) { return String(x._i) === k; })[0]; if (st) { toggleDone(d, st); day(id, true); } };
    });
    app.querySelectorAll("[data-focus]").forEach(function (b) {
      b.onclick = function () { var k = b.getAttribute("data-focus"); el.scrollIntoView({ behavior: "smooth", block: "center" }); map.setView([P[k].lat, P[k].lng], 15); markers[k] && markers[k].openPopup(); };
    });
  }

  function exitBox(d) {
    if (!WORK[d.id]) return "";
    var cfg = EXIT[d.id], t = cfg ? toT(cfg.t) : "17:00", b = cfg ? cfg.b : 0;
    var first = d.stops.filter(function (s) { return s.t0 === "18:00"; })[0];
    var warns = d.stops.filter(function (s) { return s._warn && s.tag !== "opt"; }).length;
    var sum = cfg ? "المساء يبدأ <b dir=\"ltr\">" + (b ? toT(cfg.t + 5) : first ? first.t : "") + "</b> بدل 18:00" + (b ? " (راحة " + b + " د في الفندق)" : "") + (warns ? ' · <span class="bad">' + warns + " تنبيه</span>" : "") : "الافتراضي: الخروج من العمل 17:00، راحة ساعة في الفندق، والانطلاق 18:00. غيّره إن خرجت باكراً أو متأخراً.";
    return '<div class="exitbox"><div class="exh"><b>🕔 خروجي من العمل</b>' + (cfg ? '<span class="chip t-co">البرنامج معدّل</span>' : "") + "</div>" +
      '<div class="exrow"><input type="time" id="exT" value="' + t + '" step="300"><button class="btn sm ghost" id="exNow">خرجت الآن</button></div>' +
      '<div class="exrow"><label class="exck"><input type="checkbox" id="exH"' + (b ? " checked" : "") + '> أمرّ على الفندق (دش / راحة)</label><select id="exB">' + [20, 30, 45, 60, 90].map(function (m) { return '<option value="' + m + '"' + ((b || 45) === m ? " selected" : "") + ">" + m + " د</option>"; }).join("") + "</select></div>" +
      '<div class="exrow"><button class="btn sm" id="exApply" style="flex:1">طبّق على المساء</button>' + (cfg ? '<button class="btn sm ghost" id="exReset">الأصلي</button>' : "") + "</div>" +
      '<p class="exsum">' + sum + "</p></div>";
  }
  function bindExit(d) {
    var ap = document.getElementById("exApply"); if (!ap) return;
    function setExit(cfg) { if (cfg) EXIT[d.id] = cfg; else delete EXIT[d.id]; save("exit", JSON.stringify(EXIT)); applyExit(d); buildFlow(); day(d.id, true); }
    ap.onclick = function () {
      var v = document.getElementById("exT").value || "18:00", m = toMin(v);
      if (m < 720 || m > 1320) { toast("اختر وقتاً بين 12:00 و22:00"); return; }
      var b = document.getElementById("exH").checked ? +document.getElementById("exB").value : 0;
      setExit(m === 1080 && !b ? null : { t: m, b: b }); toast("تم تعديل البرنامج");
    };
    document.getElementById("exNow").onclick = function () {
      var now = new Date(Date.now() + 4 * 36e5), m = Math.ceil((now.getUTCHours() * 60 + now.getUTCMinutes()) / 5) * 5;
      document.getElementById("exT").value = toT(m);
    };
    var r = document.getElementById("exReset"); if (r) r.onclick = function () { setExit(null); toast("رجع البرنامج الأصلي"); };
  }
  function xObj(k) { var x = X.filter(function (i) { return i.k === k; })[0]; return x ? { key: k, lat: x.lat, lng: x.lng, en: x.en, ar: x.ar } : null; }

  /* ---------- explore ---------- */
  var xCat = "all", xSort = "dist";
  function hotelLeg(x) {
    var t = taxiEst(P.hotel, x, 19, false), d = km(P.hotel, x);
    return { km: d, taxi: t };
  }
  function planDay(x) { var d = x.plan && D.filter(function (dd) { return dd.id === x.plan; })[0]; return d ? d.label : null; }
  function explore() {
    var list = X.filter(function (x) { return xCat === "all" ? true : xCat === "free" ? x.price === 0 : x.cat === xCat; });
    list.sort(function (a, b) {
      if (xSort === "price") return (a.price == null ? 1e9 : a.price) - (b.price == null ? 1e9 : b.price);
      if (xSort === "me" && GPS.pos) return km(GPS.pos, a) - km(GPS.pos, b);
      return km(P.hotel, a) - km(P.hotel, b);
    });
    app.innerHTML = '<div class="screen"><div class="wrap" style="padding-top:18px"><div class="sec-h"><h2 style="font-size:24px">استكشف دبي</h2><span>' + list.length + " مكاناً</span></div>" +
      '<div class="chips">' + CATS.map(function (c) { return '<button data-cat="' + c.id + '" class="' + (c.id === xCat ? "on" : "") + '">' + c.ar + "</button>"; }).join("") + "</div>" +
      '<div class="sortbar"><span>ترتيب:</span><button data-sort="dist" class="' + (xSort === "dist" ? "on" : "") + '">الأقرب للفندق</button><button data-sort="price" class="' + (xSort === "price" ? "on" : "") + '">الأرخص</button>' + (GPS.pos ? '<button data-sort="me" class="' + (xSort === "me" ? "on" : "") + '">📍 الأقرب لي</button>' : "") + "</div>" +
      '<div class="xlist">' + list.map(function (x) {
        var hl = hotelLeg(x), tag = TAGS[x.tag], pd = planDay(x);
        return '<button class="xcard" data-x="' + x.k + '"><div class="xph" style="background:' + (CAT_COLORS[x.cat] || "#0b1f24") + '">' + photo(x.img) + "</div>" +
          '<div class="xb"><b dir="ltr">' + esc(x.en) + '</b><small class="pl ar">' + esc(x.ar) + "</small>" +
          money(x.price) +
          '<small class="meta">' + fmt1(hl.km) + " كم من الفندق · تاكسي ≈" + hl.taxi.lo + "–" + hl.taxi.hi + " AED</small>" + distSpan(x) +
          '<span class="xt">' + (pd ? '<span class="chip t-co">في برنامجك: ' + pd + "</span>" : "") + (tag ? '<span class="chip ' + tag[1] + '">' + tag[0] + "</span>" : "") + "</span></div></button>";
      }).join("") + "</div></div></div>";
    app.querySelectorAll("[data-cat]").forEach(function (b) { b.onclick = function () { xCat = b.getAttribute("data-cat"); explore(); }; });
    app.querySelectorAll("[data-sort]").forEach(function (b) { b.onclick = function () { xSort = b.getAttribute("data-sort"); explore(); }; });
  }
  function openExplore(k) {
    var x = X.filter(function (i) { return i.k === k; })[0]; if (!x) return;
    var hl = hotelLeg(x), tag = TAGS[x.tag], pd = planDay(x), w = walkEst(P.hotel, x);
    sheet('<div class="sheet">' + (imgOf(x.img) ? '<div class="ph">' + photo(x.img) + '<span class="grab"></span></div>' : "") +
      '<div class="bd"><h2 dir="ltr" class="enh">' + esc(x.en) + '</h2><div class="arsub">' + esc(x.ar) + "</div>" +
      '<div class="pricebox">' + money(x.price, "lg") + (tag ? '<span class="chip ' + tag[1] + '">' + tag[0] + "</span>" : "") + "</div>" +
      (x.note ? '<p style="margin:8px 0 0">' + esc(x.note) + "</p>" : "") +
      '<dl class="kv"><dt>الأوقات</dt><dd>' + esc(x.hours || "—") + "</dd>" + (pd ? "<dt>البرنامج</dt><dd>" + pd + "</dd>" : "") + (x.metro ? "<dt>المواصلات</dt><dd>" + esc(x.metro) + "</dd>" : "") + "</dl>" +
      '<button class="legline" data-go="' + x.k + '" data-from="hotel" data-h="18"><span class="oi">' + ICON.car + '</span><span>من الفندق · ' + fmt1(hl.km) + ' كم · تاكسي ≈ ' + hl.taxi.lo + "–" + hl.taxi.hi + ' AED</span><em>قارن ‹</em></button>' +
      '<div class="acts"><button class="btn" data-go="' + x.k + '" data-from="here">' + ICON.nav + 'اذهب الآن</button><a class="btn ghost" href="' + searchUrl(x.lat, x.lng) + '">' + ICON.pin + "Google Maps</a>" +
      (x.link ? '<a class="btn ghost" href="' + x.link + '">' + ICON.ext + "الموقع الرسمي</a>" : "") + "</div>" +
      (creditOf(x.img) ? '<div class="cr">' + esc(creditOf(x.img)) + " · " + esc((M[x.img] || {}).license || "") + "</div>" : "") +
      '<button class="btn ghost" style="width:100%;margin-top:14px" data-close>إغلاق</button></div></div>');
  }

  var mapFilter = "all";
  function fullMap() {
    var filters = [{ id: "all", ar: "برنامجي" }].concat(D.map(function (d) { return { id: d.id, ar: d.label }; })).concat([{ id: "x", ar: "كل الأماكن" }, { id: "mall", ar: "المولات" }]);
    app.innerHTML = '<div><div class="filters" id="mf">' + filters.map(function (f) { return '<button data-f="' + f.id + '">' + f.ar + "</button>"; }).join("") + "</div>" +
      '<div class="map full" id="fmap"><div class="mapnote" style="bottom:70px">الخريطة تحتاج إنترنت.</div><button class="mapbtn" style="bottom:20px;left:16px" id="floc" aria-label="موقعي">' + ICON.loc + "</button></div></div>";
    var el = document.getElementById("fmap"), map = baseMap(el), layer = L.layerGroup().addTo(map);
    function draw() {
      layer.clearLayers();
      var pts = [], seen = {};
      document.querySelectorAll("#mf button").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-f") === mapFilter); });
      if (mapFilter === "x" || mapFilter === "mall") {
        X.forEach(function (x) {
          if (mapFilter === "mall" && x.cat !== "mall") return;
          var ll = [x.lat, x.lng]; pts.push(ll);
          L.marker(ll, { icon: pinIcon(x.price === 0 ? "•" : "", CAT_COLORS[x.cat], true) })
            .bindPopup("<b>" + esc(x.en) + '</b><br><span style="color:#5d6f72">' + (x.price === 0 ? "مجاني" : x.price ? fmt(x.price) + " AED · " + fmt(mad(x.price)) + " MAD · " + fmt(usd(x.price)) + " USD" : "") + '</span><div class="pop-acts"><button class="btn sm" data-x="' + x.k + '">تفاصيل</button><a class="btn sm ghost" href="' + dirUrl(x.lat, x.lng, "transit") + '">اتجاهات</a></div>').addTo(layer);
        });
        L.marker([P.hotel.lat, P.hotel.lng], { icon: pinIcon("H", "#c9963a") }).bindPopup(popupPlace("hotel")).addTo(layer);
      } else {
        D.forEach(function (d) {
          if (mapFilter !== "all" && mapFilter !== d.id) return;
          var n = 0, local = {};
          d.stops.forEach(function (s) {
            if (s.tag === "opt" && !showB) return;
            if (s.p in local) return; local[s.p] = ++n;
            if (mapFilter === "all" && seen[s.p]) return; seen[s.p] = 1;
            var p = P[s.p], ll = [p.lat, p.lng]; pts.push(ll);
            var label = s.p === "hotel" ? "H" : (mapFilter === "all" ? parseInt(d.dm, 10) : n);
            L.marker(ll, { icon: pinIcon(label, s.p === "hotel" ? "#c9963a" : DAY_COLORS[d.id]) }).bindPopup(popupPlace(s.p, d.label + " · " + s.t)).addTo(layer);
          });
        });
      }
      if (pts.length) map.fitBounds(L.latLngBounds(pts).pad(0.15), { maxZoom: 15 });
    }
    document.querySelectorAll("#mf button").forEach(function (b) { b.onclick = function () { mapFilter = b.getAttribute("data-f"); draw(); }; });
    document.getElementById("floc").onclick = function () { locate(map); };
    map.invalidateSize();
    draw();
  }

  function budget() {
    var rows = D.map(function (d) { return { d: d, aed: dayTotal(d) }; });
    var totA = rows.reduce(function (a, r) { return a + r.aed; }, 0);
    var nDays = T.allowanceDays || 8, extraUsd = T.extraUsd || 0, allowance = T.allowanceMad * nDays + Math.round(extraUsd * (T.fxUsd || MONEY.usdPeg) * T.rate);
    var maxMad = Math.max.apply(null, rows.map(function (r) { return mad(r.aed); }).concat([T.allowanceMad]));
    var cum = 0;
    function row3(label, aed) { return "<tr><td>" + label + '</td><td class="num">' + fmt(aed) + '</td><td class="num">' + fmt(mad(aed)) + '</td><td class="num">' + fmt(usd(aed)) + "</td></tr>"; }
    app.innerHTML = '<div class="screen"><div class="wrap" style="padding-top:18px">' +
      '<div class="sec-h"><h2 style="font-size:24px">الميزانية</h2><span>1 AED = ' + T.rate + " MAD · 1$ = " + MONEY.usdPeg + " AED" + (T.fxUsd ? " · صرفت بـ " + T.fxUsd : "") + "</span></div>" +
      spendHtml(allowance, nDays) +
      '<div class="card" style="margin-bottom:10px"><span class="muted">الخطة A لكل الرحلة</span>' + money(totA, "xl") + "</div>" +
      '<div class="big"><div class="card"><b class="num" style="color:' + (mad(totA) > allowance ? "var(--bad)" : "var(--ok)") + '">' + (mad(totA) > allowance ? "+" : "") + fmt(mad(totA) - allowance) + ' MAD</b><span>مقارنة بالمخصص ' + fmt(allowance) + ' MAD (' + nDays + ' أيام × ' + T.allowanceUsd + ' USD' + (extraUsd ? ' + ' + extraUsd + ' USD من مالك' : '') + ')</span></div>' +
      '<div class="card"><b class="num">' + fmt(allowance / T.rate) + ' AED</b><span>المخصص = ' + fmt(usd(allowance / T.rate)) + " USD</span></div></div>" +
      '<section class="sec"><div class="sec-h"><h2>كل يوم مقابل ' + T.allowanceMad + ' MAD (' + T.allowanceUsd + ' USD)</h2></div><div class="card"><div class="bars">' +
      rows.map(function (r) {
        var m = mad(r.aed), w = Math.min(100, m / maxMad * 100), lim = T.allowanceMad / maxMad * 100;
        return '<div class="bar"><span>' + r.d.label + '</span><div class="tr"><div class="fl' + (m > T.allowanceMad ? " over" : "") + '" style="width:' + w + '%"></div><div class="lim" style="right:' + lim + '%"></div></div><span class="num">' + fmt(m) + " MAD</span></div>";
      }).join("") + '</div><p class="fine" style="margin:10px 0 0">الخط الأحمر = ' + T.allowanceMad + ' MAD. الأيام الخفيفة تعوّض الثقيلة.</p></div></section>' +
      '<section class="sec"><div class="sec-h"><h2>السيناريوهات</h2></div><div class="card tblwrap"><table class="t"><tr><th>السيناريو</th><th>AED</th><th>MAD</th><th>USD</th></tr>' +
      row3("الفندق وتاكسي المطار: على الشركة", 0) + row3("<b>الخطة A</b>", totA) +
      row3('<a href="#shop">التسوق (منفصل، ' + SHOP.tiers[shopState().tier] + ")</a>", shopTotal()) + row3("<b>A + التسوق</b>", totA + shopTotal()) + "</table></div></section>" +
      '<section class="sec"><div class="sec-h"><h2>يومياً، بالتراكم</h2></div><div class="card tblwrap"><table class="t"><tr><th>اليوم</th><th>AED</th><th>MAD</th><th>USD</th><th>الرصيد MAD</th></tr>' +
      (nDays > 7 ? (cum = T.allowanceMad * (nDays - 7), '<tr><td>السبت 12 (السفر)</td><td class="num">0</td><td class="num">0</td><td class="num">0</td><td class="num" style="color:var(--ok)">+' + fmt(cum) + "</td></tr>") : "") +
      rows.map(function (r) { cum += T.allowanceMad - mad(r.aed); return "<tr><td>" + r.d.label + '</td><td class="num">' + fmt(r.aed) + '</td><td class="num">' + fmt(mad(r.aed)) + '</td><td class="num">' + fmt(usd(r.aed)) + '</td><td class="num" style="color:' + (cum < 0 ? "var(--bad)" : "var(--ok)") + '">' + (cum > 0 ? "+" : "") + fmt(cum) + "</td></tr>"; }).join("") +
      "</table></div></section>" +
      convHtml("c") + nolHtml() +
      '<section class="sec"><div class="sec-h"><h2>المواصلات على الشركة</h2></div><div class="card" style="font-size:14px">' +
      '<p style="margin:0 0 6px">💼 المترو والترام من الاثنين إلى الجمعة على الشركة. الأحد على حسابك (≈ 35، محسوب في البرنامج). المونوريل والتاكسي ليسا من هذا.</p><p style="margin:0 0 6px">📱 صوّر سجل رحلات بطاقة Nol في تطبيق RTA Dubai، واحتفظ بإيصالات الشحن.</p><p style="margin:0">⚠️ اسأل الشركة هل تقبل Gold Class (ضعف ثمن Silver).</p></div></section></div></div>';
    bindConv("c");
    bindSpend();
  }

  /* ---------- where to eat ---------- */
  var FOOD = window.FOOD || [], FOODDAY = { sun: "sun", mon: "mon", tue: "tue", wed: "wed", thu: "thu", fri: "fri" };
  function foodPage(focus) {
    var perDay = T.allowanceUsd * (T.fxUsd || MONEY.usdPeg);
    app.innerHTML = '<div class="screen"><div class="wrap" style="padding-top:18px">' +
      '<div class="sec-h"><h2 style="font-size:24px">أين آكل؟</h2><span>مشهور وبسعر مناسب</span></div>' +
      '<div class="card" style="font-size:14px">مصروفك ' + T.allowanceUsd + ' USD يومياً ≈ <b class="num">' + fmt(perDay) + ' AED</b>. غداء 30–45 + عشاء 40–70 ≈ <b class="num">70–115 AED</b> (19–31 USD)، والباقي للتذاكر والهدايا. الأسعار تقديرية للشخص من أدلة المطاعم.</div>' +
      FOOD.map(function (g) {
        return '<section class="sec" id="food-' + g.day + '"><div class="sec-h"><h2>' + esc(g.title) + '</h2><span dir="ltr">' + esc(g.area) + '</span></div><div class="list">' +
          g.items.map(function (it) {
            return '<div class="app food"><div class="tx"><b dir="ltr">' + esc(it.n) + "</b> " + (it.ver ? '<span class="chip t-ver">يحتاج تحقق</span>' : "") +
              "<small>" + esc(it.what) + '</small><small class="num" dir="ltr" style="text-align:right">' + (it.lo === it.hi ? fmt(it.lo) : fmt(it.lo) + "–" + fmt(it.hi)) + " AED · " + (it.lo === it.hi ? fmt(mad(it.lo)) : fmt(mad(it.lo)) + "–" + fmt(mad(it.hi))) + " MAD</small></div>" +
              '<div class="fbtns">' + (it.p ? '<button class="btn sm" data-go="' + it.p + '" data-from="here">اذهب</button>' : "") + '<a class="btn sm ghost" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(it.q) + '">الخريطة</a></div></div>';
          }).join("") + '</div><p class="fine" style="margin:8px 4px 0">' + esc(g.tip) + "</p></section>";
      }).join("") + "</div></div>";
    if (focus) { var el = document.getElementById("food-" + focus); if (el) setTimeout(function () { el.scrollIntoView(); window.scrollBy(0, -10); }, 150); }
  }

  /* ---------- temporary: hotel search & all-in price simulator ---------- */
  var HS = window.HOTELSRCH;
  var TDIR = { 5: 20, 4: 15, 3: 10, 2: 7 };
  function hsCfg() { try { return JSON.parse(load("hsCfg") || "null") || {}; } catch (e) { return {}; } }
  function hsQuotes() { try { return JSON.parse(load("hsQ") || "[]"); } catch (e) { return []; } }
  function toAed(v, c) { return c === "USD" ? v * MONEY.usdPeg : c === "MAD" ? v / T.rate : v; }
  /* all-in per night: service 10% + municipality 7%, then VAT 5%, + Tourism Dirham per room/night */
  function allIn(q, relief) {
    var base = toAed(+q.price || 0, q.cur || "AED"); if (q.per === "stay") base = base / HS.nights;
    var night = q.tax ? base : base * (1.10 + (relief ? 0 : 0.07)) * 1.05 + (relief ? 0 : (TDIR[q.st] || 20));
    if (!q.bf) night += +q.bfp || 0;
    return night;
  }
  /* every booking site / app, dates prefilled (Android opens the site's app when installed) */
  var SITES = [
    { k: "booking", n: "Booking.com", c: "#003580", app: 1 },
    { k: "agoda", n: "Agoda", c: "#5a2d82", app: 1 },
    { k: "expedia", n: "Expedia", c: "#191e3b", app: 1 },
    { k: "hotels", n: "Hotels.com", c: "#d32f2f", app: 1 },
    { k: "trip", n: "Trip.com", c: "#287dfa", app: 1 },
    { k: "almosafer", n: "Almosafer", c: "#0b7a75", app: 1 },
    { k: "google", n: "Google Hotels", c: "#1a73e8", app: 0 },
    { k: "trivago", n: "trivago", c: "#e05f19", app: 1, meta: 1 },
    { k: "kayak", n: "KAYAK", c: "#ff690f", app: 1, meta: 1 },
    { k: "skyscanner", n: "Skyscanner", c: "#0062e3", app: 1, meta: 1 }
  ];
  function siteUrl(s, q, five) {
    var e = encodeURIComponent(q), ci = HS.checkin, co = HS.checkout, c8 = ci.replace(/-/g, ""), o8 = co.replace(/-/g, "");
    var dmy = function (d) { var p = d.split("-"); return p[2] + "-" + p[1] + "-" + p[0]; };
    switch (s) {
      case "booking": return bookUrl(q, five);
      case "agoda": return "https://www.agoda.com/search?textToSearch=" + e + "&checkIn=" + ci + "&checkOut=" + co + "&los=" + HS.nights + "&rooms=1&adults=1&children=0&currencyCode=AED" + (five ? "&hotelStarRating=5&sort=priceLowToHigh" : "");
      case "expedia": return "https://www.expedia.com/Hotel-Search?destination=" + e + "&startDate=" + ci + "&endDate=" + co + "&adults=1&rooms=1" + (five ? "&star=50&mealPlan=FREE_BREAKFAST&sort=PRICE_LOW_TO_HIGH" : "");
      case "hotels": return "https://www.hotels.com/Hotel-Search?destination=" + e + "&startDate=" + ci + "&endDate=" + co + "&adults=1&rooms=1" + (five ? "&star=50&mealPlan=FREE_BREAKFAST&sort=PRICE_LOW_TO_HIGH" : "");
      case "trip": return "https://www.trip.com/hotels/list?city=220&keyword=" + e + "&checkin=" + ci.replace(/-/g, "/") + "&checkout=" + co.replace(/-/g, "/") + "&adult=1&crn=1&curr=AED" + (five ? "&star=5" : "");
      case "almosafer": return "https://www.almosafer.com/en/hotels/Dubai/" + dmy(ci) + "/" + dmy(co) + "/1_adult?q=" + e;
      case "google": return gUrl(q + " " + ci + " to " + co + (five ? " 5 star breakfast included" : ""));
      case "trivago": return "https://www.trivago.ae/en-AE/srl?search=200-15075;dr-" + c8 + "-" + o8 + ";rc-1-1&query=" + e;
      case "kayak": return "https://www.kayak.ae/hotels/Dubai/" + ci + "/" + co + "/1adults?sort=price_a" + (five ? "&fs=stars=5;freebies=fbreakfast" : "");
      case "skyscanner": return "https://www.skyscanner.ae/hotels/search?entity_id=27540839&checkin=" + ci + "&checkout=" + co + "&adults=1&rooms=1&query=" + e;
    }
  }
  function bookUrl(name, five) {
    return "https://www.booking.com/searchresults.html?ss=" + encodeURIComponent(name) + "&checkin=" + HS.checkin + "&checkout=" + HS.checkout + "&group_adults=1&no_rooms=1&group_children=0&selected_currency=AED" + (five ? "&nflt=" + encodeURIComponent("class=5;mealplan=1") + "&order=price" : "&nflt=" + encodeURIComponent("mealplan=1"));
  }
  function gUrl(q) { return "https://www.google.com/travel/search?q=" + encodeURIComponent(q) + "&hl=fr&curr=AED"; }
  /* one tap: the app opens every site at once, one tab per site (MultiSearchActivity) */
  function multiUrl(title, q, five, hotelOnly) {
    return "dgmulti://open?t=" + encodeURIComponent(title) + SITES.filter(function (s) { return !hotelOnly || !s.meta || s.k === "trivago"; })
      .map(function (s) { return "&s=" + encodeURIComponent(s.n + "|" + siteUrl(s.k, q, five)); }).join("");
  }
  function siteName(k) { var s = SITES.filter(function (x) { return x.k === k; })[0]; return s ? s.n : ""; }
  function starsH(n) { return '<span class="bkst" aria-label="' + n + ' stars">' + new Array(n + 1).join("★") + "</span>"; }
  function hotelsPage() {
    var cfg = hsCfg(), relief = !!cfg.relief, budAed = HS.budgetUsd * MONEY.usdPeg;
    var maxBase = relief ? budAed / (1.10 * 1.05) : (budAed - 20) / (1.17 * 1.05);
    var off = P.office, cur = null; try { cur = JSON.parse(load("hotelSel") || "null"); } catch (e) {}
    var area = cfg.area || "Dubai Media City", sort = cfg.sort || "rec", only5 = !!cfg.only5;
    var LV = { 1: ["t-off", "غالباً ضمن الميزانية"], 2: ["t-est", "على حد الميزانية"], 3: ["t-ver", "غالباً فوق الميزانية"] };
    var qs = hsQuotes().map(function (q, i) { q._i = i; q._n = allIn(q, relief); return q; });
    qs.sort(function (a, b) { var ia = a._n <= budAed, ib = b._n <= budAed; if (ia !== ib) return ia ? -1 : 1; if (ia && a.st !== b.st) return b.st - a.st; if (ia && Math.abs((a.km || 0) - (b.km || 0)) > 1.5) return (a.km || 0) - (b.km || 0); return a._n - b._n; });
    var best = {}; qs.forEach(function (q) { if (q.k && (!best[q.k] || q._n < best[q.k]._n)) best[q.k] = q; });
    var list = HS.list.filter(function (h) { return !only5 || h.st === 5; }).map(function (h) { h._d = km(off, h); return h; });
    list.sort(function (a, b) {
      if (sort === "dist") return a._d - b._d;
      if (sort === "price") { var pa = best[a.k] ? best[a.k]._n : 9e9, pb = best[b.k] ? best[b.k]._n : 9e9; return pa !== pb ? pa - pb : a.lvl - b.lvl; }
      if (sort === "stars") return b.st - a.st || a.lvl - b.lvl;
      return a.lvl - b.lvl || b.st - a.st || a._d - b._d;
    });
    var AREAS = [["Dubai Media City", "ميديا سيتي"], ["Jumeirah Lakes Towers", "JLT"], ["Barsha Heights", "برشاء هايتس"], ["Dubai Marina", "المارينا"], ["Palm Jumeirah", "النخلة"]];
    function sortChip(k, t) { return '<button class="bkpill' + (sort === k ? " on" : "") + '" data-hssort="' + k + '">' + t + "</button>"; }
    app.innerHTML = '<div class="screen bk">' +
      '<div class="bkhead"><div class="wrap"><div class="bktop"><b>حجز الفندق</b><span class="bktag">مؤقت</span></div>' +
      '<div class="bksearch">' +
      '<label class="bkf"><span>🛏️ الوجهة</span><select id="hs-area">' + AREAS.map(function (a) { return '<option value="' + a[0] + '"' + (a[0] === area ? " selected" : "") + ">" + a[1] + " · " + a[0] + "</option>"; }).join("") + "</select></label>" +
      '<div class="bkf"><span>📅 التواريخ</span><b dir="ltr">Sat 12 Dec — Sat 19 Dec · ' + HS.nights + ' nights</b></div>' +
      '<div class="bkf"><span>👤 الضيوف</span><b>شخص واحد · غرفة واحدة · 5 نجوم + فطور</b></div>' +
      '<a class="bkgo" id="hs-go" href="' + multiUrl("كل المواقع · " + area + " · 12→19 ديسمبر", area, true) + '">🔎 ابحث في كل المواقع بكبسة واحدة</a>' +
      '<div class="bkgonote">يفتح ' + SITES.length + ' مواقع معاً، كل موقع في تبويب، والتواريخ والفلاتر مضبوطة</div></div>' +
      '<div class="bksites-h">أو افتح موقعاً واحداً:</div><div class="bksites">' +
      SITES.map(function (s) { return '<a class="bksite" data-site="' + s.k + '" style="--sc:' + s.c + '" href="' + siteUrl(s.k, area, true) + '"><b dir="ltr">' + s.n + "</b><small>" + (s.meta ? "مقارن أسعار" : "حجز مباشر") + (s.app ? " · تطبيق" : "") + "</small></a>"; }).join("") +
      "</div></div></div>" +
      '<div class="wrap">' +
      '<div class="bkbud"><div><small>ميزانيتك لليلة، شامل الضرائب والفطور</small><b dir="ltr">≤ ' + HS.budgetUsd + " USD = " + fmt(budAed) + ' AED</b><span dir="ltr">' + fmt(mad(budAed)) + " MAD · " + fmt(budAed * HS.nights) + " AED / " + HS.nights + ' nights</span></div>' +
      '<div class="bkmax"><small>ابحث عن سعر قبل الضرائب</small><b dir="ltr">≤ ' + fmt(maxBase) + ' AED</b><span>مع الفطور</span></div></div>' +
      '<p class="fine" style="margin:6px 4px 0">' + (relief ? "بدون رسوم البلدية ودرهم السياحة: +10% خدمة +5% VAT." : "يُضاف للسعر المعروض: 10% خدمة، 7% بلدية، 5% VAT، و20 AED درهم السياحة لليلة (5★).") + "</p>" +
      '<label class="hsck"><input type="checkbox" id="hs-relief"' + (relief ? " checked" : "") + "> رسوم البلدية ودرهم السياحة معلّقة (حزمة دعم دبي 2026). فعّلها فقط إذا أكّد الفندق ذلك.</label>" +
      '<div class="bkbar"><span>الترتيب:</span>' + sortChip("rec", "اختياراتنا") + sortChip("price", "السعر (عروضي)") + sortChip("dist", "الأقرب للمكتب") + sortChip("stars", "النجوم") +
      '<label class="bkpill' + (only5 ? " on" : "") + '"><input type="checkbox" id="hs-only5"' + (only5 ? " checked" : "") + " hidden>5 نجوم فقط</label></div>" +
      '<div class="bkcount">دبي: ' + list.length + " فندقاً قرب مكتبك (Samsung, Media City)</div>" +
      '<div class="bklist">' + list.map(function (h) {
        var w = walkEst(off, h), t = taxiEst(off, h, 8), lv = LV[h.lvl], q = best[h.k], ok = q && q._n <= budAed, mine = cur ? cur.k === h.k : h.k === "mediaone";
        var bfOk = !/إضافي|تحقق/.test(h.bf || "");
        return '<article class="bkcard">' +
          '<div class="bkimg" style="--h:' + (h.k.charCodeAt(0) * 37 % 360) + '"><span>' + esc(h.n.charAt(0)) + "</span>" + (mine ? '<i class="bkmine">فندقك</i>' : "") + "</div>" +
          '<div class="bkbody"><a class="bkname" dir="ltr" href="' + bookUrl(h.n, false) + '">' + esc(h.n) + "</a> " + starsH(h.st) +
          '<div class="bkarea"><a dir="ltr" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(h.n + " Dubai") + '">' + esc(h.area) + "</a> · " + fmt1(h._d) + " كم من المكتب</div>" +
          '<div class="bkdist">' + (w.mins <= 20 ? "🚶 " + w.mins + " د مشياً إلى المكتب" : "🚕 " + t.mins + ' د تاكسي <bdi dir="ltr">~' + (t.lo === t.hi ? t.lo : t.lo + "–" + t.hi) + " AED</bdi>") + "</div>" +
          '<div class="bkbf ' + (bfOk ? "" : "warn") + '">' + (bfOk ? "✓ " : "⚠ ") + esc(h.bf) + "</div>" +
          '<div class="fine">' + esc(h.note) + "</div>" +
          '<div class="bkprice">' + (q ? '<span class="chip ' + (ok ? "t-off" : "t-ver") + '">' + (ok ? "ضمن الميزانية" : "فوق الميزانية") + '</span><b dir="ltr">AED ' + fmt(q._n) + '</b><small>لليلة، شامل الضرائب والفطور · ' + esc(siteName(q.site) || "عرضك") + '</small><small dir="ltr">' + HS.nights + " nights: AED " + fmt(q._n * HS.nights) + "</small>"
            : '<span class="chip ' + lv[0] + '">' + lv[1] + '</span><small>تقدير، ليس سعراً. اضغط للأسعار الحقيقية.</small>') + "</div>" +
          '<div class="bkcmp"><span>قارن السعر في:</span>' + SITES.filter(function (s) { return !s.meta || s.k === "trivago"; }).map(function (s) { return '<a style="--sc:' + s.c + '" href="' + siteUrl(s.k, h.n, false) + '" dir="ltr">' + s.n.replace(".com", "") + "</a>"; }).join("") + "</div>" +
          '<div class="bkact"><a class="bkcta" href="' + multiUrl(h.n, h.n, false, true) + '">قارن في كل المواقع ›</a><button class="bkghost" data-hscalc="' + h.k + '">احسب الشامل</button></div>' +
          "</div></article>";
      }).join("") + "</div>" +
      '<p class="fine" style="margin:8px 4px 0">بدون عرض محفوظ، الشارة تقدير عام لديسمبر (موسم الذروة). السعر الحقيقي في المواقع فقط؛ أدخله في المحاكي فيظهر هنا على بطاقة الفندق.</p>' +
      '<section class="sec" id="hs-sim"><div class="sec-h"><h2>محاكي السعر الشامل</h2><span>كل الرسوم + الفطور</span></div><div class="card spform">' +
      '<div class="sprow"><select id="hs-h" style="flex:1;width:0">' + HS.list.map(function (h) { return '<option value="' + h.k + '">' + esc(h.n) + " · " + h.st + "★</option>"; }).join("") + '<option value="_">فندق آخر…</option></select></div>' +
      '<div class="sprow" id="hs-otherrow" style="display:none"><input id="hs-other" type="text" placeholder="اسم الفندق"><select id="hs-st"><option value="5">5★</option><option value="4">4★</option><option value="3">3★</option></select></div>' +
      '<div class="sprow"><select id="hs-site" style="flex:1">' + SITES.filter(function (s) { return !s.meta; }).map(function (s) { return '<option value="' + s.k + '">' + s.n + "</option>"; }).join("") + '<option value="direct">موقع الفندق</option><option value="other">موقع آخر</option></select></div>' +
      '<div class="sprow"><input id="hs-p" type="number" inputmode="decimal" placeholder="السعر المعروض"><select id="hs-cur"><option>AED</option><option>USD</option><option>MAD</option></select><select id="hs-per"><option value="night">لليلة</option><option value="stay">لـ7 ليالٍ</option></select></div>' +
      '<label class="hsck"><input type="checkbox" id="hs-tax"> السعر يشمل كل الضرائب والرسوم</label>' +
      '<label class="hsck"><input type="checkbox" id="hs-bf" checked> الفطور مشمول</label>' +
      '<div class="sprow" id="hs-bfrow" style="display:none"><input id="hs-bfp" type="number" inputmode="decimal" value="100"><span class="muted" style="align-self:center">AED فطور / يوم</span></div>' +
      '<div id="hs-res" class="hsres"></div><button class="bkcta" id="hs-save" style="width:100%">احفظ في المقارنة</button></div></section>' +
      '<section class="sec"><div class="sec-h"><h2>مقارنتي</h2><span>' + qs.length + " عرض</span></div>" +
      (qs.length ? '<div class="list">' + qs.map(function (q, r) {
        var ok = q._n <= budAed, top = r === 0 && ok;
        return '<div class="card hsq ' + (ok ? "ok" : "no") + '"><div class="hsqh"><b dir="ltr">' + esc(q.name) + '</b><button class="spx" data-hsdel="' + q._i + '">×</button></div>' +
          '<div class="hsqm">' + (top ? '<span class="chip t-best">✓ الأفضل ضمن الميزانية</span>' : "") + '<span class="chip ' + (ok ? "t-off" : "t-ver") + '">' + (ok ? "ضمن الميزانية" : "فوق الميزانية بـ " + fmt(usd(q._n - budAed)) + " USD/ليلة") + "</span> " + q.st + "★" + (q.km != null ? " · " + fmt1(q.km) + " كم من المكتب" : "") + (q.site ? ' · <bdi>' + esc(siteName(q.site) || (q.site === "direct" ? "موقع الفندق" : "موقع آخر")) + "</bdi>" : "") + "</div>" +
          '<div class="num" dir="ltr" style="text-align:right"><b>' + fmt(q._n) + " AED</b> · " + fmt(usd(q._n)) + " USD · " + fmt(mad(q._n)) + " MAD / night</div>" +
          '<div class="num muted" dir="ltr" style="text-align:right;font-size:13px">Total ' + HS.nights + " nights: " + fmt(q._n * HS.nights) + " AED · " + fmt(usd(q._n * HS.nights)) + " USD · " + fmt(mad(q._n * HS.nights)) + " MAD</div>" +
          (q.k && q.k !== "_" ? '<div style="display:flex;gap:8px;margin-top:8px"><button class="btn sm' + (cur && cur.k === q.k ? " gold" : " ghost") + '" data-hssel="' + q.k + '">' + (cur && cur.k === q.k ? "✓ فندقي الآن" : "حجزته: اجعله فندقي") + "</button></div>" : "") + "</div>";
      }).join("") + "</div>" : '<div class="card muted" style="font-size:14px">لا عروض بعد. ابحث في أي موقع، ثم أدخل السعر في المحاكي واضغط «احفظ في المقارنة». الترتيب: ضمن الميزانية أولاً، ثم الأكثر نجوماً، ثم الأقرب للمكتب، ثم الأرخص.</div>') + "</section>" +
      '<section class="sec"><div class="sec-h"><h2>قبل أن تحجز</h2></div><div class="card" style="font-size:14px;line-height:1.7">' +
      "1. قارن نفس الفندق في 3 مواقع على الأقل: الفرق يصل أحياناً إلى 15%. المقارنات (trivago, KAYAK, Skyscanner) تبحث في كل المواقع دفعة واحدة.<br>2. اختر سعراً <b>قابلاً للإلغاء مجاناً</b>، ثم استمر في البحث.<br>3. لا تلغِ حجز Media One قبل تأكيد الفندق الجديد، وتحقق من شروط إلغائه.<br>4. درهم السياحة (20 AED لليلة في 5★) يُدفع غالباً في الفندق.<br>5. بعد الحجز اضغط «حجزته: اجعله فندقي» فيتحدث العنوان وبطاقة السائق والاتجاهات.<br>6. أرسل للفندق الجديد بريد الوصول المتأخر (الوصول 03:30 ليلة 12→13)." +
      (cur && cur.k !== "mediaone" ? '<br><button class="btn sm ghost" id="hs-reset" style="margin-top:8px">رجوع إلى Media One</button>' : "") + "</div></section></div></div>";
    bindHotels(budAed, relief);
  }
  function bindHotels(budAed, relief) {
    var $ = function (id) { return document.getElementById(id); };
    var cfg = hsCfg();
    function setCfg(k, v) { var c = hsCfg(); c[k] = v; save("hsCfg", JSON.stringify(c)); }
    if (cfg.h) $("hs-h").value = cfg.h; if (cfg.cur) $("hs-cur").value = cfg.cur; if (cfg.site) $("hs-site").value = cfg.site;
    $("hs-area").addEventListener("change", function () {
      var a = this.value; setCfg("area", a); $("hs-go").href = multiUrl("كل المواقع · " + a + " · 12→19 ديسمبر", a, true);
      app.querySelectorAll("[data-site]").forEach(function (el) { el.href = siteUrl(el.getAttribute("data-site"), a, true); });
    });
    app.querySelectorAll("[data-hssort]").forEach(function (b) { b.addEventListener("click", function () { setCfg("sort", b.getAttribute("data-hssort")); hotelsPage(); }); });
    $("hs-only5").addEventListener("change", function () { setCfg("only5", this.checked); hotelsPage(); });
    function hotel() { var k = $("hs-h").value; return HS.list.filter(function (h) { return h.k === k; })[0]; }
    function q() {
      var h = hotel();
      return { k: h ? h.k : "_", name: h ? h.n : ($("hs-other").value.trim() || "فندق آخر"), st: h ? h.st : +$("hs-st").value, km: h ? km(P.office, h) : null, lat: h && h.lat, lng: h && h.lng, area: h && h.area, site: $("hs-site").value,
        price: +$("hs-p").value, cur: $("hs-cur").value, per: $("hs-per").value, tax: $("hs-tax").checked, bf: $("hs-bf").checked, bfp: +$("hs-bfp").value };
    }
    function calc() {
      $("hs-otherrow").style.display = hotel() ? "none" : ""; $("hs-bfrow").style.display = $("hs-bf").checked ? "none" : "";
      var x = q(), el = $("hs-res");
      var c = hsCfg(); c.relief = relief; c.h = $("hs-h").value; c.cur = x.cur; c.site = x.site; save("hsCfg", JSON.stringify(c));
      if (!x.price) { el.className = "hsres"; el.innerHTML = '<span class="muted">أدخل السعر لترى السعر الشامل.</span>'; return; }
      var n = allIn(x, relief), ok = n <= budAed;
      el.className = "hsres " + (ok ? "ok" : "no");
      el.innerHTML = '<b class="num" dir="ltr">' + fmt(n) + " AED · " + fmt(usd(n)) + " USD · " + fmt(mad(n)) + " MAD</b> لليلة شامل" +
        '<div class="num" dir="ltr" style="text-align:right">' + HS.nights + " nights: " + fmt(n * HS.nights) + " AED · " + fmt(usd(n * HS.nights)) + " USD · " + fmt(mad(n * HS.nights)) + " MAD</div>" +
        "<div>" + (ok ? "✓ ضمن ميزانية " + HS.budgetUsd + " USD، يبقى " + fmt(usd(budAed - n)) + " USD لليلة" : "✗ فوق الميزانية بـ " + fmt(usd(n - budAed)) + " USD لليلة") + "</div>";
    }
    ["hs-h", "hs-other", "hs-st", "hs-site", "hs-p", "hs-cur", "hs-per", "hs-tax", "hs-bf", "hs-bfp"].forEach(function (id) { $(id).addEventListener("input", calc); $(id).addEventListener("change", calc); });
    calc();
    $("hs-relief").addEventListener("change", function () { setCfg("relief", this.checked); hotelsPage(); });
    $("hs-save").addEventListener("click", function () { var x = q(); if (!x.price) { $("hs-p").focus(); return; } var a = hsQuotes(); a.push(x); save("hsQ", JSON.stringify(a)); hotelsPage(); });
    app.querySelectorAll("[data-hsdel]").forEach(function (b) { b.addEventListener("click", function () { var a = hsQuotes(); a.splice(+b.getAttribute("data-hsdel"), 1); save("hsQ", JSON.stringify(a)); hotelsPage(); }); });
    app.querySelectorAll("[data-hscalc]").forEach(function (b) { b.addEventListener("click", function () { $("hs-h").value = b.getAttribute("data-hscalc"); calc(); $("hs-sim").scrollIntoView(); $("hs-p").focus(); }); });
    app.querySelectorAll("[data-hssel]").forEach(function (b) { b.addEventListener("click", function () {
      var h = HS.list.filter(function (x) { return x.k === b.getAttribute("data-hssel"); })[0]; if (!h) return;
      if (!confirm("تأكيد: حجزت " + h.n + "؟ سيتغير عنوان الفندق وبطاقة السائق والاتجاهات في كل التطبيق.")) return;
      save("hotelSel", JSON.stringify(h)); location.reload(); }); });
    if ($("hs-reset")) $("hs-reset").addEventListener("click", function () { try { localStorage.removeItem("dg-hotelSel"); } catch (e) {} location.reload(); });
  }

  /* ---------- real spending (pocket money) ---------- */
  var SP_DAYS = [["2026-12-12", "السبت 12"], ["2026-12-13", "الأحد 13"], ["2026-12-14", "الاثنين 14"], ["2026-12-15", "الثلاثاء 15"], ["2026-12-16", "الأربعاء 16"], ["2026-12-17", "الخميس 17"], ["2026-12-18", "الجمعة 18"], ["2026-12-19", "السبت 19"]];
  function spendList() { try { return JSON.parse(load("spend") || "[]"); } catch (e) { return []; } }
  function spendDefaultDay() { var t = dubaiDate(Date.now()); return t < SP_DAYS[0][0] ? SP_DAYS[0][0] : t > SP_DAYS[7][0] ? SP_DAYS[7][0] : t; }
  function spendHtml(allowance, nDays) {
    var L = spendList(), spentMad = L.reduce(function (a, x) { return a + mad(x.aed); }, 0), left = allowance - spentMad;
    var today = dubaiDate(Date.now()), daysLeft = SP_DAYS.filter(function (d) { return d[0] >= today; }).length || 1;
    if (today < SP_DAYS[0][0]) daysLeft = nDays;
    var perDay = left / daysLeft, defDay = spendDefaultDay();
    var byDay = SP_DAYS.map(function (d) {
      var items = L.map(function (x, i) { x._i = i; return x; }).filter(function (x) { return x.d === d[0]; });
      if (!items.length) return "";
      var sum = items.reduce(function (a, x) { return a + mad(x.aed); }, 0);
      return '<div class="spday"><div class="sph"><b>' + d[1] + '</b><span class="num" style="color:' + (sum > T.allowanceMad ? "var(--bad)" : "var(--ok)") + '" dir="ltr">' + fmt(sum) + " / " + T.allowanceMad + " MAD</span></div>" +
        items.map(function (x) { return '<div class="spit"><span>' + esc(x.note || "—") + '</span><span class="num" dir="ltr">' + fmt1(x.amt) + " " + x.cur + (x.cur !== "MAD" ? " · " + fmt(mad(x.aed)) + " MAD" : "") + '</span><button class="spx" data-spdel="' + x._i + '" aria-label="حذف">×</button></div>'; }).join("") + "</div>";
    }).join("");
    return '<section class="sec" style="margin-top:0"><div class="sec-h"><h2>مصروفي الحقيقي</h2><span>مصروف الجيب ' + nDays + " أيام</span></div>" +
      '<div class="big"><div class="card"><b class="num" style="color:' + (left < 0 ? "var(--bad)" : "var(--ok)") + '" dir="ltr">' + fmt(left) + ' MAD</b><span>الباقي من ' + fmt(allowance) + " · " + fmt(left / T.rate) + " AED</span></div>" +
      '<div class="card"><b class="num" dir="ltr">' + fmt(perDay) + ' MAD</b><span>لكل يوم متبقٍّ (' + daysLeft + ") · " + fmt(perDay / T.rate) + " AED</span></div></div>" +
      '<div class="card spform"><div class="sprow"><input id="sp-amt" type="number" inputmode="decimal" placeholder="المبلغ"><select id="sp-cur"><option>AED</option><option>MAD</option><option>USD</option></select></div>' +
      '<div class="sprow"><input id="sp-note" type="text" placeholder="ماذا؟ (أكل، تاكسي، هدية…)"><select id="sp-day">' + SP_DAYS.map(function (d) { return '<option value="' + d[0] + '"' + (d[0] === defDay ? " selected" : "") + ">" + d[1] + "</option>"; }).join("") + "</select></div>" +
      '<button class="btn" id="sp-add" style="width:100%">+ أضف مصروفاً</button></div>' +
      (byDay ? '<div class="splist">' + byDay + "</div>" : '<p class="fine" style="margin:8px 4px 0">سجّل كل مصروف هنا: يُحفظ على هاتفك فقط، ويحسب لك الباقي لكل يوم.</p>') + "</section>";
  }
  function bindSpend() {
    var add = document.getElementById("sp-add"); if (!add) return;
    add.onclick = function () {
      var amt = parseFloat(document.getElementById("sp-amt").value), cur = document.getElementById("sp-cur").value;
      if (!(amt > 0)) { toast("اكتب المبلغ"); return; }
      var aed = cur === "AED" ? amt : cur === "MAD" ? amt / T.rate : amt * MONEY.usdPeg;
      var L = spendList(); L.push({ d: document.getElementById("sp-day").value, amt: amt, cur: cur, aed: aed, note: document.getElementById("sp-note").value.trim() });
      save("spend", JSON.stringify(L)); save("spCur", cur); var y = window.scrollY; budget(); window.scrollTo(0, y); toast("تمت الإضافة");
    };
    var lc = load("spCur"); if (lc) document.getElementById("sp-cur").value = lc;
    app.querySelectorAll("[data-spdel]").forEach(function (b) {
      b.onclick = function () { if (!confirm("حذف هذا المصروف؟")) return; var L = spendList(); L.splice(+b.getAttribute("data-spdel"), 1); save("spend", JSON.stringify(L)); var y = window.scrollY; budget(); window.scrollTo(0, y); };
    });
  }

  /* ---------- currency exchange ---------- */
  function dubaiQuote(who, cur) { return MONEY.dubai.filter(function (q) { return q.who === who && q.cur === cur; })[0]; }
  function fxKey(date) { return "fx-" + date; }
  function fxGet(date) { try { return JSON.parse(load(fxKey(date)) || "null"); } catch (e) { return null; } }
  function fxRoutes(usdBuy) {
    var B = MONEY.bam, ans = dubaiQuote("Al Ansari Exchange", "USD"), mq = dubaiQuote("Al Ansari Exchange", "MAD");
    var r = [
      { k: "aed", name: "Buy AED in Morocco", ar: "شراء AED من بنك أو مكتب صرف في المغرب", cost: B.AED.sell, how: "بسعر البيع " + B.AED.sell + " MAD" },
      { k: "mad", name: "Bring MAD → Al Ansari", ar: "حمل MAD وصرفها عند Al Ansari", cost: 1 / mq.buy, how: "Al Ansari يشتري 1 MAD بـ " + mq.buy + " AED", warn: "سقف إخراج الأوراق المغربية: تحقق منه" },
      { k: "usd", name: "Buy USD in Morocco → Al Ansari", ar: "شراء USD في المغرب ثم صرفها في دبي", cost: B.USD.sell / (usdBuy || ans.buy), how: B.USD.sell + " MAD للدولار ÷ " + (usdBuy || ans.buy) + " AED" }
    ];
    return r.sort(function (a, b) { return a.cost - b.cost; });
  }
  function moneyPage() {
    var B = MONEY.bam, today = dubaiDate(Date.now()), live = fxGet(today);
    var routes = fxRoutes(), best = routes[0];
    var dayName = {}; D.forEach(function (d) { dayName[d.id] = d.label + " " + d.dm; });
    var spots = MONEY.spots.slice().sort(function (a, b) { return (a.airport ? 1 : 0) - (b.airport ? 1 : 0); });
    app.innerHTML = '<div class="screen"><div class="wrap" style="padding-top:18px"><div class="sec-h"><h2 style="font-size:24px">صرف العملة</h2><span>AED · MAD · USD</span></div>' +
      '<div class="card verdict"><span class="muted">الأرخص نقداً</span><b>' + esc(best.ar) + "</b>" +
      "<p>الدولار مربوط بـ AED (1 USD = " + MONEY.usdPeg + " AED)، فمكاتب دبي تشتريه بفارق صغير.</p></div>" +
      '<section class="sec"><div class="sec-h"><h2>كم يكلّفك 1 AED؟</h2><span>' + esc(MONEY.checked) + "</span></div><div class=\"routes\">" +
      routes.map(function (r, i) {
        return '<div class="route' + (i === 0 ? " best" : "") + '"><div class="rk">' + (i + 1) + '</div><div class="rt"><b dir="ltr">' + esc(r.name) + "</b><small>" + esc(r.ar) + " · " + esc(r.how) + (r.warn ? " · " + esc(r.warn) : "") + '</small></div><div class="rv num"><b>' + r.cost.toFixed(3) + "</b><small>MAD / AED</small><small>300 AED ≈ " + fmt(r.cost * 300) + " MAD</small></div></div>";
      }).join("") +
      '<div class="route card-route"><div class="rk">★</div><div class="rt"><b dir="ltr">International card in AED</b><small>غالباً الأرخص، لكن سعر بنكك ورسومه غير معروفة لي: اسأل بنكك. مرجع السوق ≈ ' + T.rate + ' MAD.</small></div><div class="rv num"><b>≈' + T.rate + "</b><small>MAD / AED</small></div></div></div></section>" +
      '<section class="sec"><div class="sec-h"><h2>أين تصرف بالضبط</h2><span>حسب برنامجك</span></div><div class="spots">' +
      spots.map(function (s) {
        return '<div class="spot' + (s.main ? " main" : "") + (s.airport ? " air" : "") + '"><div class="sd">' + (dayName[s.day] || "") + (s.main ? ' <span class="chip t-off">الصرف الرئيسي</span>' : "") + (s.airport ? ' <span class="chip t-ver">أغلى</span>' : "") + "</div>" +
          '<b dir="ltr">' + esc(s.name) + '</b><small dir="ltr">' + esc(s.where) + "</small><p>" + esc(s.note) + "</p>" +
          '<div class="acts"><a class="btn sm" href="' + dirUrl(s.lat, s.lng, "driving") + '">' + ICON.nav + "Directions</a>" +
          '<a class="btn sm ghost" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.name) + '">' + ICON.pin + "Google Maps</a>" +
          (s.phone ? '<a class="btn sm ghost" href="tel:' + s.phone.replace(/\s/g, "") + '" dir="ltr">' + esc(s.phone) + "</a>" : "") + "</div></div>";
      }).join("") + "</div><p class=\"fine\">أوقات الإغلاق غير مؤكدة (مكاتب المولات تعمل عادةً حتى المساء). قارن مكتبين قبل الصرف إن أمكن.</p></section>" +
      '<section class="sec"><div class="sec-h"><h2>أسعار الشراء والبيع اليوم</h2><span>' + esc(MONEY.checked) + "</span></div>" +
      '<div class="card tblwrap"><p class="fine" style="margin:0 0 6px"><b>Buy</b> = ما يعطيك المكتب مقابل عملتك. <b>Sell</b> = ما تدفعه لتحصل على العملة.</p><table class="t"><tr><th>Morocco (Bank Al-Maghrib)</th><th>Buy</th><th>Sell</th></tr>' +
      ["USD", "AED"].map(function (c) { return '<tr><td dir="ltr">1 ' + c + ' → MAD</td><td class="num">' + B[c].buy + '</td><td class="num">' + B[c].sell + "</td></tr>"; }).join("") +
      '</table><table class="t" style="margin-top:10px"><tr><th>Dubai (cash)</th><th>Buy</th><th>Sell</th></tr>' +
      MONEY.dubai.filter(function (q) { return q.cur !== "EUR"; }).map(function (q) { return '<tr><td dir="ltr">' + q.who.replace(" Exchange", "") + ": 1 " + q.cur + ' → AED</td><td class="num">' + q.buy + '</td><td class="num">' + q.sell + "</td></tr>"; }).join("") +
      '</table><p class="fine" style="margin:8px 0 0">المغرب: موقع Bank Al-Maghrib الرسمي (الحد الأقصى للبنوك). دبي: موقع fxrates.ae الذي يجمع أسعار المكاتب، وليس مصدراً رسمياً.</p></div></section>' +
      '<section class="sec"><div class="sec-h"><h2>سجل الأسعار لكل يوم</h2><button class="btn sm" id="fxNow">تحديث سعر اليوم</button></div>' +
      '<p class="fine" style="margin:0 0 8px">لا أحد يعرف أسعار 13–19 ديسمبر مسبقاً. اضغط «تحديث» كل يوم (يحتاج إنترنت) لحفظ سعر السوق، واكتب سعر الشراء الذي تراه عند المكتب: التطبيق يحسب لك أفضل خيار.</p>' +
      (live && live.mid ? '<div class="card livefx"><span class="muted">سعر السوق الآن · ' + today + " · " + new Date(live.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) + '</span><div dir="ltr" class="num">1 USD = ' + live.mid.usd.toFixed(4) + " AED · 1 AED = " + live.mid.mad.toFixed(4) + " MAD</div></div>" : "") +
      '<div class="fxdays">' + D.map(function (d) {
        var fx = fxGet(d.date) || {}, ub = fx.usdBuy || "";
        var r = fxRoutes(parseFloat(ub) || null), u = r.filter(function (x) { return x.k === "usd"; })[0], a = r.filter(function (x) { return x.k === "aed"; })[0];
        return '<div class="fxd"><div class="fxh"><b>' + d.label + " " + d.dm + "</b>" +
          (fx.mid ? '<small dir="ltr">Market: 1 USD = ' + fx.mid.usd.toFixed(4) + " AED · 1 AED = " + fx.mid.mad.toFixed(4) + " MAD</small>" : "<small>لا يوجد سعر سوق محفوظ لهذا اليوم بعد</small>") + "</div>" +
          '<div class="fxin"><label>USD Buy<input type="number" step="0.001" inputmode="decimal" placeholder="' + dubaiQuote("Al Ansari Exchange", "USD").buy + '" data-fx="' + d.date + '" data-k="usdBuy" value="' + ub + '"></label>' +
          '<div class="fxres num"><span>USD → ' + u.cost.toFixed(3) + '</span><span>AED (المغرب) → ' + a.cost.toFixed(3) + "</span><em>" + (u.cost <= a.cost ? "USD أفضل" : "AED من المغرب أفضل") + "</em></div></div></div>";
      }).join("") + "</div></section>" +
      '<section class="sec"><div class="sec-h"><h2>نصائح</h2></div><div class="steps">' + MONEY.tips.map(function (t, i) {
        var tg = TAGS[t.tag];
        return '<div class="stepc"><span class="sn">' + (i + 1) + '</span><div><b>' + esc(t.h) + "</b>" + (tg ? ' <span class="chip ' + tg[1] + '">' + tg[0] + "</span>" : "") + "<p>" + esc(t.t) + "</p></div></div>";
      }).join("") + "</div></section>" +
      (live && live.mid ? '<p class="fine">آخر سعر سوق محفوظ اليوم: ' + new Date(live.at).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) + " · المصدر open.er-api.com</p>" : "") +
      "</div></div>";
    app.querySelectorAll("[data-fx]").forEach(function (inp) {
      inp.onchange = function () {
        var date = inp.getAttribute("data-fx"), fx = fxGet(date) || {};
        fx[inp.getAttribute("data-k")] = inp.value; save(fxKey(date), JSON.stringify(fx));
        var y = window.scrollY; moneyPage(); window.scrollTo(0, y);
      };
    });
    document.getElementById("fxNow").onclick = function () {
      toast("جارٍ جلب السعر…");
      fetch("https://open.er-api.com/v6/latest/AED").then(function (r) { return r.json(); }).then(function (j) {
        if (!j || !j.rates) throw new Error("no rates");
        var fx = fxGet(today) || {};
        fx.mid = { usd: 1 / j.rates.USD, mad: j.rates.MAD }; fx.at = Date.now();
        save(fxKey(today), JSON.stringify(fx)); toast("تم حفظ سعر اليوم");
        var y = window.scrollY; moneyPage(); window.scrollTo(0, y);
      }).catch(function () { toast("تعذّر جلب السعر: تحقق من الإنترنت"); });
    };
  }

  /* ---------- shopping ---------- */
  var SHOP = window.SHOP || { plans: [], items: [], tiers: [] };
  function shopState() {
    var st = null; try { st = JSON.parse(load("shop") || "null"); } catch (e) {}
    if (!st || !st.q || st.q.length !== SHOP.items.length) st = { tier: 1, q: SHOP.items.map(function (it) { return it[1]; }) };
    return st;
  }
  function shopTotal(st, tier) {
    st = st || shopState(); var t = tier == null ? st.tier : tier;
    return SHOP.items.reduce(function (a, it, i) { return a + it[2 + t] * st.q[i]; }, 0);
  }
  function shop() {
    var st = shopState();
    function render() {
      var tot = shopTotal(st), lo = shopTotal(st, 0), hi = shopTotal(st, 2);
      app.innerHTML = '<div class="screen"><header class="hero sm">' + photo("shopping") + '<a class="back" href="#home" aria-label="رجوع">' + ICON.back + "</a>" +
        '<span class="credit">' + esc(creditOf("shopping")) + '</span><div class="in"><div class="eyebrow">الجمعة 18 ديسمبر + أمسيات اختيارية</div><h1>خطة التسوق</h1><p>ماركات بأسعار رخيصة، حقيبة، وهدايا</p></div></header>' +
        '<div class="wrap"><div class="card shopsum"><span class="muted">ميزانية التسوق التقريبية (منفصلة عن مصروفك اليومي)</span>' + money(tot, "xl") +
        '<div class="tierrow">' + SHOP.tiers.map(function (t, i) { return '<button data-tier="' + i + '" class="' + (i === st.tier ? "on" : "") + '"><b>' + t + "</b><small>" + fmt(shopTotal(st, i)) + " AED</small></button>"; }).join("") + "</div>" +
        '<p class="fine" style="margin:8px 0 0">المدى لنفس القائمة: ' + fmt(lo) + "–" + fmt(hi) + " AED · " + fmt(mad(lo)) + "–" + fmt(mad(hi)) + " MAD · " + fmt(usd(lo)) + "–" + fmt(usd(hi)) + " USD" + ". " + esc(SHOP.tierWhere[st.tier]) + ".</p></div>" +
        '<section class="sec"><div class="sec-h"><h2>' + SHOP.plans.length + ' خطط للتسوق</h2></div><div class="plans">' +
        SHOP.plans.map(function (p, i) {
          return '<div class="plan"><div class="plh" style="background:' + p.color + '">' + photo(p.img) + '<span class="pn">' + (i + 1) + "</span></div>" +
            '<div class="plb"><b>' + esc(p.ar) + "</b><small>" + esc(p.where) + " · " + esc(p.when) + "</small><p>" + esc(p.what) + "</p>" +
            '<ul class="tl2">' + p.tips.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
            (X.filter(function (x) { return x.k === p.k; })[0] ? '<button class="btn sm ghost" data-x="' + p.k + '">' + ICON.info + "المكان والوصول</button>" : "") + "</div></div>";
        }).join("") + "</div></section>" +
        '<section class="sec"><div class="sec-h"><h2>قائمة المشتريات</h2><span>عدّل الكميات</span></div><div class="card items">' +
        SHOP.items.map(function (it, i) {
          var each = it[2 + st.tier];
          return '<div class="item' + (st.q[i] ? "" : " off") + '"><div class="in2"><b>' + esc(it[0]) + "</b><small>" + fmt(it[2]) + " / " + fmt(it[3]) + " / " + fmt(it[4]) + ' AED للقطعة</small></div>' +
            '<div class="qty"><button data-dq="' + i + '" aria-label="أقل">−</button><span class="num">' + st.q[i] + '</span><button data-iq="' + i + '" aria-label="أكثر">+</button></div>' +
            '<div class="sub num">' + fmt(each * st.q[i]) + " AED<small>" + fmt(mad(each * st.q[i])) + " MAD</small></div></div>";
        }).join("") + "</div></section>" +
        '<section class="sec"><div class="sec-h"><h2>استرجاع الضريبة والوزن</h2></div><div class="card"><div class="tip"><b>5%</b><span>' + esc(SHOP.vat) + "</span></div>" +
        '<div class="tip"><b>كغ</b><span>' + esc(SHOP.weight) + "</span></div></div></section>" +
        '<section class="sec"><a class="btn" style="width:100%" href="#explore" id="toMalls">كل المولات (13) مع الأسعار والوصول</a></section>' +
        '<p class="fine">الأسعار تقديرية حسب الأدلة والمتاجر، وليست أسعاراً رسمية. نسب تخفيض Outlet Mall من أدلة قديمة نسبياً.</p></div></div>';
      app.querySelectorAll("[data-tier]").forEach(function (b) { b.onclick = function () { st.tier = +b.getAttribute("data-tier"); save("shop", JSON.stringify(st)); var y = window.scrollY; render(); window.scrollTo(0, y); }; });
      app.querySelectorAll("[data-iq],[data-dq]").forEach(function (b) {
        b.onclick = function () {
          var i = +(b.getAttribute("data-iq") || b.getAttribute("data-dq"));
          st.q[i] = Math.max(0, st.q[i] + (b.hasAttribute("data-iq") ? 1 : -1)); save("shop", JSON.stringify(st));
          var y = window.scrollY; render(); window.scrollTo(0, y);
        };
      });
      document.getElementById("toMalls").onclick = function () { xCat = "mall"; };
    }
    render();
  }

  /* ---------- Dubai Duty Free ---------- */
  var DUTY = window.DUTY || {}, ONLINE = window.ONLINE || {};
  function jget(k, d) { try { return JSON.parse(load(k) || "null") || d; } catch (e) { return d; } }
  function dutyfree() {
    var list = jget("dfList", []), allow = jget("dfAllow", {}), have = jget("dfBring", {});
    var left = Date.parse(DUTY.flight) - Date.now(), days = Math.floor(left / 864e5), hrs = Math.floor(left % 864e5 / 36e5);
    function render() {
      var saving = 0;
      list.forEach(function (it) { if (it.df && it.city) saving += (it.city - it.df); });
      app.innerHTML = '<div class="screen"><header class="hero sm">' + photo("airport") + '<a class="back" href="#home" aria-label="رجوع">' + ICON.back + "</a>" +
        '<span class="credit">' + esc(creditOf("airport")) + '</span><div class="in"><div class="eyebrow">السبت 19 ديسمبر · DXB · رحلة 07:00</div><h1 dir="ltr" style="text-align:right">Dubai Duty Free</h1><p>مفتوح 24 ساعة · خطة، حدود الجمارك، وأدوات المقارنة</p></div></header><div class="wrap">' +
        (left > 0 ? '<div class="card cdown"><span class="muted">الوقت المتبقي حتى الإقلاع</span><b class="num">' + days + " يوم " + hrs + " ساعة</b></div>" : "") +
        '<section class="sec"><div class="sec-h"><h2>خطة ليلة المغادرة</h2></div><ol class="dfplan">' +
        DUTY.plan.map(function (p) { var tg = TAGS[p.tag]; return '<li><span class="t num">' + p.t + '</span><div><b dir="ltr">' + esc(p.h) + "</b>" + (tg ? ' <span class="chip ' + tg[1] + '">' + tg[0] + "</span>" : "") + "<p>" + esc(p.d) + "</p></div></li>"; }).join("") + "</ol></section>" +
        '<section class="sec"><div class="sec-h"><h2>أين في المطار</h2><span>حسب مبنى شركة الطيران</span></div><div class="where3">' +
        DUTY.where.map(function (w) { return '<div class="card"><b dir="ltr">' + w.h + "</b><p>" + esc(w.d) + "</p></div>"; }).join("") + "</div></section>" +
        '<section class="sec"><div class="sec-h"><h2>اطلب أونلاين واستلم في المطار</h2><span class="chip t-ver">تحقق</span></div><div class="card"><ol class="steps2">' +
        DUTY.online.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + '</ol><a class="btn" style="width:100%;margin-top:8px" href="https://www.dubaidutyfree.com/">' + ICON.ext + "dubaidutyfree.com</a></div></section>" +
        '<section class="sec"><div class="sec-h"><h2>ماذا تشتري هنا؟</h2></div><div class="buylist">' +
        DUTY.buy.map(function (b) { return '<div class="buy ' + (b.ok ? "ok" : "no") + '"><span>' + (b.ok ? "✓" : "✕") + "</span><div><b>" + esc(b.h) + "</b><p>" + esc(b.d) + "</p></div></div>"; }).join("") + "</div></section>" +
        '<section class="sec"><div class="sec-h"><h2>مقارنة الأسعار</h2><span>' + (saving ? "توفير: " + fmt(saving) + " AED" : "سجّل السعرين") + '</span></div><div class="card">' +
        '<p class="fine" style="margin:0 0 8px">سجّل سعر المنتج في المدينة (مول، Sephora، Noon) ثم سعره في Duty Free، ليظهر لك أين الأرخص.</p>' +
        '<div class="dfrows">' + list.map(function (it, i) {
          var diff = it.df && it.city ? it.city - it.df : null;
          return '<div class="dfr"><input data-li="' + i + '" data-f="n" value="' + esc(it.n || "") + '" placeholder="المنتج"><input type="number" inputmode="decimal" data-li="' + i + '" data-f="city" value="' + (it.city || "") + '" placeholder="City AED"><input type="number" inputmode="decimal" data-li="' + i + '" data-f="df" value="' + (it.df || "") + '" placeholder="Duty Free AED">' +
            '<span class="res ' + (diff == null ? "" : diff > 0 ? "good" : "bad") + '">' + (diff == null ? "—" : diff > 0 ? "DF أرخص " + fmt(diff) : diff < 0 ? "المدينة أرخص " + fmt(-diff) : "نفس السعر") + '</span><button data-del="' + i + '" aria-label="حذف">×</button></div>';
        }).join("") + '</div><button class="btn ghost" style="width:100%;margin-top:8px" id="dfAdd">+ أضف منتجاً</button></div></section>' +
        '<section class="sec"><div class="sec-h"><h2>حدود الجمارك المغربية</h2><span class="chip t-ver">تحقق في ADII</span></div><div class="card"><p class="fine" style="margin:0 0 8px">ما تُدخله معفى من الرسوم عند العودة (دليل الجمارك المغربية). أدخل ما اشتريته لترى إن تجاوزت الحد.</p>' +
        DUTY.morocco.map(function (m) {
          var v = parseFloat(allow[m.k]) || 0, pct = Math.min(100, v / m.lim * 100), over = v > m.lim;
          return '<div class="allow' + (over ? " over" : "") + '"><div class="ah"><b>' + esc(m.h) + '</b><span class="num">' + (v || 0) + " / " + m.lim + " " + m.unit + '</span></div><div class="ab"><div style="width:' + pct + '%"></div></div><input type="number" inputmode="decimal" data-al="' + m.k + '" value="' + (allow[m.k] || "") + '" placeholder="0 ' + m.unit + '">' + (over ? '<small>تجاوزت الحد: قد تدفع رسوماً</small>' : "") + "</div>";
        }).join("") + '<p class="fine" style="margin:8px 0 0">' + esc(DUTY.uae) + "</p></div></section>" +
        '<section class="sec"><div class="sec-h"><h2>ما تحتاجه معك</h2><span>' + Object.keys(have).filter(function (k) { return have[k]; }).length + " / " + DUTY.bring.length + '</span></div><ul class="check">' +
        DUTY.bring.map(function (b, i) { return '<li><label class="' + (have[i] ? "ok" : "") + '"><input type="checkbox" data-br="' + i + '"' + (have[i] ? " checked" : "") + "><span>" + esc(b) + "</span></label></li>"; }).join("") + "</ul></section>" +
        '<section class="sec"><div class="links">' + DUTY.links.map(function (l) { return '<a class="card lk" href="' + l.u + '"><b dir="ltr">' + esc(l.n) + "</b><span>" + ICON.ext + "</span></a>"; }).join("") + '<a class="card lk" href="#online"><b>بحث أونلاين</b><span>Amazon · Noon · Namshi</span></a></div></section>' +
        '<p class="fine">مواقع المتاجر داخل المباني والمهلات مصدرها أدلة سياحية متضاربة أحياناً. حدود الجمارك من دليل الجمارك المغربية ودبي: راجعها قبل السفر.</p></div></div>';
      function rerender() { var y = window.scrollY; render(); window.scrollTo(0, y); }
      app.querySelectorAll("[data-li]").forEach(function (inp) {
        inp.onchange = function () { var i = +inp.getAttribute("data-li"), f = inp.getAttribute("data-f"); list[i][f] = f === "n" ? inp.value : parseFloat(inp.value) || null; save("dfList", JSON.stringify(list)); rerender(); };
      });
      app.querySelectorAll("[data-del]").forEach(function (b) { b.onclick = function () { list.splice(+b.getAttribute("data-del"), 1); save("dfList", JSON.stringify(list)); rerender(); }; });
      document.getElementById("dfAdd").onclick = function () { list.push({ n: "", city: null, df: null }); save("dfList", JSON.stringify(list)); rerender(); };
      app.querySelectorAll("[data-al]").forEach(function (inp) { inp.onchange = function () { allow[inp.getAttribute("data-al")] = inp.value; save("dfAllow", JSON.stringify(allow)); rerender(); }; });
      app.querySelectorAll("[data-br]").forEach(function (c) { c.onchange = function () { have[c.getAttribute("data-br")] = c.checked; save("dfBring", JSON.stringify(have)); rerender(); }; });
    }
    if (!list.length) list = [{ n: "Dior Sauvage EDT 100ml", city: null, df: null }, { n: "Chocolate gift box", city: null, df: null }];
    render();
  }

  /* ---------- online shopping ---------- */
  function online() {
    var q = load("onQ") || "", sale = load("onSale") === "1", watch = jget("watch", []);
    function render() {
      var term = encodeURIComponent((q || "").trim() + (sale ? " sale" : ""));
      app.innerHTML = '<div class="screen"><div class="wrap" style="padding-top:18px"><div class="sec-h"><h2 style="font-size:24px">تسوّق أونلاين</h2><span>أفضل العروض في الإمارات</span></div>' +
        '<div class="card"><div class="sbox"><input id="onQ" type="search" dir="ltr" placeholder="Search: Nike shoes, Samsonite…" value="' + esc(q) + '"><button class="btn sm" id="onGo">بحث</button></div>' +
        '<label class="salechk"><input type="checkbox" id="onSale"' + (sale ? " checked" : "") + '> أضف كلمة <b dir="ltr">sale</b> لإظهار التخفيضات</label>' +
        '<div class="chips" style="margin-top:8px">' + ONLINE.quick.map(function (s) { return '<button data-qk="' + esc(s) + '" dir="ltr">' + esc(s) + "</button>"; }).join("") + "</div></div>" +
        '<section class="sec"><div class="sec-h"><h2>ابحث في المتجر</h2><span>' + (q ? '“' + esc(q) + "”" : "اكتب ما تبحث عنه") + '</span></div><div class="stores">' +
        ONLINE.stores.map(function (s) {
          var href = q ? s.url.replace("{q}", term) : "#online";
          return '<a class="store' + (q ? "" : " dis") + '" href="' + href + '"><b dir="ltr">' + esc(s.n) + "</b><small>" + esc(s.what) + "</small>" + (s.vat ? '<span class="chip t-off">Tax refund</span>' : "") + "</a>";
        }).join("") + "</div></section>" +
        '<section class="sec"><div class="sec-h"><h2>قائمة المراقبة</h2><span>سعرك المستهدف</span></div><div class="card"><div class="dfrows">' +
        watch.map(function (w, i) {
          var hit = w.now && w.target && w.now <= w.target;
          return '<div class="dfr"><input data-wi="' + i + '" data-f="n" value="' + esc(w.n || "") + '" placeholder="المنتج"><input type="number" inputmode="decimal" data-wi="' + i + '" data-f="target" value="' + (w.target || "") + '" placeholder="Target AED"><input type="number" inputmode="decimal" data-wi="' + i + '" data-f="now" value="' + (w.now || "") + '" placeholder="Now AED">' +
            '<span class="res ' + (hit ? "good" : "") + '">' + (hit ? "اشترِ الآن" : w.now && w.target ? "انتظر −" + fmt(w.now - w.target) : "—") + '</span><button data-wdel="' + i + '" aria-label="حذف">×</button></div>';
        }).join("") + '</div><button class="btn ghost" style="width:100%;margin-top:8px" id="wAdd">+ أضف منتجاً</button></div></section>' +
        '<section class="sec"><div class="sec-h"><h2>نصائح</h2></div><div class="steps">' + ONLINE.tips.map(function (t, i) {
          var tg = TAGS[t.tag];
          return '<div class="stepc"><span class="sn">' + (i + 1) + '</span><div><b>' + esc(t.h) + "</b>" + (tg ? ' <span class="chip ' + tg[1] + '">' + tg[0] + "</span>" : "") + "<p>" + esc(t.t) + "</p></div></div>";
        }).join("") + "</div></section>" +
        '<section class="sec"><div class="drv"><div class="ar">عنوان التوصيل</div><div class="en">' + esc(T.hotel.addrEn) + '<br>Guest: [your name] · Check-out 19 Dec 2026</div><div style="display:flex;gap:8px;margin-top:12px"><button class="btn gold" id="cpDel">' + ICON.copy + "نسخ العنوان</button></div></div></section>" +
        "</div></div>";
      function rerender() { var y = window.scrollY; render(); window.scrollTo(0, y); }
      function go() { q = document.getElementById("onQ").value; save("onQ", q); rerender(); }
      document.getElementById("onGo").onclick = go;
      document.getElementById("onQ").onkeydown = function (e) { if (e.key === "Enter") go(); };
      document.getElementById("onSale").onchange = function (e) { sale = e.target.checked; save("onSale", sale ? "1" : "0"); rerender(); };
      app.querySelectorAll("[data-qk]").forEach(function (b) { b.onclick = function () { q = b.getAttribute("data-qk"); save("onQ", q); rerender(); }; });
      app.querySelectorAll(".store.dis").forEach(function (a) { a.onclick = function (e) { e.preventDefault(); toast("اكتب ما تبحث عنه أولاً"); }; });
      app.querySelectorAll("[data-wi]").forEach(function (inp) {
        inp.onchange = function () { var i = +inp.getAttribute("data-wi"), f = inp.getAttribute("data-f"); watch[i][f] = f === "n" ? inp.value : parseFloat(inp.value) || null; save("watch", JSON.stringify(watch)); rerender(); };
      });
      app.querySelectorAll("[data-wdel]").forEach(function (b) { b.onclick = function () { watch.splice(+b.getAttribute("data-wdel"), 1); save("watch", JSON.stringify(watch)); rerender(); }; });
      document.getElementById("wAdd").onclick = function () { watch.push({ n: "", target: null, now: null }); save("watch", JSON.stringify(watch)); rerender(); };
      document.getElementById("cpDel").onclick = function () { copy(T.hotel.addrEn + " — Guest: [your name]"); };
    }
    render();
  }

  function loadCheck() {
    var c = {}; try { c = JSON.parse(load("check") || "{}"); } catch (e) {}
    var keys = Object.keys(c);
    if (keys.length && keys.every(function (k) { return /^\d+$/.test(k); })) {
      var m = {}; keys.forEach(function (k) { var t = window.CHECKLIST[+k]; if (c[k] && t && !/محوّل كهرباء/.test(t)) m[t] = 1; });
      c = m; save("check", JSON.stringify(c));
    }
    var RN = { "بطاقة Nol للاثنين–الجمعة: اشحن بطاقتك Silver (أو اشترِ واحدة 25 AED إن كانت تذكرتك الحمراء الورقية) — على الشركة، احتفظ بالإيصال": "Nol للاثنين–الجمعة: اشتراك 7 أيام لكل المناطق على بطاقتك Silver (≈110 AED، تحقق) + 10 AED رصيد للعبرة — من شباك محطة كبيرة (Burj Khalifa/Dubai Mall أو Mall of the Emirates)؛ وإلا يومي من الآلة كل صباح. لكلٍّ بطاقته — على الشركة، احتفظ بالإيصال", "بطاقة Nol صباح الأحد (Silver أو Gold، كلاهما 25 AED فيها 19 رصيد) من محطة ترام Media City أو مترو Sobha Realty: اختر النوع في صفحة الميزانية": "Nol للاثنين–الجمعة: اشتراك 7 أيام لكل المناطق على بطاقتك Silver (≈110 AED، تحقق) + 10 AED رصيد للعبرة — من شباك محطة كبيرة (Burj Khalifa/Dubai Mall أو Mall of the Emirates)؛ وإلا يومي من الآلة كل صباح. لكلٍّ بطاقته — على الشركة، احتفظ بالإيصال", "حجز Ski Dubai Snow Plus (اختر Snow Bullet) — الجمعة 19:30": "حجز Ski Dubai Snow Plus (اختر Snow Bullet) — الجمعة 19:45", "الاتفاق مع زميلك على تاكسي أبوظبي ذهاباً وإياباً (≈300–360 لكل اتجاه)": "الاتفاق مع زميلك على تاكسي الذهاب إلى أبوظبي (≈300–360، نصيبك ≈165)", "Nol Gold (25 AED) من محطة ترام Media City أو مترو Sobha Realty صباح الأحد، واشحنها بـ 100 (الرحلة بضعف ثمن Silver)": "بطاقة Nol صباح الأحد (Silver أو Gold، كلاهما 25 AED فيها 19 رصيد) من محطة ترام Media City أو مترو Sobha Realty: اختر النوع في صفحة الميزانية", "الفندق وتاكسي المطار ذهاباً وإياباً على الشركة: احتفظ بالفاتورة وكل الإيصالات، واسأل أيضاً عن تعويض Nol": "الفندق وتاكسي المطار والمترو/الترام (الاثنين–الجمعة) على الشركة: احتفظ بالفاتورة وكل الإيصالات، وصوّر سجل رحلات Nol في تطبيق RTA", "حجز Ski Dubai Snow Plus (اختر Snow Bullet) — الأحد 11:00": "حجز Ski Dubai Snow Plus (اختر Snow Bullet) — الجمعة 19:45", "حجز Ski Dubai Snow Plus (اختر Snow Bullet) — الجمعة 18:30": "حجز Ski Dubai Snow Plus (اختر Snow Bullet) — الجمعة 19:45", "حجز عشاء قارب الداو في المارينا — الأحد 19:45 (مع العشاء)": "حجز عشاء قارب الداو في المارينا — الثلاثاء 20:30 (مع العشاء)", "حجز Dubai Aquarium — الجمعة 19:35 (والتحقق من آخر دخول)": "اختياري: حجز Dubai Aquarium — الأحد 11:15 (الحوض الكبير يُرى مجاناً من المول)", "حجز Dubai Aquarium — الأحد 11:15": "اختياري: حجز Dubai Aquarium — الأحد 11:15 (الحوض الكبير يُرى مجاناً من المول)", "حجز Sky Views مع الزحليقة — الجمعة 20:40 (والتحقق من آخر دخول)": "حجز Sky Views مع الزحليقة — الأحد 16:30 (الغروب)", "حجز The View — الأربعاء 19:00": "حجز The View — الاثنين 19:00", "حجز برج خليفة At The Top — الثلاثاء 20:00": "حجز برج خليفة At The Top — الأحد 18:30", "تذكرة القرية العالمية للاثنين من الموقع الرسمي أو التطبيق": "تذكرة القرية العالمية للخميس من الموقع الرسمي أو التطبيق", "قبل الأحد: التحقق في aindubai.com هل أُعيد فتح عين دبي": "قبل الثلاثاء: التحقق في aindubai.com هل أُعيد فتح عين دبي", "حجز Ski Dubai Snow Plus مع درس المبتدئين — الأحد 11:00": "حجز Ski Dubai Snow Plus (اختر Snow Bullet) — الأحد 11:00", "حجز برج خليفة At The Top — الثلاثاء 19:30": "حجز برج خليفة At The Top — الثلاثاء 20:00", "Nol Silver (25 AED) من محطة ترام Media City أو مترو Sobha Realty صباح الأحد، واشحنها بـ 50": "بطاقة Nol صباح الأحد (Silver أو Gold، كلاهما 25 AED فيها 19 رصيد) من محطة ترام Media City أو مترو Sobha Realty: اختر النوع في صفحة الميزانية", "سؤال الشركة عن تعويض Nol وتاكسي المطار": "الفندق وتاكسي المطار والمترو/الترام (الاثنين–الجمعة) على الشركة: احتفظ بالفاتورة وكل الإيصالات، وصوّر سجل رحلات Nol في تطبيق RTA", "سؤال الشركة عن تعويض Nol وتاكسي العودة إلى المطار (تاكسي الوصول على الشركة: احتفظ بالإيصال)": "الفندق وتاكسي المطار والمترو/الترام (الاثنين–الجمعة) على الشركة: احتفظ بالفاتورة وكل الإيصالات، وصوّر سجل رحلات Nol في تطبيق RTA", "Nol Silver (25 AED) من محطة Mall of the Emirates يوم الأحد، واشحنها بـ 50": "بطاقة Nol صباح الأحد (Silver أو Gold، كلاهما 25 AED فيها 19 رصيد) من محطة ترام Media City أو مترو Sobha Realty: اختر النوع في صفحة الميزانية", "حجز Dubai Aquarium — الجمعة 19:05 (والتحقق من آخر دخول)": "حجز Dubai Aquarium — الجمعة 19:35 (والتحقق من آخر دخول)", "حجز Sky Views مع الزحليقة — الجمعة 20:10 (والتحقق من آخر دخول)": "حجز Sky Views مع الزحليقة — الجمعة 20:40 (والتحقق من آخر دخول)", "حجز The View — الأربعاء 18:45": "حجز The View — الأربعاء 19:00", "حجز برج خليفة At The Top — الثلاثاء 20:15": "حجز برج خليفة At The Top — الثلاثاء 19:30", "حجز برج خليفة At The Top — الجمعة 19:45": "حجز برج خليفة At The Top — الثلاثاء 19:30", "تذكرة القرية العالمية للأحد من الموقع الرسمي أو التطبيق": "تذكرة القرية العالمية للاثنين من الموقع الرسمي أو التطبيق", "Nol Silver (25 AED) من محطة Ibn Battuta يوم الأحد، واشحنها بـ 50": "بطاقة Nol صباح الأحد (Silver أو Gold، كلاهما 25 AED فيها 19 رصيد) من محطة ترام Media City أو مترو Sobha Realty: اختر النوع في صفحة الميزانية", "قبل الاثنين: التحقق في aindubai.com هل أُعيد فتح عين دبي": "قبل الأحد: التحقق في aindubai.com هل أُعيد فتح عين دبي", "قبل الجمعة: التحقق في aindubai.com هل أُعيد فتح عين دبي": "قبل الأحد: التحقق في aindubai.com هل أُعيد فتح عين دبي" };
    Object.keys(RN).forEach(function (o) { if (c[o]) { c[RN[o]] = 1; delete c[o]; save("check", JSON.stringify(c)); } });
    return c;
  }
  function checklistCount() { var c = loadCheck(); var n = window.CHECKLIST.filter(function (t) { return c[t]; }).length; return n + " من " + window.CHECKLIST.length + " تم"; }

  function more() {
    var checked = loadCheck();
    var n = window.CHECKLIST.filter(function (t) { return checked[t]; }).length, all = window.CHECKLIST.length;
    var mail = "Subject: Late arrival – reservation 12–19 December 2026\n\nDear Media One Hotel team,\n\nI have a reservation from 12 to 19 December 2026 (7 nights, 1 adult, breakfast included). My flight lands at DXB around 02:00 on 13 December, so I will arrive at about 03:30 on 13 December. Please keep my room guaranteed and do not mark it as a no-show for the night of 12 December.\n\nCould you also confirm the breakfast hours, that reception is open 24 hours for check-out at about 02:15 on 19 December, and that I can keep my luggage in the room until then?\n\nThank you,\n[Name] – [Phone]";
    var credits = Object.keys(M).sort().map(function (k) { var m = M[k]; return "<li>" + esc(m.title) + " — " + esc(m.credit || "Wikimedia Commons") + " — " + esc(m.license) + (m.source ? ' — <a href="' + esc(m.source) + '">المصدر</a>' : "") + "</li>"; }).join("");
    app.innerHTML = '<div class="screen"><div class="wrap" style="padding-top:18px">' +
      '<section><div class="sec-h"><h2 style="font-size:24px">قائمة التحضير</h2><span>' + n + " من " + all + ' تم</span></div><div class="prog" style="margin:0 0 10px"><div class="bar"><div style="width:' + Math.round(n / all * 100) + '%"></div></div></div><ul class="check">' +
      window.CHECKLIST.map(function (c, i) { var on = !!checked[c]; return '<li><label class="' + (on ? "ok" : "") + '"><input type="checkbox" data-c="' + i + '"' + (on ? " checked" : "") + "><span>" + esc(c) + "</span>" + (on ? '<em class="chip t-off">تم</em>' : "") + "</label></li>"; }).join("") + "</ul></section>" +
      '<section class="sec"><div class="links"><a class="card lk" href="#budget"><b>الميزانية</b><span>AED · MAD · USD</span></a><a class="card lk" href="#money"><b>صرف العملة</b><span>أرخص طريقة</span></a><a class="card lk" href="#shop"><b>خطة التسوق</b><span>4 خطط وميزانية</span></a><a class="card lk" href="#explore"><b>المولات</b><span>13 مولاً</span></a><a class="card lk" href="#dutyfree"><b dir="ltr" style="text-align:right">Duty Free</b><span>المطار والجمارك</span></a><a class="card lk" href="#online"><b>تسوّق أونلاين</b><span>بحث وعروض</span></a><a class="card lk" href="#food"><b>أين آكل؟</b><span>غداء وعشاء بسعر مناسب</span></a><a class="card lk" href="#hotels"><b>حجز فندق (مؤقت)</b><span>محاكي السعر الشامل</span></a><a class="card lk" href="#upd"><b>تحديث التطبيق</b><span>من GitHub</span></a></div></section>' +
      '<section class="sec"><div class="sec-h"><h2>بطاقة السائق</h2><span>اعرضها على التاكسي</span></div>' +
      '<div class="drv"><div class="ar">' + esc(T.hotel.addrAr) + '</div><div class="en">' + esc(T.hotel.addrEn) + "</div>" +
      '<div style="display:flex;gap:8px;margin-top:14px"><button class="btn gold" data-go="hotel" data-from="here">' + ICON.nav + 'خذني إلى الفندق</button><button class="btn ghost" data-drv="hotel">كبّر</button><button class="btn ghost" id="cpAddr">' + ICON.copy + "نسخ</button></div></div></section>" +
      '<section class="sec"><div class="sec-h"><h2>التطبيقات الضرورية</h2><span>Google Play</span></div><div class="list">' +
      window.APPS.map(function (a) {
        return '<div class="app"><div class="ic">' + esc(a.name.slice(0, 1)) + '</div><div class="tx"><b>' + esc(a.name) + "</b> " + (a.must ? '<span class="chip t-ver">ضروري</span>' : '<span class="chip t-co">مفيد</span>') +
          "<small>" + esc(a.by) + " · " + esc(a.why) + '</small></div><a class="btn sm" href="' + (a.pkg ? "dgopen://app?pkg=" + a.pkg + "&name=" + encodeURIComponent(a.name) : "https://play.google.com/store/search?q=" + encodeURIComponent(a.q) + "&c=apps") + '">' + (a.pkg ? "فتح" : "تثبيت") + "</a></div>";
      }).join("") + "</div></section>" +
      '<section class="sec"><div class="sec-h"><h2>أرقام مهمة</h2></div><div class="card">' +
      '<div class="tip"><a href="tel:999"><b class="num">999</b></a><span>الشرطة</span></div><div class="tip"><a href="tel:998"><b class="num">998</b></a><span>الإسعاف</span></div>' +
      '<div class="tip"><a href="tel:997"><b class="num">997</b></a><span>الدفاع المدني</span></div><div class="tip"><a href="tel:8009090"><b class="num">8009090</b></a><span>RTA: المواصلات والتاكسي</span></div>' +
      '<div class="tip"><b dir="ltr">' + esc(T.hotel.email) + "</b><span>بريد الفندق</span></div></div></section>" +
      '<section class="sec"><div class="sec-h"><h2>بريد الوصول المتأخر</h2></div><div class="card"><p style="margin:0 0 10px;font-size:14px">يطلب من الفندق عدم إلغاء ليلة 12 ديسمبر، ويؤكد الفطور والاستقبال 24 ساعة والأمتعة.</p><button class="btn" id="cpMail">' + ICON.copy + "نسخ البريد (بالإنجليزية)</button></div></section>" +
      '<section class="sec"><div class="sec-h"><h2>نصائح سريعة</h2></div><div class="card">' +
      '<div class="tip"><b>Silver / Gold</b><span>Gold ضعف ثمن Silver وعربتها في المقدمة. لا تدخلها ببطاقة Silver: غرامة. اختر النوع في صفحة الميزانية.</span></div>' +
      '<div class="tip"><b>الأحد</b><span>المترو من 08:00 والترام من ~09:00. نهاية الأسبوع: السبت والأحد.</span></div>' +
      '<div class="tip"><b>سالك</b><span>مجاني من 1 إلى 6 صباحاً.</span></div>' +
      '<div class="tip"><b>متحف المستقبل</b><span>مغلق للتجديد حتى الربع الأول 2027 حسب التقارير.</span></div></div></section>' +
      '<section class="sec"><div class="sec-h"><h2>الصور والخرائط</h2></div><div class="card credits"><p style="margin:0 0 8px">الخرائط: © OpenStreetMap contributors. الصور من Wikimedia Commons برخص حرة:</p><ul style="padding-inline-start:16px;margin:0">' + credits + '</ul><p style="margin:8px 0 0">المعلومات مُجمّعة في 30 نوفمبر 2026.</p></div></section>' +
      "</div></div>";
    document.getElementById("cpAddr").onclick = function () { copy(T.hotel.addrEn); };
    document.getElementById("cpMail").onclick = function () { copy(mail); };
    app.querySelectorAll("[data-c]").forEach(function (c) {
      c.onchange = function () { var t = window.CHECKLIST[+c.getAttribute("data-c")]; if (c.checked) checked[t] = 1; else delete checked[t]; save("check", JSON.stringify(checked)); var y = window.scrollY; more(); window.scrollTo(0, y); };
    });
  }

  /* ---------- sheets ---------- */
  function sheet(html) {
    var bg = document.createElement("div"); bg.className = "sheet-bg"; bg.innerHTML = html; document.body.appendChild(bg);
    bg.addEventListener("click", function (e) { if (e.target === bg || e.target.hasAttribute("data-close")) bg.remove(); });
    return bg;
  }
  function openPlace(key) {
    var p = P[key]; if (!p) return;
    var ik = p.img, x = X.filter(function (i) { return i.k === key; })[0];
    if (x) return openExplore(key);
    sheet('<div class="sheet">' + (imgOf(ik) ? '<div class="ph">' + photo(ik) + '<span class="grab"></span></div>' : "") +
      '<div class="bd"><h2 dir="ltr" class="enh">' + esc(p.en) + '</h2><div class="arsub">' + esc(p.ar) + "</div><p style=\"margin:10px 0 0\">" + esc(p.about) + "</p>" +
      ((p.hours || p.price) ? '<dl class="kv">' + (p.hours ? "<dt>الأوقات</dt><dd>" + esc(p.hours) + "</dd>" : "") + (p.price ? "<dt>السعر</dt><dd>" + esc(p.price) + "</dd>" : "") + "</dl>" : "") +
      '<div class="acts"><button class="btn" data-go="' + key + '" data-from="here">' + ICON.nav + 'اذهب الآن</button><a class="btn ghost" href="' + searchUrl(p.lat, p.lng) + '">' + ICON.pin + "Google Maps</a>" +
      (p.link ? '<a class="btn ghost" href="' + p.link + '">' + ICON.ext + "الموقع الرسمي</a>" : "") + "</div>" +
      (creditOf(ik) ? '<div class="cr">' + esc(creditOf(ik)) + " · " + esc((M[ik] || {}).license || "") + "</div>" : "") +
      '<button class="btn ghost" style="width:100%;margin-top:14px" data-close>إغلاق</button></div></div>');
  }
  document.addEventListener("click", function (e) {
    var gb = e.target.closest && e.target.closest("[data-gps]");
    if (gb) { e.preventDefault(); if (gb.getAttribute("data-gps") === "on") gpsStart(); else gpsStop(); return; }
    var dv = e.target.closest && e.target.closest("[data-drv]");
    if (dv) { e.preventDefault(); driverCard(placeObj(dv.getAttribute("data-drv"))); return; }
    var g = e.target.closest && e.target.closest("[data-go]");
    if (g) {
      e.preventDefault();
      var dk = g.getAttribute("data-go"), fk = g.getAttribute("data-from"), dest = placeObj(dk) || xObj(dk);
      if (!dest) return;
      if (fk === "here" || !fk) goFromHere(dest, "hotel", g.getAttribute("data-mv"));
      else goSheet(dest, placeObj(fk), +g.getAttribute("data-h") || 12, g.getAttribute("data-mv"), !!g.getAttribute("data-co"));
      return;
    }
    var b = e.target.closest && e.target.closest("[data-place],[data-x]");
    if (!b || b.closest(".leaflet-popup")) return;
    e.preventDefault();
    if (b.hasAttribute("data-x")) openExplore(b.getAttribute("data-x")); else openPlace(b.getAttribute("data-place"));
  });


  /* ---------- self-update from GitHub releases ---------- */
  var UPD_REPO = "wacayoub/dubai-guide", UPD = { state: "idle" };
  function appVer() { try { return window.DG && DG.version ? DG.version() : ""; } catch (e) { return ""; } }
  function verGt(a, b) {
    a = String(a).split(".").map(Number); b = String(b).split(".").map(Number);
    for (var i = 0; i < Math.max(a.length, b.length); i++) { var x = a[i] || 0, y = b[i] || 0; if (x !== y) return x > y; }
    return false;
  }
  function updLink() { return "dgupdate://get?url=" + encodeURIComponent(UPD.url) + "&v=" + encodeURIComponent(UPD.v); }
  function updBanner() {
    var old = document.getElementById("updbar"); if (old) old.remove();
    if (UPD.state !== "new" || load("updSkip") === UPD.v) return;
    var d = document.createElement("div"); d.id = "updbar";
    d.innerHTML = '<div><b>تحديث جديد: الإصدار <bdi dir="ltr">' + esc(UPD.v) + '</bdi></b>' + (UPD.notes ? "<small>" + esc(UPD.notes) + "</small>" : "") + '</div><a href="' + updLink() + '">تحديث</a><button aria-label="لاحقاً">×</button>';
    d.querySelector("button").addEventListener("click", function () { save("updSkip", UPD.v); d.remove(); });
    document.body.appendChild(d);
  }
  function checkUpdate(done) {
    var cur = appVer(); UPD.cur = cur;
    if (!cur) { UPD.state = "web"; if (done) done(); return; }
    UPD.state = "checking"; if (done) done();
    fetch("https://api.github.com/repos/" + UPD_REPO + "/releases/latest", { cache: "no-store", headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) {
        var v = String(j.tag_name || "").replace(/^v/, ""), a = (j.assets || []).filter(function (x) { return /\.apk$/i.test(x.name); })[0];
        UPD.v = v; UPD.url = a && a.browser_download_url; UPD.notes = String(j.body || "").split("\n")[0].slice(0, 120);
        UPD.state = a && verGt(v, cur) ? "new" : "latest";
        save("updChk", String(Date.now())); updBanner(); if (done) done();
      })
      .catch(function () { UPD.state = "error"; if (done) done(); });
  }
  function updPage() {
    function draw() {
      if (location.hash !== "#upd") return;
      var st = { idle: "", web: "التحديث يعمل داخل التطبيق على الهاتف فقط.", checking: "جارٍ التحقق من GitHub…", latest: "✓ لديك آخر إصدار.", error: "تعذّر الاتصال بـ GitHub. تحقق من الإنترنت.", "new": "يوجد إصدار جديد: " + esc(UPD.v) }[UPD.state];
      app.innerHTML = '<div class="screen"><div class="wrap" style="padding-top:18px"><div class="sec-h"><h2 style="font-size:24px">تحديث التطبيق</h2></div>' +
        '<div class="card" style="font-size:15px;line-height:1.8">الإصدار المثبت: <b dir="ltr">' + esc(UPD.cur || appVer() || "—") + "</b><br>" + st +
        (UPD.state === "new" ? (UPD.notes ? '<div class="fine">' + esc(UPD.notes) + "</div>" : "") + '<a class="btn gold" style="width:100%;margin-top:10px" href="' + updLink() + '">نزّل وثبّت ' + esc(UPD.v) + "</a>" : "") +
        '<button class="btn ghost" id="upd-chk" style="width:100%;margin-top:10px">تحقق الآن</button></div>' +
        '<p class="fine" style="margin:10px 4px">التحديثات تأتي من <bdi dir="ltr">github.com/' + UPD_REPO + '</bdi>. عند أول تحديث يطلب أندرويد السماح لدليل دبي بتثبيت التطبيقات، ثم يطلب تأكيد التثبيت. بياناتك (المصاريف، القوائم، الفندق) تبقى كما هي.</p></div></div>';
      document.getElementById("upd-chk").addEventListener("click", function () { checkUpdate(draw); });
    }
    if (UPD.state === "idle") checkUpdate(draw); else draw();
  }
  setTimeout(function () { checkUpdate(); }, 1500);

  /* ---------- router ---------- */
  function route() {
    document.querySelectorAll(".sheet-bg").forEach(function (s) { s.remove(); });
    killMaps();
    var h = (location.hash || "#home").slice(1);
    if (h.indexOf("day-") === 0) { setTab("days"); day(h.slice(4)); return; }
    if (h === "food" || h.indexOf("food-") === 0) { setTab("home"); window.scrollTo(0, 0); foodPage(h.slice(5)); return; }
    if (h === "days") { setTab("days"); daysList(); }
    else if (h === "explore") { setTab("explore"); explore(); }
    else if (h === "map") { setTab("map"); fullMap(); }
    else if (h === "budget") { setTab("more"); budget(); }
    else if (h === "money") { setTab("more"); moneyPage(); }
    else if (h === "hotels") { setTab("more"); hotelsPage(); }
    else if (h === "upd") { setTab("more"); updPage(); }
    else if (h === "shop") { setTab("home"); shop(); }
    else if (h === "dutyfree") { setTab("home"); dutyfree(); }
    else if (h === "online") { setTab("home"); online(); }
    else if (h === "more") { setTab("more"); more(); }
    else { setTab("home"); home(); }
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  setInterval(function () { if ((location.hash || "#home") === "#home") { var n = document.querySelector(".now"); if (n) n.outerHTML = nowCard(); } }, 30000);
  var _route = route; route = function () { _route(); gpsUpdate(); };
  window.removeEventListener("hashchange", _route); window.addEventListener("hashchange", route);
  try { new MutationObserver(function () { if (GPS.pos) fillDist(); }).observe(app, { childList: true }); } catch (e) {}
  if (GPS.on) gpsStart(true);
  if (!location.hash) { var tid = todayId(); if (tid) history.replaceState(null, "", "#day-" + tid); }
  route();
})();

/* Every AED amount in text also in MAD (user request): converts "N AED", "AED N", "≈ N" and "(N–M)" price ranges. Idempotent. */
(function () {
  var R = (window.TRIP && window.TRIP.rate) || 2.75;
  function n(x) { return parseFloat(String(x).replace(/,/g, "")); }
  function f(v) { v = Math.round(v); return v >= 1000 ? v.toLocaleString("en-US") : String(v); }
  function conv(a, b) { var x = f(n(a) * R), y = b ? f(n(b) * R) : ""; return x + (y && y !== x ? "–" + y : "") + " MAD"; }
  var rAedAfter = /(\d[\d,]*(?:\.\d+)?)(?:\s*[–-]\s*(\d[\d,]*(?:\.\d+)?))?\s*AED(?!\s*(?:\(≈|·\s*≈?\s*[\d,.–-]+\s*(?:MAD|USD)|=|≈\s*[\d,.–-]+\s*MAD))/g;
  var rAedBefore = /AED\s+(\d[\d,]*(?:\.\d+)?)(?!\s*(?:\(≈|·\s*≈?\s*[\d,.]+\s*(?:MAD|USD)|[\d,.]))/g;
  var rApprox = /≈\s?(\d[\d,]*(?:\.\d+)?)(?:\s*[–-]\s*(\d[\d,]*(?:\.\d+)?))?(?![\d,.–-]|\s*(?:MAD|USD|AED|\$|كم|km|د|غ|م|%|س|×|x|\+|=|\(≈|\(\d))/g;
  var rParen = /\((\d{1,4})–(\d{1,4})\)/g;
  function madify(t) {
    if (!/\d/.test(t)) return t;
    t = t.replace(rAedAfter, function (m, a, b) { return m + " (≈ " + conv(a, b) + ")"; });
    t = t.replace(rAedBefore, function (m, a) { return m + " (≈ " + conv(a) + ")"; });
    t = t.replace(rApprox, function (m, a, b) { return m + " = " + conv(a, b); });
    t = t.replace(rParen, function (m, a, b) { return "(" + a + "–" + b + " AED ≈ " + conv(a, b) + ")"; });
    return t;
  }
  window.madify = madify;
  var SKIP = /^(SCRIPT|STYLE|INPUT|TEXTAREA|SELECT|OPTION)$/;
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) {
      var p = root.parentNode;
      if (p && !SKIP.test(p.nodeName) && !(p.closest && p.closest(".money,[data-nomad]"))) { var o = root.data, x = madify(o); if (x !== o) root.data = x; }
      return;
    }
    if (root.nodeType !== 1 || SKIP.test(root.nodeName) || (root.matches && root.matches(".money,[data-nomad]"))) return;
    for (var c = root.firstChild; c; c = c.nextSibling) walk(c);
  }
  function run() { walk(document.body); }
  try { new MutationObserver(function (ms) { ms.forEach(function (m) { for (var i = 0; i < m.addedNodes.length; i++) walk(m.addedNodes[i]); }); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
})();
