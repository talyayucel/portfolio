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
      'assets/strategy/lap/01-cover.jpg',
      'assets/strategy/lap/02-berlin-map.jpg',
      'assets/strategy/lap/03-competitors.jpg',
      'assets/strategy/lap/04-swot.jpg',
      'assets/strategy/lap/05-logo-exploration.jpg',
      'assets/strategy/lap/06-mascot-pigeon.jpg',
      'assets/strategy/lap/07-mockup-space.jpg',
      'assets/strategy/lap/08-mockup-cups.jpg',
      'assets/strategy/lap/09-mockup-reusable-cups.jpg',
    ];
    const lb = this.state.lb;
    const at = (i) => () => this.open(all, 'A Cappuccino War in Berlin', i);
    return {
      openMap: at(1),
      openCompetitors: at(2),
      openSwot: at(3),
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
