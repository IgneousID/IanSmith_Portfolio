// intro.js
// The first-screen card: who Ian is and what he does.
// Its wording follows the resume a visitor came from. Put one of these on the
// link in each resume:  ?from=ps (Product Strategy, also the default),
// ?from=ux (UX Design) or ?from=pm (Project Management).
// The choice is remembered for the visit, so it survives going to a case study and back.

const PROFILES = {
  ps: {
    role: 'Product strategist & UX designer',
    title: 'I turn what people need into products teams can build.',
    text: 'At DFW Airport I stood up the first Innovation Consumer Council, giving leadership go/no-go evidence from 250 travelers in 10 days instead of 2 months. I bring research, data, prototyping and storytelling together so teams can make confident product decisions.',
  },
  ux: {
    role: 'UX strategist & designer',
    title: 'I design around people and what they need.',
    text: 'I lead web development and content for EndoMD, a diabetes education platform, and I stood up DFW Airport’s first traveler research council. I bring research, prototyping, storytelling and visual design together to build products that are easy to find, use and act on.',
  },
  pm: {
    role: 'Project manager & UX strategist',
    title: 'I keep cross-functional work moving.',
    text: 'At DFW Airport I stood up the first Innovation Consumer Council in 6 weeks, negotiated the vendor contract, and delivered go/no-go evidence from 250 travelers in 10 days instead of 2 months. I bring planning, stakeholder alignment, research and storytelling together so teams deliver on time and with confidence.',
  },
};
// Other spellings that should work too.
const ALIASES = { product: 'ps', strategy: 'ps', 'product-strategy': 'ps', design: 'ux', 'ux-design': 'ux', project: 'pm', 'project-management': 'pm' };

function pickSource() {
  const params = new URLSearchParams(location.search);
  let from = (params.get('from') || params.get('r') || '').toLowerCase().trim();
  from = ALIASES[from] || from;
  try {
    if (PROFILES[from]) sessionStorage.setItem('intro-from', from);
    else from = sessionStorage.getItem('intro-from') || '';
  } catch { /* storage can be blocked; fall back to the default */ }
  return PROFILES[from] ? from : 'ps';
}

const source = pickSource();
const profile = PROFILES[source];
document.documentElement.dataset.from = source;
document.querySelectorAll('[data-intro]').forEach((el) => {
  const value = profile[el.dataset.intro];
  if (value) el.textContent = value;
});
document.title = `Ian Smith · ${profile.role}`;

// "Explore the map" folds the card down to a small "About Ian" button.
const card = document.getElementById('intro-card');
const toggle = card?.querySelector('.intro-collapse');
if (card && toggle) {
  const set = (open) => {
    card.classList.toggle('is-collapsed', !open);
    toggle.setAttribute('aria-expanded', String(open));
    window.dispatchEvent(new Event('intro-toggle'));
  };
  toggle.addEventListener('click', () => set(card.classList.contains('is-collapsed')));
  // Phones have little room: start folded there once someone has been to a section.
  card.querySelectorAll('.intro-work a, .intro-actions a[href^="#"]').forEach((a) =>
    a.addEventListener('click', () => { if (window.matchMedia('(max-width: 799px)').matches) set(false); }));
}
