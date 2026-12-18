/* Hanin Dabbah — language, navigation, the collection, the request form and motion.
   Fill STUDIO and AVAILABLE with verified details only; empty values stay hidden on the page. */
(function () {
  'use strict';

  /* Contact channels. whatsapp: international number, digits only (e.g. '9627XXXXXXXX').
     currency: ISO code for prices (e.g. 'JOD'); leave empty to show plain numbers. */
  var STUDIO = { whatsapp: '', email: '', instagram: '', currency: '' };

  /* Finished pieces for sale. Replace prices/stock with verified inventory when ready. */
  var AVAILABLE = [
    {
      id: 'bloom-bowl',
      name: { en: 'Bloom bowl', ar: 'وعاء التدرّج' },
      image: 'img/hanin/piece-bloom-bowl.jpg',
      webp800: 'img/hanin/piece-bloom-bowl-800.webp',
      webp: 'img/hanin/piece-bloom-bowl.webp',
      imageW: 1122,
      imageH: 1402,
      alt: {
        en: 'A bowl glazed in cobalt and teal, the colour radiating from its centre.',
        ar: 'وعاءٌ بطلاءٍ أزرق كوبالتي وأخضر مائيّ، يتدرّج لونه من المركز.'
      },
      price: 52,
      stock: 1
    },
    {
      id: 'organic-plate',
      name: { en: 'Organic plate', ar: 'الطبق العضوي' },
      image: 'img/hanin/piece-organic-plate.jpg',
      webp800: 'img/hanin/piece-organic-plate-800.webp',
      webp: 'img/hanin/piece-organic-plate.webp',
      imageW: 1122,
      imageH: 1402,
      alt: {
        en: 'A shallow plate with an uneven rim, glazed cobalt inside and speckled clay outside.',
        ar: 'طبقٌ ضحل بحافّةٍ غير مستقيمة، داخله أزرق كوبالتي وخارجه طينٌ مرقّط.'
      },
      price: 48,
      stock: 1
    },
    {
      id: 'cobalt-cup',
      name: { en: 'Cobalt cup', ar: 'كوب الكوبالت' },
      image: 'img/hanin/piece-cobalt-cup.jpg',
      webp800: 'img/hanin/piece-cobalt-cup-800.webp',
      webp: 'img/hanin/piece-cobalt-cup.webp',
      imageW: 864,
      imageH: 1152,
      alt: {
        en: 'A hand-shaped cobalt cup with an unglazed speckled clay foot.',
        ar: 'كوبٌ أزرق مُشكّل باليد وبقاعدةٍ من طينٍ مرقّط.'
      },
      price: 38,
      stock: 2
    },
    {
      id: 'drip-cup',
      name: { en: 'Drip cup', ar: 'كوب التدرّج' },
      image: 'img/hanin/piece-drip-cup.jpg',
      webp800: 'img/hanin/piece-drip-cup-800.webp',
      webp: 'img/hanin/piece-drip-cup.webp',
      imageW: 864,
      imageH: 1152,
      alt: {
        en: 'A tall cup where cobalt, terracotta and white glaze drip toward an exposed clay base.',
        ar: 'كوبٌ طويل يتدرّج عليه الكوبالت والطينيّ والأبيض نحو قاعدةٍ من طينٍ مكشوف.'
      },
      price: 42,
      stock: 1
    },
    {
      id: 'sculpture-vessel',
      name: { en: 'Sculptural vessel', ar: 'الإناء المجسّم' },
      image: 'img/hanin/piece-sculpture.jpg',
      webp800: 'img/hanin/piece-sculpture-800.webp',
      webp: 'img/hanin/piece-sculpture.webp',
      imageW: 864,
      imageH: 1152,
      alt: {
        en: 'A sculptural vessel with a circular opening, glazed in cobalt and terracotta.',
        ar: 'إناءٌ مجسّم بفتحةٍ دائرية، بطلاءٍ كوبالتيٍّ وطينيّ.'
      },
      price: 58,
      stock: 1
    }
  ];

  var NOTE_KEY = 'hanin-request';
  var LANG_KEY = 'hanin-lang';

  var COPY = {
    en: {
      title: 'Hanin Dabbah — Hand-painted ceramics | حنين دبّاح',
      description: 'Hand-painted ceramics by Hanin Dabbah. Buy a finished piece, order one like a previous design, or commission your own.',
      menu: 'Menu', close: 'Close', openMenu: 'Open menu', closeMenu: 'Close menu',
      note: {
        off: 'Preview: requests are saved in this browser, not sent yet.',
        wa: 'Sending opens WhatsApp with your request written.',
        mail: 'Sending opens your email with your request written.'
      },
      done: {
        off: 'Your request is saved in this browser only. It has not been sent yet.',
        sent: 'Hanin will review it and reply with price, availability and timing.'
      },
      placeholder: {
        none: 'Anything Hanin should know.',
        ready: 'Anything Hanin should know.',
        mto: 'Colours, size, or a change you have in mind.',
        custom: 'The piece, colours, pattern, size, occasion.'
      },
      errors: {
        path: 'Please choose one of the three ways.',
        name: 'Please add your name.',
        contact: 'Please add a phone number Hanin can reach.',
        note: 'Please describe your idea in a few words.'
      },
      left: function (n) { return n + ' available'; },
      reserve: 'Reserve',
      bag: {
        open: 'Shopping bag',
        close: 'Close bag',
        title: 'Shopping bag',
        emptyTitle: 'Your bag is empty.',
        emptyText: 'Each piece is made by hand, and waits to be chosen with care.',
        discover: 'Discover the pieces',
        remove: 'Remove',
        qty: 'Quantity',
        plus: 'More',
        minus: 'Fewer',
        lineTotal: 'Line total',
        subtotal: 'Subtotal',
        priceLater: 'Price is confirmed when you send the request.',
        checkout: 'Complete order',
        added: 'Added to your bag',
        count: function (n) { return n ? (n + (n === 1 ? ' piece' : ' pieces')) : 'No pieces in the bag'; }
      },
      msg: {
        head: 'New request — Hanin Dabbah',
        path: 'Way', item: 'Piece', kind: 'Type', qty: 'Quantity', name: 'Name', contact: 'Contact',
        paths: { ready: 'Ready to purchase', mto: 'Made to order', custom: 'Custom creation' },
        kinds: { plate: 'Plate', bowl: 'Bowl', cups: 'Cups', set: 'Table set', object: 'Object or gift' }
      }
    },
    ar: {
      title: 'حنين دبّاح — خزفٌ مرسوم باليد',
      description: 'خزفٌ مرسوم باليد من حنين دبّاح. اقتني قطعةً جاهزة، أو اطلبي مثل تصميمٍ سابق، أو صمّمي قطعتكِ الخاصة.',
      menu: 'القائمة', close: 'إغلاق', openMenu: 'فتح القائمة', closeMenu: 'إغلاق القائمة',
      note: {
        off: 'نسخة تجريبية: يُحفظ الطلب في هذا المتصفح ولا يُرسل بعد.',
        wa: 'عند الإرسال يُفتح واتساب والطلب مكتوب.',
        mail: 'عند الإرسال يُفتح البريد والطلب مكتوب.'
      },
      done: {
        off: 'حُفظ طلبكِ في هذا المتصفح فقط، ولم يُرسل بعد.',
        sent: 'ستراجع حنين طلبكِ وتردّ بالسعر والتوفّر وموعد التسليم.'
      },
      placeholder: {
        none: 'أيّ شيءٍ تودّين أن تعرفه حنين.',
        ready: 'أيّ شيءٍ تودّين أن تعرفه حنين.',
        mto: 'الألوان، أو المقاس، أو تعديلٌ في بالكِ.',
        custom: 'القطعة، والألوان، والنقش، والمقاس، والمناسبة.'
      },
      errors: {
        path: 'يُرجى اختيار طريقةٍ من الثلاث.',
        name: 'يُرجى كتابة الاسم.',
        contact: 'يُرجى كتابة رقم هاتفٍ للتواصل.',
        note: 'يُرجى وصف فكرتكِ ببضع كلمات.'
      },
      left: function (n) { return 'المتوفّر: ' + n.toLocaleString('ar-u-nu-arab'); },
      reserve: 'احجزي القطعة',
      bag: {
        open: 'سلة المشتريات',
        close: 'إغلاق السلة',
        title: 'سلة المشتريات',
        emptyTitle: 'سلتكِ فارغة الآن.',
        emptyText: 'كل قطعة تُصنع باليد، وتنتظر أن تُختار بعناية.',
        discover: 'اكتشفي القطع',
        remove: 'إزالة',
        qty: 'الكمية',
        plus: 'أكثر',
        minus: 'أقل',
        lineTotal: 'الإجمالي',
        subtotal: 'المجموع',
        priceLater: 'يُؤكَّد السعر عند إتمام الطلب.',
        checkout: 'إتمام الطلب',
        added: 'أُضيفت إلى السلة',
        count: function (n) {
          var s = String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; });
          if (!n) return 'لا قطع في السلة';
          if (n === 1) return 'قطعة واحدة';
          if (n === 2) return 'قطعتان';
          if (n >= 3 && n <= 10) return s + ' قطع';
          return s + ' قطعة';
        }
      },
      msg: {
        head: 'طلب جديد — حنين دبّاح',
        path: 'الطريقة', item: 'القطعة', kind: 'النوع', qty: 'الكمية', name: 'الاسم', contact: 'التواصل',
        paths: { ready: 'قطع جاهزة', mto: 'قطعة مشابهة', custom: 'تصميم خاص' },
        kinds: { plate: 'صحن', bowl: 'وعاء', cups: 'أكواب', set: 'طقم مائدة', object: 'قطعة أو هدية' }
      }
    }
  };

  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasG = !!(window.gsap && window.ScrollTrigger) && !reduce;
  root.classList.add('js');
  if (reduce) root.classList.add('reduce');
  if (hasG) gsap.registerPlugin(ScrollTrigger);

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var lang = function () { return root.getAttribute('data-lang') === 'ar' ? 'ar' : 'en'; };
  var copy = function () { return COPY[lang()]; };
  var digits = function (s) { return String(s || '').replace(/\D/g, ''); };

  /* ---------- language ---------- */
  var SWAP = ['alt', 'placeholder', 'aria-label'];
  var langListeners = [];

  function swapAttrs(scope, l) {
    SWAP.forEach(function (a) {
      $$('[data-ar-' + a + ']', scope).forEach(function (el) {
        var keep = 'data-en-' + a;
        if (!el.hasAttribute(keep)) el.setAttribute(keep, el.getAttribute(a) || '');
        el.setAttribute(a, el.getAttribute(l === 'ar' ? 'data-ar-' + a : keep));
      });
    });
  }

  function applyLang(l, persist) {
    root.lang = l;
    root.dir = l === 'ar' ? 'rtl' : 'ltr';
    root.setAttribute('data-lang', l);
    if (persist) {
      try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
      if (/[?&]lang=/.test(location.search) && window.history.replaceState) {
        history.replaceState(null, '', location.pathname + location.search.replace(/([?&]lang=)(ar|en)/, '$1' + l) + location.hash);
      }
    }
    swapAttrs(document, l);
    document.title = COPY[l].title;
    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', COPY[l].description);
    langListeners.forEach(function (fn) { fn(l); });
    if (hasG) requestAnimationFrame(function () { ScrollTrigger.refresh(); });
  }

  /* index numbers: 01 in English, ١ in Arabic */
  var INDIC = '٠١٢٣٤٥٦٧٨٩';
  langListeners.push(function (l) {
    $$('.way__n, .tab__n, .opt__n, .close__n, .side-menu__n').forEach(function (el) {
      if (!el.hasAttribute('data-n')) el.setAttribute('data-n', el.textContent);
      var n = el.getAttribute('data-n');
      el.textContent = l === 'ar' ? String(+n).replace(/\d/g, function (d) { return INDIC[d]; }) : n;
    });
  });

  $$('[data-lang-toggle]').forEach(function (b) { b.hidden = true; });

  /* ---------- header menu ---------- */
  var nav = $('#nav');
  var menuBtn = $('#menuBtn');
  var sideMenu = $('#sideMenu');
  var menuScrim = $('#menuScrim');
  var menuClose = $('#menuClose');
  var menuPanel = sideMenu ? $('.side-menu__panel', sideMenu) : null;
  var menuLinks = sideMenu ? $$('.side-menu__link', sideMenu) : [];
  var menuBrand = sideMenu ? $('.side-menu__brand', sideMenu) : null;
  var menuNote = sideMenu ? $('.side-menu__note', sideMenu) : null;
  var menuVisual = sideMenu ? $('.side-menu__still', sideMenu) : null;
  var menuHead = sideMenu ? $('.side-menu__head', sideMenu) : null;
  var navBag = $('#navBag');
  var bagCountEl = $('#bagCount');
  var bagEl = $('#bag');
  var bagScrim = $('#bagScrim');
  var bagPanel = bagEl ? $('.bag__panel', bagEl) : null;
  var bagClose = $('#bagClose');
  var bagList = bagEl ? $('[data-bag-list]', bagEl) : null;
  var BAG_KEY = 'hanin-bag-v1';
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function shopIcon(id, cls) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    if (cls) svg.setAttribute('class', cls);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var use = document.createElementNS(SVG_NS, 'use');
    use.setAttribute('href', '#' + id);
    svg.appendChild(use);
    return svg;
  }
  var bagBusy = false;
  var bagTl = null;
  var bagSeq = 0;
  var main = $('#main');
  var menuBusy = false;
  var menuTl = null;
  var menuSeq = 0;
  var menuScrollLock = 0;

  function labelMenu() {
    var open = menuBtn.getAttribute('aria-expanded') === 'true';
    var ar = open ? 'إغلاق القائمة' : 'فتح القائمة';
    menuBtn.setAttribute('aria-label', lang() === 'ar' ? ar : (open ? copy().closeMenu : copy().openMenu));
    if (menuBtn.hasAttribute('data-ar-aria-label')) menuBtn.setAttribute('data-ar-aria-label', ar);
  }
  langListeners.push(labelMenu);

  function readBag() {
    try {
      var raw = sessionStorage.getItem(BAG_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }

  function writeBag(list) {
    try { sessionStorage.setItem(BAG_KEY, JSON.stringify(list)); } catch (e) {}
    paintBagCount();
    if (typeof renderBag === 'function') renderBag();
  }

  function paintBagCount() {
    if (!bagCountEl) return;
    var total = readBag().reduce(function (s, row) { return s + (+row.qty || 1); }, 0);
    bagCountEl.textContent = total ? (lang() === 'ar' ? String(total).replace(/\d/g, function (d) { return INDIC[d]; }) : String(total)) : '';
    bagCountEl.dataset.empty = total ? 'false' : 'true';
    bagCountEl.toggleAttribute('aria-hidden', !total);
    if (navBag && copy().bag) {
      navBag.setAttribute('aria-label', total ? copy().bag.open + '، ' + copy().bag.count(total) : copy().bag.open);
    }
  }

  function addToBag(item, qty) {
    if (!item || !item.en) return;
    var list = readBag();
    var id = item.en;
    var row = list.filter(function (r) { return r.id === id; })[0];
    if (row) row.qty = Math.min(99, (+row.qty || 0) + qty);
    else list.push({ id: id, name: { en: item.en, ar: item.ar || item.en }, qty: qty });
    writeBag(list);
  }

  function captureScrollLock() {
    menuScrollLock = window.scrollY || document.documentElement.scrollTop || 0;
    var pad = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
    document.body.style.setProperty('--menu-scroll-lock', '-' + menuScrollLock + 'px');
    document.documentElement.style.setProperty('--scroll-lock-pad', pad ? pad + 'px' : '0px');
  }

  function releaseScrollLock() {
    if (document.body.classList.contains('menu-open') || document.body.classList.contains('bag-open')) return;
    document.body.style.removeProperty('--menu-scroll-lock');
    document.documentElement.style.removeProperty('--scroll-lock-pad');
    window.scrollTo(0, menuScrollLock);
  }

  function lockPageScroll() {
    if (!document.body.classList.contains('bag-open')) captureScrollLock();
    document.body.classList.add('menu-open');
  }

  function unlockPageScroll() {
    document.body.classList.remove('menu-open');
    releaseScrollLock();
  }

  function lockBagScroll() {
    if (!document.body.classList.contains('menu-open')) captureScrollLock();
    document.body.classList.add('bag-open');
  }

  function unlockBagScroll() {
    document.body.classList.remove('bag-open');
    releaseScrollLock();
  }

  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('is-menu', open);
    if (main) main.inert = open;
    if (sideMenu) sideMenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    labelMenu();
  }

  function menuFocusables() {
    return [menuClose].concat(menuLinks).filter(function (el) { return el && el.offsetParent !== null; });
  }

  function setMenuPanelTransform(open) {
    if (!menuPanel || !hasG || reduce) return;
    gsap.set(menuPanel, {
      left: 'auto',
      right: 0,
      xPercent: 0,
      x: open ? 0 : '100%',
      force3D: true,
      overwrite: 'auto'
    });
  }

  function menuPanelAnim(on) {
    if (!menuPanel) return;
    menuPanel.classList.toggle('is-menu-panel--anim', !!on);
  }

  function killMenuTween() {
    if (menuTl) {
      menuTl.kill();
      menuTl = null;
    }
  }

  function stillVisible() {
    return !!(menuVisual && menuVisual.offsetParent);
  }

  function resetMenuMotion() {
    if (!hasG) return;
    var bits = menuFocusables().concat([menuHead, menuBrand, menuNote, menuVisual]).filter(Boolean);
    gsap.set(bits, { clearProps: 'opacity,transform,rotate,scale,clipPath' });
    if (menuScrim) gsap.set(menuScrim, { clearProps: 'opacity' });
    menuPanelAnim(false);
  }

  function setMenuContentHidden() {
    if (!hasG) return;
    if (menuClose) gsap.set(menuClose, { opacity: 0 });
    if (menuBrand) gsap.set(menuBrand, { y: 12, opacity: 0 });
    if (menuLinks.length) gsap.set(menuLinks, { y: 14, opacity: 0 });
    if (menuNote) gsap.set(menuNote, { y: 8, opacity: 0 });
    if (stillVisible()) gsap.set(menuVisual, { clipPath: 'inset(100% 0 0 0)' });
  }

  function tweenMenuContentIn(tl, at) {
    tl.to(menuClose, { opacity: 1, duration: 0.32 }, at + 0.16)
      .to(menuBrand, { y: 0, opacity: 1, duration: 0.48, ease: 'power3.out' }, at + 0.12)
      .to(menuLinks, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out' }, at + 0.2)
      .to(menuNote, { y: 0, opacity: 1, duration: 0.42 }, at + 0.32);
    if (stillVisible()) {
      tl.to(menuVisual, { clipPath: 'inset(0% 0 0 0)', duration: 0.9, ease: 'power3.out' }, at + 0.28);
    }
  }

  function tweenMenuContentOut(tl, at) {
    var meta = [menuClose, menuBrand, menuNote].filter(Boolean);
    tl.to(menuLinks, { opacity: 0, y: -6, duration: 0.18, stagger: -0.025, ease: 'power1.in' }, at)
      .to(meta, { opacity: 0, duration: 0.14, ease: 'power1.in' }, at);
    if (stillVisible()) {
      tl.to(menuVisual, { clipPath: 'inset(100% 0 0 0)', duration: 0.28, ease: 'power2.in' }, at);
    }
  }

  function openMenu() {
    if (!sideMenu || menuBtn.getAttribute('aria-expanded') === 'true') return;
    killMenuTween();
    menuSeq += 1;
    var seq = menuSeq;
    menuBusy = true;

    sideMenu.hidden = false;
    sideMenu.classList.remove('is-open');
    lockPageScroll();
    setMenu(true);

    if (!hasG || reduce) {
      sideMenu.classList.add('is-open');
      menuBusy = false;
      if (menuClose) menuClose.focus({ preventScroll: true });
      return;
    }

    menuPanelAnim(true);
    setMenuPanelTransform(false);
    gsap.set(menuScrim, { opacity: 0 });
    setMenuContentHidden();

    menuTl = gsap.timeline({
      defaults: { overwrite: 'auto' },
      onComplete: function () {
        if (seq !== menuSeq) return;
        sideMenu.classList.add('is-open');
        menuPanelAnim(false);
        menuBusy = false;
        if (menuClose) menuClose.focus({ preventScroll: true });
      }
    });
    menuTl
      .to(menuScrim, { opacity: 1, duration: 0.38, ease: 'power2.out' }, 0)
      .to(menuPanel, { x: 0, duration: 0.62, ease: 'power3.out' }, 0.02);
    tweenMenuContentIn(menuTl, 0.02);
  }

  function closeMenu(after) {
    if (!sideMenu || menuBtn.getAttribute('aria-expanded') !== 'true') return;
    killMenuTween();
    menuSeq += 1;
    var seq = menuSeq;
    menuBusy = true;

    var finish = function () {
      if (seq !== menuSeq) return;
      sideMenu.classList.remove('is-open');
      sideMenu.hidden = true;
      setMenu(false);
      unlockPageScroll();
      resetMenuMotion();
      setMenuPanelTransform(false);
      menuBusy = false;
      if (after) after();
    };

    if (!hasG || reduce) {
      sideMenu.classList.remove('is-open');
      finish();
      return;
    }

    menuPanelAnim(true);
    menuTl = gsap.timeline({
      defaults: { overwrite: 'auto' },
      onComplete: finish
    });
    tweenMenuContentOut(menuTl, 0);
    menuTl
      .to(menuPanel, { x: '100%', duration: 0.52, ease: 'power3.in' }, 0.04)
      .to(menuScrim, { opacity: 0, duration: 0.36, ease: 'power2.in' }, 0.08);
  }

  function goTo(target, id) {
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', id);
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }

  menuBtn.addEventListener('click', function () {
    if (menuBtn.getAttribute('aria-expanded') === 'true') closeMenu(function () { menuBtn.focus(); });
    else openMenu();
  });
  if (menuClose) {
    menuClose.addEventListener('click', function () { closeMenu(function () { menuBtn.focus(); }); });
  }
  if (menuScrim) {
    menuScrim.addEventListener('click', function () { closeMenu(function () { menuBtn.focus(); }); });
  }
  menuLinks.forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = $(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      if (a.hasAttribute('data-tab')) setTab(a.getAttribute('data-tab'));
      if (a.hasAttribute('data-path')) chooseWay(a.getAttribute('data-path'), null, null);
      closeMenu(function () { goTo(target, a.getAttribute('href')); });
    });
  });

  function bagPiece(id) {
    var i, p;
    for (i = 0; i < AVAILABLE.length; i++) {
      p = AVAILABLE[i];
      if (p && (p.id === id || (p.name && p.name.en === id))) return p;
    }
    return null;
  }

  function bagMaxQty(piece) {
    if (piece && piece.stock > 0) return Math.min(99, piece.stock);
    return 99;
  }

  function bagFocusables() {
    if (!bagPanel) return [];
    return $$('a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])', bagPanel).filter(function (el) {
      return !el.disabled && el !== bagScrim && el.offsetParent !== null;
    });
  }

  function setBag(open) {
    if (navBag) navBag.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (bagEl) bagEl.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (main) main.inert = open;
    paintBagCount();
  }

  function announceBag(msg) {
    var live = bagEl && $('[data-bag-live]', bagEl);
    if (!live) return;
    live.textContent = '';
    live.textContent = msg;
  }

  function renderBag() {
    if (!bagEl) return;
    var t = copy().bag;
    var l = lang();
    var list = readBag();
    var totalQty = list.reduce(function (s, row) { return s + (+row.qty || 1); }, 0);
    var countEl = $('[data-bag-count]', bagEl);
    var emptyEl = $('[data-bag-empty]', bagEl);
    var footEl = $('[data-bag-foot]', bagEl);
    var subRow = $('[data-bag-subtotal-row]', bagEl);
    var subEl = $('[data-bag-subtotal]', bagEl);
    var subLabel = $('[data-bag-subtotal-label]', bagEl);
    var noteEl = $('[data-bag-price-note]', bagEl);
    var titleEl = $('#bagTitle');
    var checkout = $('#bagCheckout');
    var discover = $('[data-bag-discover]', bagEl);
    var emptyTitle = $('.bag__empty-title', bagEl);
    var emptyText = $('.bag__empty-text', bagEl);
    var dirty = false;
    var priced = list.length > 0;
    var subtotal = 0;

    if (titleEl) titleEl.textContent = t.title;
    if (countEl) countEl.textContent = t.count(totalQty);
    if (emptyTitle) emptyTitle.textContent = t.emptyTitle;
    if (emptyText) emptyText.textContent = t.emptyText;
    if (discover) discover.textContent = t.discover;
    if (subLabel) subLabel.textContent = t.subtotal;
    if (noteEl) noteEl.textContent = t.priceLater;
    if (bagClose) bagClose.setAttribute('aria-label', t.close);
    if (bagScrim) bagScrim.setAttribute('aria-label', t.close);
    if (emptyEl) emptyEl.hidden = totalQty > 0;
    if (bagList) bagList.hidden = totalQty === 0;
    if (footEl) footEl.hidden = totalQty === 0;
    if (checkout) {
      checkout.textContent = t.checkout;
      if (!checkout.classList.contains('is-busy')) checkout.disabled = totalQty === 0;
    }

    if (!bagList) return;
    bagList.innerHTML = '';

    list.forEach(function (row) {
      var piece = bagPiece(row.id);
      var max = bagMaxQty(piece);
      var qty = Math.max(1, Math.min(max, Math.round(+row.qty) || 1));
      if (qty !== +row.qty) { row.qty = qty; dirty = true; }
      var name = (row.name && (row.name[l] || row.name.ar || row.name.en)) || (piece && piece.name && piece.name[l]) || row.id;
      var price = piece && typeof piece.price === 'number' ? piece.price : null;
      if (price == null) priced = false;
      else subtotal += price * qty;

      var li = document.createElement('li');
      li.className = 'bag__line';
      li.setAttribute('data-bag-id', row.id);

      var fig = document.createElement('figure');
      fig.className = 'bag__thumb';
      if (piece && piece.image) {
        var img = document.createElement('img');
        img.src = piece.image;
        img.alt = (piece.alt && piece.alt[l]) || name;
        img.loading = 'lazy';
        img.decoding = 'async';
        fig.appendChild(img);
      }
      li.appendChild(fig);

      var h = document.createElement('h3');
      h.className = 'bag__name';
      h.textContent = name;
      li.appendChild(h);

      if (price != null) {
        var unit = document.createElement('p');
        unit.className = 'bag__price';
        unit.textContent = formatPrice(price);
        li.appendChild(unit);
      }

      var tools = document.createElement('div');
      tools.className = 'bag__tools';

      var qtyWrap = document.createElement('div');
      qtyWrap.className = 'bag__qty';
      qtyWrap.setAttribute('role', 'group');
      qtyWrap.setAttribute('aria-label', t.qty);

      var minus = document.createElement('button');
      minus.type = 'button';
      minus.className = 'bag__qty-btn';
      minus.setAttribute('data-bag-step', '-1');
      minus.setAttribute('aria-label', t.minus);
      minus.appendChild(shopIcon('i-minus'));
      minus.disabled = qty <= 1;

      var val = document.createElement('span');
      val.className = 'bag__qty-val';
      val.setAttribute('aria-live', 'polite');
      val.textContent = l === 'ar' ? String(qty).replace(/\d/g, function (d) { return INDIC[d]; }) : String(qty);

      var plus = document.createElement('button');
      plus.type = 'button';
      plus.className = 'bag__qty-btn';
      plus.setAttribute('data-bag-step', '1');
      plus.setAttribute('aria-label', t.plus);
      plus.appendChild(shopIcon('i-plus'));
      plus.disabled = qty >= max;

      qtyWrap.appendChild(minus);
      qtyWrap.appendChild(val);
      qtyWrap.appendChild(plus);

      var rm = document.createElement('button');
      rm.type = 'button';
      rm.className = 'bag__remove';
      rm.setAttribute('data-bag-remove', '');
      rm.setAttribute('aria-label', t.remove + ' — ' + name);
      rm.appendChild(shopIcon('i-trash'));
      var rmWord = document.createElement('span');
      rmWord.textContent = t.remove;
      rm.appendChild(rmWord);

      tools.appendChild(qtyWrap);
      tools.appendChild(rm);
      li.appendChild(tools);

      if (price != null && qty > 1) {
        var tot = document.createElement('p');
        tot.className = 'bag__line-total';
        tot.textContent = t.lineTotal + ' ' + formatPrice(price * qty);
        li.appendChild(tot);
      }

      bagList.appendChild(li);
    });

    if (subRow) subRow.hidden = !(priced && list.length);
    if (subEl && priced && list.length) subEl.textContent = formatPrice(subtotal);
    if (noteEl) noteEl.hidden = !!(priced && list.length);

    if (dirty) {
      try { sessionStorage.setItem(BAG_KEY, JSON.stringify(list)); } catch (e) {}
      paintBagCount();
    }
  }

  function setBagQty(id, next) {
    var list = readBag();
    var row = list.filter(function (r) { return r.id === id; })[0];
    if (!row) return;
    var q = Math.max(1, Math.min(bagMaxQty(bagPiece(id)), Math.round(+next) || 1));
    if (q === +row.qty) return;
    row.qty = q;
    writeBag(list);
  }

  function removeBagRow(id, li) {
    var t = copy().bag;
    var finish = function () {
      writeBag(readBag().filter(function (r) { return r.id !== id; }));
      announceBag(t.remove);
      if (bagClose) bagClose.focus({ preventScroll: true });
    };
    if (!hasG || !li) { finish(); return; }
    gsap.to(li, { opacity: 0, duration: 0.28, ease: 'power2.out', onComplete: finish });
  }

  function resetBagMotion() {
    if (!hasG) return;
    if (bagPanel) gsap.set(bagPanel, { clearProps: 'transform,translate,x,xPercent' });
    var bits = [bagScrim, $('.bag__head', bagEl), $('[data-bag-empty]', bagEl), $('[data-bag-foot]', bagEl)].filter(Boolean);
    gsap.set(bits.concat($$('.bag__line', bagEl)), { clearProps: 'all' });
  }

  function waitBagTransition(done) {
    if (!bagPanel) { done(); return; }
    var doneOnce = false;
    var end = function () {
      if (doneOnce) return;
      doneOnce = true;
      bagPanel.removeEventListener('transitionend', onEnd);
      done();
    };
    var onEnd = function (e) {
      if (e.target === bagPanel && e.propertyName === 'transform') end();
    };
    bagPanel.addEventListener('transitionend', onEnd);
    setTimeout(end, 850);
  }

  function openBag() {
    if (!bagEl || !navBag) return;
    if (navBag.getAttribute('aria-expanded') === 'true') return;
    if (sideMenu && !sideMenu.hidden) {
      closeMenu(function () { openBag(); });
      return;
    }

    bagBusy = true;
    bagSeq += 1;
    var seq = bagSeq;
    if (bagTl) { bagTl.kill(); bagTl = null; }

    renderBag();
    bagEl.hidden = false;
    lockBagScroll();
    setBag(true);
    updateNav();

    var head = $('.bag__head', bagEl);
    var empty = $('[data-bag-empty]', bagEl);
    var lines = $$('.bag__line', bagEl);
    var foot = $('[data-bag-foot]', bagEl);
    var mark = $('.bag__mark', bagEl);
    var emptyOn = empty && !empty.hidden;
    var footOn = foot && !foot.hidden;

    if (!hasG) {
      bagEl.classList.add('is-open');
      bagBusy = false;
      if (bagClose) bagClose.focus({ preventScroll: true });
      return;
    }

    resetBagMotion();
    bagEl.classList.remove('is-open');
    gsap.set(bagScrim, { opacity: 0 });
    if (head) gsap.set(head, { y: 14, opacity: 0 });
    if (emptyOn) gsap.set(empty, { y: 16, opacity: 0 });
    if (lines.length) gsap.set(lines, { y: 16, opacity: 0 });
    if (footOn) gsap.set(foot, { y: 16, opacity: 0 });

    requestAnimationFrame(function () {
      if (seq !== bagSeq) return;
      bagEl.classList.add('is-open');
    });

    bagTl = gsap.timeline({
      defaults: { ease: 'expo.out' },
      onComplete: function () {
        if (seq !== bagSeq) return;
        bagBusy = false;
        if (bagClose) bagClose.focus({ preventScroll: true });
      }
    });
    bagTl.to(bagScrim, { opacity: 1, duration: 0.42, ease: 'power2.out' }, 0.04);
    if (head) bagTl.to(head, { y: 0, opacity: 1, duration: 0.5 }, 0.2);
    if (emptyOn) {
      bagTl.to(empty, { y: 0, opacity: 1, duration: 0.55 }, 0.28);
      if (mark) bagTl.fromTo(mark, { scale: 0.86, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: 'power2.out' }, 0.32);
    }
    if (lines.length) bagTl.to(lines, { y: 0, opacity: 1, duration: 0.5, stagger: 0.055 }, 0.26);
    if (footOn) bagTl.to(foot, { y: 0, opacity: 1, duration: 0.5 }, 0.4);
  }

  function closeBag(after) {
    if (!bagEl || bagEl.hidden) { if (after) after(); return; }
    bagBusy = true;
    bagSeq += 1;
    var seq = bagSeq;
    if (bagTl) { bagTl.kill(); bagTl = null; }

    var settled = false;
    var finish = function () {
      if (seq !== bagSeq || settled) return;
      settled = true;
      bagEl.classList.remove('is-open');
      bagEl.hidden = true;
      setBag(false);
      unlockBagScroll();
      resetBagMotion();
      bagBusy = false;
      updateNav();
      if (after) after();
    };

    if (!hasG) {
      bagEl.classList.remove('is-open');
      waitBagTransition(finish);
      return;
    }

    var headBits = $('.bag__head', bagEl);
    var emptyBits = $('[data-bag-empty]', bagEl);
    var lineBits = $$('.bag__line', bagEl);
    var footBits = $('[data-bag-foot]', bagEl);
    var bits = [headBits]
      .concat(emptyBits && !emptyBits.hidden ? [emptyBits] : [])
      .concat(lineBits)
      .concat(footBits && !footBits.hidden ? [footBits] : [])
      .filter(Boolean);

    bagTl = gsap.timeline({ onComplete: finish });
    if (bits.length) bagTl.to(bits, { opacity: 0, duration: 0.2, ease: 'power2.in', stagger: -0.025 }, 0);
    bagTl.to(bagScrim, { opacity: 0, duration: 0.42, ease: 'power2.in' }, 0.08);
    bagTl.add(function () {
      if (seq !== bagSeq) return;
      bagEl.classList.remove('is-open');
    }, 0.05);
    waitBagTransition(finish);
  }

  function qtyFromLink(a) {
    if (!a) return 1;
    var qFrom = a.getAttribute('data-qty-from');
    if (!qFrom) return 1;
    var qEl = $(qFrom.charAt(0) === '#' ? qFrom : '#' + qFrom);
    return qEl ? Math.max(1, +qEl.value || 1) : 1;
  }

  function addPieceToBagFromLink(a) {
    var item = pieceFromLink(a);
    if (!item || !item.en) return false;
    var path = a.getAttribute('data-path') || 'mto';
    var qn = qtyFromLink(a);
    if (path === 'ready' && item.stock > 0) qn = Math.min(qn, item.stock);
    addToBag(item, qn);
    var t = copy().bag;
    var name = item[lang()];
    announceBag(name ? t.added + ' — ' + name : t.added);
    openBag();
    return true;
  }

  function composeBag(list) {
    var msg = copy().msg;
    var b = copy().bag;
    var l = lang();
    var lines = [msg.head, ''];
    var sub = 0;
    var priced = list.length > 0;
    list.forEach(function (row) {
      var piece = bagPiece(row.id);
      var qty = Math.max(1, +row.qty || 1);
      var name = piece ? piece.name[l] : (row.name && row.name[l]) || row.id;
      lines.push(msg.item + ': ' + name);
      lines.push(msg.qty + ': ' + qty);
      if (piece && piece.price != null) sub += piece.price * qty;
      else priced = false;
      lines.push('');
    });
    if (priced && sub > 0) lines.push(b.subtotal + ': ' + formatPrice(sub));
    return lines.join('\n').trim();
  }

  function checkoutBag() {
    var btn = $('#bagCheckout');
    if (!btn || btn.disabled || btn.classList.contains('is-busy')) return;
    var list = readBag();
    if (!list.length) return;
    btn.classList.add('is-busy');
    btn.disabled = true;
    var text = composeBag(list);
    closeBag(function () {
      btn.classList.remove('is-busy');
      btn.disabled = readBag().length === 0;
      var via = channel();
      if (via === 'wa') {
        window.open('https://wa.me/' + digits(STUDIO.whatsapp) + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      } else if (via === 'mail') {
        window.location.href = 'mailto:' + STUDIO.email +
          '?subject=' + encodeURIComponent(copy().msg.head) + '&body=' + encodeURIComponent(text);
      } else {
        announceBag(copy().note.off);
      }
    });
  }

  function discoverFromBag() {
    closeBag(function () {
      setTab(AVAILABLE.some(function (p) { return p && p.stock > 0; }) ? 'available' : 'designs');
      goTo($('#collection'), '#collection');
    });
  }

  if (navBag) {
    navBag.addEventListener('click', function () {
      if (navBag.getAttribute('aria-expanded') === 'true') closeBag(function () { navBag.focus(); });
      else openBag();
    });
  }
  if (bagClose) bagClose.addEventListener('click', function () { closeBag(function () { navBag && navBag.focus(); }); });
  if (bagScrim) bagScrim.addEventListener('click', function () { closeBag(function () { navBag && navBag.focus(); }); });
  if (bagPanel) {
    bagPanel.addEventListener('click', function (e) {
      var step = e.target.closest && e.target.closest('[data-bag-step]');
      var rm = e.target.closest && e.target.closest('[data-bag-remove]');
      var discover = e.target.closest && e.target.closest('[data-bag-discover]');
      var line = e.target.closest && e.target.closest('.bag__line');
      if (step) {
        e.preventDefault();
        if (!line) return;
        var id = line.getAttribute('data-bag-id');
        var current = readBag().filter(function (r) { return r.id === id; })[0];
        setBagQty(id, (+(current && current.qty) || 1) + (+step.getAttribute('data-bag-step')));
        return;
      }
      if (rm) {
        e.preventDefault();
        if (line) removeBagRow(line.getAttribute('data-bag-id'), line);
        return;
      }
      if (discover) {
        e.preventDefault();
        discoverFromBag();
      }
    });
  }
  var bagCheckout = $('#bagCheckout');
  if (bagCheckout) bagCheckout.addEventListener('click', checkoutBag);

  paintBagCount();
  renderBag();
  langListeners.push(function () { paintBagCount(); renderBag(); });

  document.addEventListener('keydown', function (e) {
    if (bagEl && !bagEl.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeBag(function () { navBag && navBag.focus(); }); return; }
      if (e.key !== 'Tab') return;
      var bagNodes = bagFocusables();
      if (!bagNodes.length) return;
      var bagFirst = bagNodes[0];
      var bagLast = bagNodes[bagNodes.length - 1];
      if (e.shiftKey && document.activeElement === bagFirst) { e.preventDefault(); bagLast.focus(); }
      else if (!e.shiftKey && document.activeElement === bagLast) { e.preventDefault(); bagFirst.focus(); }
      return;
    }
    if (!sideMenu || sideMenu.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); closeMenu(function () { menuBtn.focus(); }); return; }
    if (e.key !== 'Tab') return;
    var nodes = menuFocusables();
    if (!nodes.length) return;
    var first = nodes[0];
    var last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* Collection tabs; pieces → bag; contact form only for custom requests. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || (sideMenu && sideMenu.contains(a)) || (bagEl && bagEl.contains(a)) || e.defaultPrevented) return;
    var id = a.getAttribute('href');
    var target = id.length > 1 && $(id);
    if (!target) return;
    e.preventDefault();
    if (a.hasAttribute('data-tab')) setTab(a.getAttribute('data-tab'));

    var path = a.getAttribute('data-path');
    if (path === 'custom') {
      chooseWay('custom', pieceFromLink(a), a.getAttribute('data-qty-from'));
      goTo(target, id);
      return;
    }
    if (path === 'ready' || path === 'mto') {
      if (pieceFromLink(a)) {
        addPieceToBagFromLink(a);
        return;
      }
      if (path === 'ready') setTab('available');
      else setTab('designs');
      goTo($('#collection'), '#collection');
      return;
    }

    if (id === '#request') chooseWay('custom', null, null);
    goTo(target, id);
  });

  /* ---------- masthead: tone, hide on the way down, current section ---------- */
  var spy = ['top', 'ways', 'collection', 'about', 'request', 'close'];
  var lastY = window.scrollY || 0;
  var ticking = false;

  function updateNav() {
    var y = window.scrollY || 0;
    var menuOpen = document.body.classList.contains('menu-open') || document.body.classList.contains('bag-open');
    var topGate = 40;
    nav.classList.toggle('is-top', y < topGate && !menuOpen);
    nav.classList.toggle('is-solid', y >= topGate || menuOpen);

    if (menuOpen || nav.contains(document.activeElement) || y < window.innerHeight * .5) {
      nav.classList.remove('is-hidden');
    } else if (y > lastY + 6) {
      nav.classList.add('is-hidden');
    } else if (y < lastY - 6) {
      nav.classList.remove('is-hidden');
    }
    if (Math.abs(y - lastY) > 6) lastY = y;

    var probe = nav.offsetHeight + 8;
    var dark = false;
    $$('[data-tone="dark"]').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top <= probe && r.bottom >= probe) dark = true;
    });
    nav.classList.toggle('on-dark', dark && !menuOpen && y < topGate);

    var current = '';
    spy.forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var r = el.getBoundingClientRect();
      if (r.top <= probe + 60 && r.bottom > probe) current = id;
    });
    $$('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === current) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { updateNav(); ticking = false; });
  }, { passive: true });
  nav.addEventListener('focusin', function () { nav.classList.remove('is-hidden'); });

  /* ---------- quantity steppers (form and shop) ---------- */
  function clampQty(input) {
    var min = +input.min || 1;
    var max = +input.max || 99;
    var v = Math.round(+input.value);
    var next = Math.max(min, Math.min(max, isNaN(v) ? min : v));
    input.value = String(next);
    var wrap = input.closest('.qty, .stepper');
    if (wrap) {
      var minus = $('[data-qty="-1"]', wrap);
      var plus = $('[data-qty="1"]', wrap);
      if (minus) minus.disabled = next <= min;
      if (plus) plus.disabled = next >= max;
    }
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-qty]');
    if (!b || b.disabled) return;
    var wrap = b.closest('.qty, .stepper');
    var input = wrap && ($('.stepper__input', wrap) || $('input', wrap));
    if (!input) return;
    input.value = String((+input.value || 0) + (+b.getAttribute('data-qty')));
    clampQty(input);
  });
  document.addEventListener('change', function (e) {
    if (e.target.matches && e.target.matches('.qty input')) clampQty(e.target);
  });

  /* ---------- collection: tabs and the pieces for sale ---------- */
  var tabs = $$('[data-tab-btn]');
  var shopList = $('[data-shop]');
  var shopEmpty = $('[data-shop-empty]');
  var activeTab = '';

  function formatPrice(n) {
    var opts = STUDIO.currency ? { style: 'currency', currency: STUDIO.currency } : {};
    try { return new Intl.NumberFormat(lang() === 'ar' ? 'ar-u-nu-arab' : 'en', opts).format(n); } catch (e) { return String(n); }
  }

  function shopFigure(p, l) {
    var fig = document.createElement('figure');
    fig.className = 'item__frame';
    var alt = (p.alt && p.alt[l]) || p.name[l];
    var img;
    if (p.webp && p.webp800) {
      var picture = document.createElement('picture');
      var source = document.createElement('source');
      source.type = 'image/webp';
      source.srcset = p.webp800 + ' 800w, ' + p.webp + ' ' + (p.imageW || 1122) + 'w';
      source.sizes = '(min-width:1200px) 27rem, (min-width:900px) 26rem, 82vw';
      picture.appendChild(source);
      img = document.createElement('img');
      picture.appendChild(img);
      fig.appendChild(picture);
    } else {
      img = document.createElement('img');
      fig.appendChild(img);
    }
    img.src = p.image;
    img.alt = alt;
    if (p.imageW) img.width = p.imageW;
    if (p.imageH) img.height = p.imageH;
    img.loading = 'lazy';
    img.decoding = 'async';
    return fig;
  }

  function renderShop() {
    var l = lang();
    var t = COPY[l];
    shopList.innerHTML = '';
    var pieces = AVAILABLE.filter(function (p) { return p && p.stock > 0; });
    shopEmpty.hidden = pieces.length > 0;
    shopList.hidden = pieces.length === 0;
    pieces.forEach(function (p) {
      var li = document.createElement('li');
      li.className = 'item';
      var fig = shopFigure(p, l);
      var h = document.createElement('h3');
      h.className = 'item__name';
      h.textContent = p.name[l];
      var meta = document.createElement('p');
      meta.className = 'item__meta';
      var price = document.createElement('span');
      price.className = 'item__price';
      price.textContent = formatPrice(p.price);
      var left = document.createElement('span');
      left.className = 'ui';
      left.textContent = t.left(p.stock);
      meta.appendChild(price);
      meta.appendChild(left);
      var buy = document.createElement('div');
      buy.className = 'shop__buy';
      var qid = 'qty-' + p.id;
      buy.innerHTML =
        '<div class="stepper qty" role="group" aria-label="' + (l === 'ar' ? 'الكمية' : 'Quantity') + '">' +
          '<button type="button" class="stepper__btn qty__btn" data-qty="-1" aria-label="' + (l === 'ar' ? 'أقل' : 'Fewer') + '"><span aria-hidden="true">−</span></button>' +
          '<div class="stepper__field">' +
            '<input class="stepper__input" id="' + qid + '" type="number" inputmode="numeric" min="1" value="1" aria-label="' + (l === 'ar' ? 'الكمية' : 'Quantity') + '">' +
          '</div>' +
          '<button type="button" class="stepper__btn qty__btn" data-qty="1" aria-label="' + (l === 'ar' ? 'أكثر' : 'More') + '"><span aria-hidden="true">+</span></button>' +
        '</div>';
      var qtyInput = $('.stepper__input', buy) || $('input', buy);
      qtyInput.max = String(p.stock);
      qtyInput.setAttribute('dir', 'ltr');
      qtyInput.setAttribute('inputmode', 'numeric');
      clampQty(qtyInput);
      var reserve = document.createElement('a');
      reserve.className = 'btn';
      reserve.href = '#bag';
      reserve.textContent = t.reserve;
      reserve.setAttribute('data-path', 'ready');
      reserve.setAttribute('data-item-en', p.name.en);
      reserve.setAttribute('data-item-ar', p.name.ar);
      reserve.setAttribute('data-item-img', p.image);
      reserve.setAttribute('data-item-alt-en', (p.alt && p.alt.en) || p.name.en);
      reserve.setAttribute('data-item-alt-ar', (p.alt && p.alt.ar) || p.name.ar);
      if (p.imageW) reserve.setAttribute('data-item-w', String(p.imageW));
      if (p.imageH) reserve.setAttribute('data-item-h', String(p.imageH));
      reserve.setAttribute('data-stock', String(p.stock));
      reserve.setAttribute('data-qty-from', qid);
      buy.appendChild(reserve);
      li.appendChild(fig);
      li.appendChild(h);
      li.appendChild(meta);
      li.appendChild(buy);
      shopList.appendChild(li);
    });
  }
  renderShop();
  langListeners.push(renderShop);

  function revealPanel(panel) {
    if (!hasG) return;
    var parts = $$('.panel__lede, .item, .empty > *', panel).filter(function (el) { return el.offsetParent !== null; });
    gsap.fromTo(parts, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: .07, ease: 'expo.out', clearProps: 'transform,opacity' });
  }

  function setTab(name, focus) {
    if (name === activeTab) return;
    activeTab = name;
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-tab-btn') === name;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
      if (on && focus) t.focus();
    });
    if (colSeen) revealPanel($('#panel-' + name));
    if (hasG) ScrollTrigger.refresh();
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { setTab(t.getAttribute('data-tab-btn')); });
    t.addEventListener('keydown', function (e) {
      var step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step && e.key !== 'Home' && e.key !== 'End') return;
      e.preventDefault();
      if (root.dir === 'rtl') step = -step;
      var n = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + step + tabs.length) % tabs.length;
      setTab(tabs[n].getAttribute('data-tab-btn'), true);
    });
  });

  function initColCarousels() {
    $$('.col .items').forEach(function (track) {
      if (track.dataset.colCarousel === '1') return;
      track.dataset.colCarousel = '1';
      var dragging = false;
      var moved = false;
      var startX = 0;
      var scroll0 = 0;
      track.addEventListener('pointerdown', function (e) {
        if (e.button !== 0 || e.target.closest('a, button, input, textarea, select, label')) return;
        dragging = true;
        moved = false;
        startX = e.clientX;
        scroll0 = track.scrollLeft;
        track.classList.add('is-dragging');
      });
      track.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        var dx = e.clientX - startX;
        if (Math.abs(dx) > 4) moved = true;
        track.scrollLeft = scroll0 - dx;
      });
      function endDrag() {
        if (!dragging) return;
        dragging = false;
        track.classList.remove('is-dragging');
      }
      track.addEventListener('pointerup', endDrag);
      track.addEventListener('pointercancel', endDrag);
      track.addEventListener('click', function (e) {
        if (moved && e.target.closest('a')) {
          e.preventDefault();
          moved = false;
        }
      }, true);
    });
  }
  initColCarousels();

  var colSeen = !hasG;
  setTab(AVAILABLE.some(function (p) { return p && p.stock > 0; }) ? 'available' : 'designs');

  /* ---------- request form ---------- */
  var form = $('#inquiry');
  var done = $('#inquiryDone');
  var again = $('#inquiryAgain');
  var noteLine = $('[data-form-note]');
  var doneLine = $('[data-done-text]');
  var fields = {
    name: $('#inqName'),
    contact: $('#inqContact'),
    note: $('#inqNote'),
    qty: $('#inqQty')
  };
  var errorsShown = {};

  function pathValue() {
    return 'custom';
  }
  function kindValue() {
    var c = $('input[name="kind"]:checked', form);
    return c ? c.value : '';
  }

  function channel() { return digits(STUDIO.whatsapp) ? 'wa' : STUDIO.email ? 'mail' : 'off'; }

  function syncWay() {
    fields.note.placeholder = copy().placeholder.custom;
  }

  function pieceFromLink(a) {
    if (!a || !a.hasAttribute('data-item-en')) return null;
    var item = {
      en: a.getAttribute('data-item-en'),
      ar: a.getAttribute('data-item-ar') || a.getAttribute('data-item-en'),
      path: a.getAttribute('data-path') || 'mto',
      stock: +a.getAttribute('data-stock') || 0
    };
    var imgSrc = a.getAttribute('data-item-img');
    var imgW = +a.getAttribute('data-item-w') || 0;
    var imgH = +a.getAttribute('data-item-h') || 0;
    var altEn = a.getAttribute('data-item-alt-en') || '';
    var altAr = a.getAttribute('data-item-alt-ar') || '';
    var round = a.hasAttribute('data-item-round');
    var card = a.closest('.item');
    if (!imgSrc && card) {
      var im = card.querySelector('.item__frame img') || card.querySelector('img');
      if (im) {
        imgSrc = im.currentSrc || im.getAttribute('src');
        imgW = im.naturalWidth || +im.getAttribute('width') || imgW;
        imgH = im.naturalHeight || +im.getAttribute('height') || imgH;
        altEn = im.alt || altEn;
        altAr = im.getAttribute('data-ar-alt') || altAr;
        round = round || !!card.querySelector('.item__frame--round');
      }
    }
    if (imgSrc) {
      item.image = imgSrc;
      item.ratio = imgW && imgH ? imgW / imgH : 0.8;
      item.altEn = altEn;
      item.altAr = altAr;
      item.round = round;
    }
    return item;
  }

  function chooseWay(path, item, qtyFrom) {
    if (form.hidden || path !== 'custom') return;
    var src = qtyFrom && document.getElementById(qtyFrom);
    if (src) { fields.qty.value = src.value; clampQty(fields.qty); }
    syncWay();
  }

  function showError(key, on) {
    var el = fields[key];
    var box = el.closest('.field');
    var old = $('.field__err', box);
    if (old) old.remove();
    box.classList.toggle('is-bad', !!on);
    el.removeAttribute('aria-describedby');
    el.removeAttribute('aria-invalid');
    errorsShown[key] = !!on;
    if (!on) return;
    var p = document.createElement('p');
    p.className = 'field__err';
    p.id = 'err-' + key;
    p.textContent = copy().errors[key];
    box.appendChild(p);
    el.setAttribute('aria-describedby', p.id);
    el.setAttribute('aria-invalid', 'true');
  }

  function validate() {
    var bad = {
      name: !fields.name.value.trim(),
      contact: digits(fields.contact.value).length < 7,
      note: fields.note.value.trim().length < 8
    };
    var firstBad = null;
    Object.keys(bad).forEach(function (k) {
      showError(k, bad[k]);
      if (bad[k] && !firstBad) firstBad = k;
    });
    if (firstBad) {
      fields[firstBad].focus();
      return false;
    }
    return true;
  }

  function writeFormCopy() {
    if (noteLine) noteLine.textContent = copy().note[channel()];
    if (doneLine) doneLine.textContent = copy().done[channel() === 'off' ? 'off' : 'sent'];
    fields.note.placeholder = copy().placeholder.custom;
    Object.keys(errorsShown).forEach(function (k) { if (errorsShown[k]) showError(k, true); });
  }
  langListeners.push(writeFormCopy);

  ['name', 'contact', 'note'].forEach(function (k) {
    fields[k].addEventListener('input', function () { if (errorsShown[k]) showError(k, false); });
  });

  function compose(d) {
    var m = copy().msg;
    var lines = [m.head, '', m.path + ': ' + m.paths[d.path]];
    if (d.item) lines.push(m.item + ': ' + d.item);
    if (d.kind) lines.push(m.kind + ': ' + m.kinds[d.kind]);
    lines.push(m.qty + ': ' + d.qty, m.name + ': ' + d.name, m.contact + ': ' + d.contact);
    if (d.note) lines.push('', d.note);
    return lines.join('\n');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) return;
    clampQty(fields.qty);
    var data = {
      path: 'custom',
      item: '',
      kind: kindValue(),
      qty: fields.qty.value,
      name: fields.name.value.trim(),
      contact: fields.contact.value.trim(),
      note: fields.note.value.trim(),
      lang: lang()
    };
    try { sessionStorage.setItem(NOTE_KEY, JSON.stringify(data)); } catch (err) {}
    var text = compose(data);
    var via = channel();
    if (via === 'wa') {
      window.open('https://wa.me/' + digits(STUDIO.whatsapp) + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    } else if (via === 'mail') {
      window.location.href = 'mailto:' + STUDIO.email +
        '?subject=' + encodeURIComponent(copy().msg.head) + '&body=' + encodeURIComponent(text);
    }
    form.hidden = true;
    done.hidden = false;
    if (hasG) {
      gsap.from('.form__done > *', { y: 14, opacity: 0, duration: .9, stagger: .07, ease: 'expo.out' });
    }
    $('h3', done).focus();
    if (hasG) ScrollTrigger.refresh();
  });

  again.addEventListener('click', function () {
    form.reset();
    Object.keys(errorsShown).forEach(function (k) { if (errorsShown[k]) showError(k, false); });
    syncWay();
    done.hidden = true;
    form.hidden = false;
    fields.name.focus();
    if (hasG) ScrollTrigger.refresh();
  });

  syncWay();

  /* ---------- motion ---------- */
  function initMotion() {
    var first = $('.hero__word--first');
    var last = $('.hero__word--last');
    gsap.set(first, { clipPath: 'inset(-40% 100% -40% 0%)', x: -30 });
    gsap.set(last, { clipPath: 'inset(-40% 0% -40% 100%)', x: 30 });
    gsap.set('.hero__disc', { scale: .84, opacity: 0 });
    gsap.set('.hero__spin', { rotate: -80 });
    gsap.set(['.hero__latin', '.hero__foot > *'], { y: 18, opacity: 0 });
    gsap.set('.nav__menu, .nav__mark, .nav__bag', { y: -8, opacity: 0 });
    root.classList.add('ready');

    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .to('.nav__menu, .nav__mark, .nav__bag', { y: 0, opacity: 1, duration: 1, stagger: .04 }, 0)
      .to('.hero__disc', { scale: 1, opacity: 1, duration: 2 }, .1)
      .to('.hero__spin', { rotate: 0, duration: 2.4 }, .1)
      .to(first, { clipPath: 'inset(-40% 0% -40% 0%)', x: 0, duration: 1.6 }, .55)
      .to(last, { clipPath: 'inset(-40% 0% -40% 0%)', x: 0, duration: 1.6 }, .68)
      .to('.hero__latin', { y: 0, opacity: 1, duration: 1.1 }, .95)
      .to('.hero__foot > *', { y: 0, opacity: 1, duration: 1.1, stagger: .08 }, 1.05)
      .add(function () { gsap.set([first, last], { clearProps: 'clipPath' }); });

    /* the plate keeps turning, like a piece on a banding wheel */
    gsap.to('.hero__disc', {
      rotate: 48, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .8 }
    });
    gsap.fromTo('.close__disc', { rotate: -40 }, {
      rotate: 30, ease: 'none',
      scrollTrigger: { trigger: '.close__name', start: 'top bottom', end: 'bottom top', scrub: .8 }
    });
    gsap.from('.close__word', {
      opacity: 0, yPercent: 25, duration: 1.4, stagger: .12, ease: 'expo.out',
      scrollTrigger: { trigger: '.close__name', start: 'top 85%', once: true }
    });
    gsap.from('.close__ways li', {
      opacity: 0, y: 24, duration: 1.1, stagger: .09, ease: 'expo.out',
      scrollTrigger: { trigger: '.close__ways', start: 'top 85%', once: true }
    });
    gsap.from('.ftr > *', {
      opacity: 0, y: 14, duration: .95, stagger: .07, ease: 'expo.out',
      scrollTrigger: { trigger: '.ftr', start: 'top 94%', once: true }
    });
    gsap.to('.seal__ring', {
      rotate: 120, ease: 'none',
      scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'bottom top', scrub: 1 }
    });
    var momentImg = $('.moment__frame img');
    if (momentImg) {
      gsap.fromTo(momentImg, { yPercent: -6 }, {
        yPercent: 6, ease: 'none',
        scrollTrigger: { trigger: '.moment', start: 'top bottom', end: 'bottom top', scrub: .9 }
      });
    }

    /* the three ways arrive one after another, so they read as a sequence of equals */
    $$('[data-reveal="img"]').forEach(function (el) {
      var img = $('img', el);
      var way = el.closest('.way');
      var delay = way ? $$('.way').indexOf(way) * .14 : 0;
      var tl = gsap.timeline({ scrollTrigger: { trigger: way ? '.ways__list' : el, start: 'top 82%', once: true }, delay: delay });
      tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut',
        onComplete: function () { gsap.set(el, { clearProps: 'clipPath' }); }
      });
      if (img) tl.from(img, { scale: 1.18, duration: 1.8, ease: 'expo.out', clearProps: 'transform' }, .25);
    });

    $$('[data-reveal="text"]').forEach(function (el) {
      gsap.from(el, {
        y: 26, opacity: 0, duration: 1.2, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true }
      });
    });

    ScrollTrigger.create({
      trigger: '.col', start: 'top 70%', once: true,
      onEnter: function () { colSeen = true; revealPanel($('#panel-' + activeTab)); }
    });

    window.addEventListener('load', function () { ScrollTrigger.refresh(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  }

  if (hasG) initMotion();
  else root.classList.add('ready');

  /* ---------- footer contacts (only verified values are shown) ---------- */
  var wa = $('[data-contact="whatsapp"]');
  if (wa && digits(STUDIO.whatsapp)) {
    wa.href = 'https://wa.me/' + digits(STUDIO.whatsapp);
    wa.rel = 'noopener';
    wa.hidden = false;
  }
  var ig = $('[data-contact="instagram"]');
  if (ig && STUDIO.instagram) {
    var handle = STUDIO.instagram.replace(/^@/, '');
    ig.href = 'https://www.instagram.com/' + encodeURIComponent(handle) + '/';
    ig.textContent = '@' + handle;
    ig.rel = 'noopener';
    ig.hidden = false;
  }
  var mail = $('[data-contact="email"]');
  if (mail && STUDIO.email) {
    mail.href = 'mailto:' + STUDIO.email;
    mail.textContent = STUDIO.email;
    mail.hidden = false;
  }
  var year = $('[data-year]');
  if (year) {
    var y = String(new Date().getFullYear());
    year.textContent = y.replace(/\d/g, function (d) { return INDIC[d]; });
  }

  applyLang('ar', true);
  updateNav();
  labelMenu();
})();
