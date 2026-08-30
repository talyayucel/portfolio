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
    const deck = [];
    for (let i = 1; i <= 26; i++) {
      deck.push('assets/strategy/corporate-artisan/deck-' + String(i).padStart(2, '0') + '.jpg');
    }
    const lb = this.state.lb;

    return {
      audiences: [
        { title: 'Learners', items: ['Clear professional identity from day one', 'Structured learning paths', 'Real project experience', 'Paid apprenticeships', 'A conditional job guarantee', 'A portable Skill Passport'] },
        { title: 'Companies', items: ['Job-ready talent pipelines', 'Reduced hiring risk', 'Custom-trained employees', 'Cultural fit from early stages', 'Lower onboarding costs'] },
        { title: 'Governments', items: ['Workforce development infrastructure', 'Youth employment solutions', 'Reskilling ecosystems', 'Social mobility'] },
      ],
      hubs: ['Are operated by Corporate Artisan', 'Host multiple corporate programs', 'Create a professional community', 'Ensure quality control', 'Build institutional culture'],
      steps: [
        { n: '1', text: 'Apply to specific company programs' },
        { n: '2', text: 'Semi-hiring selection' },
        { n: '3', text: 'Foundation Phase' },
        { n: '4', text: 'Specialization + apprenticeship' },
        { n: '5', text: 'Trial period' },
        { n: '6', text: 'Skill Passport → job placement' },
      ],
      governance: ['Companies pay to co-build curricula', 'All tracks must pass quality review', 'External educators must be approved', 'Transparent learning outcomes', 'Regular audits'],
      ethics: ['Transparent learning outcomes required', 'Minimum pay applies after 16 hours/week', 'Independent oversight board', 'Contracts and exit options exist', 'Transfer mechanisms between companies'],
      passport: ['Verified skill breakdowns', 'Project evidence', 'Mentor validation', 'External board assessment', 'Transferability between companies'],
      moat: ['Co-built corporate curricula', 'Semi-hiring admission', 'Physical hubs', 'Job guarantee', 'Trust-based credentials'],
      competitors: ['Udemy', 'Coursera', 'edX', 'MIT OCW', 'Khan Academy', 'Udacity', 'Alison', 'FutureLearn', 'iversity', 'UoPeople'],
      payers: [
        { title: 'Learners pay', items: ['Semester tuition'], metricLabel: 'Learner metrics', metrics: 'Placement rate, skill mastery, salary growth' },
        { title: 'Companies pay', items: ['Base hub usage fee', 'Curriculum-building fee', "Teaching fee (if using Corporate Artisan's own professors)", 'Evaluation and certification fee'], metricLabel: 'Company metrics', metrics: 'Retention, time-to-productivity, cost reduction' },
        { title: 'Public sector funds', items: ['Workforce development funding'], metricLabel: 'Institution metrics', metrics: 'Completion rate, partner renewal, credential trust' },
      ],
      revenue: ['Corporate subscriptions (per semester)', 'Government workforce funding', 'Learner tuition (small)', 'Corporate sponsorship of top students', 'Talent pipeline value'],
      costs: ['Campus operations', 'Teaching staff', 'Mentorship systems', 'Credential infrastructure', 'Platform maintenance', 'Governance and quality assurance'],
      roadmap: [
        { phase: 'Months 1–3', text: 'Legal setup, framework, partners' },
        { phase: 'Months 4–6', text: 'First hub, first tracks, apprenticeships' },
        { phase: 'Months 7–12', text: 'Pilot cohort, governance, testing' },
        { phase: 'Months 13–18', text: 'First graduates, placements, expansion' },
      ],
      scaling: [
        { n: '1', text: 'One flagship campus' },
        { n: '2', text: 'Expand to other cities' },
        { n: '3', text: 'International hubs' },
        { n: '4', text: 'Add new tracks' },
        { n: '5', text: 'Global Skill Passport network' },
      ],
      thumbs: deck.map((src, i) => ({ src, label: (i + 1) + '/' + deck.length, onOpen: () => this.open(deck, 'Corporate Artisan Hub — presentation', i) })),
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
