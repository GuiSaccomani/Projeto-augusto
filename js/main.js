/* MC Autopeças Cursino */
(function () {
  'use strict';

  /* ====== CONFIGURAÇÃO: troque aqui se o número ou o e-mail mudar ====== */
  var WHATSAPP = '5511966256733';
  var EMAIL = 'mcautopecas@hotmail.com';
  var BRANDS = [
    'Audi', 'BMW', 'BYD', 'Chevrolet', 'Chrysler', 'Citroën', 'Dodge / RAM', 'Fiat',
    'Ford', 'GWM', 'Honda', 'Hyundai', 'Infiniti', 'Jaguar', 'Jeep', 'KIA',
    'Land Rover', 'Lexus', 'Mercedes-Benz', 'Mini', 'Mitsubishi', 'Nissan', 'Peugeot',
    'Porsche', 'Renault', 'Smart', 'Subaru', 'Toyota', 'Volkswagen', 'Volvo'
  ];

  /* ====== PEÇAS NO SITE ======
     Para adicionar uma peça: copie uma linha, troque os dados e coloque a foto em img/.
     destaque: true = aparece em "Destaques" (a primeira com destaque vira o card grande).
     estado: 'Novo' ou 'Seminovo' (opcional; aparece na ficha da peça grande).
     A marca precisa ser escrita igual à lista BRANDS acima. */
  var PECAS = [
    { marca: 'Jeep', peca: 'Alma (viga)', nome: 'Alma (viga) dianteira Jeep Renegade', anos: '2015–2021', foto: 'img/alma-jeep-renegade.jpg', w: 1176, h: 271 },
    { marca: 'Volkswagen', peca: 'Para-choque', nome: 'Para-choque traseiro Volkswagen T‑Cross', anos: '2024–2026', foto: 'img/parachoque-tras-vw-tcross.jpg', w: 1178, h: 443 },
    { marca: 'Chevrolet', peca: 'Para-choque', nome: 'Para-choque traseiro Chevrolet Onix', anos: '2017–2020', foto: 'img/parachoque-tras-onix.jpg', w: 1176, h: 423 },
    { marca: 'Volkswagen', peca: 'Painel frontal', nome: 'Painel frontal Volkswagen T‑Cross', anos: '2019–2024', foto: 'img/painel-frontal-vw-tcross.jpg', w: 549, h: 356 },
    { marca: 'Peugeot', peca: 'Painel frontal', nome: 'Painel frontal Peugeot 206 / 207 com ar', anos: '1999–2006', foto: 'img/painel-frontal-peugeot-206.jpg', w: 657, h: 365 },
    { marca: 'BYD', peca: 'Alma (viga)', nome: 'Alma (viga) dianteira BYD Seal', anos: '2023–2026', foto: 'img/alma-byd-seal.jpg', w: 1176, h: 209 },
    { marca: 'Jeep', peca: 'Lanterna', nome: 'Lanterna direita Jeep Renegade LED', anos: '2023–2026', foto: 'img/lanterna-jeep-renegade.jpg', w: 1175, h: 1028 },
    { marca: 'BMW', peca: 'Lanterna', nome: 'Lanterna direita de canto BMW X1', anos: '2015–2019', foto: 'img/lanterna-bmw-x1.jpg', w: 1176, h: 763 },
    { marca: 'Volkswagen', peca: 'Paralama', nome: 'Paralama esquerdo Volkswagen Tera', anos: '2025–2027', foto: 'img/paralama-vw-tera.jpg', w: 887, h: 1178 },
    { marca: 'Renault', peca: 'Paralama', nome: 'Paralama direito Renault Captur', anos: '2017–2021', foto: 'img/paralama-renault-captur.jpg', w: 651, h: 696 },
    { marca: 'Dodge / RAM', peca: 'Porta', nome: 'Porta dianteira direita RAM Rampage', anos: '2023–2026', foto: 'img/porta-ram-rampage.jpg', w: 1174, h: 1177 },
    { marca: 'Fiat', peca: 'Porta', nome: 'Porta dianteira esquerda Fiat Fastback', anos: '2023–2025', foto: 'img/porta-fiat-fastback.jpg', w: 1178, h: 995 },
    { marca: 'Mercedes-Benz', peca: 'Para-choque', nome: 'Para-choque dianteiro Mercedes C200', anos: '2021–2024', foto: 'img/parachoque-mercedes-c200.jpg', w: 1178, h: 447 },
    { marca: 'Mercedes-Benz', peca: 'Farol', nome: 'Farol direito Mercedes GLC 63 AMG', anos: '', foto: 'img/farol-mercedes-glc63.jpg', w: 1290, h: 969, destaque: true },
    { marca: 'BYD', peca: 'Para-choque', nome: 'Para-choque dianteiro BYD Song Plus', anos: '2023–2024', foto: 'img/parachoque-byd-song.jpg', w: 1280, h: 496, destaque: true },
    { marca: 'Toyota', peca: 'Farol', nome: 'Farol esquerdo Toyota Corolla Cross LED', anos: '2021–2024', foto: 'img/farol-corolla-cross.jpg', w: 1280, h: 603, destaque: true },
    { marca: 'Volvo', peca: 'Capô', nome: 'Capô Volvo XC90', anos: '2020–2023', foto: 'img/capo-volvo-xc90.jpg', w: 1290, h: 1061, destaque: true },
    { marca: 'Porsche', peca: 'Capô', nome: 'Capô Porsche Macan', anos: '2017–2020', foto: 'img/capo-porsche-macan.jpg', w: 1290, h: 1107, destaque: true },
    { marca: 'Jeep', peca: 'Farol', nome: 'Farol direito Jeep Compass LED xenon completo', anos: '2019–2020', foto: 'img/farol-jeep-compass.jpg', w: 1280, h: 726 },
    { marca: 'Audi', peca: 'Farol', nome: 'Farol Audi A3 lado direito', anos: '2021–2023', foto: 'img/farol-audi-a3.jpg', w: 1171, h: 870 },
    { marca: 'Lexus', peca: 'Para-choque', nome: 'Para-choque dianteiro Lexus NX250h / NX350h', anos: '2023–2024', foto: 'img/parachoque-lexus-nx.jpg', w: 1280, h: 543 }
  ];
  /* ===================================================================== */

  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function waLink(msg) {
    return 'https://wa.me/' + WHATSAPP + (msg ? '?text=' + encodeURIComponent(msg) : '');
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function norm(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim(); }
  function slug(s) { return norm(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

  /* ---------- links de WhatsApp e e-mail ---------- */
  function wireWa(scope) {
    (scope || document).querySelectorAll('[data-wa]').forEach(function (a) {
      a.href = waLink(a.getAttribute('data-wa'));
    });
  }
  wireWa();
  document.querySelectorAll('[data-email]').forEach(function (a) {
    a.href = 'mailto:' + EMAIL;
    a.textContent = EMAIL;
  });
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- tema: farol aceso = modo escuro ---------- */
  var toggle = document.querySelector('.theme-toggle');
  function syncToggle() {
    var dark = root.getAttribute('data-theme') === 'dark';
    toggle.setAttribute('aria-pressed', String(dark));
    // farol alto aceso = modo escuro; o rótulo diz o que o clique faz
    var txt = dark ? 'Mudar para o modo claro' : 'Mudar para o modo escuro';
    toggle.setAttribute('aria-label', txt);
    toggle.title = txt;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? '#000000' : '#e9eaec';
  }
  syncToggle();
  toggle.addEventListener('animationend', function () { toggle.classList.remove('turning'); });
  toggle.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    if (!reduce) { toggle.classList.remove('turning'); void toggle.offsetWidth; toggle.classList.add('turning'); }
    function apply() {
      root.setAttribute('data-theme', next);
      localStorage.setItem('mc-theme', next);
      syncToggle();
    }
    if (!reduce && next === 'dark') {
      var r = toggle.getBoundingClientRect();
      var f = document.createElement('div');
      f.className = 'theme-flash';
      f.style.setProperty('--fx', (r.left + r.width / 2) + 'px');
      f.style.setProperty('--fy', (r.top + r.height / 2) + 'px');
      document.body.appendChild(f);
      setTimeout(function () { f.remove(); }, 800);
    }
    if (!reduce && document.startViewTransition) document.startViewTransition(apply);
    else apply();
  });

  /* ---------- logo volta para o início ---------- */
  document.querySelectorAll('.brand').forEach(function (logo) {
    logo.addEventListener('click', function (e) {
      if (logo.getAttribute('href').charAt(0) !== '#') return;
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
      closeMenu();
    });
  });

  /* ---------- menu mobile ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('menu');
  function closeMenu() {
    nav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menu');
  }
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });

  /* ---------- header, botão flutuante e estrada do "Como comprar" ---------- */
  var topbar = document.querySelector('.topbar');
  var waFloat = document.querySelector('.wa-float');
  var buybar = document.querySelector('.buybar');
  var route = document.querySelector('.route');
  var steps = route ? Array.prototype.slice.call(route.querySelectorAll('.step')) : [];
  var ticking = false;

  function updateRoute() {
    if (!route) return;
    var vh = window.innerHeight, r = route.getBoundingClientRect();
    var start = vh * .85, end = vh * .45 - r.height;      // começa quando a estrada aparece, termina quando passa do meio
    var p = reduce ? 1 : Math.max(0, Math.min(1, (start - r.top) / (start - end)));
    route.style.setProperty('--p', p.toFixed(4));
    steps.forEach(function (s, i) {
      var at = steps.length > 1 ? i / (steps.length - 1) : 0;
      s.classList.toggle('is-on', p >= at - .02);
    });
  }

  function onScroll() {
    var s = window.scrollY;
    topbar.classList.toggle('is-scrolled', s > 20);
    waFloat.classList.toggle('is-shown', s > window.innerHeight * .6);
    if (buybar) buybar.classList.toggle('is-shown', s > window.innerHeight * .5);
    updateRoute();
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- seção atual no menu ---------- */
  var navLinks = Array.prototype.slice.call(nav.querySelectorAll('a'));
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      navLinks.forEach(function (l) {
        l.classList.toggle('is-current', l.getAttribute('href') === '#' + en.target.id);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  if (!document.body.classList.contains('page-catalog')) document.querySelectorAll('main section[id]').forEach(function (s) { spy.observe(s); });

  /* ---------- HERO: reflexo no título cromado ao passar o mouse ---------- */
  var heroTitle = document.querySelector('.hero-title');
  if (heroTitle && !reduce) {
    var lastShine = performance.now();
    heroTitle.addEventListener('mouseenter', function () {
      var now = performance.now();
      if (now - lastShine < 6000) return;
      lastShine = now;
      heroTitle.classList.remove('shine'); void heroTitle.offsetWidth; heroTitle.classList.add('shine');
    });
  }

  /* ---------- geometria de mostradores ---------- */
  var NS = 'http://www.w3.org/2000/svg';
  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function polar(cx, cy, r, deg) {
    var a = deg * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  }
  function arc(cx, cy, r, a0, a1) {
    var p0 = polar(cx, cy, r, a0), p1 = polar(cx, cy, r, a1);
    var large = (a1 - a0) > 180 ? 1 : 0;
    return 'M' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) +
      ' A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2);
  }

  /* ---------- VELOCÍMETRO do hero ---------- */
  var speedo = document.querySelector('.speedo-svg');
  if (speedo) {
    var MAX = 260, A0 = 150, SPAN = 240, C = 200;
    var toDeg = function (v) { return A0 + (v / MAX) * SPAN; };
    var ticks = speedo.querySelector('.speedo-ticks');
    var marks = [];
    for (var v = 0; v <= MAX; v += 5) {
      var major = v % 20 === 0, mid = v % 10 === 0;
      var hot = v >= 220;
      var d = toDeg(v);
      var o = polar(C, C, 172, d), i = polar(C, C, major ? 150 : mid ? 160 : 165, d);
      var ln = el('line', { x1: o[0], y1: o[1], x2: i[0], y2: i[1], 'class': (major ? 'major' : mid ? 'mid' : 'minor') + (hot ? ' hot' : '') }, ticks);
      marks.push({ v: v, n: ln });
      if (major) {
        var t = polar(C, C, 128, d);
        var tx = el('text', { x: t[0].toFixed(1), y: (t[1] + 6).toFixed(1), 'text-anchor': 'middle', 'class': hot ? 'hot' : '' }, ticks);
        tx.textContent = v;
        marks.push({ v: v, n: tx });
      }
    }
    speedo.querySelector('.speedo-red').setAttribute('d', arc(C, C, 176, toDeg(220), toDeg(MAX)));
    var needle = speedo.querySelector('.speedo-needle');
    var num = speedo.querySelector('.speedo-num');

    var shown = -1;
    var setNeedle = function (val) {
      val = Math.max(0, Math.min(MAX, val));
      needle.setAttribute('transform', 'rotate(' + toDeg(val).toFixed(2) + ' 200 200)');
      var r = Math.round(val);
      if (r !== shown) {
        shown = r;
        num.textContent = r;
        for (var m = 0; m < marks.length; m++) marks[m].n.classList.toggle('lit', marks[m].v <= val && val > 0.5);
      }
    };
    setNeedle(0);

    var ignite = function () {
      if (reduce || ignite.running) return;
      ignite.running = true;
      var t0 = null;
      var up = 1100, hold = 200, down = 1300;
      var step = function (t) {
        if (!t0) t0 = t;
        var e = t - t0, val;
        if (e < up) { var p = e / up; val = MAX * (1 - Math.pow(1 - p, 3)); }
        else if (e < up + hold) { val = MAX; }
        else if (e < up + hold + down) { var q = (e - up - hold) / down; val = MAX * (1 - (q < .5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2)); }
        else { spd = 0; setNeedle(0); ignite.running = false; startCruise(); return; }
        setNeedle(val);
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    var odoEl = speedo.querySelector('.speedo-odo');
    var gearEl = speedo.querySelector('.speedo-gear');
    var spd = 0, target = 0, holdUntil = 0, odo = 3000, last = 0, cruising = false, onScreen = true;
    var cruise = function (t) {
      if (ignite.running) { cruising = false; return; }
      if (!onScreen || document.hidden) { last = 0; requestAnimationFrame(cruise); return; }
      var dt = last ? Math.min((t - last) / 1000, 0.05) : 0;
      last = t;
      if (t > holdUntil) {
        var r = Math.random();
        target = r < 0.12 ? 0 : r < 0.3 ? 30 + Math.random() * 30 : 70 + Math.random() * 80;
        holdUntil = t + (target === 0 ? 1800 : 3000 + Math.random() * 3500);
      }
      var diff = target - spd;
      spd += diff * (1 - Math.exp(-dt * (diff > 0 ? 0.55 : 0.9)));
      if (spd < 0.4 && target === 0) spd = 0;
      var wobble = spd > 5 ? Math.sin(t / 230) * 0.7 + Math.sin(t / 97) * 0.35 : 0;
      setNeedle(spd + wobble);
      odo += spd * dt * 0.04;
      odoEl.textContent = String(Math.floor(odo)).padStart(6, '0');
      if (gearEl) gearEl.textContent = spd < 1 ? 'N' : 'D';
      requestAnimationFrame(cruise);
    };
    var startCruise = function () {
      if (reduce || cruising) return;
      cruising = true; last = 0; holdUntil = 0;
      requestAnimationFrame(cruise);
    };
    new IntersectionObserver(function (en) { onScreen = en[0].isIntersecting; }).observe(speedo);

    setTimeout(ignite, 350);
    document.querySelector('.speedo').addEventListener('click', function () { if (!ignite.running) ignite(); });
  }

  /* ---------- INSTRUMENTOS: cada segmento = 1 unidade ---------- */
  var gauges = Array.prototype.slice.call(document.querySelectorAll('.gauge'));
  gauges.forEach(function (g) {
    var svg = g.querySelector('.gauge-svg');
    var n = +g.getAttribute('data-count');
    var C3 = 100, G0 = 150, GSPAN = 240;
    el('path', { d: arc(C3, C3, 96, G0, G0 + GSPAN), 'class': 'gauge-rim' }, svg);
    el('path', { d: arc(C3, C3, 72, G0, G0 + GSPAN), 'class': 'gauge-inner' }, svg);
    var seg = GSPAN / n, gap = Math.min(2.2, seg * 0.22);
    var segs = [];
    for (var s = 0; s < n; s++) {
      var a0 = G0 + s * seg + gap / 2, a1 = G0 + (s + 1) * seg - gap / 2;
      segs.push(el('path', { d: arc(C3, C3, 85, a0, a1), 'class': 'gauge-seg' }, svg));
    }
    [[G0, '0'], [G0 + GSPAN, String(n)]].forEach(function (e) {
      var p = polar(C3, C3, 100, e[0]), q = polar(C3, C3, 91, e[0]);
      el('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], 'class': 'gauge-end' }, svg);
      var lp = polar(C3, C3, 70, e[0]);
      var lb = el('text', { x: lp[0].toFixed(1), y: (lp[1] + 14).toFixed(1), 'text-anchor': 'middle', 'class': 'gauge-scale' }, svg);
      lb.textContent = e[1];
    });
    g._segs = segs;
    g._num = g.querySelector('.gauge-num');
    if (!reduce) g._num.textContent = '0';
  });

  function runGauge(g) {
    var n = g._segs.length;
    if (reduce) { g._segs.forEach(function (p) { p.classList.add('on'); }); g._num.textContent = n; return; }
    var t0 = null, dur = 1600 + n * 20;
    function f(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1);
      var v = Math.round(n * (1 - Math.pow(1 - p, 3)));
      g._num.textContent = v;
      for (var i = 0; i < n; i++) g._segs[i].classList.toggle('on', i < v);
      if (p < 1) requestAnimationFrame(f);
    }
    requestAnimationFrame(f);
  }
  var gaugeIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      gauges.forEach(function (g, i) { setTimeout(function () { runGauge(g); }, i * 180); });
      gaugeIO.disconnect();
    });
  }, { threshold: .4 });
  var gaugesEl = document.querySelector('.gauges');
  if (gaugesEl) gaugeIO.observe(gaugesEl);

  /* =========================================================
     PEÇAS: destaques (início) e catálogo por marca (pecas.html)
     ========================================================= */
  var countBy = {};
  PECAS.forEach(function (p, i) { p.id = 'p' + i; countBy[p.marca] = (countBy[p.marca] || 0) + 1; });
  var withStock = BRANDS.filter(function (b) { return countBy[b]; });
  var PART_TYPES = ['Farol', 'Lanterna', 'Para-choque', 'Capô', 'Paralama', 'Porta'];
  function brandFromSlug(s) { return BRANDS.filter(function (b) { return slug(b) === s; })[0] || null; }

  var WA_ICON = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>';
  function wantMsg(p) {
    return 'Olá! Vi no site e quero saber o preço: ' + p.nome + (p.anos ? ' ' + p.anos : '') + ' (original). Ainda tem?';
  }
  function plateHTML(p, eager) {
    return '<figure class="plate">' +
      '<img src="' + esc(p.foto) + '" alt="' + esc(p.nome) + '"' + (eager ? '' : ' loading="lazy"') + ' decoding="async" width="' + p.w + '" height="' + p.h + '"></figure>';
  }

  function cardHTML(p) {
    return '<li class="card" style="view-transition-name:' + p.id + '">' + plateHTML(p) +
      '<div class="card-body">' +
      '<p class="tag">' + esc(p.marca) + ' <span>' + esc(p.anos || p.peca) + '</span></p>' +
      '<h3>' + esc(p.nome) + '</h3>' +
      '<a class="buy" href="' + waLink(wantMsg(p)) + '" target="_blank" rel="noopener">' + WA_ICON + 'Consultar preço</a>' +
      '</div></li>';
  }

  // peça principal da vitrine: foto grande e ficha ao lado
  function featureHTML(p) {
    // ficha com o que o comprador quer saber e ainda não está no nome da peça
    var lado = /direit[oa]/i.test(p.nome) ? 'Direito' : /esquerd[oa]/i.test(p.nome) ? 'Esquerdo' : '';
    var specs = [['Ano', p.anos], ['Lado', lado], ['Estado', p.estado], ['Procedência', 'Original'], ['Entrega', 'Retirada na loja ou envio']]
      .filter(function (r) { return r[1]; })
      .map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');
    // "ver mais da marca" só quando existe mais de uma peça dela no site
    var more = countBy[p.marca] > 1
      ? '<a class="btn btn-ghost" href="pecas.html#' + slug(p.marca) + '">Ver mais peças ' + esc(p.marca) + '</a>'
      : '';
    return '<li class="card card-feature" style="view-transition-name:' + p.id + '">' + plateHTML(p, true) +
      '<div class="feature-info">' +
      '<h3>' + esc(p.nome) + '</h3>' +
      '<dl class="specs">' + specs + '</dl>' +
      '<div class="feature-cta">' +
      '<a class="btn btn-red" href="' + waLink(wantMsg(p)) + '" target="_blank" rel="noopener">' + WA_ICON + 'Consultar preço</a>' +
      more +
      '</div></div></li>';
  }

  // mensagem pronta do WhatsApp: frase natural, sem campos em branco para preencher
  function askMsg(brand) {
    return 'Olá! Vim pelo site e procuro uma peça' + (brand ? ' para ' + brand : '') + '. Vou mandar o modelo, o ano e a peça que preciso.';
  }

  function askHTML(brand, alone) {
    var b = brand || '';
    var chips = PART_TYPES.map(function (t) {
      var msg = 'Olá! Vim pelo site e procuro ' + (t === 'Porta' || t === 'Lanterna' ? 'uma ' : 'um ') + t.toLowerCase() + (b ? ' para ' + b : '') + '. Vou mandar o modelo e o ano do carro.';
      return '<a class="part-chip" href="' + waLink(msg) + '" target="_blank" rel="noopener">' + t + '</a>';
    }).join('');
    var title = alone ? 'Peças ' + esc(b) + ' sob consulta' : b ? 'Precisa de outra peça ' + esc(b) + '?' : 'Procurando outra peça?';
    var text = alone
      ? 'Nem todo o estoque está no site. Escolha o tipo de peça e mande o modelo e o ano: a gente responde se tem.'
      : 'Escolha o tipo de peça e mande o modelo e o ano. A gente responde se tem em estoque.';
    return '<li class="card card-ask' + (alone ? ' card-ask-alone' : '') + '" style="view-transition-name:ask">' +
      '<div class="ask-text"><h3>' + title + '</h3><p>' + text + '</p></div>' +
      '<div class="ask-actions"><div class="part-chips">' + chips + '</div>' +
      '<a class="btn btn-red" href="' + waLink(askMsg(b)) + '" target="_blank" rel="noopener">' +
      WA_ICON + 'Perguntar no WhatsApp</a></div></li>';
  }

  /* --- início: destaques --- */
  var gridHome = document.getElementById('grid-destaques');
  if (gridHome) {
    var dest = PECAS.filter(function (p) { return p.destaque; });
    gridHome.innerHTML = (dest.length ? featureHTML(dest[0]) : '') +
      dest.slice(1).map(function (p) { return cardHTML(p); }).join('') + askHTML('', false);
    revealCards(gridHome);
    document.querySelectorAll('[data-all-count]').forEach(function (a) { a.textContent = 'Ver todas as ' + PECAS.length + ' peças'; });
    bindTilt(gridHome);
  }

  /* --- catálogo por marca: fila de marcas + vitrine --- */
  var chipsBox = document.getElementById('bp-chips');
  var grid = document.getElementById('grid');
  var current = null;

  if (chipsBox && grid) {
    var showTitle = document.getElementById('showroom-title');
    var showCount = document.getElementById('showroom-count');
    var showCta = document.getElementById('showroom-cta');
    var typeBar = document.getElementById('type-filter');
    var pop = document.getElementById('bp-pop');
    var search = document.getElementById('brand-search');
    var popList = document.getElementById('bp-list');
    var currentType = '*';
    var pecasTxt = function (n) { return n + (n > 1 ? ' peças' : ' peça'); };
    var SEARCH_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="16" y1="16" x2="21" y2="21"/></svg>';

    // só as marcas que têm peça no site; o resto se acha em "Outra marca"
    var chipBrands = ['*'].concat(withStock);
    chipsBox.innerHTML = chipBrands.map(function (b) {
      return '<button type="button" class="bp-chip" data-brand="' + esc(b) + '" aria-pressed="false">' + (b === '*' ? 'Todas' : esc(b)) + '</button>';
    }).join('') +
      '<button type="button" class="bp-chip bp-other-btn" id="bp-other-btn" aria-expanded="false" aria-controls="bp-pop">' + SEARCH_SVG + '<span>Outra marca</span></button>';
    var chips = Array.prototype.slice.call(chipsBox.querySelectorAll('.bp-chip[data-brand]'));
    var otherBtn = document.getElementById('bp-other-btn');
    // o campo de busca abre no lugar do próprio botão "Outra marca"
    var otherWrap = document.createElement('span');
    otherWrap.className = 'bp-other';
    otherBtn.parentNode.insertBefore(otherWrap, otherBtn);
    otherWrap.appendChild(otherBtn);
    otherWrap.appendChild(pop);

    var render = function (brand) {
      var all = brand === '*' ? PECAS : PECAS.filter(function (p) { return p.marca === brand; });
      var b = brand === '*' ? '' : brand;

      // filtro por tipo de peça (só aparece quando há mais de um tipo)
      var types = [];
      all.forEach(function (p) { if (types.indexOf(p.peca) === -1) types.push(p.peca); });
      if (types.indexOf(currentType) === -1) currentType = '*';
      typeBar.hidden = types.length < 2;
      typeBar.innerHTML = ['*'].concat(types).map(function (t) {
        var n = t === '*' ? all.length : all.filter(function (p) { return p.peca === t; }).length;
        return '<button type="button" class="type-chip" data-type="' + esc(t) + '" aria-pressed="' + (t === currentType) + '">' +
          (t === '*' ? 'Todos os tipos' : esc(t)) + ' <b>' + n + '</b></button>';
      }).join('');

      var list = currentType === '*' ? all : all.filter(function (p) { return p.peca === currentType; });
      showTitle.textContent = b || 'Todas as peças';
      showCount.textContent = brand === '*'
        ? pecasTxt(all.length) + ' no site. O estoque completo é bem maior.'
        : all.length
          ? pecasTxt(all.length) + ' no site, e mais sob consulta pelo WhatsApp.'
          : 'Ainda sem fotos desta marca no site, mas pode ter no estoque.';
      showCta.href = waLink(askMsg(b));
      showCta.lastChild.textContent = b ? 'Pedir peça ' + b : 'Pedir uma peça';

      grid.innerHTML = list.map(function (p) { return cardHTML(p); }).join('') + askHTML(b, all.length === 0);
      grid.setAttribute('data-n', list.length);
      grid.setAttribute('data-rest', list.length % 4);
      bindTilt(grid);
      if (!reduce) { showTitle.classList.remove('is-in'); void showTitle.offsetWidth; showTitle.classList.add('is-in'); }
    };

    typeBar.addEventListener('click', function (e) {
      var c = e.target.closest('.type-chip');
      if (!c || c.getAttribute('data-type') === currentType) return;
      currentType = c.getAttribute('data-type');
      var swap = function () { render(current); };
      if (!reduce && document.startViewTransition) document.startViewTransition(swap);
      else swap();
    });

    var selectBrand = function (brand) {
      if (brand === current) return;
      var first = current === null;
      current = brand;
      currentType = '*';
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-brand') === brand)); });
      // marca sem peça no site: o botão "Outra marca" vira o nome dela, marcado
      var isOther = chipBrands.indexOf(brand) === -1;
      otherBtn.setAttribute('aria-pressed', String(isOther));
      otherBtn.lastChild.textContent = isOther ? brand : 'Outra marca';
      var swap = function () { render(brand); };
      if (!first && !reduce && document.startViewTransition) document.startViewTransition(swap);
      else swap();
      if (history.replaceState) history.replaceState(null, '', brand === '*' ? location.pathname : '#' + slug(brand));
    };

    chipsBox.addEventListener('click', function (e) {
      var c = e.target.closest('.bp-chip[data-brand]');
      if (c) { closePop(); selectBrand(c.getAttribute('data-brand')); }
    });

    // "Outra marca": campo com sugestões de todas as marcas
    var matches = [];
    var paintList = function () {
      var q = norm(search.value);
      popList.hidden = !q;
      if (!q) { matches = []; popList.innerHTML = ''; return; }
      matches = BRANDS.filter(function (b) { return norm(b).indexOf(q) !== -1; })
        .sort(function (a, b) { return (norm(a).indexOf(q) === 0 ? 0 : 1) - (norm(b).indexOf(q) === 0 ? 0 : 1); })
        .slice(0, 5);
      popList.innerHTML = matches.length ? matches.map(function (b) {
        var n = countBy[b] || 0, i = norm(b).indexOf(q);
        return '<li role="option" data-brand="' + esc(b) + '" aria-selected="false"><span>' +
          esc(b.slice(0, i)) + '<mark>' + esc(b.slice(i, i + q.length)) + '</mark>' + esc(b.slice(i + q.length)) + '</span>' +
          '<em class="' + (n ? 'has' : '') + '">' + (n ? pecasTxt(n) : 'sob consulta') + '</em></li>';
      }).join('') : '<li class="sug-empty">Não achou? <a href="' + waLink(askMsg(search.value.trim())) + '" target="_blank" rel="noopener">Pergunte no WhatsApp</a>.</li>';
    };
    var openPop = function () { otherBtn.hidden = true; pop.hidden = false; otherBtn.setAttribute('aria-expanded', 'true'); search.value = ''; paintList(); search.focus(); };
    function closePop() { pop.hidden = true; otherBtn.hidden = false; otherBtn.setAttribute('aria-expanded', 'false'); }
    otherBtn.addEventListener('click', function () { if (pop.hidden) openPop(); else closePop(); });
    search.addEventListener('input', paintList);
    search.addEventListener('blur', function () { setTimeout(function () { if (document.activeElement !== search) closePop(); }, 150); });
    popList.addEventListener('mousedown', function (e) { e.preventDefault(); });
    search.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closePop(); otherBtn.focus(); }
      if (e.key === 'Enter') { e.preventDefault(); if (matches[0]) { selectBrand(matches[0]); closePop(); } }
    });
    popList.addEventListener('click', function (e) {
      var li = e.target.closest('[data-brand]');
      if (li) { selectBrand(li.getAttribute('data-brand')); closePop(); }
    });

    window.addEventListener('hashchange', function () {
      var b = brandFromSlug(location.hash.slice(1));
      if (b) selectBrand(b);
    });
    selectBrand(brandFromSlug(location.hash.slice(1)) || '*');
  }

  /* ---------- HERO: "qual a marca do seu carro?" leva para a página da marca ---------- */
  var finder = document.getElementById('finder');
  if (finder) {
    var finderInput = document.getElementById('finder-input');
    document.getElementById('finder-quick').innerHTML = '<span>Com peças no site:</span> ' + withStock.map(function (b) {
      return '<a href="pecas.html#' + slug(b) + '">' + esc(b) + '</a>';
    }).join('');
    var findBrand = function (q) {
      q = norm(q);
      if (!q) return null;
      var exact = BRANDS.filter(function (b) { return norm(b) === q; })[0];
      if (exact) return exact;
      var starts = BRANDS.filter(function (b) { return norm(b).indexOf(q) === 0; });
      if (starts.length) return starts[0];
      var alias = { vw: 'Volkswagen', gm: 'Chevrolet', mercedes: 'Mercedes-Benz', benz: 'Mercedes-Benz', ram: 'Dodge / RAM', dodge: 'Dodge / RAM', citroen: 'Citroën', range: 'Land Rover', 'range rover': 'Land Rover', haval: 'GWM' };
      if (alias[q]) return alias[q];
      return BRANDS.filter(function (b) { return norm(b).indexOf(q) !== -1; })[0] || null;
    };
    // sugestões próprias (a lista nativa do navegador não segue o visual do site)
    var sug = document.getElementById('finder-sug');
    var sugItems = [], sugIdx = -1;
    var mark = function (b, q) {
      var i = q ? norm(b).indexOf(q) : -1;
      if (i < 0) return esc(b);
      return esc(b.slice(0, i)) + '<mark>' + esc(b.slice(i, i + q.length)) + '</mark>' + esc(b.slice(i + q.length));
    };
    var closeSug = function () { sug.hidden = true; sugIdx = -1; finderInput.setAttribute('aria-expanded', 'false'); finderInput.removeAttribute('aria-activedescendant'); };
    var paintActive = function () {
      [].forEach.call(sug.querySelectorAll('[role="option"]'), function (li, i) { li.setAttribute('aria-selected', i === sugIdx); });
      if (sugIdx >= 0) { finderInput.setAttribute('aria-activedescendant', 'sug-' + sugIdx); document.getElementById('sug-' + sugIdx).scrollIntoView({ block: 'nearest' }); }
    };
    var openSug = function () {
      var q = norm(finderInput.value);
      if (!q) { closeSug(); sugItems = []; return; }
      var pick = q
        ? BRANDS.filter(function (b) { return norm(b).indexOf(q) !== -1; })
            .sort(function (a, b) { return (norm(a).indexOf(q) === 0 ? 0 : 1) - (norm(b).indexOf(q) === 0 ? 0 : 1); })
        : withStock.slice();
      var alias = q && findBrand(finderInput.value);
      if (alias && pick.indexOf(alias) === -1) pick.unshift(alias);
      sugItems = pick.slice(0, 4);
      if (!sugItems.length) {
        sug.innerHTML = '<li class="sug-empty">Não achou a marca? Clique em <b>Ver peças</b> e pergunte no WhatsApp.</li>';
      } else {
        sug.innerHTML = sugItems.map(function (b, i) {
          var n = countBy[b] || 0;
          return '<li role="option" id="sug-' + i + '" data-brand="' + esc(b) + '" aria-selected="false"><span>' + mark(b, q) + '</span>' +
            '<em class="' + (n ? 'has' : '') + '">' + (n ? n + (n > 1 ? ' peças' : ' peça') : 'sob consulta') + '</em></li>';
        }).join('');
      }
      sugIdx = -1;
      sug.hidden = false;
      finderInput.setAttribute('aria-expanded', 'true');
    };
    var goBrand = function (b) { finderInput.value = b; closeSug(); location.href = 'pecas.html#' + slug(b); };
    finderInput.addEventListener('focus', openSug);
    finderInput.addEventListener('input', openSug);
    finderInput.addEventListener('keydown', function (e) {
      if (sug.hidden && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) openSug();
      if (sug.hidden || !sugItems.length) { if (e.key === 'Escape') closeSug(); return; }
      if (e.key === 'ArrowDown') { e.preventDefault(); sugIdx = (sugIdx + 1) % sugItems.length; paintActive(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sugIdx = (sugIdx - 1 + sugItems.length) % sugItems.length; paintActive(); }
      else if (e.key === 'Enter' && sugIdx >= 0) { e.preventDefault(); goBrand(sugItems[sugIdx]); }
      else if (e.key === 'Escape') closeSug();
    });
    sug.addEventListener('mousedown', function (e) { e.preventDefault(); });
    sug.addEventListener('click', function (e) {
      var li = e.target.closest('[data-brand]');
      if (li) goBrand(li.getAttribute('data-brand'));
    });
    finderInput.addEventListener('blur', function () { setTimeout(closeSug, 120); });

    finder.addEventListener('submit', function (e) {
      e.preventDefault();
      closeSug();
      var found = findBrand(finderInput.value);
      if (found) { location.href = 'pecas.html#' + slug(found); return; }
      if (finderInput.value.trim()) {
        window.open(waLink(askMsg(finderInput.value.trim())), '_blank', 'noopener');
      } else {
        finderInput.focus();
      }
    });
  }

  /* ---------- cards da vitrine entram em cascata quando aparecem ---------- */
  function revealCards(g) {
    if (reduce || !('IntersectionObserver' in window)) return;
    g.classList.add('is-waiting');
    var o = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { g.classList.remove('is-waiting'); o.disconnect(); }
    }, { threshold: .08 });
    o.observe(g);
  }

  /* ---------- cards: inclinação lenta e reflexo seguindo o mouse ---------- */
  function bindTilt(g) {
    if (!finePointer || reduce || !g) return;
    g.querySelectorAll('.card-feature').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, yy = (e.clientY - r.top) / r.height;
        card.style.setProperty('--rx', ((.5 - yy) * 4).toFixed(2) + 'deg');
        card.style.setProperty('--ry', ((x - .5) * 5).toFixed(2) + 'deg');
        card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (yy * 100).toFixed(1) + '%');
      });
      card.addEventListener('pointerleave', function () {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ---------- reveals ao rolar ---------- */
  var revealTargets = document.querySelectorAll('.step');
  revealTargets.forEach(function (el) { el.classList.add('reveal'); });
  document.querySelectorAll('.step').forEach(function (d, i) { d.style.transitionDelay = i * 140 + 'ms'; });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
})();
