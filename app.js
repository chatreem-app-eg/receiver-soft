(function () {
  var D = window.D || { brands: [], models: [] };
  var app = document.getElementById('app');
  var ICON = {
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
  };
  var DATE_KIND = {
    page_update_date: 'تاريخ التحديث على الموقع',
    page_upload_date: 'تاريخ الرفع على الموقع (وليس تاريخ بناء الملف)',
    post_date: 'تاريخ الموضوع في المنتدى',
    not_stated: 'غير مذكور في المصدر'
  };
  var TRUST = { official: ['رسمي', 'pill'], conversion: ['تحويل', 'pill warn'], community_confirmed: ['مجتمعي', 'pill grey'] };
  var FAMILY = { sunplus: 'صن بلص (Sunplus)', gx: 'GX', ali: 'ALI', montage: 'Montage', enigma2: 'Enigma2', android: 'أندرويد', unknown: 'غير محدد' };

  var INSTALL = {
    sunplus: {
      title: 'صن بلص (Sunplus) وداكي',
      read: ['لا', 'لا يوجد دليل على أي خدمة شبكة (HTTP أو telnet أو FTP) ترجع الموديل أو الإصدار من هذه الأجهزة.'],
      routes: [
        { n: 'فلاشة USB', s: 'ok', t: 'متاح', d: 'فك الضغط، أعد تسمية الملف إلى rom.bin أو rom، انسخه على فلاشة FAT32 فارغة، أطفئ الرسيفر، أدخل الفلاشة، شغّله، وانتظر رسالة Upgrade Success.', w: 'بعض سوفتات 4 ميجا تحتاج تعديل هيكس قبل أن يقبلها الجهاز من الفلاشة.' },
        { n: 'لودر كمبيوتر', s: 'ok', t: 'متاح', d: 'Sunplus Loader إصدار 1.5.0.1 أو 1.5.0.8 على ويندوز مع كابل RS232: اختر منفذ COM ونوع الترقية، حدد الملف، ثم Start.', w: 'يحتاج كمبيوتر ويندوز وكابل سيريال.' },
        { n: 'تحديث عبر الشبكة', s: 'bad', t: 'غير متاح', d: 'لا يوجد مسار تحديث شبكي موثّق لهذه العائلة.' },
        { n: 'كابل USB من الموبايل', s: 'bad', t: 'مغلق حالياً', d: 'اللودرات الموجودة برامج ويندوز مغلقة المصدر، ولا يوجد بروتوكول منشور. هناك محاولة هندسة عكسية جارية لمعالج SP1507A لكن لم يُنشر منها شيء قابل للاستخدام.' }
      ]
    },
    gx: {
      title: 'GX (NationalChip)',
      read: ['جزئياً', 'البوت لودر يتكلم TFTP على المنفذ UDP 2000، لكن في وضع اللودر فقط، وليس من الفيرموير العامل.'],
      routes: [
        { n: 'فلاشة USB', s: 'ok', t: 'متاح', d: 'البوت لودر يستطيع الإقلاع من USB، وأدوات مفتوحة مثل libre-gxdl تدعم القراءة والكتابة من فلاشة موصولة بالجهاز.' },
        { n: 'لودر كمبيوتر', s: 'ok', t: 'متاح', d: 'لودر GX عبر RS232. توجد أيضاً أداة ويب للودر تعمل على كروم سطح المكتب فقط.' },
        { n: 'تحديث عبر الشبكة', s: 'warn', t: 'جزئي', d: 'TFTP على UDP 2000 من داخل البوت لودر. لا يوجد دليل على قراءة الإصدار من جهاز يعمل بشكل طبيعي.' },
        { n: 'كابل USB من الموبايل', s: 'warn', t: 'ممكن تقنياً', d: 'البروتوكول موثّق ومطبّق خارج الشركة (rva3/gx6605s-loader و matu6968/libre-gxdl على 115200 باود). يحتاج موبايل بكابل USB-Serial، وإدخال الجهاز في وضع اللودر، وملف بوت لودر خاص باللوحة.' }
      ]
    },
    enigma2: {
      title: 'Enigma2 (Vu+ وDreambox وZgemma)',
      read: ['نعم', 'واجهة OpenWebif ترجع الموديل والإصدار: /web/about يعرض e2model وe2imageversion بصيغة XML أو JSON.'],
      routes: [
        { n: 'تحديث عبر الشبكة', s: 'ok', t: 'متاح', d: 'تحديث الصورة أو الفلاشة عبر الشبكة، ويمكن للموبايل على نفس الشبكة أن يقرأ الإصدار ويقارنه.' },
        { n: 'فلاشة USB', s: 'ok', t: 'متاح', d: 'صورة على فلاشة ثم الفلاش من القائمة.' },
        { n: 'لودر كمبيوتر', s: 'bad', t: 'لا ينطبق', d: 'لا يوجد مسار لودر RS232 لهذه العائلة؛ الاستعادة عبر الشبكة أو USB.' },
        { n: 'كابل USB من الموبايل', s: 'bad', t: 'غير مطلوب', d: 'لا حاجة له.' }
      ]
    },
    android: {
      title: 'أجهزة أندرويد',
      read: ['غير مؤكد', 'تعمل بأندرويد، فـADB عبر الشبكة ممكن نظرياً إن كان مفعّلاً، لكن لا دليل على تفعيله أو توثيقه في هذه الأجهزة.'],
      routes: [
        { n: 'فلاشة USB', s: 'warn', t: 'حسب الجهاز', d: 'يختلف من موديل لآخر؛ راجع صفحة الموديل.' },
        { n: 'لودر كمبيوتر', s: 'warn', t: 'حسب الجهاز', d: 'الأفضلية في المجتمع لهذه الأجهزة للكمبيوتر.' },
        { n: 'تحديث عبر الشبكة', s: 'warn', t: 'غير مؤكد', d: 'لا يوجد دليل موثّق.' },
        { n: 'كابل USB من الموبايل', s: 'bad', t: 'غير مؤكد', d: 'لا يوجد دليل.' }
      ]
    },
    unknown: {
      title: 'عائلة غير محددة',
      read: ['لا', 'المصدر لم يذكر عائلة المعالج، ولا يمكن قراءة الموديل أو الإصدار عبر الشبكة.'],
      routes: [
        { n: 'فلاشة USB', s: 'warn', t: 'ابدأ بها', d: 'حدّد الموديل بالضبط من قائمة الجهاز أو الملصق، ثم استخدم فلاشة FAT32 فارغة. لا تفصل الكهرباء أثناء التحديث.' },
        { n: 'لودر كمبيوتر', s: 'warn', t: 'حسب العائلة', d: 'يُستخدم عندما لا يقبل الجهاز التحديث من الفلاشة، ويحتاج كابل RS232.' },
        { n: 'تحديث عبر الشبكة', s: 'bad', t: 'غير موثّق', d: 'لا دليل على مسار شبكي لهذا الموديل.' },
        { n: 'كابل USB من الموبايل', s: 'bad', t: 'غير موثوق', d: 'لا دليل على بروتوكول مفتوح.' }
      ]
    }
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function bdi(str) {
    if (str == null) return '';
    var out = esc(str).replace(/([A-Za-z0-9][A-Za-z0-9_.:+\/()\-]*)/g, '<bdi>$1</bdi>');
    var ltr = !/[\u0600-\u06FF]/.test(String(str));
    return ltr ? '<span dir="ltr" style="unicode-bidi:isolate;display:inline-block">' + out + '</span>' : out;
  }
  function brandById(id) { for (var i = 0; i < D.brands.length; i++) if (D.brands[i].id === id) return D.brands[i]; return null; }
  function modelById(id) { for (var i = 0; i < D.models.length; i++) if (D.models[i].id === id) return D.models[i]; return null; }
  function modelsOf(bid) { return D.models.filter(function (m) { return m.brand === bid; }); }
  function fmtDate(r) {
    if (!r.date) return 'غير مذكور';
    return r.date;
  }
  function fileBadge(r) {
    if (!r.file_url) return '<span class="pill grey">مرفق بالمنتدى</span>';
    if (r.file_check && r.file_check.dead === true) return '<span class="pill bad">رابط ميت</span>';
    if (r.file_check && r.file_check.dead === false) return '<span class="pill ok">الرابط يعمل</span>';
    return '<span class="pill grey">لم يُفحص</span>';
  }
  function trustBadge(r) {
    var t = TRUST[r.trust] || TRUST.official;
    return '<span class="' + t[1] + '">' + t[0] + '</span>';
  }


  // ---------- أجهزتي + البلاغات (تخزين محلي فقط) ----------
  var LS_MY = 'rx-my-devices', LS_REP = 'rx-reports';
  function lsGet(k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : []; } catch (e) { return []; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function myDevices() { return lsGet(LS_MY); }
  function reports() { return lsGet(LS_REP); }

  function verParts(v) {
    if (!v) return null;
    var m = String(v).match(/\d+(?:[.,]\d+)*/g);
    if (!m) return null;
    var last = m[m.length - 1].replace(/,/g, '.');
    var parts = last.split('.').map(function (x) { return parseInt(x, 10) || 0; });
    return parts.length ? parts : null;
  }
  function verCmp(a, b) {
    var A = verParts(a), B = verParts(b);
    if (!A || !B) return null;
    var n = Math.max(A.length, B.length);
    for (var i = 0; i < n; i++) {
      var x = A[i] || 0, y = B[i] || 0;
      if (x > y) return 1;
      if (x < y) return -1;
    }
    return 0;
  }

  var HOSTS = {
    'toshowbiz / mediafire': 'وسيط تحميل معروف',
    'khandishnetwork.net': 'مباشر من كتالوج المصدر',
    'منتدى مصراوى سات': 'مرفق داخل المنتدى',
    'منتدى عمالقة السات': 'مرفق داخل المنتدى',
    'satdl ثم Fileink': 'وسيط تحميل معروف',
    'GitHub Releases (مرآة المكتبة)': 'مرآة المكتبة نفسها — نفس بايتات الملف الأصلي',
    'Internet Archive': 'أرشيف عام معروف',
    'MEGA (FalconSkyTech)': 'MEGA — ملف عام من كتالوج FalconSkyTech'
  };

  function sanityBlock(r) {
    var s = '<div class="sanity"><div class="sh">فحص الملف قبل التثبيت</div><ul>';
    s += '<li>الحجم في المصدر: ' + (r.size_mb ? '<b>' + r.size_mb + ' ميجا</b>' : '<b>غير مذكور</b>') + ' — قارنه بحجم الملف بعد التحميل. أي اختلاف يعني: لا تثبّته.</li>';
    s += '<li>الصيغة: ' + (r.file_format ? '<b>' + esc(r.file_format) + '</b>' : '<b>غير مذكورة</b>') + (/rar|zip|7z/i.test(r.file_format || '') ? ' — فك الضغط أولاً؛ الذي يُثبَّت هو ملف السوفت داخل الأرشيف.' : '') + '</li>';
    s += '<li>بصمة التحقق: ' + (r.checksum ? bdi(r.checksum) : '<b>المصدر لا ينشر أي بصمة (checksum)</b>، فالتأكد يكون بالحجم ومصدر التحميل فقط.') + '</li>';
    if (!r.host || !HOSTS[r.host]) s += '<li class="badli">استضافة غير مدرجة في قائمة المصادر: ' + (r.host ? bdi(r.host) : 'بدون استضافة') + ' — لا تثق بالملف قبل فحصه.</li>';
    s += '</ul></div>';
    return s;
  }

  function reportForm(m, r) {
    return '<details class="rep"><summary>أبلغ عن رابط لا يعمل أو معلومة خطأ</summary>'
      + '<div class="repbody">'
      + '<label>نوع البلاغ<select data-rep-kind><option>رابط لا يعمل</option><option>معلومة خطأ</option><option>الحجم لا يطابق المصدر</option><option>استضافة غير معروفة</option><option>أخرى</option></select></label>'
      + '<label>تفاصيل (اختياري)<textarea data-rep-note rows="2" placeholder="مثال: الرابط يرجع 404"></textarea></label>'
      + '<button class="btn" data-act="report" data-mid="' + esc(m.id) + '" data-rid="' + esc(r.id || '') + '">حفظ البلاغ على هذا الجهاز</button>'
      + '<div class="mini">يُحفظ البلاغ داخل المتصفح بدون سيرفر، ويمكنك نسخه من صفحة البلاغات ومشاركته.</div>'
      + '</div></details>';
  }

  function addDeviceForm(m) {
    var lat = m.releases[0] || {};
    return '<div class="adddev"><div class="ah">أضف هذا الجهاز إلى «أجهزتي»</div>'
      + '<label>الإصدار المثبّت على جهازك الآن<input data-myver value="' + esc(lat.version || '') + '" placeholder="مثال: V1.11.23209"></label>'
      + '<button class="btn" data-act="save-device" data-mid="' + esc(m.id) + '">حفظ الجهاز</button>'
      + '<div class="mini">يُحفظ في هذا المتصفح فقط، بدون حساب ولا سيرفر. بعد الحفظ سنقارنه بأحدث إصدار تلقائياً.</div>'
      + '</div>';
  }


  var SP_ICON = '<svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true">'
    + '<defs><radialGradient id="spg" cx="30%" cy="14%" r="98%">'
    + '<stop offset="0" stop-color="#33333a"/><stop offset=".45" stop-color="#17171b"/><stop offset="1" stop-color="#070709"/>'
    + '</radialGradient></defs>'
    + '<rect x="1" y="1" width="46" height="46" rx="11" fill="url(#spg)"/>'
    + '<g stroke="#ffcf6b" stroke-width="2.6" stroke-linecap="round">'
    + '<path d="M12 17h-4M12 24h-4M12 31h-4M36 17h4M36 24h4M36 31h4"/>'
    + '</g>'
    + '<rect x="12" y="12" width="24" height="24" rx="5" fill="none" stroke="#ffd68a" stroke-width="2.6"/>'
    + '<rect x="19" y="19" width="10" height="10" rx="2" fill="#ffd68a"/>'
    + '</svg>';

  var SCAN_ICON = '<svg viewBox="0 0 48 48" width="34" height="34" aria-hidden="true">'
    + '<defs><radialGradient id="scg" cx="30%" cy="14%" r="98%">'
    + '<stop offset="0" stop-color="#33333a"/><stop offset=".45" stop-color="#17171b"/><stop offset="1" stop-color="#070709"/>'
    + '</radialGradient></defs>'
    + '<rect x="1" y="1" width="46" height="46" rx="11" fill="url(#scg)"/>'
    + '<g fill="none" stroke="#ffd68a" stroke-width="2.8" stroke-linecap="round">'
    + '<path d="M10 17v-4a3 3 0 0 1 3-3h4M38 17v-4a3 3 0 0 0-3-3h-4M10 31v4a3 3 0 0 0 3 3h4M38 31v4a3 3 0 0 1-3 3h-4"/>'
    + '</g>'
    + '<circle cx="24" cy="24" r="6.5" fill="none" stroke="#ffcf6b" stroke-width="2.6"/>'
    + '<circle cx="24" cy="24" r="2.2" fill="#ffd68a"/>'
    + '</svg>';

  var SP_ORDER = ['1506HV','1506TV','1506LV','1506G','1506T/F','2507','2517'];

  function spCode(m) {
    var s = ((m.chipset_family || '') + ' ' + (m.name || '')).toUpperCase();
    if (/1506\s*HV/.test(s)) return '1506HV';
    if (/1506\s*TV/.test(s)) return '1506TV';
    if (/1506\s*LV/.test(s)) return '1506LV';
    if (/1507\s*G/.test(s)) return '1507G';
    if (/1506\s*G/.test(s)) return '1506G';
    if (/1506\s*(T|F)/.test(s)) return '1506T/F';
    if (/2507\s*L/.test(s)) return '2507';
    if (/2507/.test(s)) return '2507';
    if (/2517/.test(s)) return '2517';
    if (/1506\s*KG/.test(s)) return '1506KG';
    if (/1506/.test(s)) return '1506';
    return 'أخرى';
  }

  function sunplusModels() {
    var out = [];
    D.models.forEach(function (m) {
      var isSp = m.family === 'sunplus' || m.brand === 'daky' || /SUNPLUS/i.test(m.chipset_family || '');
      if (isSp) out.push(m);
    });
    return out;
  }

  function renderSunplus() {
    var ms = sunplusModels();
    var groups = {};
    ms.forEach(function (m) { var c = spCode(m); (groups[c] = groups[c] || []).push(m); });
    var codes = Object.keys(groups).sort(function (a, b) {
      var ia = SP_ORDER.indexOf(a), ib = SP_ORDER.indexOf(b);
      if (ia < 0) ia = 99; if (ib < 0) ib = 99;
      return ia - ib || a.localeCompare(b);
    });
    var rels = ms.reduce(function (n, m) { return n + (m.releases_count || 0); }, 0);
    var html = '<div class="crumb"><a href="#/">الرئيسية</a> / سوفتات صن بلص</div>'
      + '<section class="hero"><h1>سوفتات صن بلص</h1><p>كل سوفتات المعالج صن بلص في المكتبة، مرتبة بكود المعالج. ' + ms.length + ' موديل و' + rels + ' إصدار.</p></section>';
    codes.forEach(function (c) {
      var list = groups[c].sort(function (a, b) { return (b.releases_count || 0) - (a.releases_count || 0) || a.name.localeCompare(b.name); });
      html += '<div class="sec"><h2>' + esc(c) + ' <span class="mini">' + list.length + ' موديل</span></h2></div>';
      html += list.map(function (m) {
        var rel = (m.releases && m.releases[0]) || null;
        var b = brandById(m.brand) || { name_ar: m.brand };
        return '<div class="row sp">'
          + '<a class="ttl" href="#/m/' + esc(m.id) + '"><b>' + esc(m.name) + '</b>'
          + '<span>' + esc(b.name_ar) + ' · ' + (m.chipset_family ? esc(m.chipset_family) : esc(c)) + (m.flash_mb ? ' · فلاشة ' + m.flash_mb + ' ميجا' : '') + ' · ' + (m.releases_count || 0) + ' إصدار</span></a>'
          + (rel && rel.file_url ? '<a class="btn mini-go" href="' + esc(rel.file_url) + '" target="_blank" rel="noopener">تحميل</a>' : '')
          + '<a class="chev" href="#/m/' + esc(m.id) + '">' + ICON.chev + '</a>'
          + '</div>';
      }).join('');
    });
    html += '<div class="foot">المصادر مذكورة على كل صف داخل صفحة الموديل.</div>';
    app.innerHTML = html;
  }

  var state = { q: '', filter: 'all' };

  function renderHome() {
    var q = state.q.trim().toLowerCase();
    var list = D.brands.filter(function (b) {
      if (state.filter === 'sunplus' && b.id !== 'daky') return false;
      if (state.filter === 'level' && b.id !== 'level' && b.id !== 'daky') return false;
      if (!q) return true;
      if (b.name_ar.toLowerCase().indexOf(q) > -1) return true;
      if (b.name_en.toLowerCase().indexOf(q) > -1) return true;
      return modelsOf(b.id).some(function (m) { return m.name.toLowerCase().indexOf(q) > -1; });
    });
    var maxRel = Math.max.apply(null, D.brands.map(function (b) { return b.releases; }));
    var html = ''
      + '<section class="hero"><h1>اعرف أحدث سوفت لجهازك</h1>'
      + '<p>اختر الماركة ثم الموديل، وشوف آخر إصدار وتاريخه وحجمه ومصدره.</p></section>'
      + '<div class="freewarn"><b>السوفت مجاني.</b> أي حد يطلب منك فلوس مقابل سوفت رسيفر ليس جهة رسمية. الملفات هنا مجانية من مصادرها، وأي مبلغ تدفعه يكون لصيانة أو فني، وليس ثمناً للسوفت.</div>'
      + '<div class="search">' + ICON.search + '<input id="q" type="search" placeholder="ابحث بماركة أو موديل…" value="' + esc(state.q) + '"></div>'
      + '<div class="chips">'
      + '<button class="chip ' + (state.filter === 'all' ? 'on' : '') + '" data-f="all">كل الماركات</button>'
      + '<button class="chip ' + (state.filter === 'sunplus' ? 'on' : '') + '" data-f="sunplus">صن بلص / داكي</button>'
      + '<button class="chip ' + (state.filter === 'level' ? 'on' : '') + '" data-f="level">ليفل</button>'
      + '<a class="chip" href="#/install">خطوات التحديث</a>'
      + '<a class="chip" href="#/channels">ملفات القنوات</a>'
      + '<a class="chip" href="#/my">أجهزتي</a>'
      + '<a class="chip" href="#/reports">البلاغات</a>'
      + '<a class="chip" href="#/sources">المصادر</a>'
      + '</div>';

    if (q) {
      var ms = D.models.filter(function (m) { return m.name.toLowerCase().indexOf(q) > -1 || (brandById(m.brand) || {}).name_ar.indexOf(state.q.trim()) > -1; });
      html += '<div class="sec"><h2>نتائج الموديلات (' + ms.length + ')</h2></div>';
      html += ms.slice(0, 40).map(function (m) {
        var b = brandById(m.brand) || { name_ar: m.brand };
        return '<a class="row" href="#/m/' + m.id + '"><div class="ttl"><b>' + esc(m.name) + '</b><span>' + esc(b.name_ar) + ' · ' + m.releases_count + ' إصدار</span></div><span class="chev">' + ICON.chev + '</span></a>';
      }).join('') || '<div class="empty">لا يوجد موديل بهذا الاسم. جرّب اسم الماركة.</div>';
    }

    var spm = sunplusModels();
    var spr = spm.reduce(function (n, m) { return n + (m.releases_count || 0); }, 0);
    var tiles = '<a class="tile" href="#/sunplus"><span class="tic">' + SP_ICON + '</span>'
      + '<span class="ttx"><b>سوفتات صن بلص</b><i>' + spm.length + ' موديل · ' + spr + ' إصدار</i></span></a>';
    if (window.SOFTBOOK_SCAN) {
      tiles += '<a class="tile" href="scan.html"><span class="tic">' + SCAN_ICON + '</span>'
        + '<span class="ttx"><b>اعرف السوفت</b><i>صوّر شاشة الرسيفر</i></span></a>';
    }
    html += '<div class="tiles' + (window.SOFTBOOK_SCAN ? '' : ' one') + '">' + tiles + '</div>';
    html += '<div class="sec"><h2>الماركات (' + list.length + ')</h2><a href="#/sources">من أين البيانات؟</a></div>';
    html += '<div class="grid">' + (list.map(function (b) {
      return '<a class="bcard" href="#/b/' + b.id + '">'
        + '<div class="nm">' + esc(b.name_ar) + '</div>'
        + '<div class="en">' + esc(b.name_en) + '</div>'
        + '<div class="ct">' + b.models + ' موديل · ' + b.releases + ' إصدار</div>'
        + '<div class="bar"><i style="width:' + Math.max(6, Math.round(b.releases / maxRel * 100)) + '%"></i></div>'
        + '</a>';
    }).join('') || '<div class="empty">لا نتائج</div>') + '</div>';

    html += '<div class="foot">' + D.models.length + ' موديل · ' + D.brands.reduce(function (a, b) { return a + b.releases; }, 0) + ' إصدار · آخر فحص للروابط: ' + esc(D.link_check ? D.link_check.checked_at.slice(0, 10) : '') + '</div>';
    app.innerHTML = html;
    var inp = document.getElementById('q');
    inp.addEventListener('input', function (e) { state.q = e.target.value; var p = e.target.selectionStart; renderHome(); var n = document.getElementById('q'); n.focus(); n.setSelectionRange(p, p); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-f]'), function (c) {
      c.addEventListener('click', function () { state.filter = c.getAttribute('data-f'); renderHome(); });
    });
  }

  function renderBrand(bid) {
    var b = brandById(bid);
    if (!b) return renderHome();
    var ms = modelsOf(bid).sort(function (a, c) { return a.name.localeCompare(c.name); });
    var html = '<div class="crumb"><a href="#/">الرئيسية</a> / ' + esc(b.name_ar) + '</div>'
      + '<div class="mhead"><h1>' + esc(b.name_ar) + ' <span style="font-size:12px;color:var(--ink3);direction:ltr">' + esc(b.name_en) + '</span></h1>'
      + '<div class="mmeta"><span class="pill grey">' + b.models + ' موديل</span><span class="pill grey">' + b.releases + ' إصدار</span></div></div>'
      + '<div class="sec"><h2>الموديلات</h2></div>';
    html += ms.map(function (m) {
      var r = m.releases[0];
      return '<a class="row" href="#/m/' + m.id + '"><div class="ttl"><b>' + esc(m.name) + '</b>'
        + '<span>' + (r.version ? esc(r.version) : 'بدون رقم إصدار') + ' · <bdi>' + esc(fmtDate(r)) + '</bdi> · ' + m.releases_count + ' إصدار</span></div>'
        + '<span class="chev">' + ICON.chev + '</span></a>';
    }).join('');
    app.innerHTML = html;
  }

  function renderModel(mid) {
    var m = modelById(mid);
    if (!m) return renderHome();
    var b = brandById(m.brand) || { name_ar: m.brand, id: m.brand };
    var fam = m.family || 'unknown';
    var html = '<div class="crumb"><a href="#/">الرئيسية</a> / <a href="#/b/' + b.id + '">' + esc(b.name_ar) + '</a></div>'
      + '<div class="mhead"><h1>' + esc(m.name) + '</h1><div class="mmeta">'
      + (fam === 'unknown' ? '' : '<span class="pill">' + esc(FAMILY[fam] || fam) + '</span>');
    if (m.chipset_family) html += '<span class="pill grey">' + esc(m.chipset_family) + '</span>';
    if (m.flash_mb) html += '<span class="pill grey">فلاشة ' + m.flash_mb + ' ميجا</span>';
    if (m.ram_mb) html += '<span class="pill grey">رام ' + m.ram_mb + ' جيجا</span>';
    html += '</div></div>';
    if (m.variant_note) html += '<div class="note">' + bdi(m.variant_note) + '</div>';
    html += addDeviceForm(m);

    html += '<div class="sec"><h2>الإصدارات (' + m.releases_count + ')</h2><a href="#/install/' + fam + '">خطوات التحديث</a></div>';
    html += m.releases.map(function (r, idx) {
      var s = '<div class="rel">';
      s += '<div class="hd"><span class="ver">' + (r.version ? esc(r.version) : 'بدون رقم') + '</span>'
        + (idx === 0 ? '<span class="pill">الأحدث</span>' : '')
        + trustBadge(r) + fileBadge(r) + '</div>';
      s += '<dl class="kv">'
        + '<dt>التاريخ</dt><dd><bdi>' + esc(fmtDate(r)) + '</bdi>' + '<div style="font-weight:400;font-size:11.5px;color:var(--ink3)">' + esc(DATE_KIND[r.date_kind] || '') + '</div></dd>'
        + '<dt>الحجم</dt><dd>' + (r.size_mb ? r.size_mb + ' ميجا' : 'غير مذكور') + '</dd>'
        + '<dt>الصيغة</dt><dd>' + (r.file_format ? esc(r.file_format) : 'غير مذكور') + '</dd>'
        + (r.file_name ? '<dt>اسم الملف</dt><dd style="direction:ltr;text-align:right;word-break:break-all;font-size:12px">' + bdi(r.file_name) + '</dd>' : '')
        + (r.host ? '<dt>الاستضافة</dt><dd>' + esc(r.host) + '<div class="mini ' + (HOSTS[r.host] ? 'ok' : 'bad') + '">' + (HOSTS[r.host] ? 'استضافة مدرجة ومعروفة — ' + HOSTS[r.host] : 'استضافة غير مدرجة — لا تثق بالملف قبل فحصه') + '</div></dd>' : '<dt>الاستضافة</dt><dd>غير مذكورة<div class="mini bad">لا يوجد مستضيف مذكور — لا تثق بالملف قبل فحصه</div></dd>')
        + '</dl>';
      if (r.what_it_does) s += '<div class="note"><b>ما يفعله:</b> ' + bdi(r.what_it_does) + '</div>';
      if (r.what_changed) s += '<div class="note"><b>ما تغيّر:</b> ' + bdi(r.what_changed) + '</div>';
      if (r.note) s += '<div class="note">' + bdi(r.note) + '</div>';
      s += '<div class="btns">'
        + '<a class="btn' + (r.file_url ? '' : ' ghost') + '" ' + (r.file_url ? 'href="' + esc(r.file_url) + '" target="_blank" rel="noopener"' : 'aria-disabled="true"') + '>تحميل</a>'
        + '<a class="btn ghost" href="' + esc(r.page_url) + '" target="_blank" rel="noopener">صفحة المصدر</a>'
        + '</div>';
      if (r.file_url && r.file_check && r.file_check.note) s += '<div class="src">فحص الرابط: ' + bdi(r.file_check.note) + '</div>';
      s += sanityBlock(r) + reportForm(m, r);
      return s + '</div>';
    }).join('');
    app.innerHTML = html;
  }

  function renderInstall(fam) {
    var f = INSTALL[fam] || INSTALL.unknown;
    var html = '<div class="crumb"><a href="#/">الرئيسية</a> / خطوات التحديث</div>'
      + '<div class="tabs">' + Object.keys(INSTALL).map(function (k) {
        return '<a class="tab ' + (k === fam ? 'on' : '') + '" href="#/install/' + k + '">' + esc(INSTALL[k].title.split(' وداكي')[0].split(' (')[0]) + '</a>';
      }).join('') + '</div>'
      + '<div class="mhead"><h1>' + esc(f.title) + '</h1></div>'
      + '<div class="route"><div class="rh"><b>قراءة الموديل والإصدار من الجهاز عبر الشبكة</b><span class="pill ' + (f.read[0] === 'نعم' ? 'ok' : f.read[0] === 'جزئياً' ? 'warn' : 'bad') + '">' + esc(f.read[0]) + '</span></div><p>' + esc(f.read[1]) + '</p></div>'
      + f.routes.map(function (r) {
        var cls = r.s === 'ok' ? 'ok' : r.s === 'warn' ? 'warn' : 'bad';
        return '<div class="route"><div class="rh"><b>' + esc(r.n) + '</b><span class="pill ' + cls + '">' + esc(r.t) + '</span></div><p>' + esc(r.d) + '</p>' + (r.w ? '<div class="note">' + esc(r.w) + '</div>' : '') + '</div>';
      }).join('')
      + backupBlock() + troubleBlock()
      + '<div class="note">قبل أي تحديث: تأكد أن الموديل مطابق تماماً، واستخدم كهرباء ثابتة، ولا تفصل الجهاز أثناء التحديث.</div>';
    app.innerHTML = html;
  }


  function backupBlock() {
    return '<div class="route"><div class="rh"><b>قبل التحديث: خذ نسخة احتياطية</b><span class="pill warn">مهم</span></div>'
      + '<p>سجّل بيانات جهازك قبل أي تحديث: الموديل، المعالج، حجم الفلاشة، الرام، والإصدار الحالي (من قائمة المعلومات في الجهاز). صوّر الشاشة بورقة أو موبايل.</p>'
      + '<p>احفظ ملف الإعدادات/القنوات من قائمة الجهاز على فلاشة إن كان الخيار موجوداً (Backup to USB).</p>'
      + '<p>لا يوجد مسار موثّق لسحب (dump) السوفت الأصلي من أجهزة صن بلص/داكي عبر الكمبيوتر، فالقاعدة: احتفظ بالملف الذي جاء مع الجهاز أو من نفس الإصدار قبل التحديث حتى تستطيع الرجوع.</p>'
      + '<div class="note">كهرباء ثابتة، وكابل/فلاشة سليمة، ولا تفصل الجهاز أثناء الكتابة.</div></div>';
  }
  function troubleBlock() {
    return '<div class="route"><div class="rh"><b>إذا وقف الجهاز على ON أو اللمبة الحمراء</b><span class="pill grey">حل المشاكل</span></div>'
      + '<p><b>واقف على ON:</b> جرّب فلاشة صغيرة FAT32 (2 أو 4 جيجا) وملف السوفت في الجذر فقط، وجرّب منفذ USB آخر، وافصل الكهرباء 10 ثوانٍ ثم أعد المحاولة. لو ظل واقفاً فالملف غالباً غير مطابق للمعالج أو حجم الفلاشة: أوقف المحاولات ولا تجرّب ملفات أخرى عشوائياً.</p>'
      + '<p><b>لمبة حمراء فقط:</b> تأكد من الكهرباء أولاً ثم أعد التشغيل. لو استمرت، فالحل لودر سيريال (RS232) من كمبيوتر ويندوز وليس فلاشة.</p>'
      + '<p><b>بعد نجاح التحديث:</b> افصل الكهرباء، أعد التشغيل، ثم اعمل ضبط مصنع كما يطلب المصدر في ملاحظاته.</p></div>';
  }


  function renderMy() {
    var list = myDevices();
    var html = '<div class="crumb"><a href="#/">الرئيسية</a> / أجهزتي</div>'
      + '<div class="mhead"><h1>أجهزتي</h1></div>'
      + '<div class="note">كل جهاز تحفظه هنا نقارنه بأحدث إصدار في المكتبة ونقول لك إن كان فيه أحدث. الحفظ داخل هذا المتصفح فقط.</div>';
    if (!list.length) {
      html += '<div class="empty">لا يوجد جهاز محفوظ بعد.<br><a class="btn ghost" href="#/">اختر ماركة ثم موديل</a></div>';
    } else {
      html += list.map(function (d) {
        var m = modelById(d.mid);
        if (!m) return '<div class="rel"><div class="hd"><span class="ver">' + bdi(d.mid) + '</span><span class="pill bad">الموديل غير موجود في المكتبة</span></div><button class="btn ghost" data-act="del-device" data-mid="' + esc(d.mid) + '">حذف</button></div>';
        var lat = m.releases[0] || {};
        var cmp = verCmp(d.ver, lat.version);
        var badge;
        if (!lat.version) badge = '<span class="pill warn">أحدث إصدار في المكتبة بدون رقم</span>';
        else if (cmp === null) badge = '<span class="pill warn">لا يمكن المقارنة: إصدارك غير مرقّم</span>';
        else if (cmp > 0) badge = '<span class="pill ok">جهازك أحدث من المكتبة</span>';
        else if (cmp < 0) badge = '<span class="pill warn">يوجد إصدار أحدث</span>';
        else badge = '<span class="pill ok">نفس أحدث إصدار</span>';
        var b = brandById(m.brand) || { name_ar: m.brand, id: m.brand };
        return '<div class="rel"><div class="hd"><span class="ver">' + esc(m.name) + '</span>' + badge + '</div>'
          + '<div class="mini">' + esc(b.name_ar) + (m.chipset_family ? ' · ' + esc(m.chipset_family) : '') + (m.flash_mb ? ' · فلاشة ' + m.flash_mb + ' ميجا' : '') + (m.ram_mb ? ' · رام ' + m.ram_mb + ' جيجا' : '') + '</div>'
          + '<table class="cmp"><tr><th></th><th>جهازك</th><th>أحدث إصدار</th></tr>'
          + '<tr><td>الإصدار</td><td>' + (d.ver ? esc(d.ver) : 'غير مذكور') + '</td><td>' + (lat.version ? esc(lat.version) : 'بدون رقم') + '</td></tr>'
          + '<tr><td>التاريخ</td><td>—</td><td><bdi>' + esc(lat.date || 'غير مذكور') + '</bdi></td></tr>'
          + '<tr><td>الحجم</td><td>—</td><td>' + (lat.size_mb ? lat.size_mb + ' ميجا' : 'غير مذكور') + '</td></tr>'
          + '<tr><td>الصيغة</td><td>—</td><td>' + (lat.file_format ? esc(lat.file_format) : 'غير مذكور') + '</td></tr></table>'
          + '<div class="btns">'
          + '<a class="btn ghost" href="#/m/' + esc(m.id) + '">صفحة الموديل</a>'
          + (lat.file_url ? '<a class="btn" href="' + esc(lat.file_url) + '" target="_blank" rel="noopener">تحميل الأحدث</a>' : '')
          + '<button class="btn ghost" data-act="del-device" data-mid="' + esc(m.id) + '">حذف</button>'
          + '</div></div>';
      }).join('');
    }
    app.innerHTML = html;
  }

  function renderReports() {
    var list = reports();
    var html = '<div class="crumb"><a href="#/">الرئيسية</a> / البلاغات</div>'
      + '<div class="mhead"><h1>البلاغات المحفوظة</h1></div>'
      + '<div class="note">البلاغات محفوظة داخل هذا المتصفح فقط، وليست مرسلة لأي حد. انسخها وشاركها مع من يدير المكتبة.</div>';
    if (!list.length) {
      html += '<div class="empty">لا توجد بلاغات بعد.<br>افتح أي إصدار واستخدم «أبلغ عن رابط لا يعمل أو معلومة خطأ».</div>';
    } else {
      html += '<div class="btns"><button class="btn ghost" data-act="copy-reports">نسخ كل البلاغات</button><button class="btn ghost" data-act="clear-reports">حذف الكل</button></div>';
      html += list.map(function (x, i) {
        var m = modelById(x.mid);
        return '<div class="rel"><div class="hd"><span class="ver">' + esc(m ? m.name : x.mid) + '</span><span class="pill grey">' + esc(x.kind) + '</span></div>'
          + '<div class="kv2">الإصدار: ' + (x.ver ? esc(x.ver) : 'بدون رقم') + ' · ' + bdi(x.when) + '</div>'
          + (x.note ? '<div class="note">' + esc(x.note) + '</div>' : '')
          + '<button class="btn ghost" data-act="del-report" data-i="' + i + '">حذف البلاغ</button></div>';
      }).join('');
    }
    app.innerHTML = html;
  }


  // ---------- ملفات القنوات ----------
  var state2 = { cq: '', clang: 'all', csat: 'all' };
  function chVal(v, unk) { return v ? esc(v) : '<span class="unk">' + unk + '</span>'; }
  function renderChannels() {
    var all = (D.channels || []);
    var sats = [];
    all.forEach(function (c) { (c.sats || []).forEach(function (x) { if (sats.indexOf(x) < 0) sats.push(x); }); });
    var q = state2.cq.trim();
    var list = all.filter(function (c) {
      if (state2.clang !== 'all' && (c.lang || '') !== state2.clang) return false;
      if (state2.csat !== 'all' && (c.sats || []).indexOf(state2.csat) < 0) return false;
      if (q && c.title.indexOf(q) < 0) return false;
      return true;
    });
    var withDate = all.filter(function (c) { return c.date; }).length;
    var withSat = all.filter(function (c) { return (c.sats || []).length; }).length;
    var html = '<div class="crumb"><a href="#/">الرئيسية</a> / ملفات القنوات</div>'
      + '<div class="mhead"><h1>ملفات القنوات</h1><div class="mmeta">'
      + '<span class="pill grey">' + all.length + ' ملف</span>'
      + '<span class="pill grey">' + withDate + ' بتاريخ مذكور</span>'
      + '<span class="pill grey">' + withSat + ' بقمر مذكور</span></div></div>'
      + '<div class="note">كل ملف هنا منشور في منتدى عام، والبيانات مأخوذة من عنوان الموضوع ونصه فقط. أي حقل لم يذكره المصدر مكتوب عليه «غير معروف» ولا نخمّنه: الأقمار، الحجم، وجود اللوجوهات، ترتيب القنوات، حجم الخط.</div>'
      + '<div class="search">' + ICON.search + '<input id="cq" type="search" placeholder="ابحث في ملفات القنوات…" value="' + esc(state2.cq) + '"></div>'
      + '<div class="chips">'
      + ['all', 'عربي', 'عربي + إنجليزي', 'إنجليزي'].map(function (l) {
          var lab = l === 'all' ? 'كل اللغات' : l;
          return '<button class="chip ' + (state2.clang === l ? 'on' : '') + '" data-chlang="' + esc(l) + '">' + esc(lab) + '</button>';
        }).join('')
      + (sats.length ? '<button class="chip ' + (state2.csat === 'all' ? 'on' : '') + '" data-csat="all">كل الأقمار</button>' + sats.map(function (s) {
          return '<button class="chip ' + (state2.csat === s ? 'on' : '') + '" data-csat="' + esc(s) + '">' + esc(s) + '</button>';
        }).join('') : '')
      + '</div>';

    if (!list.length) {
      html += '<div class="empty">لا يوجد ملف مطابق للفلتر الحالي.<br><button class="btn ghost" data-creset="1">إظهار كل الملفات</button></div>';
    } else {
      html += list.map(function (c) {
        return '<div class="rel"><div class="hd"><span class="ver ch">' + bdi(c.title) + '</span>'
          + (c.lang ? '<span class="pill">' + esc(c.lang) + '</span>' : '<span class="pill grey">اللغة غير معروفة</span>')
          + (c.font_weight ? '<span class="pill grey">خط ' + esc(c.font_weight) + '</span>' : '')
          + '</div>'
          + '<dl class="kv">'
          + '<dt>الأقمار</dt><dd>' + (c.sats && c.sats.length ? esc(c.sats.join(' · ')) : chVal(null, 'غير معروف')) + '</dd>'
          + '<dt>التاريخ</dt><dd>' + (c.date ? '<bdi>' + esc(c.date) + '</bdi>' : chVal(null, 'غير معروف')) + '</dd>'
          + '<dt>الحجم</dt><dd>' + (c.size_mb ? c.size_mb + ' ميجا' : chVal(null, 'غير معروف')) + '</dd>'
          + '<dt>وزن الخط</dt><dd>' + (c.font_weight ? esc(c.font_weight) : chVal(null, 'غير معروف')) + '</dd>'
          + '<dt>حجم الخط</dt><dd>' + chVal(c.font_size, 'غير معروف') + '</dd>'
          + '<dt>لوجوهات القنوات</dt><dd>' + (c.logos === true ? 'موجودة' : c.logos === false ? 'غير موجودة' : chVal(null, 'غير معروف')) + '</dd>'
          + '<dt>ترتيب القنوات</dt><dd>' + chVal(c.order, 'غير معروف') + '</dd>'
          + '<dt>المصدر</dt><dd>' + esc(c.source) + '</dd>'
          + '</dl>'
          + '<div class="btns"><a class="btn" href="' + esc(c.url) + '" target="_blank" rel="noopener">صفحة الملف في المصدر</a></div>'
          + '</div>';
      }).join('');
    }
    app.innerHTML = html;
  }

  function renderSources() {
    var lc = D.link_check || { file_links: {} };
    var html = '<div class="crumb"><a href="#/">الرئيسية</a> / المصادر</div><div class="mhead"><h1>من أين جاءت البيانات</h1></div>'
      + '<div class="route"><div class="rh"><b>فحص الروابط</b><span class="pill ' + (lc.file_links.dead > 0 ? 'warn' : 'ok') + '">' + (lc.file_links.dead || 0) + ' رابط ميت</span></div>'
      + '<p>آخر فحص: ' + esc((lc.checked_at || '').slice(0, 10)) + '. الروابط الشغالة: ' + (lc.file_links.ok || 0) + '، الميتة: ' + (lc.file_links.dead || 0) + '، وغير المفحوصة: ' + (lc.file_links.unknown || 0) + '.</p></div>'
      + '<div class="route"><div class="rh"><b>BroDL</b><span class="pill grey">الكتالوج الأساسي</span></div><p>ماركة ثم موديل ثم صفحة تحديث فيها الإصدار والتاريخ والحجم والصيغة. التحميل يمر عبر موقع وسيط، وبعض روابطه ميتة فعلاً.</p></div>'
      + '<div class="route"><div class="rh"><b>SatDL</b><span class="pill grey">الأحدث</span></div><p>ملفات مرفوعة في نفس اليوم، مع صفحة تحميل وسيطة. رقم الإصدار غالباً داخل اسم الملف.</p></div>'
      + '<div class="route"><div class="rh"><b>Khan Dish Network</b><span class="pill grey">روابط مباشرة</span></div><p>روابط ملفات تعمل بدون حساب، لكن تاريخ الرفع قد يكون بعد تاريخ بناء الملف بسنوات.</p></div>'
      + '<div class="route"><div class="rh"><b>منتديات</b><span class="pill grey">داكي وصن بلص</span></div><p>مصراوى سات وعمالقة السات ومصرى سات: سوفت داكي موجود في المنتديات فقط، بدون أرقام إصدار، مرتب بالمعالج وحجم الفلاشة والرام.</p></div>'
      + '<div class="note">البيانات هنا منقولة كما هي من صفحات المصادر. الحقول غير المؤكدة مكتوب عليها «غير مذكور» بدل تخمينها.</div>';
    app.innerHTML = html;
  }

  function route() {
    var h = location.hash.replace(/^#\/?/, '');
    var p = h.split('/');
    window.scrollTo(0, 0);
    if (p[0] === 'b' && p[1]) return renderBrand(p[1]);
    if (p[0] === 'm' && p[1]) return renderModel(p[1]);
    if (p[0] === 'sunplus') return renderSunplus();
    if (p[0] === 'install') return renderInstall(p[1] || 'sunplus');
    if (p[0] === 'sources') return renderSources();
    if (p[0] === 'my') return renderMy();
    if (p[0] === 'reports') return renderReports();
    if (p[0] === 'channels') return renderChannels();
    return renderHome();
  }


  // ---------- أحداث الأزرار ----------
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-act]') : null;
    if (!t) return;
    var act = t.getAttribute('data-act');
    var mid = t.getAttribute('data-mid');
    var cl = t.getAttribute('data-chlang'), cs = t.getAttribute('data-csat');
    if (cl !== null) { state2.clang = cl; state2.cq = (document.getElementById('cq') || {}).value || state2.cq; renderChannels(); return; }
    if (cs !== null) { state2.csat = cs; state2.cq = (document.getElementById('cq') || {}).value || state2.cq; renderChannels(); return; }
    if (t.getAttribute('data-creset')) { state2.clang = 'all'; state2.csat = 'all'; state2.cq = ''; renderChannels(); return; }
    if (act === 'save-device') {
      var box = t.closest('.adddev');
      var inp = box ? box.querySelector('[data-myver]') : null;
      var m = modelById(mid);
      if (!m) return;
      var list = myDevices().filter(function (d) { return d.mid !== mid; });
      list.unshift({ mid: mid, ver: inp ? inp.value.trim() : '', at: Date.now() });
      if (!lsSet(LS_MY, list)) { t.textContent = 'تعذّر الحفظ في هذا المتصفح'; return; }
      t.textContent = 'تم الحفظ ✓';
      setTimeout(function () { location.hash = '#/my'; }, 350);
      return;
    }
    if (act === 'del-device') {
      lsSet(LS_MY, myDevices().filter(function (d) { return d.mid !== mid; }));
      renderMy();
      return;
    }
    if (act === 'report') {
      var f = t.closest('.repbody');
      var kind = f ? (f.querySelector('[data-rep-kind]') || {}).value : 'بلاغ';
      var note = f ? (f.querySelector('[data-rep-note]') || {}).value : '';
      var m2 = modelById(mid);
      var rel = m2 ? m2.releases.filter(function (r) { return (r.id || '') === (t.getAttribute('data-rid') || ''); })[0] : null;
      var all = reports();
      all.unshift({
        mid: mid, kind: kind || 'بلاغ', note: (note || '').trim(),
        ver: rel ? (rel.version || '') : '',
        page: rel ? rel.page_url : (m2 ? m2.releases[0].page_url : ''),
        when: new Date().toLocaleString('ar-EG')
      });
      if (!lsSet(LS_REP, all)) { t.textContent = 'تعذّر الحفظ في هذا المتصفح'; return; }
      t.textContent = 'تم حفظ البلاغ ✓';
      t.disabled = true;
      return;
    }
    if (act === 'del-report') {
      var i = parseInt(t.getAttribute('data-i'), 10);
      var arr = reports(); arr.splice(i, 1); lsSet(LS_REP, arr); renderReports();
      return;
    }
    if (act === 'clear-reports') {
      lsSet(LS_REP, []); renderReports();
      return;
    }
    if (act === 'copy-reports') {
      var txt = reports().map(function (x) {
        var mm = modelById(x.mid);
        return (mm ? mm.name : x.mid) + ' | ' + (x.ver || 'بدون رقم') + ' | ' + x.kind + (x.note ? ' | ' + x.note : '') + ' | ' + x.when + (x.page ? ' | ' + x.page : '');
      }).join('\n');
      try {
        if (navigator.clipboard) navigator.clipboard.writeText(txt);
        else { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
        t.textContent = 'تم النسخ ✓';
      } catch (err) { t.textContent = 'انسخ يدوياً: ' + txt.slice(0, 40); }
      return;
    }
  });

  // theme
  var root = document.documentElement;
  var saved = null;
  var qp = (location.search.match(/[?&]theme=(day|night)/) || [])[1];
  if (qp) saved = qp;
  else { try { saved = localStorage.getItem('rx-theme'); } catch (e) {} }
  if (!saved && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) saved = 'night';
  root.setAttribute('data-theme', saved === 'night' ? 'night' : 'day');
  function paintIcon() {
    document.getElementById('themeIcon').outerHTML = (root.getAttribute('data-theme') === 'night' ? ICON.sun : ICON.moon).replace('<svg', '<svg id="themeIcon"');
  }
  paintIcon();
  document.getElementById('themeBtn').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'night' ? 'day' : 'night';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('rx-theme', next); } catch (e) {}
    paintIcon();
  });

  document.addEventListener('input', function (e) {
    if (e.target && e.target.id === 'cq') { state2.cq = e.target.value; renderChannels(); var i = document.getElementById('cq'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }
  });

  window.addEventListener('hashchange', route);
  route();
})();
