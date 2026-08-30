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

    const dot = document.createElement('div');
    dot.style.cssText = 'position:fixed;top:0;left:0;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:var(--accent);pointer-events:none;z-index:9999;transition:transform .18s ease, opacity .25s ease;opacity:0;';
    document.body.appendChild(dot);
    let hover = false;
    const move = (e) => { dot.style.opacity = '1'; dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) scale(${hover ? 2.6 : 1})`; };
    const over = (e) => { hover = !!e.target.closest('a, button, figure'); };
    const out = () => { hover = false; };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    window.addEventListener('mouseout', out);
    this._cursorCleanup = () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseover', over); window.removeEventListener('mouseout', out); dot.remove(); };
  }

  componentWillUnmount() {
    if (this._observer) this._observer.disconnect();
    if (this._cursorCleanup) this._cursorCleanup();
  }

  open = (images, title, index) => this.setState({ lb: { images, title }, index: index || 0 });
  setIndex = (i) => this.setState({ index: i });
  close = () => this.setState({ lb: null });

  renderVals() {
    const all = ["assets/vessels/pg-05.jpg","assets/vessels/pg-06.jpg","assets/vessels/pg-07.jpg","assets/vessels/pg-08.jpg","assets/vessels/pg-09.jpg","assets/vessels/pg-10.jpg","assets/vessels/pg-11.jpg","assets/vessels/pg-12.jpg","assets/vessels/pg-13.jpg","assets/vessels/pg-14.jpg","assets/vessels/pg-15.jpg"];
    const lb = this.state.lb;
    return {
      r0: () => this.open(["assets/vessels/pg-07.jpg","assets/vessels/pg-08.jpg","assets/vessels/pg-09.jpg"], "Vessels — Research &amp; Ideation", 0),
      r1: () => this.open(["assets/vessels/pg-07.jpg","assets/vessels/pg-08.jpg","assets/vessels/pg-09.jpg"], "Vessels — Research &amp; Ideation", 1),
      r2: () => this.open(["assets/vessels/pg-07.jpg","assets/vessels/pg-08.jpg","assets/vessels/pg-09.jpg"], "Vessels — Research &amp; Ideation", 2),
      d0: () => this.open(["assets/vessels/pg-14.jpg","assets/vessels/pg-15.jpg"], "Vessels — Info Architecture", 0),
      d1: () => this.open(["assets/vessels/pg-14.jpg","assets/vessels/pg-15.jpg"], "Vessels — Info Architecture", 1),
      thumbs: all.map((src, i) => ({ src, label: (i + 1) + '/' + all.length, onOpen: () => this.open(all, "Vessels — Full Case Study", i) })),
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
