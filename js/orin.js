window.__pageLogic = function (DCLogic, React) {
const ALL = [
  { src: 'assets/graphic/branding/orin-01-hero-lockup.jpg', alt: 'Orin Co. primary lockup with the tagline Origin made simple.' },
  { src: 'assets/graphic/branding/orin-02-banner.jpg', alt: 'Orin mark scaled up as a gold banner graphic' },
  { src: 'assets/graphic/branding/orin-03-photo.jpg', alt: 'Concentric plaster relief forms echoing the ripple mark' },
  { src: 'assets/graphic/branding/orin-04-badges.jpg', alt: 'Orin badge variations — coloured and black-and-white' },
  { src: 'assets/graphic/branding/shared-05-family-card.jpg', alt: 'Orin and Best business cards on concrete steps' },
  { src: 'assets/graphic/branding/orin-07-badges-outlined.jpg', alt: 'Outlined builds of the Orin badge on gold and white' },
  { src: 'assets/graphic/branding/orin-08-logo-analysis.jpg', alt: 'Logo analysis — construction and clear-space measurements for the Orin Co. lockup' },
  { src: 'assets/graphic/branding/orin-09-foundations.jpg', alt: 'Typeface and colour palette page — Zain weights and the four brand colours' },
  { src: 'assets/graphic/branding/orin-10-lockups-dark.jpg', alt: 'Orin Co. lockup reversed on black and on light grey' },
  { src: 'assets/graphic/branding/orin-11-pattern.jpg', alt: 'Ripple mark tiled as a gold pattern on white' },
  { src: 'assets/graphic/branding/orin-12-pattern-gold.jpg', alt: 'Ripple mark tiled in white on a gold ground' },
  { src: 'assets/graphic/branding/orin-13-pattern-s.jpg', alt: 'The mark unrolled into a repeating S-curve pattern' },
  { src: 'assets/graphic/branding/orin-14-catalogue-cover.jpg', alt: 'Visuals catalogue cover — the ripple mark oversized with Catalogue set on a curve' },
  { src: 'assets/graphic/branding/orin-15-catalogue-spread-a.jpg', alt: 'Catalogue spread — quarter-ring bleeding off the left edge beside a topic column' },
  { src: 'assets/graphic/branding/orin-16-catalogue-spread-b.jpg', alt: 'Catalogue spread — reversed gold page with the wordmark and a text column' },
  { src: 'assets/graphic/branding/orin-17-catalogue-spread-c.jpg', alt: 'Catalogue spread — centred ring framing a short block of key information' },
];

class Component extends DCLogic {
  state = { lb: null, index: 0 };

  componentDidMount() {
    this._observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.style.transition = 'opacity .7s ease, transform .7s ease';
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        this._observer.unobserve(entry.target);
      });
    }, { threshold: 0.06 });
    document.querySelectorAll('[data-reveal]').forEach((el) => this._observer.observe(el));
  }

  componentWillUnmount() { if (this._observer) this._observer.disconnect(); }

  open = (index) => this.setState({ lb: true, index });
  setIndex = (i) => this.setState({ index: i });
  close = () => this.setState({ lb: null });

  renderVals() {
    const srcs = ALL.map((a) => a.src);
    return {
      taglines: [
        'Origin Made Simple',
        'From Source to Shelf',
        'Bringing Origin Closer',
        'Simply Imported',
        'The Source, Simplified',
        'Every Good Has an Origin',
        'Straight from Origin',
        'Trade, Made Plain',
        'Origin, Delivered',
        'Where Goods Begin',
      ].map((line, i) => ({ n: String(i + 1).padStart(2, '0'), line })),
      weights: [
        { sample: 'Orin Co.', label: 'Zain 200 · Extralight' },
        { sample: 'Orin Co.', label: 'Zain 400 · Regular' },
        { sample: 'Orin Co.', label: 'Zain 700 · Bold' },
        { sample: 'Orin Co.', label: 'Zain 900 · Black' },
      ],
      palette: [
        { name: 'Goldenrod', hex: '#C29503' },
        { name: 'Dark Charcoal', hex: '#3F3F3F' },
        { name: 'Gainsboro', hex: '#D9D9D9' },
        { name: 'White', hex: '#FFFFFF' },
      ],
      thumbs: ALL.map((a, i) => ({ ...a, label: (i + 1) + '/' + ALL.length, onOpen: () => this.open(i) })),
      c0: () => this.open(2),
      m0: () => this.open(3),
      m1: () => this.open(5),
      m2: () => this.open(6),
      m3: () => this.open(9),
      u0: () => this.open(4),
      k0: () => this.open(12),
      k1: () => this.open(13),
      k2: () => this.open(14),
      k3: () => this.open(15),
      lightboxOpen: !!this.state.lb,
      lbImages: srcs,
      lbTitle: 'Orin Co. — Brand Identity',
      lbIndex: this.state.index,
      onIndexChange: this.setIndex,
      onClose: this.close,
    };
  }
}
  return Component;
};
