window.__pageLogic = function (DCLogic, React) {
const ALL = [
  { src: 'assets/graphic/branding/best-01-hero-lockup.jpg', alt: 'Best ring mark lockup with the legal name Restaurant Turizm İnşaat Gıda Sanayi Ticaret A.Ş. (Restaurant, Tourism, Construction, Food, Industry, Trade Inc.)' },
  { src: 'assets/graphic/branding/best-02-banner.jpg', alt: 'The Best ring mark scaled up on a gold field' },
  { src: 'assets/graphic/branding/best-03-lockup.jpg', alt: 'Best mark on white and reversed on gold, side by side' },
  { src: 'assets/graphic/branding/best-04-badges.jpg', alt: 'Best badge variations — coloured and black-and-white builds' },
  { src: 'assets/graphic/branding/best-05-photo.jpg', alt: 'The Best mark applied over a concrete surface' },
  { src: 'assets/graphic/branding/shared-05-family-card.jpg', alt: 'Orin and Best business cards on concrete steps' },
  { src: 'assets/graphic/branding/best-06-display.jpg', alt: 'Best business card in gold leaning against pale textured blocks' },
  { src: 'assets/graphic/branding/best-07-foundations.jpg', alt: 'Typeface and colour palette page — Zain weights and the four brand colours' },
  { src: 'assets/graphic/branding/best-08-logo-analysis.jpg', alt: 'Logo analysis — construction and clear-space measurements for the Best ring mark' },
  { src: 'assets/graphic/branding/best-09-lockup-pair.jpg', alt: 'The ring mark with the Turkish legal name and with the English translation, side by side' },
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
      m0: () => this.open(3),
      m1: () => this.open(8),
      m2: () => this.open(9),
      u0: () => this.open(2),
      u1: () => this.open(5),
      lightboxOpen: !!this.state.lb,
      lbImages: ALL.map((a) => a.src),
      lbTitle: 'Best — Parent Brand',
      lbIndex: this.state.index,
      onIndexChange: this.setIndex,
      onClose: this.close,
    };
  }
}
  return Component;
};
