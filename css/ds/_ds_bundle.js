/* @ds-bundle: {"format":4,"namespace":"TalyaYCelDesignSystem_8d263e","components":[{"name":"GraphicCard","sourcePath":"components/cards/GraphicCard.jsx"},{"name":"ProjectCard","sourcePath":"components/cards/ProjectCard.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Chip","sourcePath":"components/core/Chip.jsx"},{"name":"SignatureDot","sourcePath":"components/core/SignatureDot.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Lightbox","sourcePath":"components/overlay/Lightbox.jsx"},{"name":"ContactPanel","sourcePath":"components/sections/ContactPanel.jsx"},{"name":"LanguageBar","sourcePath":"components/sections/LanguageBar.jsx"},{"name":"NavBar","sourcePath":"components/sections/NavBar.jsx"},{"name":"SectionHeader","sourcePath":"components/sections/SectionHeader.jsx"},{"name":"TimelineItem","sourcePath":"components/sections/TimelineItem.jsx"}],"sourceHashes":{"components/cards/GraphicCard.jsx":"92904063291e","components/cards/ProjectCard.jsx":"d3e6568fdfbe","components/core/Button.jsx":"e5e1164dd4db","components/core/Chip.jsx":"88f37fea4d05","components/core/SignatureDot.jsx":"717f41f4ef69","components/core/Tag.jsx":"00be52bc566a","components/overlay/Lightbox.jsx":"a7f48afaabcf","components/sections/ContactPanel.jsx":"4222d1e5417c","components/sections/LanguageBar.jsx":"f32d3c306b52","components/sections/NavBar.jsx":"422c3f5201a6","components/sections/SectionHeader.jsx":"f1d0ba953f9b","components/sections/TimelineItem.jsx":"e25ae51f78a7","ui_kits/portfolio/HomeScreen.jsx":"797d59b457c1"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.TalyaYCelDesignSystem_8d263e = window.TalyaYCelDesignSystem_8d263e || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/cards/GraphicCard.jsx
try { (() => {
function GraphicCard({
  image,
  title,
  description,
  meta,
  onClick
}) {
  return /*#__PURE__*/React.createElement("article", {
    className: `graphic-card${onClick ? ' interactive' : ''}`,
    onClick: onClick
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }, /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: `${title} cover`,
    loading: "lazy"
  })), /*#__PURE__*/React.createElement("div", {
    className: "body"
  }, /*#__PURE__*/React.createElement("h4", null, title), /*#__PURE__*/React.createElement("p", null, description), /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, meta)));
}
Object.assign(__ds_scope, { GraphicCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/GraphicCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button'
}) {
  const cls = `btn btn-${variant}${size === 'sm' ? ' btn-sm' : ''}`;
  if (href) return /*#__PURE__*/React.createElement("a", {
    href: href,
    className: cls,
    onClick: onClick
  }, children);
  return /*#__PURE__*/React.createElement("button", {
    type: type,
    className: cls,
    onClick: onClick
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Chip.jsx
try { (() => {
function Chip({
  children,
  tool = false
}) {
  if (tool) return /*#__PURE__*/React.createElement("span", {
    className: "tool-chip"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sw-dot"
  }), children);
  return /*#__PURE__*/React.createElement("span", {
    className: "chip"
  }, children);
}
Object.assign(__ds_scope, { Chip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Chip.jsx", error: String((e && e.message) || e) }); }

// components/core/SignatureDot.jsx
try { (() => {
function SignatureDot({
  size = 9,
  onDark = false,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: `dot${onDark ? ' on-dark' : ''}`,
    style: {
      width: size,
      height: size,
      ...style
    }
  });
}
Object.assign(__ds_scope, { SignatureDot });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SignatureDot.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function Tag({
  children
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: "tag"
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/cards/ProjectCard.jsx
try { (() => {
function ProjectCard({
  image,
  pageCount,
  tags = [],
  title,
  oneliner,
  partner,
  year,
  onClick
}) {
  return /*#__PURE__*/React.createElement("article", {
    className: `project-card${onClick ? ' interactive' : ''}`,
    onClick: onClick
  }, /*#__PURE__*/React.createElement("div", {
    className: "thumb"
  }, /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: `${title} cover`,
    loading: "lazy"
  }), pageCount ? /*#__PURE__*/React.createElement("span", {
    className: "count-badge"
  }, pageCount, " pages") : null), /*#__PURE__*/React.createElement("div", {
    className: "body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "tags"
  }, tags.map(t => /*#__PURE__*/React.createElement(__ds_scope.Tag, {
    key: t
  }, t))), /*#__PURE__*/React.createElement("h3", null, title), /*#__PURE__*/React.createElement("p", {
    className: "oneliner"
  }, oneliner), /*#__PURE__*/React.createElement("div", {
    className: "meta-row"
  }, /*#__PURE__*/React.createElement("span", null, partner), /*#__PURE__*/React.createElement("strong", null, year))));
}
Object.assign(__ds_scope, { ProjectCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/cards/ProjectCard.jsx", error: String((e && e.message) || e) }); }

// components/overlay/Lightbox.jsx
try { (() => {
const {
  useEffect
} = React;
function Lightbox({
  open,
  images = [],
  title = '',
  index = 0,
  onClose,
  onIndexChange
}) {
  useEffect(() => {
    if (!open) return;
    document.body.classList.add('lb-locked');
    const onKey = e => {
      if (e.key === 'Escape') onClose?.();
      if (e.key === 'ArrowRight') onIndexChange?.((index + 1) % images.length);
      if (e.key === 'ArrowLeft') onIndexChange?.((index - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('lb-locked');
      window.removeEventListener('keydown', onKey);
    };
  }, [open, index, images.length]);
  return /*#__PURE__*/React.createElement("div", {
    className: `lightbox${open ? ' open' : ''}`,
    onClick: e => {
      if (e.target === e.currentTarget) onClose?.();
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lb-top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lb-title"
  }, /*#__PURE__*/React.createElement("span", {
    className: "dot on-dark"
  }), title, /*#__PURE__*/React.createElement("span", {
    className: "lb-count"
  }, images.length ? `${index + 1} / ${images.length}` : '')), /*#__PURE__*/React.createElement("button", {
    className: "lb-close",
    onClick: onClose,
    "aria-label": "Close"
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "lb-body"
  }, /*#__PURE__*/React.createElement("button", {
    className: "lb-nav lb-prev",
    onClick: () => onIndexChange?.((index - 1 + images.length) % images.length),
    "aria-label": "Previous"
  }, "\u2039"), /*#__PURE__*/React.createElement("img", {
    src: images[index],
    alt: `${title} — page ${index + 1}`
  }), /*#__PURE__*/React.createElement("button", {
    className: "lb-nav lb-next",
    onClick: () => onIndexChange?.((index + 1) % images.length),
    "aria-label": "Next"
  }, "\u203A")), /*#__PURE__*/React.createElement("div", {
    className: "lb-strip"
  }, images.map((src, i) => /*#__PURE__*/React.createElement("img", {
    key: src,
    src: src,
    className: i === index ? 'active' : '',
    onClick: () => onIndexChange?.(i),
    alt: `${title} thumb ${i + 1}`
  }))));
}
Object.assign(__ds_scope, { Lightbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/overlay/Lightbox.jsx", error: String((e && e.message) || e) }); }

// components/sections/ContactPanel.jsx
try { (() => {
function ContactPanel({
  heading,
  body,
  links = [],
  compact = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "contact-panel",
    style: compact ? {
      padding: '44px 40px'
    } : undefined
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", null, heading), body ? /*#__PURE__*/React.createElement("p", null, body) : null), /*#__PURE__*/React.createElement("div", {
    className: "contact-list"
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l.label,
    href: l.href,
    target: l.href?.startsWith('http') ? '_blank' : undefined,
    rel: "noopener"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ico"
  }, l.icon), l.label))));
}
Object.assign(__ds_scope, { ContactPanel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sections/ContactPanel.jsx", error: String((e && e.message) || e) }); }

// components/sections/LanguageBar.jsx
try { (() => {
function LanguageBar({
  name,
  percent,
  level
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "lang-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "name"
  }, name), /*#__PURE__*/React.createElement("div", {
    className: "bar-track"
  }, /*#__PURE__*/React.createElement("div", {
    className: "bar-fill",
    style: {
      width: `${percent}%`
    }
  })), /*#__PURE__*/React.createElement("span", {
    className: "lvl"
  }, level));
}
Object.assign(__ds_scope, { LanguageBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sections/LanguageBar.jsx", error: String((e && e.message) || e) }); }

// components/sections/NavBar.jsx
try { (() => {
const {
  useEffect,
  useState
} = React;
function NavBar({
  name = 'Talya Yücel',
  links = [],
  ctaLabel = 'Get in touch',
  ctaHref = '#contact'
}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return /*#__PURE__*/React.createElement("nav", {
    className: `site-nav${scrolled ? ' scrolled' : ''}`
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap nav-inner"
  }, /*#__PURE__*/React.createElement("a", {
    href: "#top",
    className: "logo"
  }, /*#__PURE__*/React.createElement(__ds_scope.SignatureDot, {
    size: 9
  }), " ", name), /*#__PURE__*/React.createElement("ul", {
    className: "nav-links"
  }, links.map(l => /*#__PURE__*/React.createElement("li", {
    key: l.label
  }, /*#__PURE__*/React.createElement("a", {
    href: l.href
  }, l.label))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: ctaHref,
    className: "nav-cta"
  }, ctaLabel)))));
}
Object.assign(__ds_scope, { NavBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sections/NavBar.jsx", error: String((e && e.message) || e) }); }

// components/sections/SectionHeader.jsx
try { (() => {
function SectionHeader({
  eyebrow,
  title,
  description
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "section-head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "section-label"
  }, /*#__PURE__*/React.createElement(__ds_scope.SignatureDot, {
    size: 7
  }), eyebrow), /*#__PURE__*/React.createElement("h2", null, title)), description ? /*#__PURE__*/React.createElement("p", {
    className: "desc"
  }, description) : null);
}
Object.assign(__ds_scope, { SectionHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sections/SectionHeader.jsx", error: String((e && e.message) || e) }); }

// components/sections/TimelineItem.jsx
try { (() => {
function TimelineItem({
  role,
  org,
  period,
  bullets = []
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "timeline-item"
  }, /*#__PURE__*/React.createElement("div", {
    className: "role"
  }, role), org ? /*#__PURE__*/React.createElement("div", {
    className: "org"
  }, org) : null, period ? /*#__PURE__*/React.createElement("div", {
    className: "period"
  }, period) : null, bullets.length ? /*#__PURE__*/React.createElement("ul", null, bullets.map((b, i) => /*#__PURE__*/React.createElement("li", {
    key: i,
    dangerouslySetInnerHTML: {
      __html: b
    }
  }))) : null);
}
Object.assign(__ds_scope, { TimelineItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sections/TimelineItem.jsx", error: String((e && e.message) || e) }); }

// ui_kits/portfolio/HomeScreen.jsx
try { (() => {
const {
  NavBar,
  SectionHeader,
  ProjectCard,
  GraphicCard,
  TimelineItem,
  LanguageBar,
  Chip,
  ContactPanel,
  Lightbox,
  SignatureDot,
  Button
} = window.TalyaYCelDesignSystem_8d263e;
const PROJECTS = [{
  key: 'vessels',
  title: 'Vessels',
  tags: ['UX/UI', 'Service Design'],
  oneliner: "A mobile app enabling users to explore and book available on-water vessels for tourism, water sports and events.",
  partner: 'w/ Accenture · METU ID402',
  year: 2024,
  cover: '../../assets/vessels/pg-05.jpg',
  pages: ['../../assets/vessels/pg-05.jpg', '../../assets/vessels/pg-06.jpg', '../../assets/vessels/pg-07.jpg', '../../assets/vessels/pg-08.jpg', '../../assets/vessels/pg-09.jpg', '../../assets/vessels/pg-10.jpg', '../../assets/vessels/pg-11.jpg', '../../assets/vessels/pg-12.jpg', '../../assets/vessels/pg-13.jpg', '../../assets/vessels/pg-14.jpg', '../../assets/vessels/pg-15.jpg']
}, {
  key: 'velocity',
  title: 'Velocity',
  tags: ['Transportation', 'Branding'],
  oneliner: "An innovative, digitalized approach to Turkey's dolmuş buses — rethinking comfort, navigation and payment.",
  partner: 'w/ Anadolu Isuzu · METU ID401',
  year: 2023,
  cover: '../../assets/velocity/pg-16.jpg',
  pages: ['../../assets/velocity/pg-16.jpg', '../../assets/velocity/pg-17.jpg', '../../assets/velocity/pg-18.jpg', '../../assets/velocity/pg-19.jpg', '../../assets/velocity/pg-20.jpg', '../../assets/velocity/pg-21.jpg', '../../assets/velocity/pg-22.jpg', '../../assets/velocity/pg-23.jpg', '../../assets/velocity/pg-24.jpg']
}, {
  key: 'bruquette',
  title: 'Bruquette Press',
  tags: ['Circular Design', 'Sustainability'],
  oneliner: 'A circular solution for household waste — a briquette press that turns residual material into reusable fuel.',
  partner: 'Academy of Fine Arts, Gdańsk',
  year: 2023,
  cover: '../../assets/bruquette/pg-25.jpg',
  pages: ['../../assets/bruquette/pg-25.jpg', '../../assets/bruquette/pg-26.jpg', '../../assets/bruquette/pg-27.jpg', '../../assets/bruquette/pg-28.jpg', '../../assets/bruquette/pg-29.jpg', '../../assets/bruquette/pg-30.jpg', '../../assets/bruquette/pg-31.jpg']
}, {
  key: 'cita',
  title: 'Cita',
  tags: ['Urban Design', 'Lighting'],
  oneliner: 'A cohesive family of lighting products and street furniture restoring visual harmony to Ankara Citadel.',
  partner: 'w/ Hepar · METU ID403',
  year: 2023,
  cover: '../../assets/cita/pg-32.jpg',
  pages: ['../../assets/cita/pg-32.jpg', '../../assets/cita/pg-33.jpg', '../../assets/cita/pg-34.jpg', '../../assets/cita/pg-35.jpg', '../../assets/cita/pg-36.jpg', '../../assets/cita/pg-37.jpg', '../../assets/cita/pg-38.jpg']
}];
const GRAPHICS = [{
  key: 'vinyl',
  title: 'Vinyl',
  description: "A new visual look for Beyoncé's album releases.",
  meta: 'Communication Design · 2023',
  cover: '../../assets/graphic/pg-40.jpg',
  pages: ['../../assets/graphic/pg-40.jpg']
}, {
  key: 'zine',
  title: 'Zine',
  description: 'An art hero — a tribute zine for Zeki Müren.',
  meta: 'Communication Design · 2023',
  cover: '../../assets/graphic/pg-41.jpg',
  pages: ['../../assets/graphic/pg-41.jpg']
}, {
  key: 'map',
  title: 'Map',
  description: 'An illustrated map — where to chill in Gdańsk.',
  meta: 'Illustration · 2023',
  cover: '../../assets/graphic/pg-42.jpg',
  pages: ['../../assets/graphic/pg-42.jpg']
}];
function HomeScreen() {
  const [lb, setLb] = React.useState(null);
  const [idx, setIdx] = React.useState(0);
  const openGallery = item => {
    setLb(item);
    setIdx(0);
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(NavBar, {
    links: [{
      label: 'Work',
      href: '#work'
    }, {
      label: 'About',
      href: '#about'
    }]
  }), /*#__PURE__*/React.createElement("header", {
    style: {
      padding: '168px 0 96px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap",
    style: {
      display: 'grid',
      gridTemplateColumns: '1.15fr .85fr',
      gap: 56,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "section-label"
  }, /*#__PURE__*/React.createElement(SignatureDot, {
    size: 7
  }), "Industrial Design \xB7 Innovation Design Management"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: 'var(--size-h1)',
      fontWeight: 700,
      letterSpacing: 'var(--tracking-tight)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent-pale)'
    }
  }, "Hello,"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent-soft)'
    }
  }, "It's"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--accent)'
    }
  }, "Talya.")), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 26,
      fontSize: '1.08rem',
      lineHeight: 1.75,
      color: 'var(--text-body)',
      maxWidth: '46ch'
    }
  }, "I'm an Industrial Designer with strong interpersonal skills and a natural ability to navigate challenging situations with clarity and composure."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      marginTop: 36
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    href: "#work"
  }, "See the work"), /*#__PURE__*/React.createElement(Button, {
    variant: "ghost",
    href: "#contact"
  }, "Get in touch"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      justifySelf: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 'min(300px,100%)',
      borderRadius: 32,
      overflow: 'hidden',
      boxShadow: 'var(--shadow-soft)',
      background: 'var(--accent-tint)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/misc/profile.jpg",
    alt: "Portrait of Talya",
    style: {
      width: '100%',
      aspectRatio: '485/1157',
      objectFit: 'cover'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: -18,
      right: 18,
      width: 46,
      height: 46,
      borderRadius: '50%',
      background: 'var(--accent)',
      boxShadow: '0 10px 24px -6px rgba(31,111,156,.55)'
    }
  })))), /*#__PURE__*/React.createElement("section", {
    className: "wrap",
    id: "work",
    style: {
      padding: '0 32px 112px'
    }
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Selected Work",
    title: "Product Design",
    description: "Four projects spanning service design, transportation, sustainability and public space. Click any project to open the case study."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 28,
      marginTop: 56
    }
  }, PROJECTS.map(p => /*#__PURE__*/React.createElement(ProjectCard, {
    key: p.key,
    image: p.cover,
    pageCount: p.pages.length,
    tags: p.tags,
    title: p.title,
    oneliner: p.oneliner,
    partner: p.partner,
    year: p.year,
    onClick: () => openGallery(p)
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 96
    }
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Also",
    title: "Graphic Design",
    description: "Communication and identity work from an Erasmus exchange at the Academy of Fine Arts, Gda\u0144sk."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 22,
      marginTop: 56
    }
  }, GRAPHICS.map(g => /*#__PURE__*/React.createElement(GraphicCard, {
    key: g.key,
    image: g.cover,
    title: g.title,
    description: g.description,
    meta: g.meta,
    onClick: () => openGallery(g)
  }))))), /*#__PURE__*/React.createElement("section", {
    id: "about",
    style: {
      background: 'var(--surface-alt)',
      padding: '112px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement(SectionHeader, {
    eyebrow: "Background",
    title: "About & Experience",
    description: "Currently pursuing an MA in Innovation Design Management, after five years at METU's Industrial Design department."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 64,
      marginTop: 56
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement(SignatureDot, {
    size: 9
  }), "Experience"), /*#__PURE__*/React.createElement(TimelineItem, {
    role: "Office Intern",
    org: "OTTO Yacht Design",
    period: "2025",
    bullets: ["<strong>Client Relations:</strong> observed client interactions and supported translating client needs into design directions."]
  }), /*#__PURE__*/React.createElement(TimelineItem, {
    role: "Production Intern",
    org: "ARES Shipyard",
    period: "2022",
    bullets: ["<strong>Ship Construction:</strong> gained hands-on knowledge constructing composite, aluminum and steel ships."]
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: '1.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement(SignatureDot, {
    size: 9
  }), "Skills & Tools"), /*#__PURE__*/React.createElement(LanguageBar, {
    name: "Turkish",
    percent: 100,
    level: "Native"
  }), /*#__PURE__*/React.createElement(LanguageBar, {
    name: "English",
    percent: 96,
    level: "C2"
  }), /*#__PURE__*/React.createElement(LanguageBar, {
    name: "Polish",
    percent: 32,
    level: "A2"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 9,
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement(Chip, null, "Product Design"), /*#__PURE__*/React.createElement(Chip, null, "Service Design"), /*#__PURE__*/React.createElement(Chip, null, "Sustainable Design")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 10,
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Chip, {
    tool: true
  }, "Figma"), /*#__PURE__*/React.createElement(Chip, {
    tool: true
  }, "Rhino"), /*#__PURE__*/React.createElement(Chip, {
    tool: true
  }, "Fusion 360")))))), /*#__PURE__*/React.createElement("section", {
    id: "contact",
    style: {
      padding: '112px 0'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement(ContactPanel, {
    heading: "Hi, it's Talya \u2014 let's talk.",
    body: "Open to product design, service design and innovation management opportunities.",
    links: [{
      icon: '✉',
      label: 'eylultalya@gmail.com',
      href: 'mailto:eylultalya@gmail.com'
    }, {
      icon: 'in',
      label: 'linkedin.com/in/talyayucel',
      href: 'https://www.linkedin.com/in/talyayucel/'
    }, {
      icon: 'Be',
      label: 'behance.net/talyaycel',
      href: 'https://www.behance.net/talyaycel'
    }]
  }))), lb && /*#__PURE__*/React.createElement(Lightbox, {
    open: true,
    images: lb.pages,
    title: lb.title,
    index: idx,
    onIndexChange: setIdx,
    onClose: () => setLb(null)
  }));
}
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/portfolio/HomeScreen.jsx", error: String((e && e.message) || e) }); }

__ds_ns.GraphicCard = __ds_scope.GraphicCard;

__ds_ns.ProjectCard = __ds_scope.ProjectCard;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Chip = __ds_scope.Chip;

__ds_ns.SignatureDot = __ds_scope.SignatureDot;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Lightbox = __ds_scope.Lightbox;

__ds_ns.ContactPanel = __ds_scope.ContactPanel;

__ds_ns.LanguageBar = __ds_scope.LanguageBar;

__ds_ns.NavBar = __ds_scope.NavBar;

__ds_ns.SectionHeader = __ds_scope.SectionHeader;

__ds_ns.TimelineItem = __ds_scope.TimelineItem;

})();
