window.__pageLogic = function (DCLogic, React) {
const ALL = [
  { src: 'assets/graphic/branding/dome-01-hero-lockup.jpg', alt: 'Dome primary lockup with the tagline Sheltering Innovation.' },
  { src: 'assets/graphic/branding/dome-02-banner.jpg', alt: 'Dome wordmark reversed out of a royal blue arch banner' },
  { src: 'assets/graphic/branding/dome-03-photo.jpg', alt: 'Black and white photograph of a geodesic dome structure' },
  { src: 'assets/graphic/branding/dome-04-badges.jpg', alt: 'Dome badge variations of the arch mark' },
  { src: 'assets/graphic/branding/dome-05-texture.jpg', alt: 'The arch line tiled into a repeating wave pattern' },
  { src: 'assets/graphic/branding/dome-06-display.jpg', alt: 'Dome cards tiled in a diagonal grid — wordmark cards alternating with blue wave-pattern cards' },
  { src: 'assets/graphic/branding/dome-07-lockups.jpg', alt: 'Dome wordmark across four grounds — white, blue, periwinkle and black' },
  { src: 'assets/graphic/branding/dome-08-foundations.jpg', alt: 'Typeface and colour palette page — Krub weights and the four brand colours' },
  { src: 'assets/graphic/branding/dome-09-logo-analysis.jpg', alt: 'Logo analysis — construction and clear-space measurements for the Dome wordmark' },
  { src: 'assets/graphic/branding/dome-10-badges-colour.jpg', alt: 'The arch badge on periwinkle, blue and deep slate grounds' },
  { src: 'assets/graphic/branding/dome-11-pattern-tiles.jpg', alt: 'The wave pattern broken into repeating tiles' },
  { src: 'assets/graphic/branding/dome-12-pattern-wave.jpg', alt: 'The arch line tiled as a blue wave pattern on white' },
  { src: 'assets/graphic/branding/dome-13-catalogue-cover.jpg', alt: 'Visuals catalogue cover — Catalogue set along a single sweeping wave' },
  { src: 'assets/graphic/branding/dome-14-catalogue-spread-a.jpg', alt: 'Catalogue spread — wordmark held in a tall bracket at the left, text column right' },
  { src: 'assets/graphic/branding/dome-15-catalogue-spread-b.jpg', alt: 'Catalogue spread — open bracket framing the wordmark beside a topic column' },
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
      c0: () => this.open(2),
      m0: () => this.open(3),
      m1: () => this.open(9),
      m2: () => this.open(8),
      m3: () => this.open(6),
      u0: () => this.open(4),
      u1: () => this.open(10),
      k0: () => this.open(12),
      k1: () => this.open(13),
      k2: () => this.open(14),
      lightboxOpen: !!this.state.lb,
      lbImages: ALL.map((a) => a.src),
      lbTitle: 'Dome — Brand Identity',
      lbIndex: this.state.index,
      onIndexChange: this.setIndex,
      onClose: this.close,
    };
  }
}
  return Component;
};
