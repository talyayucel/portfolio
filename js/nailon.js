window.__pageLogic = function (DCLogic, React) {
const ALL = [
  { src: 'assets/graphic/branding/nailon-01-cover.jpg', alt: 'Cover slide — the NAILON wordmark over a marbled watercolor field' },
  { src: 'assets/graphic/branding/nailon-02-logo-variants.jpg', alt: 'The NAILON logomark in outlined and solid variants above the wordmark' },
  { src: 'assets/graphic/branding/nailon-03-identity.jpg', alt: 'Foundations page — five-colour theme beside Jura Light, Regular and Bold' },
  { src: 'assets/graphic/branding/nailon-04-positioning.jpg', alt: 'Positioning slide — “New generation of nails.” with Diverse, Practical, Accessible pills' },
  { src: 'assets/graphic/branding/nailon-05-pattern.jpg', alt: 'Brand pattern — charcoal ribbons on alabaster with the line “Express Enhance.”' },
  { src: 'assets/graphic/branding/nailon-06-collections.jpg', alt: 'The three collection banners stacked — Rebel, Classic Elegant and Pastel Petals' },
  { src: 'assets/graphic/branding/nailon-07-card.jpg', alt: 'Stacked NAILON business cards — marbled fronts and clean contact backs' },
  { src: 'assets/graphic/branding/nailon-08-instagram.jpg', alt: 'The @nailon.de Instagram profile on tiled iPhone mockups' },
  { src: 'assets/graphic/branding/nailon-09-primer.jpg', alt: 'A hand holding the NAILON Nail Primer bottle, solid logomark on a white label' },
  { src: 'assets/graphic/branding/nailon-10-packaging.jpg', alt: 'NAILON Summer Series Pink Petals box — 32pcs premium nails' },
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
    return {
      thumbs: ALL.map((a, i) => ({ ...a, label: (i + 1) + '/' + ALL.length, onOpen: () => this.open(i) })),
      c0: () => this.open(1),
      c1: () => this.open(0),
      f0: () => this.open(2),
      g0: () => this.open(5),
      g1: () => this.open(5),
      g2: () => this.open(5),
      u0: () => this.open(6),
      u1: () => this.open(7),
      u2: () => this.open(8),
      u3: () => this.open(9),
      lightboxOpen: !!this.state.lb,
      lbImages: ALL.map((a) => a.src),
      lbTitle: 'NAILON — Brand Identity',
      lbIndex: this.state.index,
      onIndexChange: this.setIndex,
      onClose: this.close,
    };
  }
}
  return Component;
};
