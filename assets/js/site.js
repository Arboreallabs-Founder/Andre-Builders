/* André Builders — shared components and page behaviour. Content lives in data.js. */
(function () {
  'use strict';

  var C = window.AB.CONTACT, PROJECTS = window.AB.PROJECTS, STATUS = window.AB.STATUS;
  var IMG = 'assets/img/';
  var L = IMG + 'leena/';

  var POSTS = [
    { img: IMG + 'post-soil.jpg',             cat: 'Builder’s tips', read: '5 min', title: 'Will the building be structurally safe? It starts with the soil.', ratio: '1' },
    { img: IMG + 'post-villa-investment.jpg', cat: 'Land guide',     read: '6 min', title: 'A Goa villa earning ₹20,000 a night can still be a bad investment', ratio: '1' },
    { img: IMG + 'post-hot-home.jpg',         cat: 'Builder’s tips', read: '3 min', title: 'Why your home gets unbearably hot, even with large windows', ratio: '1' },
    { img: IMG + 'post-location.jpg',         cat: 'Land guide',     read: '4 min', title: 'A beautiful home means nothing if the location doesn’t work', ratio: '1' },
    { img: IMG + 'post-labour-myth.jpg',      cat: 'Our process',    read: '4 min', title: 'The biggest myth: “I’ll save money with a labour contractor”', ratio: '1' },
    { img: IMG + 'site-compacting.jpg',       cat: 'Our process',    read: 'Reel',  title: 'Why does expensive flooring crack within three years?', ratio: '4/5' },
    { img: IMG + 'portfolio/shursti.jpg',       cat: 'Custom homes',   read: 'Reel',  title: 'Signature Homes: from sketch to keys', ratio: '4/3' },
    { img: IMG + 'site-levels.jpg',           cat: 'Our process',    read: 'Reel',  title: 'Precision is key: checking levels twice', ratio: '4/5' }
  ];

  /* --------------------------------------------------------------- HELPERS */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var html = function (el, s) { if (el) el.innerHTML = s; };
  var map = function (arr, fn) { return (arr || []).map(fn).join(''); };
  var href = function (p) { return 'project.html?p=' + p.id; };
  var byId = function (id) { return PROJECTS.filter(function (p) { return p.id === id; })[0]; };
  var st = function (p) { return STATUS[p.status]; };
  var mapSrc = function (q) { return 'https://maps.google.com/maps?q=' + encodeURIComponent(q) + '&z=15&output=embed'; };

  /* A drawn elevation in the brand's drawing language (used wherever a photo is not yet available). */
  function elev(w, h, dashed, roof) {
    var ink = dashed ? '#B4502C' : '#1A1917', line = dashed ? 'rgba(180,80,44,.5)' : 'rgba(26,25,23,.55)';
    return '<span aria-hidden="true" style="position:relative;display:block;width:' + w + 'px;max-width:80%;height:' + h + 'px;border:1.5px ' + (dashed ? 'dashed' : 'solid') + ' ' + ink + ';border-bottom:0;background-image:repeating-linear-gradient(90deg,transparent 0 20px,' + line + ' 20px 21.5px),repeating-linear-gradient(0deg,transparent 0 24px,' + line + ' 24px 25.5px);background-origin:content-box;background-clip:content-box;padding:12px 10px 30px">' +
      (roof ? '<svg viewBox="0 0 100 40" preserveAspectRatio="none" style="position:absolute;left:-8%;width:116%;bottom:100%;height:' + Math.round(h * 0.45) + 'px;overflow:visible"><polygon points="0,40 50,0 100,40" fill="none" stroke="' + ink + '" stroke-width="1.5" vector-effect="non-scaling-stroke"' + (dashed ? ' stroke-dasharray="5 4"' : '') + '/></svg>' : '') +
      '</span>';
  }
  function drawing(p, opts) {
    opts = opts || {};
    var dashed = p.status === 'soon', roof = !!(p.sky && p.sky.roof);
    var w = opts.w || (roof ? 200 : 150), h = opts.h || (roof ? 130 : Math.min(260, (p.sky ? p.sky.h : 220) * 0.8));
    return '<div class="bp" style="position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center;padding-top:' + (roof ? 90 : 40) + 'px">' + elev(w, h, dashed, roof) +
      '<span class="mono" style="position:absolute;left:14px;top:14px;font-size:10px;color:#B4502C">' + (opts.label || (p.status === 'soon' ? 'Concept elevation · not to scale' : 'Elevation · photographs coming')) + '</span></div>';
  }
  /* custom = designed & built by us for a client · build = built by us to the client's own plans */
  function vlabel(p) { return p.vertical === 'custom' ? 'Designed & built for a client' : (p.vertical === 'build' ? 'Built to the client’s plans' : ''); }
  /* Photo if we have one, otherwise the drawn elevation. Fills a position:relative parent. */
  function visual(p, opts) {
    var src = p.hero || p.render;
    if (src) return '<img src="' + src + '" alt="' + p.name + ', ' + p.loc + '" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">';
    return drawing(p, opts);
  }

  /* ------------------------------------------------------------ COMPONENTS */
  function nav(active) {
    var items = [['about', 'Our story', 'about.html'], ['projects', 'Projects', 'projects.html'], ['services', 'Services', 'services.html'], ['blog', 'Blog', 'blog.html']];
    return '' +
      '<header class="nav">' +
        '<nav aria-label="Main" class="wrap nav-main">' +
          '<a class="brand" href="index.html" aria-label="André Builders home"><img src="' + IMG + 'logo.png" alt="André Builders — the keys to your home" width="900" height="331"></a>' +
          '<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="nav-links">Menu <span aria-hidden="true">≡</span></button>' +
          '<div class="nav-links" id="nav-links">' +
            map(items, function (i) { return '<a class="nl" href="' + i[2] + '"' + (i[0] === active ? ' aria-current="page"' : '') + '>' + i[1] + '</a>'; }) +
            '<a class="btn btn-y" href="contact.html"' + (active === 'contact' ? ' aria-current="page"' : '') + '>Enquire →</a>' +
          '</div>' +
        '</nav>' +
      '</header>';
  }

  function footer() {
    return '' +
      '<footer class="footer">' +
        '<div class="wrap" style="padding-top:90px;padding-bottom:36px">' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:32px">' +
            '<h2 class="disp" style="margin:0;font-size:clamp(56px,8vw,132px);max-width:980px">Let\'s build <span class="ser" style="font-weight:400;color:#F5C42C">yours</span> next.</h2>' +
            '<div style="display:flex;flex-wrap:wrap;gap:12px"><a class="btn btn-y" href="' + C.whatsapp + '">WhatsApp André</a><a class="btn btn-o" href="contact.html" style="color:#FAF8F3">Send an enquiry</a></div>' +
          '</div>' +
          '<div class="tick" style="margin:64px 0 40px;color:#FAF8F3"></div>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:32px;font-size:15px">' +
            '<div style="display:flex;flex-direction:column;gap:16px;align-items:flex-start"><span style="background:#FAF8F3;padding:10px 14px;display:inline-block"><img src="' + IMG + 'logo.png" alt="André Builders logo" style="height:64px;width:auto;display:block"></span><span class="ser" style="font-size:20px;line-height:1.2">Building confidence.<br>Creating value.<br>Homes for generations.</span></div>' +
            '<div style="display:flex;flex-direction:column;gap:10px"><span class="mono" style="color:#F5C42C">Site map</span><a class="fl" href="about.html">Our story</a><a class="fl" href="projects.html">Projects</a><a class="fl" href="services.html">Services</a><a class="fl" href="blog.html">Blog</a></div>' +
            '<div style="display:flex;flex-direction:column;gap:10px"><span class="mono" style="color:#F5C42C">Build with us</span><a class="fl" href="services.html#development">Buy a home</a><a class="fl" href="services.html#custom-homes">Build on your plot</a><a class="fl" href="services.html#nri">For NRIs &amp; overseas Goans</a></div>' +
            '<div style="display:flex;flex-direction:column;gap:10px"><span class="mono" style="color:#F5C42C">Office</span><span>' + C.address.join('<br>') + '</span><a class="fl" href="tel:' + C.tel + '">' + C.phone + '</a>' + map(C.emails, function (e) { return '<a class="fl" href="mailto:' + e + '">' + e + '</a>'; }) + '<a class="fl" href="' + C.whatsapp + '">WhatsApp</a><a class="fl" href="' + C.instagram + '">Instagram</a></div>' +
          '</div>' +
          '<div class="mono" style="margin-top:56px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;font-size:11px;opacity:.7"><span>© ' + new Date().getFullYear() + ' André Builders</span><span>Real estate development &amp; custom homes · Vasco da Gama, Goa</span></div>' +
        '</div>' +
      '</footer>';
  }

  function mountShell() {
    var page = document.body.getAttribute('data-page');
    var n = $('[data-nav]'); if (n) n.outerHTML = nav(page);
    var f = $('[data-footer]'); if (f) f.outerHTML = footer();
    var t = $('.nav-toggle');
    if (t) t.addEventListener('click', function () {
      var hdr = t.closest('.nav'); var open = hdr.classList.toggle('open');
      t.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  function registerForm(label, extraStyle) {
    return '<form data-register style="' + (extraStyle || '') + ';display:flex;flex-wrap:wrap;gap:8px">' +
      '<label style="flex:1 1 180px;display:flex;flex-direction:column;gap:4px"><span class="mono" style="font-size:10px">WhatsApp number</span><input type="tel" required placeholder="+91" style="min-height:48px;border:1.5px solid #1A1917;border-radius:0;padding:0 12px;background:#FAF8F3"></label>' +
      '<button type="submit" class="btn btn-n" style="align-self:flex-end">' + label + '</button></form>';
  }
  /* Register-interest mini forms (no backend yet: shows a confirmation). */
  function bindRegisterForms(root) {
    (root || document).addEventListener('submit', function (e) {
      var f = e.target.closest('form[data-register]'); if (!f) return;
      e.preventDefault();
      var input = $('input', f);
      if (!input.value.trim()) { input.focus(); return; }
      f.innerHTML = '<p class="mono" role="status" style="margin:0;padding:14px 0;color:#B4502C">✓ Registered — André Builders will WhatsApp you first.</p>';
    });
  }

  function soonCard(p) {
    return '<article class="rv" style="border:1.5px dashed #1A1917;display:flex;flex-wrap:wrap;min-height:420px">' +
      '<div style="flex:1 1 220px;position:relative;min-height:320px">' + drawing(p) + '</div>' +
      '<div style="flex:1 1 280px;padding:30px;display:flex;flex-direction:column"><span class="tag" style="align-self:flex-start;color:#B4502C">' + p.stage + '</span>' +
      '<h3 class="disp" style="margin:18px 0 4px;font-size:40px"><a href="' + href(p) + '" style="text-decoration:none">' + p.name + '</a></h3><div class="ser" style="font-size:22px">' + p.loc + '</div>' +
      '<div class="mono" style="margin-top:14px;font-size:11px">' + p.homes + '</div>' +
      '<p style="margin:12px 0 22px;color:#6B665C;line-height:1.55">' + p.about[1] + '</p>' +
      registerForm('Register interest', 'margin-top:auto') + '</div></article>';
  }

  /* ----------------------------------------------------------------- HOME */
  function initHome() {
    /* Hero skyline: completed buildings as photo cut-outs (assets/img/sky/<id>.png), under-construction ones drawn. Upcoming projects are left out here. */
    var order = ['damien-apartments', 'fortune', 'peter-paul', 'leena', 'pearl', 'damien-residency', 'camurlim', 'shursti'];
    var PHOTO = { /* display height (px) and image width/height ratio */
      'leena': [215, 560 / 454], 'peter-paul': [140, 560 / 274], 'damien-residency': [178, 560 / 483],
      'damien-apartments': [150, 560 / 387], 'pearl': [225, 464 / 560], 'shursti': [135, 560 / 434]
    };
    var R = 1490, GAP = -28, arc = 0;
    var sky = order.map(function (id) {
      var p = byId(id), s = p.sky, S = st(p), ph = PHOTO[id];
      var w = ph ? Math.round(ph[0] * ph[1]) : Math.round(s.w * 1.05), h = ph ? ph[0] : Math.round(s.h * 0.9);
      var mid = arc + w / 2; arc += w + GAP;
      return {
        p: p, mid: mid, img: ph ? 'assets/img/sky/' + id + '.png' : '', w: w, h: h, body: s.body, side: s.side, roof: s.roof,
        slab: s.slab || '#F6F1E6', glass: s.glass || '#4A5560', edge: s.edge || 'none',
        status: S.short, statusC: S.color,
                cta: p.status === 'soon' ? 'Register interest' : (p.status === 'live' ? 'See the build' : 'Step inside')
      };
    });
    var total = arc - GAP;
    sky.forEach(function (b) { b.ang = +((b.mid - total / 2) / R * 180 / Math.PI).toFixed(2); });
    var sel = order.indexOf('leena');

    var planet = $('#planet');
    var towers = map(sky, function (b, i) {
      var face = 'repeating-linear-gradient(180deg,' + b.slab + ' 0 4px,transparent 4px 26px),';
      var roof = b.img ? '' : b.roof ? '<span aria-hidden="true" style="position:absolute;left:-8%;right:-8%;bottom:100%;height:' + Math.round(b.w * 0.42) + 'px;background:' + b.roof + ';clip-path:polygon(50% 0,100% 100%,0 100%)"></span>' : '<span aria-hidden="true" style="position:absolute;left:30%;top:-14px;width:22%;height:14px;background:' + b.side + ';border:' + b.edge + '"></span>';
      return '<div style="position:absolute;left:0;top:0;width:0;height:0;transform:rotate(' + b.ang + 'deg);z-index:1">' +
        '<a class="tower" data-i="' + i + '" href="' + href(b.p) + '" aria-label="' + b.p.name + ', ' + b.p.place + ' — ' + b.status + '" style="position:absolute;left:' + (-b.w / 2) + 'px;bottom:1490px;width:' + b.w + 'px;height:' + b.h + 'px;animation-delay:' + (0.15 + i * 0.09).toFixed(2) + 's">' +
          '<span class="lbl" style="position:absolute;left:50%;bottom:calc(100% + ' + (b.img ? 14 : b.roof ? Math.round(b.w * 0.42) + 16 : 22) + 'px);transform:translateX(-50%) rotate(' + (-b.ang) + 'deg);transform-origin:50% 100%;text-align:center;white-space:nowrap;line-height:1.25">' +
            '<span class="lbl-name" style="display:block;font-weight:700;font-size:13px;padding:2px 6px">' + b.p.name.replace(' by André Builders', '').replace(' Independent Bungalows', ' Bungalows') + '</span>' +
            '<span style="display:block;font-size:11px;color:#4A463F">' + b.p.place + '</span>' +
            '<span class="mono" style="display:block;font-size:9px;margin-top:2px;color:' + b.statusC + '">' + b.status + '</span>' +
            '<span aria-hidden="true" style="position:absolute;left:50%;top:100%;height:' + (b.img || b.roof ? 12 : 18) + 'px;border-left:1px dashed rgba(26,25,23,.5)"></span>' +
          '</span>' + roof + (b.img ?
          '<img src="' + b.img + '" alt="" width="' + b.w + '" height="' + b.h + '" style="position:absolute;left:0;bottom:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 6px 6px rgba(26,25,23,.18))">' :
          '<span aria-hidden="true" style="position:absolute;left:0;top:0;bottom:0;width:72%;background-color:' + b.body + ';background-image:' + face + 'repeating-linear-gradient(90deg,transparent 0 9px,' + b.glass + ' 9px 24px,transparent 24px 31px);border:' + b.edge + '"></span>' +
          '<span aria-hidden="true" style="position:absolute;right:0;top:0;bottom:0;width:28%;background-color:' + b.side + ';background-image:' + face + 'repeating-linear-gradient(90deg,transparent 0 6px,' + b.glass + ' 6px 14px,transparent 14px 20px);border:' + b.edge + '"></span>') +
        '</a></div>';
    });
    /* Planting drawn once as SVG symbols, then placed around the curve */
    var SPRITE = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
      '<symbol id="ab-tree" viewBox="0 0 60 64">' +
        '<ellipse cx="30" cy="62" rx="19" ry="3" fill="rgba(20,35,10,.28)"/>' +
        '<path d="M27 63 L28 42 L22 34 L24 33 L29 39 L30 30 L32 30 L32 39 L37 33 L39 34 L33 42 L34 63 Z" fill="#5A4330"/>' +
        '<path d="M31 63 L32 42 L34 63 Z" fill="#3E2E20"/>' +
        '<circle cx="18" cy="35" r="11" fill="#3B5A29"/><circle cx="43" cy="35" r="12" fill="#3B5A29"/><circle cx="30" cy="31" r="17" fill="#3F602C"/>' +
        '<circle cx="21" cy="30" r="10" fill="#507A37"/><circle cx="39" cy="29" r="11" fill="#507A37"/><circle cx="30" cy="21" r="12" fill="#5A8640"/>' +
        '<circle cx="24" cy="19" r="7" fill="#74A04E"/><circle cx="36" cy="16" r="5" fill="#74A04E"/><circle cx="15" cy="28" r="4" fill="#6C9748"/><circle cx="41" cy="25" r="5" fill="#6C9748"/>' +
        '<circle cx="22" cy="16" r="2.5" fill="#97C268"/><circle cx="34" cy="13" r="2" fill="#97C268"/><circle cx="27" cy="24" r="1.6" fill="#97C268"/><circle cx="44" cy="30" r="1.8" fill="#8BB75F"/>' +
      '</symbol>' +
      '<symbol id="ab-palm" viewBox="0 0 60 90">' +
        '<ellipse cx="30" cy="88" rx="14" ry="2.5" fill="rgba(20,35,10,.25)"/>' +
        '<path d="M28 89 Q26 60 33 27 L36 27 Q30 60 32 89 Z" fill="#7B6249"/>' +
        '<path d="M28.5 80 h3.4 M28.3 70 h3.6 M28.6 60 h3.6 M29.4 50 h3.6 M30.6 40 h3.6 M32 32 h3.4" stroke="#5E4A36" stroke-width="1.2"/>' +
        '<path d="M34 26 Q18 14 3 27 Q19 20 34 29 Z" fill="#4C7632"/><path d="M34 26 Q50 13 59 28 Q48 20 35 29 Z" fill="#4C7632"/>' +
        '<path d="M34 25 Q24 4 9 8 Q24 10 33 28 Z" fill="#5E8B3D"/><path d="M35 25 Q46 3 55 10 Q44 10 36 28 Z" fill="#5E8B3D"/>' +
        '<path d="M34 25 Q34 6 40 1 Q37 10 36 27 Z" fill="#6E9C48"/><path d="M34 27 Q20 28 10 42 Q22 31 34 30 Z" fill="#40682B"/><path d="M35 27 Q49 29 55 43 Q46 32 35 30 Z" fill="#40682B"/>' +
        '<circle cx="33" cy="29" r="2.2" fill="#6B4F2A"/><circle cx="36" cy="29.5" r="2.2" fill="#7E5E33"/><circle cx="34.5" cy="31.5" r="2" fill="#5E4424"/>' +
      '</symbol>' +
      '<symbol id="ab-bush" viewBox="0 0 40 24">' +
        '<ellipse cx="20" cy="23" rx="17" ry="2" fill="rgba(20,35,10,.25)"/>' +
        '<circle cx="10" cy="16" r="8" fill="#3F602C"/><circle cx="29" cy="16" r="8" fill="#3F602C"/><circle cx="20" cy="12" r="10" fill="#4C7434"/>' +
        '<circle cx="15" cy="9" r="5" fill="#6A9646"/><circle cx="26" cy="8" r="4" fill="#6A9646"/><circle cx="8" cy="13" r="3" fill="#5E8A3F"/>' +
      '</symbol>' +
      '<symbol id="ab-bloom" viewBox="0 0 40 24">' +
        '<use href="#ab-bush"/>' +
        '<g fill="#D9458A"><circle cx="9" cy="11" r="2"/><circle cx="16" cy="6" r="2.2"/><circle cx="24" cy="10" r="2"/><circle cx="31" cy="13" r="2.1"/><circle cx="20" cy="15" r="1.8"/></g>' +
        '<g fill="#F27DB3"><circle cx="13" cy="13" r="1.4"/><circle cx="27" cy="6" r="1.5"/><circle cx="34" cy="17" r="1.3"/><circle cx="6" cy="17" r="1.3"/></g>' +
      '</symbol>' +
      '<symbol id="ab-tuft" viewBox="0 0 14 10">' +
        '<path d="M2 10 Q3 4 1 1 M5 10 Q5 3 7 0 M8 10 Q9 5 12 2 M10 10 Q11 6 13 5 M4 10 Q3 6 4 4" stroke="#4C7234" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
        '<path d="M6 10 Q6 5 5 3 M9 10 Q8 6 9 4" stroke="#7FAA55" stroke-width="1" fill="none" stroke-linecap="round"/>' +
      '</symbol>' +
    '</defs></svg>';
    var plant = function (ang, r, sym, w, h, z) {
      return '<div aria-hidden="true" style="position:absolute;left:0;top:0;width:0;height:0;transform:rotate(' + ang.toFixed(2) + 'deg);z-index:' + z + '">' +
        '<svg viewBox="' + ({ 'ab-tree': '0 0 60 64', 'ab-palm': '0 0 60 90', 'ab-tuft': '0 0 14 10' }[sym] || '0 0 40 24') + '" style="position:absolute;left:-' + (w / 2) + 'px;bottom:' + r + 'px;width:' + w + 'px;height:' + h + 'px;overflow:visible"><use href="#' + sym + '"/></svg></div>';
    };
    var trees = SPRITE, k = 0;
    /* grass tufts along the lawn edge */
    for (var g = -36; g <= 36; g += 0.55) trees += plant(g, 1490 - (k++ % 3), 'ab-tuft', 12 + (k % 4) * 2, 9 + (k % 3) * 2, 3);
    /* trees on the edge: shade trees, coconut palms and flowering bushes */
    k = 0;
    for (var a = -33; a <= 33; a += 3.25) {
      var ang = a + ((k * 13) % 7) * 0.12, kind = [0, 1, 0, 2, 0, 1, 3][k % 7];
      if (kind === 1) { var ph = 86 + ((k * 7) % 4) * 8; trees += plant(ang, 1487, 'ab-palm', ph * 0.66, ph, 3); }
      else if (kind >= 2) { var bw = 42 + (k % 3) * 6; trees += plant(ang, 1488, kind === 2 ? 'ab-bloom' : 'ab-bush', bw, bw * 0.6, 3); }
      else { var sz = 46 + ((k * 37) % 5) * 6; trees += plant(ang, 1487, 'ab-tree', sz, sz * 1.07, 3); }
      k++;
    }
    /* scattered planting further down the lawn, clear of the sign */
    [[-22, 1450, 'ab-bloom', 44], [-18, 1400, 'ab-bush', 38], [-15, 1470, 'ab-tree', 42], [-13.5, 1385, 'ab-bloom', 40], [-12, 1455, 'ab-bush', 32],
     [12, 1455, 'ab-bush', 32], [13.5, 1388, 'ab-bloom', 40], [15, 1470, 'ab-tree', 42], [18, 1402, 'ab-bush', 38], [22, 1450, 'ab-bloom', 44]]
      .forEach(function (d) { trees += plant(d[0], d[1], d[2], d[3], d[2] === 'ab-tree' ? d[3] * 1.07 : d[3] * 0.6, 3); });
    planet.insertAdjacentHTML('beforeend', towers + trees);

    /* Phones: the same buildings as a swipeable row standing on the ground */
    var strip = sky.map(function (b) {
      var face = 'repeating-linear-gradient(180deg,' + b.slab + ' 0 4px,transparent 4px 26px),';
      var body = b.img ? '<img src="' + b.img + '" alt="" loading="lazy" style="position:absolute;left:0;bottom:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%">' :
        (b.roof ? '<span aria-hidden="true" style="position:absolute;left:-8%;right:-8%;bottom:100%;height:' + Math.round(b.w * 0.42) + 'px;background:' + b.roof + ';clip-path:polygon(50% 0,100% 100%,0 100%)"></span>' : '') +
        '<span aria-hidden="true" style="position:absolute;left:0;top:0;bottom:0;width:72%;background-color:' + b.body + ';background-image:' + face + 'repeating-linear-gradient(90deg,transparent 0 9px,' + b.glass + ' 9px 24px,transparent 24px 31px)"></span>' +
        '<span aria-hidden="true" style="position:absolute;right:0;top:0;bottom:0;width:28%;background-color:' + b.side + ';background-image:' + face + 'repeating-linear-gradient(90deg,transparent 0 6px,' + b.glass + ' 6px 14px,transparent 14px 20px)"></span>';
      return '<a class="skm" href="' + href(b.p) + '">' +
        '<span class="skm-l"><b>' + b.p.name.replace(' by André Builders', '').replace(' Independent Bungalows', ' Bungalows') + '</b><span>' + b.p.place + '</span><span class="mono" style="color:' + b.statusC + '">' + b.status + '</span></span>' +
        '<span class="skm-b" style="width:' + b.w + 'px;height:' + b.h + 'px;margin-top:' + (b.roof && !b.img ? Math.round(b.w * 0.42) + 8 : 8) + 'px">' + body + '</span></a>';
    });
    /* Two copies side by side so the row can scroll forever; the second copy is hidden from screen readers */
    var copy = strip.map(function (a) { return a.replace('<a class="skm"', '<a class="skm" aria-hidden="true" tabindex="-1"'); });
    $('.sky').insertAdjacentHTML('afterbegin', '<div class="sky-m">' + strip.join('') + copy.join('') + '</div>');
    var sm = $('.sky-m');
    if (sm && sm.offsetWidth) {
      var loopW = function () { return sm.children[sky.length].offsetLeft - sm.children[0].offsetLeft; };
      var lk = sm.children[sel];
      sm.scrollLeft = lk.offsetLeft - (sm.clientWidth - lk.offsetWidth) / 2;
      var still = matchMedia('(prefers-reduced-motion: reduce)').matches, held = false, resume = 0, pos = sm.scrollLeft, last = 0;
      var hold = function () { held = true; clearTimeout(resume); };
      var free = function () { clearTimeout(resume); resume = setTimeout(function () { held = false; pos = sm.scrollLeft; }, 2500); };
      sm.addEventListener('touchstart', hold, { passive: true });
      sm.addEventListener('touchend', free, { passive: true });
      sm.addEventListener('pointerdown', hold);
      sm.addEventListener('pointerup', free);
      sm.addEventListener('scroll', function () {
        var L = loopW();
        if (sm.scrollLeft >= L) { sm.scrollLeft -= L; pos -= L; }
        else if (sm.scrollLeft <= 0) { sm.scrollLeft += L; pos += L; }
      }, { passive: true });
      if (!still) (function step(t) {
        var dt = last ? Math.min(t - last, 50) : 0; last = t;
        if (!held && sm.offsetWidth) { pos += dt * 0.04; sm.scrollLeft = pos; }
        requestAnimationFrame(step);
      })(0);
    }

    function pick(i) {
      $$('.tower', planet).forEach(function (t) { $('.lbl-name', t).style.background = (+t.dataset.i === i) ? '#F5C42C' : 'transparent'; });
    }
    $$('.tower', planet).forEach(function (t) {
      var f = function () { pick(+t.dataset.i); };
      t.addEventListener('mouseenter', f); t.addEventListener('focus', f);
    });
    pick(sel);

    /* Sky parallax: the sky moves at a third of the scroll speed while the hero is on screen */
    var skyImg = $('.hero-sky-img');
    if (skyImg && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var hero = skyImg.closest('section'), ticking = false;
      var drift = function () {
        ticking = false;
        var y = scrollY;
        if (y < hero.offsetHeight + hero.offsetTop) skyImg.style.transform = 'translate3d(0,' + (y * 0.35).toFixed(1) + 'px,0)';
      };
      addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(drift); } }, { passive: true });
      drift();
    }

    /* Portfolio stacking sheets — completed work */
    var done = PROJECTS.filter(function (p) { return p.status === 'done'; });
    html($('#sheets'), map(done, function (p, i) {
      return '<a class="sheet" href="' + href(p) + '" style="top:' + (150 + i * 18) + 'px;display:flex;flex-wrap:wrap;text-decoration:none;color:#1A1917;background:#FAF8F3;border:1.5px solid #1A1917;box-shadow:0 -20px 40px -30px rgba(26,25,23,.4);min-height:520px">' +
        '<div class="zoom" style="flex:1 1 560px;min-height:420px;position:relative;border-right:1.5px solid #1A1917">' + (THUMB[p.id] ? thumb(p) : visual(p, { label: 'Elevation · photographs coming' })) + '</div>' +
        '<div style="flex:1 1 380px;min-width:0;display:flex;flex-direction:column">' +
          '<div class="mono" style="padding:14px 22px;border-bottom:1px solid rgba(26,25,23,.25);font-size:11px">' + (vlabel(p) || 'Completed') + '</div>' +
          '<div style="padding:30px 28px;flex:1"><div class="disp" style="font-size:120px;color:#F5C42C;-webkit-text-stroke:1.5px #1A1917">' + p.no + '</div>' +
          '<div class="disp" style="margin-top:10px;font-size:clamp(36px,3.6vw,48px)">' + p.name + '</div><div class="ser" style="font-size:24px;margin-top:6px">' + p.loc + ', Goa</div></div>' +
          '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:1px solid rgba(26,25,23,.25)">' +
            '<div style="padding:16px 22px;border-right:1px solid rgba(26,25,23,.25)"><div class="mono" style="font-size:10px;color:#6B665C">Homes</div><div style="font-weight:700;margin-top:4px">' + p.homes + '</div></div>' +
            '<div style="padding:16px 22px"><div class="mono" style="font-size:10px;color:#6B665C">Type</div><div style="font-weight:700;margin-top:4px">' + p.type + '</div></div></div>' +
          '<div style="padding:18px 22px;background:#1A1917;color:#FAF8F3;font-weight:700;display:flex;justify-content:space-between">Look closer <span aria-hidden="true">→</span></div>' +
        '</div></a>';
    }));
    /* Each sheet sticks high enough that its whole card (and the Look closer bar) fits on screen */
    var sheets = $$('#sheets .sheet');
    function fitSheets() {
      var tall = 0; sheets.forEach(function (el) { tall = Math.max(tall, el.offsetHeight); });
      var step = 14, base = Math.max(16, Math.min(150, innerHeight - tall - 20 - (sheets.length - 1) * step));
      sheets.forEach(function (el, i) { el.style.top = (base + i * step) + 'px'; });
    }
    fitSheets(); addEventListener('resize', fitSheets);

    /* Leena, from plot to keys — film strip */
    var leena = byId('leena');
    var rots = [-1.5, 1.2, -0.8, 1.6, -1.2, 1, -1.4, 0.8];
    html($('#track'), map(leena.build, function (s, i) {
      return '<figure style="margin:0;width:360px;flex:0 0 auto;background:#FAF8F3;padding:12px 12px 18px;color:#1A1917;transform:rotate(' + rots[i % rots.length] + 'deg)">' +
        '<img src="' + s.src + '" alt="Leena Apartments: ' + s.title + '" loading="lazy" style="width:100%;height:400px;object-fit:cover;display:block">' +
        '<figcaption style="margin-top:14px;display:flex;justify-content:space-between;gap:10px"><span style="font-weight:700">' + s.title + '</span><span class="mono" style="font-size:10px;color:#6B665C;white-space:nowrap">' + s.no + '</span></figcaption></figure>';
    }) + '<a href="' + href(leena) + '" style="width:340px;flex:0 0 auto;border:1.5px dashed #F5C42C;color:#F5C42C;display:flex;flex-direction:column;justify-content:center;padding:34px;text-decoration:none"><span class="disp" style="font-size:44px">See the finished building</span><span class="mono" style="margin-top:16px">Leena Apartments →</span></a>');

    /* Upcoming */
    html($('#upcoming'), map(PROJECTS.filter(function (p) { return p.status === 'soon'; }), soonCard));

    /* Who are you */
    var WHO = [
      { label: 'NRI / overseas Goan', say: 'I live abroad. I want a home in Goa — for retirement, for my parents, or to come back to.', reply: 'Your main concern is a dependable local company that communicates professionally while you’re overseas. That’s the job: agreed scope, clear quotations and regular progress updates.', cta: 'Plan from abroad', href: 'services.html#nri' },
      { label: 'Investor / HNI', say: 'I want a residential property in Goa, and I want to make a considered decision — not the cheapest one.', reply: 'Start with what we’ve already delivered and what’s coming next. We’ll give you the facts — location, configuration, specifications, approvals — not promises about appreciation.', cta: 'See the projects', href: 'projects.html' },
      { label: 'Family / second home', say: 'We want a private space in Goa for holidays now — and maybe to move here later.', reply: 'Look at our apartments in Vasco, Chicalim and Quelossim, and the Camurlim bungalows if you want independent living with field views.', cta: 'Browse homes', href: 'projects.html' },
      { label: 'Retiring to Goa', say: 'I’m planning to retire here. I want a peaceful, comfortable home that won’t be a maintenance headache.', reply: 'Practical layouts, accessibility and reliability matter most. Tell us what you need and we’ll show you what fits — or build it.', cta: 'Talk to André Builders', href: 'contact.html?as=retire' },
      { label: 'I own a plot', say: 'I have land in Goa but no time to manage architects, contractors and site visits.', reply: 'We coordinate the design, approvals and construction, with scope, specifications, timelines and payment milestones agreed in writing up front.', cta: 'Build on my plot', href: 'services.html#custom-homes' }
    ];
    var who = 0;
    function drawWho() {
      html($('#who-chips'), map(WHO, function (x, i) {
        var on = i === who;
        return '<button type="button" class="chip" data-i="' + i + '" aria-pressed="' + on + '" style="min-height:48px;padding:0 20px;border:2px solid #1A1917;border-radius:999px;font:700 16px \'Instrument Sans\',sans-serif;cursor:pointer;background:' + (on ? '#1A1917' : 'transparent') + ';color:' + (on ? '#F5C42C' : '#1A1917') + '">' + x.label + '</button>';
      }));
      var c = WHO[who];
      $('#who-say').textContent = '“' + c.say + '”';
      $('#who-reply').textContent = c.reply;
      var cta = $('#who-cta'); cta.textContent = c.cta + ' →'; cta.href = c.href;
    }
    $('#who-chips').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { who = +b.dataset.i; drawWho(); } });
    drawWho();

    /* Custom-home steps */
    html($('#jd'), map([
      { no: '1', title: 'Your brief', body: 'Your plot, your vision, your budget. Design and architectural coordination start here.' },
      { no: '2', title: 'Scope in writing', body: 'Scope, specifications, timelines and payment milestones defined for your project.' },
      { no: '3', title: 'We build', body: 'Civil and structural work, plumbing, electrical and agreed finishes — supervised on site.' },
      { no: '4', title: 'You’re kept informed', body: 'Regular progress communication, then completion and handover.' }
    ], function (j) {
      return '<li class="rv" style="padding:28px;border-right:1.5px solid #1A1917"><div class="mono" style="color:#B4502C">Step ' + j.no + '</div><div class="disp" style="margin-top:12px;font-size:30px;line-height:1">' + j.title + '</div><div style="margin-top:12px;color:#6B665C;line-height:1.55">' + j.body + '</div></li>';
    }));

    /* Feed */
    html($('#feed'), map([POSTS[0], POSTS[1], POSTS[2], POSTS[4]], function (p) {
      return '<a class="lift rv" href="blog.html" style="display:block;text-decoration:none;color:#1A1917;border:1.5px solid #1A1917;background:#FAF8F3"><img src="' + p.img + '" alt="' + p.title + '" loading="lazy" style="width:100%;aspect-ratio:1;object-fit:cover;display:block;border-bottom:1.5px solid #1A1917"><div style="padding:16px 18px 20px"><div class="mono" style="font-size:10px;color:#B4502C">' + p.cat + '</div><div style="margin-top:8px;font-weight:700;font-size:18px;line-height:1.25">' + p.title + '</div></div></a>';
    }));
  }

  /* ----------------------------------------------------------------- ABOUT */
  function initAbout() {
    html($('#journey'), map(PROJECTS, function (p) {
      var S = st(p);
      return '<a class="rv" href="' + href(p) + '" style="display:block;text-decoration:none;color:#1A1917"><div class="disp" style="font-size:52px;color:#B4502C">' + p.no + '</div>' +
        '<div style="margin-top:10px;font-weight:700;font-size:19px">' + p.name + '</div>' +
        '<div style="margin-top:4px;color:#5E5950;line-height:1.5">' + p.place + ' · ' + p.homes + '</div>' +
        '<div class="mono" style="margin-top:6px;font-size:10px;color:' + S.color + '">' + S.mark + ' ' + (p.journey || S.short) + '</div></a>';
    }));
  }

  /* -------------------------------------------------------------- PROJECTS */
  /* Completed buildings: portfolio thumbnails (assets/img/portfolio/<id>.jpg), used on the home page and the Projects page */
  var THUMB = { 'leena': 1, 'peter-paul': 1, 'damien-residency': 1, 'damien-apartments': 1, 'pearl': 1, 'shursti': 1 };
  function thumb(p) {
    return '<img src="' + IMG + 'portfolio/' + p.id + '.jpg" alt="' + p.name + ', ' + p.place + '" loading="lazy" width="1376" height="768" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 55%">';
  }

  function initProjects() {
    var done = PROJECTS.filter(function (p) { return p.status === 'done' || p.status === 'tbc'; });
    var live = PROJECTS.filter(function (p) { return p.status === 'live'; });
    var soon = PROJECTS.filter(function (p) { return p.status === 'soon'; });
    var spans = [7, 5, 4, 4, 4, 12];

    html($('#done-grid'), map(done, function (p, i) {
      var span = spans[i] || 4, ih = span >= 7 || span === 5 ? 460 : (span === 12 ? 660 : 340);
      return '<a class="lift rv" href="' + href(p) + '" style="grid-column:span ' + span + ';text-decoration:none;color:#1A1917;border:1.5px solid #1A1917;background:#FAF8F3;display:flex;flex-direction:column;min-width:0">' +
        '<div class="zoom" style="height:' + ih + 'px;max-height:70vw;position:relative;border-bottom:1.5px solid #1A1917">' + (THUMB[p.id] ? thumb(p) : visual(p)) + '<span class="mono" style="position:absolute;right:12px;top:12px;background:#FAF8F3;padding:5px 8px;font-size:10px">P-' + p.no + '</span></div>' +
        '<div style="padding:20px 22px 22px;display:flex;justify-content:space-between;align-items:flex-end;gap:16px"><div><div class="disp" style="font-size:34px">' + p.name + '</div><div class="ser" style="font-size:20px;margin-top:4px">' + p.loc + ', Goa</div></div>' +
        '<div class="mono" style="font-size:10px;text-align:right;color:' + st(p).color + ';line-height:1.6">' + p.homes + '<br>' + st(p).short + (vlabel(p) ? '<br>' + vlabel(p) : '') + '</div></div></a>';
    }));

    html($('#live-list'), map(live, function (l) {
      return '<article class="rv" style="display:flex;flex-wrap:wrap;border:1.5px solid rgba(250,248,243,.5)">' +
        '<div style="flex:1 1 520px;min-height:360px;position:relative;color:#1A1917">' + visual(l, { label: 'Elevation · site photos coming' }) + '</div>' +
        '<div style="flex:1 1 380px;padding:32px;display:flex;flex-direction:column"><span class="tag" style="align-self:flex-start;color:#F5C42C">' + l.stage + (vlabel(l) ? ' · ' + vlabel(l) : '') + '</span>' +
        '<h3 class="disp" style="margin:18px 0 4px;font-size:42px"><a href="' + href(l) + '" style="color:inherit;text-decoration:none">' + l.name + '</a></h3><div class="ser" style="font-size:22px;color:#BDB7AA">' + l.loc + '</div>' +
        '<p style="margin:16px 0 0;color:#BDB7AA;line-height:1.55">' + l.homes + ' · ' + l.cfg + '</p>' +
        '<div style="margin-top:26px"><div class="mono" style="display:flex;justify-content:space-between;font-size:10px;color:#BDB7AA"><span>Land</span><span>Foundation</span><span>Structure</span><span>Finishes</span><span>Keys</span></div>' +
        '<div style="margin-top:8px;height:10px;background:rgba(250,248,243,.15);position:relative" role="img" aria-label="Progress: indicative"><div class="grow" style="position:absolute;left:0;top:0;bottom:0;width:' + l.pct + '%;background:#F5C42C"></div></div>' +
        '<div class="mono" style="margin-top:6px;font-size:9px;color:#BDB7AA">[Indicative — update with actual stage]</div></div>' +
        '<div style="margin-top:auto;padding-top:28px;display:flex;flex-wrap:wrap;gap:10px"><a class="btn btn-y" href="' + href(l) + '">Project details</a><a class="btn btn-o" href="' + C.instagram + '" style="color:#FAF8F3">Watch progress</a></div></div></article>';
    }));

    html($('#soon-list'), map(soon, soonCard));

    var tabs = [['all', 'All', PROJECTS.length], ['done', 'Portfolio', done.length], ['live', 'Under construction', live.length], ['soon', 'Upcoming', soon.length]];
    var cur = 'all';
    var fromHash = location.hash.replace('#', '');
    if (['done', 'live', 'soon'].indexOf(fromHash) > -1) cur = fromHash;
    function draw() {
      html($('#proj-tabs'), map(tabs, function (t) {
        var on = t[0] === cur;
        return '<button type="button" role="tab" data-k="' + t[0] + '" aria-selected="' + on + '" style="min-height:56px;padding:0 22px;border:0;border-right:1.5px solid #1A1917;cursor:pointer;font:700 16px \'Instrument Sans\',sans-serif;background:' + (on ? '#1A1917' : 'transparent') + ';color:' + (on ? '#F5C42C' : '#1A1917') + ';display:flex;align-items:center;gap:10px">' + t[1] + ' <span class="mono" style="font-size:11px;opacity:.75">' + String(t[2]).padStart(2, '0') + '</span></button>';
      }));
      $('#done').hidden = !(cur === 'all' || cur === 'done');
      $('#live').hidden = !(cur === 'all' || cur === 'live');
      $('#soon').hidden = !(cur === 'all' || cur === 'soon');
    }
    $('#proj-tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { cur = b.dataset.k; draw(); } });
    draw();
  }

  /* ---------------------------------------------------------- PROJECT PAGE */
  function initProject() {
    var id = new URLSearchParams(location.search).get('p');
    var p = byId(id) || byId('leena');
    var S = st(p);
    document.title = p.name + ' — André Builders, Goa';
    var md = $('meta[name="description"]'); if (md) md.setAttribute('content', p.name + ', ' + p.loc + ', Goa. ' + p.about[0]);

    var ctaHref = 'contact.html?as=' + (p.status === 'soon' ? 'buyer' : 'buyer') + '&project=' + p.id;
    var cta = p.vertical !== 'dev' ? 'Build something like this →' : (p.status === 'soon' ? 'Register for launch →' : (p.status === 'live' ? 'Enquire about this project →' : 'Enquire about resale →'));
    if (p.vertical !== 'dev') ctaHref = 'contact.html?as=plot';

    var now = p.status === 'done' ? 'Built' : (p.status === 'live' ? 'On site now' : 'The site today');
    var hero;
    if (p.hero && !p.render) {
      hero = '<div style="position:relative;height:640px;border:1.5px solid #1A1917;overflow:hidden"><img src="' + p.hero + '" alt="Photo of ' + p.name + ' — ' + now.toLowerCase() + '" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">' +
        '<span class="mono" style="position:absolute;top:18px;right:18px;background:#F5C42C;color:#1A1917;padding:6px 10px">' + now + '</span></div>';
    } else if (p.hero) {
      hero = '<div class="compare" style="position:relative;height:640px;border:1.5px solid #1A1917;overflow:hidden">' +
        (p.render ? '<img src="' + p.render + '" alt="Architect’s render of ' + p.name + '" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">' : drawing(p, { w: 380, h: 480 })) +
        '<img id="cmp-photo" src="' + p.hero + '" alt="Photo of ' + p.name + ' — ' + now.toLowerCase() + '" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">' +
        '<span id="cmp-line" aria-hidden="true" style="position:absolute;top:0;bottom:0;width:2px;background:#F5C42C"></span>' +
        '<span class="mono" style="position:absolute;top:18px;left:18px;background:#1A1917;color:#FAF8F3;padding:6px 10px">' + (p.render ? (p.renderLabel || 'Render') : 'Drawing') + '</span>' +
        '<span class="mono" style="position:absolute;top:18px;right:18px;background:#F5C42C;color:#1A1917;padding:6px 10px">' + now + '</span>' +
        '<label style="position:absolute;left:24px;right:24px;bottom:50px"><span class="sr">Compare render and photo</span><input id="cmp-range" class="rng" type="range" min="0" max="100" value="45"></label></div>';
    } else {
      hero = '<div class="compare" style="position:relative;height:560px;border:1.5px ' + (p.status === 'soon' ? 'dashed' : 'solid') + ' #1A1917;overflow:hidden">' + drawing(p, { w: p.sky.roof ? 340 : 300, h: p.sky.roof ? 220 : 420, label: p.status === 'soon' ? 'Concept elevation · not to scale' : 'Elevation · photographs coming soon' }) +
        '<span class="mono" style="position:absolute;top:14px;right:14px;background:' + (p.status === 'done' ? '#F5C42C' : '#1A1917') + ';color:' + (p.status === 'done' ? '#1A1917' : '#FAF8F3') + ';padding:6px 10px">' + S.mark + ' ' + S.short + '</span></div>';
    }

    var facts = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));border:1.5px solid #1A1917;border-top:0">' +
      map([['Status', S.mark + ' ' + S.label], ['Type', p.type], ['Homes', p.homes], ['Location', p.loc]], function (f) {
        return '<div style="padding:18px 20px;border-right:1px solid rgba(26,25,23,.25)"><div class="mono" style="font-size:10px;color:#6B665C">' + f[0] + '</div><div style="margin-top:6px;font-weight:700">' + f[1] + '</div></div>';
      }) + '<a class="btn btn-y" href="' + ctaHref + '" style="border-radius:0;justify-content:center;min-height:72px;text-align:center">' + cta + '</a></div>';

    var side = '<div class="rv" style="grid-column:span 2;border:1.5px solid #1A1917;padding:24px 26px;background:#FAF8F3"><div class="mono" style="color:#B4502C;font-size:11px">Project highlights</div><dl style="margin:14px 0 0">' +
        map(p.facts, function (f) { return '<div style="display:flex;justify-content:space-between;gap:16px;padding:11px 0;border-bottom:1px solid rgba(26,25,23,.18)"><dt style="color:#6B665C">' + f[0] + '</dt><dd style="margin:0;font-weight:700;text-align:right">' + f[1] + '</dd></div>'; }) + '</dl></div>' + (p.gallery
        ? map(p.gallery.slice(0, 2), function (g) { return '<div class="zoom rv" style="border:1.5px solid #1A1917;min-height:220px;position:relative"><img src="' + g.src + '" alt="' + g.cap + '" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></div>'; })
        : '<div class="rv" style="grid-column:span 2;border:1.5px dashed #1A1917;min-height:120px;display:flex;align-items:center;justify-content:center;color:#6B665C;text-align:center;padding:16px">[Project photographs coming soon]</div>');

    var units = p.units ? '<section class="bp" style="color:#1A1917"><div class="wrap" style="padding-top:100px;padding-bottom:100px">' +
      '<h2 class="disp" style="margin:0 0 36px;font-size:clamp(48px,5vw,72px)">What’s inside<span class="ser" style="font-weight:400">.</span></h2>' +
      '<div class="swipe" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:18px">' +
      map(p.units, function (u) { return '<div class="rv" style="background:#FAF8F3;border:1.5px solid #1A1917;padding:26px"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px"><div class="disp" style="font-size:34px">' + u.label + '</div>' + (u.count ? '<span class="tag" style="color:#B4502C">' + u.count + '</span>' : '') + '</div><p style="margin:14px 0 0;color:#5E5950;line-height:1.55">' + u.body + '</p></div>'; }) +
      '</div>' + (p.unitsNote ? '<p class="mono" style="margin:16px 0 0;font-size:10px;color:#6B665C">' + p.unitsNote + '</p>' : '') +
      (p.plans ? '<figure style="margin:48px 0 0"><a href="' + p.plans + '" target="_blank" rel="noopener" style="display:block;border:2px solid #1A1917;background:#FAF8F3"><img src="' + p.plans + '" alt="' + p.name + ' typical floor plans and specifications" loading="lazy" style="display:block;width:100%"></a><figcaption class="mono" style="margin-top:10px;font-size:10px;color:#6B665C">' + (p.plansCap || 'Typical floor plans · from the project brochure') + ' · click to enlarge</figcaption></figure>' : '') +
      '</div></section>' : '';

    var specs = p.specs ? '<section class="wrap" style="padding-top:110px;padding-bottom:40px"><div style="display:flex;flex-wrap:wrap;gap:48px">' +
      '<h2 class="disp rv" style="flex:1 1 320px;margin:0;font-size:clamp(48px,5vw,80px)">Specifications<span class="ser" style="font-weight:400">, in plain words.</span></h2>' +
      '<dl style="flex:1 1 560px;margin:0;border-top:2px solid #1A1917">' + map(p.specs, function (s) { return '<div style="display:grid;grid-template-columns:140px 1fr;gap:16px;padding:16px 0;border-bottom:1px solid rgba(26,25,23,.2)"><dt class="mono" style="font-size:11px;color:#B4502C;padding-top:3px">' + s[0] + '</dt><dd style="margin:0;line-height:1.55">' + s[1] + '</dd></div>'; }) + '</dl></div></section>' : '';

    var build = p.build ? '<section class="wrap" style="padding-top:110px;padding-bottom:110px">' +
      '<h2 class="disp rv" style="margin:0 0 40px;font-size:clamp(48px,6vw,96px)">' + (p.status === 'done' ? 'From plot to keys' : 'Progress so far') + '<span class="ser" style="font-weight:400">, frame by frame.</span></h2>' +
      '<div class="swipe" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:18px">' +
      map(p.build, function (s) { return '<figure class="rv" style="margin:0"><div class="zoom built" style="border:1.5px solid #1A1917;height:320px;position:relative"><img src="' + s.src + '" alt="' + s.title + '" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></div><figcaption style="margin-top:14px"><span class="mono" style="color:#B4502C;font-size:11px">' + s.no + '</span><div style="font-weight:700;font-size:22px;margin-top:4px">' + s.title + '</div><div style="color:#6B665C;margin-top:4px;line-height:1.5">' + s.body + '</div></figcaption></figure>'; }) +
      '</div></section>' : '';

    var gallery = p.gallery ? '<section style="background:#1A1917;color:#FAF8F3"><div class="wrap" style="padding-top:100px;padding-bottom:100px">' +
      '<h2 class="disp" style="margin:0 0 36px;font-size:clamp(44px,5vw,80px)">' + (p.status === 'done' ? 'As built<span class="ser" style="font-weight:400;color:#F5C42C">, as lived in.</span>' : 'On site<span class="ser" style="font-weight:400;color:#F5C42C">, as it rises.</span>') + '</h2>' +
      '<div class="swipe" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr));gap:14px">' +
      map(p.gallery, function (g) { return '<figure class="rv" style="margin:0;background:#FAF8F3;padding:10px 10px 14px;color:#1A1917"><div class="zoom" style="position:relative;aspect-ratio:4/3"><img src="' + g.src + '" alt="' + g.cap + '" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></div><figcaption class="mono" style="margin-top:10px;font-size:10px">' + g.cap + '</figcaption></figure>'; }) +
      '</div></div></section>' : '';

    var nearby = '<section style="background:#EFEBE3"><div class="wrap" style="padding-top:100px;padding-bottom:100px">' +
      '<h2 class="disp" style="margin:0 0 30px;font-size:clamp(44px,5vw,64px)">Around ' + p.place + '</h2>' +
      '<div style="display:flex;flex-wrap:wrap;gap:48px"><div style="flex:1 1 420px;min-width:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:28px;align-content:start">' +
      map(p.nearby, function (g) { return '<div><div class="mono" style="color:#B4502C;border-bottom:2px solid #1A1917;padding-bottom:8px">' + g.h + '</div><ul style="list-style:none;margin:0;padding:0">' + map(g.items, function (i) { return '<li style="padding:10px 0;border-bottom:1px solid rgba(26,25,23,.18)">' + i + '</li>'; }) + '</ul></div>'; }) +
      '</div><div style="flex:1 1 460px;min-height:380px;border:1.5px solid #1A1917;position:relative;background:#F1EDE4"><iframe title="Map of ' + p.loc + '" src="' + mapSrc(p.map || (p.loc + ', Goa')) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div></div>' +
      '</div></section>';

    var closing = '<section class="lat" style="color:#FAF8F3"><div class="wrap" style="padding-top:90px;padding-bottom:90px;display:flex;flex-wrap:wrap;gap:28px;justify-content:space-between;align-items:flex-end">' +
      '<div><h2 class="disp" style="margin:0;font-size:clamp(40px,5vw,80px);max-width:1000px">' + p.closing + '</h2></div>' +
      '<a class="btn btn-y" href="' + ctaHref + '">' + cta + '</a></div></section>';

    var all = (window.AB_PHOTOS || {})[p.id] || [];
    var dir = 'assets/img/' + p.id + '/all/';
    var archive = all.length ? '<section id="all-photos" class="wrap" style="padding-top:100px;padding-bottom:100px">' +
      '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:16px;margin:0 0 30px"><h2 class="disp" style="margin:0;font-size:clamp(44px,5vw,80px)">Every photo<span class="ser" style="font-weight:400">, unedited.</span></h2>' +
      '<span class="mono" style="color:#6B665C">' + all.length + ' photos · from the site archive · tap to enlarge</span></div>' +
      '<div class="arch" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px">' +
      map(all, function (ph, i) {
        return '<a href="' + dir + ph[0] + '.jpg" data-lb="' + i + '" style="position:relative;display:block;aspect-ratio:1;border:1px solid rgba(26,25,23,.3);overflow:hidden;background:#EFEBE3">' +
          '<img src="' + dir + 't/' + ph[0] + '.jpg" alt="' + p.name + (ph[1] ? ' — artist’s impression' : ' — photo ' + (i + 1)) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block">' +
          (ph[1] ? '<span class="mono" style="position:absolute;left:6px;bottom:6px;background:#1A1917;color:#FAF8F3;padding:3px 6px;font-size:9px">Impression</span>' : '') + '</a>';
      }) + '</div><a href="' + dir + all[0][0] + '.jpg" data-lb="0" class="btn btn-n arch-more">See all ' + all.length + ' photos →</a></section>' : '';

    html($('#project'),
      '<div class="wrap" style="padding-top:22px;display:flex;flex-wrap:wrap;gap:8px;align-items:center">' +
        '<a href="projects.html" class="mono" style="margin-right:14px;text-decoration:none">← All projects</a>' +
        map(PROJECTS, function (d) {
          var on = d.id === p.id;
          return '<a href="' + href(d) + '"' + (on ? ' aria-current="page"' : '') + ' style="display:inline-flex;align-items:center;min-height:40px;padding:0 12px;border:1.5px solid #1A1917;text-decoration:none;font:700 13px \'Instrument Sans\',sans-serif;background:' + (on ? '#1A1917' : 'transparent') + ';color:' + (on ? '#F5C42C' : '#1A1917') + '">' + d.no + '</a>';
        }) +
      '</div>' +
      '<section class="wrap" style="padding-top:36px;padding-bottom:90px">' +
                '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:24px;margin:14px 0 28px">' +
          '<h1 class="disp" style="margin:0;font-size:clamp(56px,8vw,136px)">' + p.name + '</h1><div class="ser" style="font-size:30px">' + p.loc + ', Goa</div></div>' +
        hero + facts +
      '</section>' +
      '<section class="wrap" style="padding-bottom:110px;display:flex;flex-wrap:wrap;gap:56px">' +
        '<div style="flex:1 1 420px;min-width:0">' +
          '<p class="rv" style="margin:18px 0 0;font-size:clamp(26px,2.4vw,36px);line-height:1.22;font-weight:600;letter-spacing:-.02em">' + p.about[0] + '</p>' +
          '<p class="rv" style="margin:22px 0 0;font-size:19px;line-height:1.6;color:#4A463F">' + p.about[1] + '</p></div>' +
        '<div style="flex:1 1 520px;min-width:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px">' + side + '</div>' +
      '</section>' +
      units + specs + build + gallery + archive + nearby + closing);
    if (all.length) lightbox(all, dir, p.name);

    var photo = $('#cmp-photo'), line = $('#cmp-line'), rng = $('#cmp-range');
    if (photo) {
      var setCut = function (v) { photo.style.clipPath = 'inset(0 0 0 ' + v + '%)'; line.style.left = v + '%'; };
      rng.addEventListener('input', function () { setCut(+rng.value); });
      setCut(45);
    }
  }

  /* Full-screen viewer for the photo archive: click, arrows, swipe, Esc */
  function lightbox(all, dir, name) {
    var box = document.createElement('div');
    box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', name + ' photos');
    box.style.cssText = 'position:fixed;inset:0;z-index:200;background:rgba(26,25,23,.95);display:none;align-items:center;justify-content:center';
    box.innerHTML = '<img id="lb-img" alt="" style="max-width:92vw;max-height:84vh;object-fit:contain;box-shadow:0 20px 60px rgba(0,0,0,.5)">' +
      '<div class="mono" id="lb-cap" style="position:absolute;left:0;right:0;bottom:18px;text-align:center;color:#FAF8F3;font-size:11px"></div>' +
      '<button type="button" id="lb-x" aria-label="Close" style="position:absolute;top:16px;right:16px" class="btn btn-y">Close ✕</button>' +
      '<button type="button" id="lb-p" aria-label="Previous photo" class="btn btn-y" style="position:absolute;left:16px;top:50%;transform:translateY(-50%)">←</button>' +
      '<button type="button" id="lb-n" aria-label="Next photo" class="btn btn-y" style="position:absolute;right:16px;top:50%;transform:translateY(-50%)">→</button>';
    document.body.appendChild(box);
    var cur = 0, last = null, img = $('#lb-img'), cap = $('#lb-cap');
    function show(i) { cur = (i + all.length) % all.length; img.src = dir + all[cur][0] + '.jpg'; img.alt = name + ' — photo ' + (cur + 1); cap.textContent = name + ' · ' + (cur + 1) + ' / ' + all.length + (all[cur][1] ? ' · artist’s impression' : ''); }
    function open(i) { last = document.activeElement; box.style.display = 'flex'; document.body.style.overflow = 'hidden'; show(i); $('#lb-x').focus(); }
    function close() { box.style.display = 'none'; document.body.style.overflow = ''; if (last) last.focus(); }
    document.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('[data-lb]'); if (a) { e.preventDefault(); open(+a.getAttribute('data-lb')); } });
    $('#lb-x').addEventListener('click', close);
    $('#lb-p').addEventListener('click', function () { show(cur - 1); });
    $('#lb-n').addEventListener('click', function () { show(cur + 1); });
    box.addEventListener('click', function (e) { if (e.target === box) close(); });
    document.addEventListener('keydown', function (e) { if (box.style.display === 'none') return; if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') show(cur - 1); else if (e.key === 'ArrowRight') show(cur + 1); });
    var x0 = null; box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  /* -------------------------------------------------------------- SERVICES */
  function initServices() {
    var SVC = [
      { id: 'development', no: '01', title: 'Real estate development', who: 'home buyers & investors', img: L + 'exterior.jpg', alt: 'Leena Apartments, Chicalim — developed by André Builders',
        head: 'We identify land, evaluate its potential and develop residential projects — premium and semi-luxury apartments planned around location, layout and everyday living.',
        items: ['Identification and evaluation of land parcels', 'Development feasibility and project planning', 'Residential apartment development', 'Design and architectural coordination', 'Statutory approval and documentation coordination', 'Construction and project execution', 'Marketing, sale, customer coordination and handover'],
        note: 'We communicate facts — location, configuration, specifications, approvals and construction progress — not promises about returns or appreciation.',
        cta: 'See our projects', href: 'projects.html' },
      { id: 'custom-homes', no: '02', title: 'Custom bungalows', who: 'families with a plot', img: IMG + 'shursti/street.jpg', alt: 'Shursti Villa, a bungalow built by André Builders for a client',
        head: 'Your land. Your vision. Our commitment to building it. We coordinate the many people and decisions a home needs, so you can focus on what you want built.',
        items: ['Custom bungalow construction on client-owned plots', 'Luxury and semi-luxury homes', 'Design, architectural, planning and construction coordination', 'Civil and structural construction', 'Plumbing and electrical coordination', 'Interior and finishing coordination, as agreed in scope', 'Site supervision, progress communication and handover'],
        note: 'Scope, responsibilities, specifications, timelines and payment milestones are defined for each project, in writing.',
        cta: 'Build on my plot', href: 'contact.html?as=plot' },
      { id: 'nri', no: '03', title: 'Building from abroad', who: 'NRIs & overseas Goans', img: L + 'build-04-laterite.jpg', alt: 'Laterite walls rising at Leena Apartments',
        head: 'Returning to Goa, a retirement home, a home for your parents or an asset for your family — with a dependable local team that communicates while you’re overseas.',
        items: ['Apartments in our developments', 'Custom homes on land you own or have inherited', 'Clear quotations and documented project scope', 'Agreed payment milestones', 'Regular progress communication', 'A relationship that continues after handover'],
        note: 'Many of our customers can’t visit the site every day. That’s the case we plan around.',
        cta: 'Plan from abroad', href: 'contact.html?as=nri' }
    ];
    var hashIdx = SVC.map(function (s) { return '#' + s.id; }).indexOf(location.hash);
    var open = hashIdx > -1 ? hashIdx : 0;

    function drawSvc() {
      html($('#svc'), map(SVC, function (s, i) {
        var on = i === open;
        return '<div id="' + s.id + '" style="border-bottom:2px solid #1A1917;scroll-margin-top:20px">' +
          '<button type="button" class="row" data-i="' + i + '" aria-expanded="' + on + '" style="width:100%;border:0;cursor:pointer;text-align:left;font-family:inherit;color:#1A1917;background:' + (on ? '#F5C42C' : 'transparent') + ';padding:0">' +
            '<span class="wrap" style="display:flex;align-items:center;gap:28px;padding-top:26px;padding-bottom:26px"><span class="mono no" style="width:64px">' + s.no + '</span>' +
            '<span class="disp" style="flex:1;font-size:clamp(40px,5.4vw,88px)">' + s.title + '</span>' +
            '<span class="ser who" style="font-size:24px;display:block;max-width:260px">for ' + s.who + '</span>' +
            '<span aria-hidden="true" class="disp" style="font-size:48px;width:40px;text-align:center">' + (on ? '−' : '+') + '</span></span></button>' +
          (on ? '<div class="wrap" style="display:flex;flex-wrap:wrap;gap:48px;padding-top:10px;padding-bottom:56px">' +
            '<div style="flex:1 1 460px;min-width:0;height:480px;max-height:90vw;border:1.5px solid #1A1917;position:relative;overflow:hidden"><img src="' + s.img + '" alt="' + s.alt + '" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></div>' +
            '<div style="flex:1 1 420px;min-width:0"><p style="margin:0;font-size:clamp(24px,2.2vw,32px);line-height:1.22;font-weight:600;letter-spacing:-.02em">' + s.head + '</p>' +
            '<ul style="list-style:none;margin:28px 0 0;padding:0;border-top:1px solid rgba(26,25,23,.25)">' + map(s.items, function (it) { return '<li style="display:flex;gap:14px;padding:12px 0;border-bottom:1px solid rgba(26,25,23,.25);font-size:17px"><span class="mono" style="color:#B4502C">✓</span><span>' + it + '</span></li>'; }) + '</ul>' +
            '<p class="ser" style="margin:20px 0 0;font-size:21px;line-height:1.35">' + s.note + '</p>' +
            '<a class="btn btn-n" href="' + s.href + '" style="margin-top:24px">' + s.cta + ' →</a></div></div>' : '') +
        '</div>';
      }));
    }
    $('#svc').addEventListener('click', function (e) { var b = e.target.closest('button.row'); if (b) { var i = +b.dataset.i; open = open === i ? -1 : i; drawSvc(); } });

    drawSvc();
    if (hashIdx > -1) document.getElementById(SVC[hashIdx].id).scrollIntoView();
  }

  /* ------------------------------------------------------------------ BLOG */
  function initBlog() {
    var cats = ['All', 'Land guide', 'Builder’s tips', 'Custom homes', 'Our process'];
    var cur = 'All';
    function draw() {
      html($('#cats'), map(cats, function (c) {
        var on = c === cur;
        return '<button type="button" data-c="' + c + '" aria-pressed="' + on + '" style="min-height:52px;padding:0 20px;border:0;border-right:1.5px solid #1A1917;cursor:pointer;font:700 15px \'Instrument Sans\',sans-serif;background:' + (on ? '#1A1917' : 'transparent') + ';color:' + (on ? '#F5C42C' : '#1A1917') + '">' + c + '</button>';
      }));
      var list = cur === 'All' ? POSTS : POSTS.filter(function (p) { return p.cat === cur; });
      html($('#posts'), map(list, function (p) {
        return '<a class="lift" href="' + C.instagram + '" style="display:block;text-decoration:none;color:#1A1917;border:1.5px solid #1A1917;background:#FAF8F3"><img src="' + p.img + '" alt="' + p.title + '" loading="lazy" style="width:100%;aspect-ratio:' + p.ratio + ';object-fit:cover;display:block;border-bottom:1.5px solid #1A1917"><div style="padding:18px 20px 22px"><div class="mono" style="font-size:10px;display:flex;justify-content:space-between"><span style="color:#B4502C">' + p.cat + '</span><span>' + p.read + '</span></div><div style="margin-top:10px;font-weight:700;font-size:22px;line-height:1.2;letter-spacing:-.01em">' + p.title + '</div></div></a>';
      }));
    }
    $('#cats').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { cur = b.dataset.c; draw(); } });
    draw();
  }

  /* --------------------------------------------------------------- CONTACT */
  function initContact() {
    var TYPES = [
      { key: 'nri', label: 'an NRI / overseas Goan', topic: 'a home in Goa while I live abroad', ask: 'I’m based in', ph: 'city, country' },
      { key: 'investor', label: 'an investor', topic: 'investing in an André Builders project', ask: 'I’m interested in', ph: 'project / location' },
      { key: 'buyer', label: 'looking for a home', topic: 'buying an apartment', ask: 'I’m looking for a', ph: 'studio / 1 / 2 / 3 BHK near…' },
      { key: 'plot', label: 'a plot owner', topic: 'building a bungalow on my land', ask: 'My plot is in', ph: 'village / taluka, approx. size' },
      { key: 'retire', label: 'planning to retire in Goa', topic: 'a comfortable home for retirement', ask: 'I’d like to move by', ph: 'when?' }
    ];
    var q = new URLSearchParams(location.search);
    var t = Math.max(0, TYPES.map(function (x) { return x.key; }).indexOf(q.get('as')));
    var proj = byId(q.get('project'));
    function draw() {
      html($('#types'), map(TYPES, function (x, k) {
        var on = k === t;
        return '<button type="button" data-k="' + k + '" aria-pressed="' + on + '" style="min-height:46px;padding:0 16px;border:2px solid #1A1917;border-radius:999px;cursor:pointer;font:700 17px \'Instrument Sans\',sans-serif;background:' + (on ? '#1A1917' : 'transparent') + ';color:' + (on ? '#F5C42C' : '#1A1917') + '">' + x.label + '</button>';
      }));
      var c = TYPES[t];
      $('#c-topic').textContent = proj ? proj.name : c.topic;
      $('#c-ask').textContent = c.ask;
      $('#c-ask-sr').textContent = c.ask;
      $('#c-detail').placeholder = c.ph;
    }
    $('#types').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { t = +b.dataset.k; proj = null; draw(); } });
    draw();

    html($('#office'), C.address.join(', '));
    var ph = $('#office-phone'); ph.textContent = C.phone; ph.href = 'tel:' + C.tel;
    $('#office-map').src = mapSrc(C.mapQuery);

    var form = $('#enquiry'), sent = $('#sent');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#c-name').value.trim(), phone = $('#c-phone').value.trim(), email = $('#c-email').value.trim();
      if (!name) { $('#c-name').focus(); return; }
      if (!phone && !email) { $('#c-phone').focus(); return; }
      var payload = { type: TYPES[t].label, topic: $('#c-topic').textContent, name: name, phone: phone, email: email, detail: $('#c-detail').value.trim() };
      /* TODO: send `payload` to a form backend (e.g. Formspree, Netlify Forms or a WhatsApp Business API). */
      window.dispatchEvent(new CustomEvent('ab:enquiry', { detail: payload }));
      form.hidden = true; sent.hidden = false; sent.focus();
    });
    $('#send-another').addEventListener('click', function () { form.reset(); form.hidden = false; sent.hidden = true; draw(); });
  }

  /* ------------------------------------------------- SCROLL MOTION FALLBACK */
  function motionFallback() {
    var supports = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (supports || reduce) return;
    document.documentElement.classList.add('js-fx');

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -12% 0px' });
    var watch = function () { $$('.rv:not(.in), .hl.mk:not(.in), .grow:not(.in), .built:not(.in)').forEach(function (el) { io.observe(el); }); };
    watch();
    new MutationObserver(watch).observe(document.body, { childList: true, subtree: true });

    var tape = $('.tape i'), planet = $('.planet'), para = $('.para'), hs = $('.hs'), track = $('.hs .track');
    var ticking = false;
    function onScroll() {
      ticking = false;
      var y = window.scrollY, max = document.documentElement.scrollHeight - innerHeight;
      if (tape) tape.style.transform = 'scaleY(' + Math.max(.02, max > 0 ? y / max : 0) + ')';
      if (planet) planet.style.transform = 'rotate(' + (-6 * Math.min(1, y / 1000)) + 'deg)';
      if (para) para.style.transform = 'translateY(' + (-120 * Math.min(1, y / 900)) + 'px)';
      if (hs && track && innerWidth > 760) {
        var r = hs.getBoundingClientRect(), pin = hs.firstElementChild.offsetHeight;
        var p = Math.min(1, Math.max(0, -r.top / (r.height - pin)));
        var dist = track.scrollWidth - hs.clientWidth;
        track.style.transform = 'translateX(' + (-p * Math.max(0, dist)) + 'px)';
      }
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  /* ------------------------------------------------------------------ BOOT */
  document.addEventListener('DOMContentLoaded', function () {
    mountShell();
    var page = document.body.getAttribute('data-page');
    ({ home: initHome, about: initAbout, projects: initProjects, project: initProject, services: initServices, blog: initBlog, contact: initContact }[page] || function () {})();
    bindRegisterForms(document);
    motionFallback();
  });
})();
