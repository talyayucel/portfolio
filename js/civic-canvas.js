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
    const canvas = 'assets/strategy/civic-canvas/canvas-a3.png';
    const deck = [];
    for (let i = 1; i <= 14; i++) {
      deck.push('assets/strategy/civic-canvas/deck-' + String(i).padStart(2, '0') + '.png');
    }
    const lb = this.state.lb;

    const dimensions = [
      { n: '1', title: 'Civic Purpose', lede: 'Why we exist beyond profit.', body: 'The human, cultural, or social value the organization actually creates — specific enough to guide what to build, fund, or refuse.' },
      { n: '2', title: 'Stakeholders', lede: "Who matters, who's affected.", body: 'Not a list of names — a map of who has a say, who carries risk with no voice, and who is missing from the room entirely.' },
      { n: '3', title: 'Human Work', lede: 'Dignity, growth, voice.', body: 'Dignity, fair pay, and real say over how work gets done — not perks handed down from above.' },
      { n: '4', title: 'Design & Product Experience', lede: 'Values made usable.', body: 'Whether the product, interface, and tone actually express what the company claims to stand for.' },
      { n: '5', title: 'Work Environment', lede: 'Spaces, tools, systems.', body: 'The physical and digital spaces, tools, and systems that decide who gets to participate.' },
      { n: '6', title: 'Community Relationship', lede: 'Capacity vs. dependency.', body: "Whether the organization builds the community's own capacity — or just extends its control." },
      { n: '7', title: 'Governance & Continuity', lede: 'Purpose beyond one leader.', body: "The structures — board oversight, ownership, succession — that keep civic purpose alive once the founder isn't making every call." },
      { n: '8', title: 'Value & Measurement', lede: 'Do we track what we value?', body: 'People optimize for whatever shows up in the performance review, not whatever\u2019s in the mission statement.' },
      { n: '9', title: 'System Coherence Check', lede: 'Alignment vs. contradiction.', body: 'Not a tenth topic — this step brings the previous eight dimensions together to name the strongest alignment, the biggest contradiction, and one intervention.' },
    ];

    const steps = [
      { n: '1', text: 'Set the scope — what, over what timeframe, using what evidence.' },
      { n: '2', text: 'Write Civic Purpose, then find a decision that contradicts it.' },
      { n: '3', text: 'Map Stakeholders — voice, influence, and the biggest conflict of interest.' },
      { n: '4', text: 'Walk the four practice dimensions — lived, then ecosystem.' },
      { n: '5', text: 'Stress-test Governance & Continuity against leadership change.' },
      { n: '6', text: "Fill in Value & Measurement — what's tracked vs. what's claimed." },
      { n: '7', text: 'Run the System Coherence Check — alignment, contradiction, intervention.' },
      { n: '8', text: 'Turn the diagnosis into one immediate action, one structural change, one governance change.' },
    ];

    return {
      dimensions,
      steps,
      openCanvas: () => this.open([canvas], 'The Civic Organization Canvas', 0),
      thumbs: deck.map((src, i) => ({ src, label: (i + 1) + '/' + deck.length, onOpen: () => this.open(deck, 'The Civic Organization Canvas — presentation', i) })),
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
