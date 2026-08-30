window.__pageLogic = function (DCLogic, React) {
const EXPO = 'cubic-bezier(.16,1,.3,1)';

class Component extends DCLogic {
  state = { lightbox: null, index: 0 };

  componentDidMount() {
    this._runLoader();
    this._mountReveals();
    this._mountCursor();
    this._mountRails();
    this._mountCollage();
    this._mountSmoothScroll();
    if (!window.matchMedia('(hover: none)').matches) this._mountMagnets();
  }

  _mountCollage() {
    const els = Array.prototype.slice.call(document.querySelectorAll('[data-float]'));
    if (!els.length) return;
    const items = els.map((el) => ({
      el,
      depth: parseFloat(el.dataset.depth) || 0.03,
      rot: parseFloat(el.dataset.rot) || 0,
      amp: parseFloat(el.dataset.amp) || 5,
      period: parseFloat(el.dataset.period) || 9000,
      phase: parseFloat(el.dataset.phase) || 0,
      x: 0, y: 0,
    }));
    const touch = window.matchMedia('(hover: none)').matches;
    let tx = 0, ty = 0;
    if (!touch) {
      this._collageMove = (e) => {
        tx = e.clientX - window.innerWidth / 2;
        ty = e.clientY - window.innerHeight / 2;
      };
      window.addEventListener('mousemove', this._collageMove, { passive: true });
    }
    const frame = (t) => {
      items.forEach((it) => {
        it.x += (tx * it.depth - it.x) * 0.055;
        it.y += (ty * it.depth - it.y) * 0.055;
        const bob = Math.sin(t / it.period * Math.PI * 2 + it.phase) * it.amp;
        it.el.style.transform = 'translate3d(' + it.x.toFixed(2) + 'px,' + (it.y + bob).toFixed(2) + 'px,0) rotate(' + it.rot + 'deg)';
      });
      this._collageRaf = requestAnimationFrame(frame);
    };
    this._collageRaf = requestAnimationFrame(frame);
  }

  _mountSmoothScroll() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const scrollerFor = (el) => {
      let n = el.parentElement;
      while (n && n !== document.body) {
        const s = getComputedStyle(n);
        if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(s.overflowY)) return n;
        n = n.parentElement;
      }
      const de = document.scrollingElement || document.documentElement;
      if (de && de.scrollHeight > de.clientHeight + 1) return de;
      if (document.body.scrollHeight > document.body.clientHeight + 1) return document.body;
      return de || document.body;
    };
    const glide = (scroller, to) => {
      const from = scroller.scrollTop;
      const max = scroller.scrollHeight - scroller.clientHeight;
      const dest = Math.max(0, Math.min(max, to));
      const dist = dest - from;
      if (Math.abs(dist) < 2) return;
      const dur = Math.min(1500, Math.max(650, Math.abs(dist) * 0.55));
      const t0 = performance.now();
      const prev = scroller.style.scrollBehavior;
      scroller.style.scrollBehavior = 'auto';
      cancelAnimationFrame(this._glideRaf);
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        scroller.scrollTop = from + dist * ease(p);
        if (p < 1) this._glideRaf = requestAnimationFrame(step);
        else scroller.style.scrollBehavior = prev;
      };
      this._glideRaf = requestAnimationFrame(step);
    };
    this._onAnchorClick = (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const nav = document.querySelector('.site-nav');
      const offset = (nav ? nav.getBoundingClientRect().height : 0) + 18;
      const drawerOpen = document.querySelector('.nav-drawer.open');
      const go = () => {
        const scroller = scrollerFor(target);
        const base = scroller === document.body || scroller === document.documentElement || scroller === document.scrollingElement
          ? scroller.scrollTop
          : scroller.scrollTop - scroller.getBoundingClientRect().top;
        glide(scroller, target.getBoundingClientRect().top + base - offset);
      };
      if (drawerOpen) { this._setNav(false); setTimeout(go, 260); } else { go(); }
      if (history.replaceState) history.replaceState(null, '', '#' + id);
    };
    document.addEventListener('click', this._onAnchorClick);
  }

  _runLoader() {
    const loader = document.getElementById('loader');
    const count = document.getElementById('loader-count');
    const dot = document.getElementById('loader-dot');
    const page = document.getElementById('page');
    const show = () => { if (page) page.style.visibility = 'visible'; document.documentElement.style.overflow = ''; };
    if (!loader) { show(); return; }
    if (sessionStorage.getItem('talya-loaded') === '1') { loader.remove(); show(); this._playHero(0); return; }
    document.documentElement.style.overflow = 'hidden';
    window.scrollTo(0, 0);
    let n = 0;
    const tick = () => {
      n = Math.min(100, n + Math.random() * 9 + 3);
      if (count) count.textContent = Math.round(n) + '%';
      if (n < 100) { this._t = setTimeout(tick, 55); return; }
      if (dot) { dot.style.animation = 'none'; dot.style.transform = 'scale(2.4)'; }
      this._t = setTimeout(() => {
        show();
        loader.style.clipPath = 'circle(0% at 50% 50%)';
        sessionStorage.setItem('talya-loaded', '1');
        this._t = setTimeout(() => loader.remove(), 1200);
        this._playHero(180);
      }, 520);
    };
    this._t = setTimeout(tick, 260);
  }

  _playHero(base) {
    document.querySelectorAll('[data-line]').forEach((el, i) => {
      el.style.transition = `transform 1s ${EXPO} ${base + i * 110}ms`;
      requestAnimationFrame(() => { el.style.transform = 'translateY(0)'; });
    });
  }

  _mountReveals() {
    this._observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const group = el.closest('[data-stagger]');
        const i = group ? Array.prototype.indexOf.call(group.children, el) : 0;
        const rail = el.closest('[data-rail]');
        const d = rail ? Math.min(i, 3) * 90 : i * 95;
        el.style.transition = `opacity .8s ${EXPO} ${d}ms, transform .9s ${EXPO} ${d}ms`;
        el.style.opacity = '1';
        el.style.transform = 'translateY(0) scale(1)';
        this._observer.unobserve(el);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach((el) => this._observer.observe(el));
  }

  _mountRails() {
    this._railCleanup = [];
    document.querySelectorAll('[data-rail]').forEach((rail) => {
      const bar = rail.parentElement && rail.parentElement.querySelector('[data-railbar]');
      const fill = bar && bar.querySelector('[data-railbar-fill]');
      const dot = bar && bar.querySelector('[data-railbar-dot]');
      const track = fill && fill.parentElement;

      const sync = () => {
        const max = rail.scrollWidth - rail.clientWidth;
        if (!fill || !track) return;
        if (max <= 1) { if (bar) bar.style.display = 'none'; return; }
        const ratio = Math.max(0.12, rail.clientWidth / rail.scrollWidth);
        const p = Math.min(1, Math.max(0, rail.scrollLeft / max));
        fill.style.width = (ratio * 100) + '%';
        fill.style.transform = 'translateX(' + (p * (track.clientWidth * (1 - ratio))) + 'px)';
        if (dot) dot.style.background = p > 0.98 ? 'var(--accent)' : 'var(--accent-pale)';
      };

      let down = false, startX = 0, startLeft = 0, moved = 0;
      const onDown = (e) => {
        if (e.pointerType !== 'mouse') return;
        down = true; moved = 0; startX = e.clientX; startLeft = rail.scrollLeft;
        rail.style.scrollSnapType = 'none';
      };
      const onMove = (e) => {
        if (!down) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > moved) moved = Math.abs(dx);
        rail.scrollLeft = startLeft - dx;
      };
      const onUp = () => {
        if (!down) return;
        down = false;
        rail.style.scrollSnapType = 'x mandatory';
      };
      const onClick = (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } };
      const onWheel = (e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.shiftKey) return;
        rail.scrollLeft += e.deltaY;
        e.preventDefault();
      };

      rail.addEventListener('scroll', sync, { passive: true });
      rail.addEventListener('pointerdown', onDown);
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      rail.addEventListener('click', onClick, true);
      rail.addEventListener('wheel', onWheel, { passive: false });
      window.addEventListener('resize', sync);
      requestAnimationFrame(sync);

      this._railCleanup.push(() => {
        rail.removeEventListener('scroll', sync);
        rail.removeEventListener('pointerdown', onDown);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        rail.removeEventListener('click', onClick, true);
        rail.removeEventListener('wheel', onWheel);
        window.removeEventListener('resize', sync);
      });
    });
  }

  _setNav = (open) => {
    const drawer = document.querySelector('.nav-drawer');
    const toggle = document.querySelector('.nav-toggle');
    if (!drawer || !toggle) return;
    drawer.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('nav-locked', open);
  };

  _mountCursor() {
    if (window.matchMedia('(hover: none)').matches) return;
    const dot = document.createElement('div');
    dot.style.cssText = 'position:fixed;top:0;left:0;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:var(--accent);pointer-events:none;z-index:9998;opacity:0;display:flex;align-items:center;justify-content:center;transition:width .35s ' + EXPO + ',height .35s ' + EXPO + ',margin .35s ' + EXPO + ',opacity .25s ease;';
    const label = document.createElement('span');
    label.style.cssText = 'font-family:var(--font-body);font-size:.62rem;letter-spacing:.14em;text-transform:uppercase;color:#fff;opacity:0;transition:opacity .25s ease;';
    label.textContent = 'View';
    dot.appendChild(label);
    document.body.appendChild(dot);

    let x = window.innerWidth / 2, y = window.innerHeight / 2, cx = x, cy = y, raf;
    const loop = () => { cx += (x - cx) * 0.22; cy += (y - cy) * 0.22; dot.style.transform = `translate(${cx}px, ${cy}px)`; raf = requestAnimationFrame(loop); };
    loop();

    const move = (e) => { x = e.clientX; y = e.clientY; dot.style.opacity = '1'; };
    const over = (e) => {
      const t = e.target;
      const onCard = !!(t.closest && t.closest('[data-card]'));
      const onLink = !!(t.closest && t.closest('a, button'));
      const size = onCard ? 84 : onLink ? 34 : 12;
      dot.style.width = size + 'px';
      dot.style.height = size + 'px';
      dot.style.margin = `${-size / 2}px 0 0 ${-size / 2}px`;
      label.style.opacity = onCard ? '1' : '0';
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    this._cursorCleanup = () => { cancelAnimationFrame(raf); window.removeEventListener('mousemove', move); window.removeEventListener('mouseover', over); dot.remove(); };
  }

  _mountMagnets() {
    this._magnetHandlers = [];
    document.querySelectorAll('.btn-primary, .btn-ghost, .nav-cta').forEach((el) => {
      const onMove = (e) => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`; };
      const onLeave = () => { el.style.transform = ''; };
      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
      this._magnetHandlers.push([el, onMove, onLeave]);
    });
  }

  componentWillUnmount() {
    clearTimeout(this._t);
    if (this._glideRaf) cancelAnimationFrame(this._glideRaf);
    if (this._onAnchorClick) document.removeEventListener('click', this._onAnchorClick);
    if (this._collageRaf) cancelAnimationFrame(this._collageRaf);
    if (this._collageMove) window.removeEventListener('mousemove', this._collageMove);
    document.documentElement.style.overflow = '';
    if (this._observer) this._observer.disconnect();
    if (this._cursorCleanup) this._cursorCleanup();
    if (this._railCleanup) this._railCleanup.forEach((fn) => fn());
    document.body.classList.remove('nav-locked');
    if (this._magnetHandlers) this._magnetHandlers.forEach(([el, m, l]) => { el.removeEventListener('mousemove', m); el.removeEventListener('mouseleave', l); });
  }

  openGallery = (item) => this.setState({ lightbox: item, index: 0 });
  closeGallery = () => this.setState({ lightbox: null });
  setIndex = (i) => this.setState({ index: i });

  renderVals() {
    const RAW_PROJECTS = [
      { key: 'vessels', title: 'Vessels', page: 'vessels.html', tags: ['UX/UI', 'Service Design'], oneliner: "A mobile app enabling users to explore and book available on-water vessels for tourism, water sports and events.", partner: 'w/ Accenture · METU ID402', year: 2024, cover: 'assets/vessels/product-hero.jpg' },
      { key: 'velocity', title: 'Velocity', page: 'velocity.html', tags: ['Transportation', 'Branding'], oneliner: "An innovative, digitalized approach to Turkey's dolmuş buses — rethinking comfort, navigation and payment.", partner: 'w/ Anadolu Isuzu · METU ID401', year: 2023, cover: 'assets/velocity/product-hero.jpg' },
      { key: 'bruquette', title: 'Briquette Press', page: 'briquette-press.html', tags: ['Circular Design', 'Sustainability'], oneliner: 'A circular solution for household waste — a briquette press that turns residual material into reusable fuel.', partner: 'Academy of Fine Arts, Gdańsk', year: 2023, cover: 'assets/bruquette/pg-30.jpg' },
      { key: 'cita', title: 'Cita', page: 'cita.html', tags: ['Urban Design', 'Lighting'], oneliner: 'A cohesive family of lighting products and street furniture restoring visual harmony to Ankara Citadel.', partner: 'w/ Hepar · METU ID403', year: 2023, cover: 'assets/cita/product-card.png' },
    ];
    const RAW_GRAPHICS = [
      { key: 'vinyl', title: 'Vinyl', description: "A new visual look for Beyoncé's album releases.", meta: 'Communication Design · 2023', cover: 'assets/graphic/pg-40.jpg', pages: ['assets/graphic/pg-40.jpg'] },
      { key: 'zine', title: 'Zine', description: 'An art hero — a tribute zine for Zeki Müren.', meta: 'Communication Design · 2023', cover: 'assets/graphic/pg-41.jpg', pages: ['assets/graphic/pg-41.jpg'] },
      { key: 'map', title: 'Map', description: 'An illustrated map — where to chill in Gdańsk.', meta: 'Illustration · 2023', cover: 'assets/graphic/pg-42.jpg', pages: ['assets/graphic/pg-42.jpg'] },
      { key: 'itsy', title: 'Itsy', description: 'A mascot for the education center at the Gdańsk City Museum, with Asp Gdańsk.', meta: 'Design for Culture · 2023', pos: 'itsy', cover: 'assets/graphic/pg-43.jpg', pages: ['assets/graphic/pg-43.jpg','assets/graphic/pg-44.jpg'] },
      { key: 'bliscy', title: 'Bliscy', description: 'An orientation event identity assisting Ukrainian refugees in Poland, with Asp Gdańsk.', meta: 'Design for Culture · 2023', cover: 'assets/graphic/pg-45.jpg', pages: ['assets/graphic/pg-45.jpg','assets/graphic/pg-46.jpg'] },
      { key: 'awards', title: 'Awards', description: 'A voting website for the Social Media Awards, with the IEEE METU Student Branch.', meta: 'Media & Design Committee · 2021', cover: 'assets/graphic/pg-47.jpg', pages: ['assets/graphic/pg-47.jpg'] },
    ];
    const RAW_BRANDING = [
      { title: 'Orin Co.', page: 'orin.html', tags: ['Brand Identity', 'Visual System'], oneliner: 'The identity Best chose for its new import venture — a concentric ripple mark built around "Origin made simple."', partner: 'Best A.Ş. · Import venture', detail: 'Selected & Live', cover: 'assets/graphic/branding/shared-05-family-card.jpg', alt: 'Orin Co. business card in gold with the Best endorsement card behind it' },
      { title: 'Dome', page: 'dome.html', tags: ['Brand Identity', 'Concept'], oneliner: 'The alternate direction for the same brief — shelter and structure, built on an architectural wordmark and "Sheltering Innovation."', partner: 'Best A.Ş. · Import venture', detail: 'Unselected', cover: 'assets/graphic/branding/dome-06-display.jpg', alt: 'Dome cards tiled in a diagonal grid — wordmark cards alternating with blue wave-pattern cards' },
      { title: 'Best', page: 'best.html', tags: ['Parent Brand', 'Endorsement Mark'], oneliner: 'The diversified holding company behind Orin — restaurant, tourism, construction, food, industry and trade, carried by a single ring mark.', partner: 'Six sectors, one holding', detail: 'Parent Brand', cover: 'assets/graphic/branding/best-06-display.jpg', alt: 'Best business card in gold leaning against pale textured blocks' },
      { title: 'NAILON', page: 'nailon.html', tags: ['Brand Identity', 'Packaging'], oneliner: 'A semi-cured gel nail brand built on a quiet, editorial identity — marbled motion instead of category-typical pastel sweetness.', partner: 'Beauty · Nail care', detail: 'Live', cover: 'assets/graphic/branding/nailon-07-card.jpg', alt: 'Stacked NAILON business cards with marbled front panels' },
    ];

    const RAW_STRATEGY = [
      { title: 'A Cappuccino War in Berlin', page: 'lap-coffee.html', tags: ['Brand Strategy', 'Consumer Research'], oneliner: "A brand strategy analysis of LAP Coffee — Berlin's cheapest cappuccino and its collision with the city it's expanding into.", partner: 'Innovation Design Management · Team of 5', detail: 'Brand Strategy', cover: 'assets/strategy/lap/01-cover-crop.jpg', alt: 'A Cappuccino War in Berlin — illustrated title slide' },
      { title: 'Nourish', page: 'nourish.html', tags: ['Business Model', 'Service Design'], oneliner: '“Eat with confidence” — a business model for rebuilding trust in everyday food decisions, not another calorie tracker.', partner: 'Business Model Design · Team of 6', detail: 'Concept', cover: 'assets/strategy/nourish/02-app-hero.jpg', alt: 'Nourish app screens on a green background' },
      { title: 'The Civic Organization Canvas', page: 'civic-canvas.html', tags: ['Strategy', 'Organizational Design'], oneliner: "Can Olivetti's coherence become a method? A nine-dimension canvas for checking whether a company's stated purpose shows up in its people, products, spaces, governance and numbers.", partner: 'Managing Change by Design · Team of 2', detail: 'Framework', cover: 'assets/strategy/civic-canvas/canvas-a3.png', alt: 'The Civic Organization Canvas — A3 printable canvas' },
      { title: 'The Good Plastic Company', page: 'good-plastic.html', tags: ['Product Strategy', 'Circular Systems'], oneliner: 'Making existing plastic 100% good, with Polygood® — a product strategy turning invisible recycling into visible, credited contribution.', partner: 'Product Strategy · Team of 5', detail: 'Product Strategy', cover: 'assets/strategy/good-plastic/panels-hero.png', alt: 'Recycled polystyrene panels in colour' },
      { title: 'Corporate Artisan Hub', page: 'corporate-artisan.html', tags: ['Strategy', 'Business Model'], oneliner: 'From degrees to craft-based skill identity — a hybrid education, apprenticeship and talent-pipeline institution built on guild logic.', partner: 'Business Model & Management · Individual project', detail: 'Business Idea', cover: 'assets/strategy/corporate-artisan/photo-offices.png', alt: 'Office floors seen through a glass facade' },
    ];

    const projects = RAW_PROJECTS.map((p) => ({ ...p, onOpen: () => { window.location.href = p.page; } }));
    const graphics = RAW_GRAPHICS.map((g) => ({ ...g, alt: g.alt || g.title, fit: g.fit || 'cover', pos: g.pos || 'center', onOpen: () => this.openGallery(g) }));
    const lb = this.state.lightbox;

    return {
      navLinks: [{ label: 'Work', href: '#work' }, { label: 'Branding', href: '#branding' }, { label: 'Strategy', href: '#strategy' }, { label: 'About', href: 'about.html' }, { label: 'Contact', href: '#contact' }],
      toggleNav: () => this._setNav(!document.querySelector('.nav-drawer').classList.contains('open')),
      closeNav: () => this._setNav(false),
      contactLinks: [
        { icon: '✉', label: 'eylultalya@gmail.com', href: 'mailto:eylultalya@gmail.com' },
        { icon: 'in', label: 'linkedin.com/in/talyayucel', href: 'https://www.linkedin.com/in/talyayucel/' },
        { icon: 'Be', label: 'behance.net/talyaycel', href: 'https://www.behance.net/talyaycel' },
      ],
      projects,
      graphics,
      branding: RAW_BRANDING.map((b) => ({ ...b, onOpen: () => { window.location.href = b.page; } })),
      strategy: RAW_STRATEGY.map((s) => ({ ...s, year: s.detail, onOpen: () => { window.location.href = s.page; } })),
      lightboxOpen: !!lb,
      lbImages: lb ? lb.pages : [],
      lbTitle: lb ? lb.title : '',
      lbIndex: this.state.index,
      onIndexChange: this.setIndex,
      onClose: this.closeGallery,
    };
  }
}
  return Component;
};
