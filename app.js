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
    return esc(str).replace(/([A-Za-z0-9][A-Za-z0-9_.:+\/()\-]*)/g, '<bdi>$1</bdi>');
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
      + '<div class="search">' + ICON.search + '<input id="q" type="search" placeholder="ابحث بماركة أو موديل…" value="' + esc(state.q) + '"></div>'
      + '<div class="chips">'
      + '<button class="chip ' + (state.filter === 'all' ? 'on' : '') + '" data-f="all">كل الماركات</button>'
      + '<button class="chip ' + (state.filter === 'sunplus' ? 'on' : '') + '" data-f="sunplus">صن بلص / داكي</button>'
      + '<button class="chip ' + (state.filter === 'level' ? 'on' : '') + '" data-f="level">ليفل</button>'
      + '<a class="chip" href="#/install">خطوات التحديث</a>'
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
      + '<span class="pill">' + esc(FAMILY[fam] || fam) + '</span>';
    if (m.chipset_family) html += '<span class="pill grey">' + esc(m.chipset_family) + '</span>';
    if (m.flash_mb) html += '<span class="pill grey">فلاشة ' + m.flash_mb + ' ميجا</span>';
    if (m.ram_mb) html += '<span class="pill grey">رام ' + m.ram_mb + ' جيجا</span>';
    html += '</div></div>';
    if (m.variant_note) html += '<div class="note">' + bdi(m.variant_note) + '</div>';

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
        + (r.host ? '<dt>الاستضافة</dt><dd>' + esc(r.host) + '</dd>' : '')
        + '</dl>';
      if (r.what_it_does) s += '<div class="note"><b>ما يفعله:</b> ' + bdi(r.what_it_does) + '</div>';
      if (r.what_changed) s += '<div class="note"><b>ما تغيّر:</b> ' + bdi(r.what_changed) + '</div>';
      if (r.note) s += '<div class="note">' + bdi(r.note) + '</div>';
      s += '<div class="btns">'
        + '<a class="btn' + (r.file_url ? '' : ' ghost') + '" ' + (r.file_url ? 'href="' + esc(r.file_url) + '" target="_blank" rel="noopener"' : 'aria-disabled="true"') + '>تحميل</a>'
        + '<a class="btn ghost" href="' + esc(r.page_url) + '" target="_blank" rel="noopener">صفحة المصدر</a>'
        + '</div>';
      if (r.file_url && r.file_check && r.file_check.note) s += '<div class="src">فحص الرابط: ' + bdi(r.file_check.note) + '</div>';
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
      + '<div class="note">قبل أي تحديث: تأكد أن الموديل مطابق تماماً، واستخدم كهرباء ثابتة، ولا تفصل الجهاز أثناء التحديث.</div>';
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
    if (p[0] === 'install') return renderInstall(p[1] || 'sunplus');
    if (p[0] === 'sources') return renderSources();
    return renderHome();
  }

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

  window.addEventListener('hashchange', route);
  route();
})();
