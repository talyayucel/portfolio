window.__pageLogic = function (DCLogic, React) {
class Component extends DCLogic {
  state = { lb: null, index: 0 };

  componentDidMount() {
    this._observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.transition = 'opacity .7s ease, transform .7s ease';
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          this._observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06 });
    document.querySelectorAll('[data-reveal]').forEach((el) => this._observer.observe(el));
  }

  componentWillUnmount() {
    if (this._observer) this._observer.disconnect();
  }

  open = (images, title, index) => this.setState({ lb: { images, title }, index: index || 0 });
  setIndex = (i) => this.setState({ index: i });
  close = () => this.setState({ lb: null });

  renderVals() {
    const all = [
      'assets/strategy/nourish/01-cover.jpg',
      'assets/strategy/nourish/02-app-hero.jpg',
      'assets/strategy/nourish/03-onboarding-screen.jpg',
      'assets/strategy/nourish/04-pricing-model.jpg',
      'assets/strategy/nourish/05-acquisition-retention.jpg',
    ];
    const lb = this.state.lb;
    const at = (i) => () => this.open(all, 'Nourish', i);
    return {
      openAppHero: at(1),
      openOnboarding: at(2),
      openPricing: at(3),
      openAcquisition: at(4),
      thumbs: all.map((src, i) => ({ src, label: (i + 1) + '/' + all.length, onOpen: at(i) })),
      lightboxOpen: !!lb,
      lbImages: lb ? lb.images : [],
      lbTitle: lb ? lb.title : '',
      lbIndex: this.state.index,
      onIndexChange: this.setIndex,
      onClose: this.close,
    };
  }
}
  return Component;
};
