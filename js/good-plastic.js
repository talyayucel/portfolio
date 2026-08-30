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

  _chart() {
    const R = React.createElement;
    const series = [
      { color: 'var(--text-meta)', vals: [3.7, 3.9, 4.0, 4.2, 4.4, 4.6] },
      { color: 'var(--accent-pale)', vals: [3.7, 4.3, 4.9, 5.4, 6.5, 7.4] },
      { color: 'var(--accent)', vals: [3.7, 4.6, 5.8, 7.2, 9.0, 11.3] },
    ];
    const W = 720, H = 260, padL = 40, padB = 30, padT = 14, padR = 14;
    const max = 12;
    const x = (i) => padL + (i * (W - padL - padR)) / 5;
    const y = (v) => H - padB - (v / max) * (H - padB - padT);
    const kids = [];
    [0, 3, 6, 9, 12].forEach((g) => {
      kids.push(R('line', { key: 'g' + g, x1: padL, x2: W - padR, y1: y(g), y2: y(g), stroke: 'var(--border-default)', strokeWidth: 1 }));
      kids.push(R('text', { key: 'gl' + g, x: padL - 10, y: y(g) + 4, textAnchor: 'end', fontSize: 11, fill: 'var(--text-meta)' }, g));
    });
    ['2025', '2026', '2027', '2028', '2029', '2030'].forEach((yr, i) => {
      kids.push(R('text', { key: 'x' + yr, x: x(i), y: H - 8, textAnchor: 'middle', fontSize: 11, fill: 'var(--text-meta)' }, yr));
    });
    series.forEach((s, si) => {
      const d = s.vals.map((v, i) => (i ? 'L' : 'M') + x(i) + ' ' + y(v)).join(' ');
      kids.push(R('path', { key: 'p' + si, d, fill: 'none', stroke: s.color, strokeWidth: 2.5, strokeLinecap: 'round' }));
      s.vals.forEach((v, i) => kids.push(R('circle', { key: 'c' + si + '_' + i, cx: x(i), cy: y(v), r: 3.5, fill: s.color })));
    });
    return R('svg', { viewBox: '0 0 ' + W + ' ' + H, style: { width: '100%', height: 'auto', display: 'block' }, role: 'img', 'aria-label': 'Revenue forecast, three CAGR scenarios, 2025 to 2030' }, kids);
  }

  _systemMap() {
    const R = React.createElement;
    const W = 900, H = 420;
    const nodes = [
      { id: 'sm', label: 'Supermarkets', x: 450, y: 40, w: 168 },
      { id: 'ws', label: 'Waste Stations', x: 130, y: 180, w: 168 },
      { id: 'app', label: 'The App', x: 450, y: 180, w: 150, accent: true },
      { id: 'gpc', label: 'The Good Plastic Company', x: 770, y: 180, w: 210 },
      { id: 'pub', label: 'The Public', x: 130, y: 330, w: 168 },
      { id: 'b2b', label: 'B2B Partners', x: 450, y: 330, w: 150, accent: true },
      { id: 'works', label: 'Works &amp; Installations', x: 770, y: 330, w: 200 },
    ];
    const at = (id) => nodes.find((n) => n.id === id);
    const edges = [
      ['ws', 'app', 'waste'], ['app', 'gpc', 'data'], ['pub', 'ws', 'waste'],
      ['b2b', 'app', 'promotions'], ['b2b', 'gpc', 'income'], ['gpc', 'works', 'production'],
      ['works', 'b2b', 'for'], ['ws', 'sm', 'waste'], ['sm', 'gpc', 'waste'],
      ['b2b', 'pub', 'visibility'],
    ];
    const kids = [];
    edges.forEach(([a, b, label], i) => {
      const A = at(a), B = at(b);
      const x1 = A.x, y1 = A.y, x2 = B.x, y2 = B.y;
      kids.push(R('line', { key: 'e' + i, x1, y1, x2, y2, stroke: 'var(--border-default)', strokeWidth: 1.5 }));
      kids.push(R('text', { key: 'el' + i, x: (x1 + x2) / 2, y: (y1 + y2) / 2 - 6, textAnchor: 'middle', fontSize: 10, fill: 'var(--text-meta)' }, label));
    });
    nodes.forEach((n) => {
      const h = 46;
      kids.push(R('rect', {
        key: 'r' + n.id, x: n.x - n.w / 2, y: n.y - h / 2, width: n.w, height: h, rx: 23,
        fill: n.accent ? 'var(--accent)' : '#fff', stroke: n.accent ? 'var(--accent)' : 'var(--border-default)', strokeWidth: 1,
      }));
      kids.push(R('text', {
        key: 't' + n.id, x: n.x, y: n.y + 5, textAnchor: 'middle', fontSize: 13, fontWeight: 600,
        fill: n.accent ? '#fff' : 'var(--text-heading)',
      }, n.label.replace('&amp;', '&')));
    });
    return R('svg', { viewBox: '0 0 ' + W + ' ' + H, style: { width: '100%', height: 'auto', display: 'block' }, role: 'img', 'aria-label': 'Business system map connecting the public, waste stations, the app, the company, B2B partners, supermarkets and installations' }, kids);
  }

  renderVals() {
    const deck = [];
    for (let i = 1; i <= 32; i++) deck.push('assets/strategy/good-plastic/deck-' + String(i).padStart(2, '0') + '.jpg');
    const lb = this.state.lb;
    const at = (i) => () => this.open(deck, 'The Good Plastic Company — presentation', i);

    return {
      chart: this._chart(),
      systemMap: this._systemMap(),
      scenarios: [
        { label: '4.4% CAGR (base)', color: 'var(--text-meta)' },
        { label: '15% CAGR', color: 'var(--accent-pale)' },
        { label: '25% CAGR', color: 'var(--accent)' },
      ],
      revenueRows: [
        { label: '4.4% (base)', y0: '$3.7M', y1: '$3.9M', y2: '$4.0M', y3: '$4.2M', y4: '$4.4M', y5: '$4.6M' },
        { label: '15%', y0: '$3.7M', y1: '$4.3M', y2: '$4.9M', y3: '$5.4M', y4: '$6.5M', y5: '$7.4M' },
        { label: '25%', y0: '$3.7M', y1: '$4.6M', y2: '$5.8M', y3: '$7.2M', y4: '$9.0M', y5: '$11.3M' },
      ],
      cycle: [
        { label: 'Waste sourcing', arrow: '→' },
        { label: 'Sorting & cleaning', arrow: '→' },
        { label: 'Shredding', arrow: '→' },
        { label: 'Proprietary melting & pressing', arrow: '→' },
        { label: 'Panel finishing', arrow: '→' },
        { label: 'Distribution', arrow: '→' },
        { label: 'End-of-life return (Take-Back)', arrow: '↻' },
      ],
      actors: [
        { name: 'The Good Plastic Company', provides: 'Material processing, production, logistics, installation execution, data validation, platform maintenance.', receives: 'Income, brand positioning.' },
        { name: 'Supermarkets', provides: 'Space for waste stations, daily foot traffic, sustainability association.', receives: 'Sponsorship and public image.' },
        { name: 'B2B Partners', provides: 'Installation briefs, visuals, material demand (kg), timelines, rewards.', receives: 'Brand association, ESG storytelling.' },
        { name: 'The Public', provides: 'Recycled plastic, QR scans, project choices.', receives: 'Contributor names, rankings, public awareness, proof of impact.' },
        { name: 'The App', provides: 'User profiles, contribution tracking, project selection, ranking, impact visualization, rewards, data transparency.', receives: 'AI sorting, weight measurement, material classification, QR generation.' },
      ],
      journey: [
        { n: '1', text: 'Deposit plastic waste at a smart recycling station.', flow: 'Material flow' },
        { n: '2', text: 'Scan the QR code to register the contribution.', flow: 'Data flow' },
        { n: '3', text: 'Direct the recycled kg to a selected project in the app.', flow: 'Visibility flow' },
        { n: '4', text: 'Monitor ranking and the progress of chosen projects.', flow: 'Visibility flow' },
        { n: '5', text: 'See your name featured at the completed public installation.', flow: 'Recognition' },
      ],
      competitors: [
        { cat: 'Recycled material suppliers', players: 'Plastic Bank, Plasticiet, Smile Plastics, Regrind suppliers', gap: 'Limited transparency, no end-user traceability' },
        { cat: 'ESG & sustainability platforms', players: 'Plan A, Normative, Sphera', gap: 'No material-level tracking, no physical plastic visibility' },
        { cat: 'Large material producers', players: 'BASF, Dow, LyondellBasell', gap: 'Low emotional engagement, no public participation' },
      ],
      openPanels: at(15),
      openAbout: at(2),
      openTakeBack: at(12),
      openValueProp: at(16),
      openPrototype: at(26),
      thumbs: deck.map((src, i) => ({ src, label: (i + 1) + '/' + deck.length, onOpen: at(i) })),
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
