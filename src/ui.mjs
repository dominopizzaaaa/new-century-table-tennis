export const academy = 'New Century Table Tennis Academy';
export const official = 'https://www.newcenturytabletennis.com';
export const email = 'contact@newcenturytabletennis.com';
export const address = '865 Mountbatten Road, #07-02, Singapore 437844';
export const directions = 'https://www.google.com/maps/search/?api=1&query=New+Century+Table+Tennis+Academy+Singapore';
export const socials = 'https://www.facebook.com/NewCenturyTableTennisAcademy';
export const chat = (message = '') => `https://wa.me/6588591269${message ? `?text=${encodeURIComponent(message)}` : ''}`;

const symbols = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>', up: '<path d="M7 17 17 7M7 7h10v10"/>', chevron: '<path d="m6 9 6 6 6-6"/>',
  location: '<path d="M20 10c0 5-8 10-8 10s-8-5-8-10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2"/>',
  users: '<path d="M2 20v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2m2-6a4 4 0 0 1 4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M17 3a4 4 0 0 1 0 8"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  check: '<path d="m5 12 4 4 10-10"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', close: '<path d="m6 6 12 12M18 6 6 18"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
  trophy: '<path d="M7 3h10v6a5 5 0 0 1-10 0V3ZM7 5H3v2a4 4 0 0 0 4 4m10-6h4v2a4 4 0 0 1-4 4m-5 3v5m-4 2h8"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 5h2m4 0h2"/>',
  chat: '<path d="M20.5 11.6a8.4 8.4 0 0 1-8.4 8.4 8.6 8.6 0 0 1-4.1-1L3.6 20l1-4.3a8.4 8.4 0 1 1 15.9-4.1Z"/><path d="M9.1 7.5c-.3 0-.7.2-.8.7-.6 1.5 1.3 4.5 3.7 5.9 1.1.6 2.4 1.1 3.2.4.2-.2.5-.7.5-1 0-.2-1.5-1-1.8-1.1-.2-.1-.4 0-.6.3-.3.4-.4.5-.7.4-1-.3-2.4-1.5-2.7-2.6-.1-.2 0-.4.3-.7.2-.2.2-.4.1-.6l-.7-1.5c-.1-.2-.3-.2-.5-.2Z" fill="currentColor" stroke="none"/>',
};
export const icon = (name, size = 20) => `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${symbols[name]}</svg>`;
export const escape = (value = '') => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const asJson = data => JSON.stringify(data).replaceAll('<', '\\u003c');

export const nav = [
  ['Programs', '/programs'], ['Coaches', '/head-coach-founder'], ['Facility', '/training-facility'],
  ['Competition', '/competitions'], ['Contact', '/how-to-contact-us'],
];
const footerGroups = [
  ['Train', [ ['Junior group', '/grouptraining-children-youth'], ['Adult group', '/grouptraining-adult'], ['Private coaching', '/private-lessons'], ['Holiday camps', '/holiday-training-programme'], ['Competition module', '/competition-module'] ]],
  ['Club', [ ['Our coach', '/head-coach-founder'], ['Training facility', '/training-facility'], ['Table rental', '/rental-of-table-tennis-table'], ['Competition & events', '/competitions'], ['Equipment shop', '/tabletennis-accessories'] ]],
  ['Plan your visit', [ ['Contact', '/how-to-contact-us'], ['Getting here', '/getting-here'], ['Schedules & renewals', '/member-resources'], ['FAQ', '/faq'], ['All pages', '/site-directory'] ]],
];

export const imageSpec = {
  hero: { alt: 'A New Century player reaches for a shot at a blue table tennis table', sources: [[640,740],[960,1100]] },
  adult: { alt: 'An adult player stretches into a forehand during training', sources: [[720,480]] },
  junior: { alt: 'A coach and young player practise across a blue table', sources: [[720,480]] },
  private: { alt: 'A coach leans in to demonstrate a technique at the table', sources: [[720,480]] },
  coach: { alt: 'Head coach Zhu Mu playing a forehand during a match', sources: [[760,700]] },
  team: { alt: 'New Century players and coaches at the Katong training hall', sources: [[1020,680]] },
  match: { alt: 'A table tennis player returns a shot during competition', sources: [[780,520]] },
  venue: { alt: 'Rows of tables in New Century’s indoor Katong training hall', sources: [[900,620],[1440,960]] },
  tables: { alt: 'Table-level view of a New Century table tennis table', sources: [[780,520]] },
  hall: { alt: 'Blue tables set up across the academy training hall', sources: [[780,520]] },
  practice: { alt: 'A New Century coach leads a practice drill across the table', sources: [[820,540]] },
  opening: { alt: 'Two lion dancers at the 2019 opening of the Katong training hall', sources: [[880,590]] },
};

export function createUI({ base = '', origin, preview = true }) {
  const link = (value) => value === '/' ? `${base}/` : value.startsWith('/') && !value.startsWith('//') ? `${base}${value}/` : value;
  const asset = (value) => `${base}/${value}`;
  const external = (slug) => slug === '/' ? `${official}/` : `${official}${slug}`;
  const button = (label, to, variant = 'primary', glyph = 'arrow') => `<a class="button button--${variant}" href="${escape(link(to))}">${escape(label)}${glyph ? icon(glyph, 18) : ''}</a>`;
  const textLink = (label, to, glyph = 'arrow') => `<a class="text-link" href="${escape(link(to))}">${escape(label)} ${icon(glyph, 17)}</a>`;
  const photo = (id, { sizes = '(max-width: 700px) 100vw, 50vw', eager = false, cls = '' } = {}) => {
    const {alt, sources} = imageSpec[id];
    const [w,h] = sources.at(-1);
    const srcset = sources.length > 1 ? ` srcset="${sources.map(([w]) => `${asset(`media/${id}-${w}.webp`)} ${w}w`).join(', ')}" sizes="${escape(sizes)}"` : '';
    return `<img class="${escape(cls)}" alt="${escape(alt)}" src="${asset(`media/${id}-${w}.webp`)}"${srcset} width="${w}" height="${h}" ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
  };
  const brand = () => `<a class="brand" href="${link('/')}" aria-label="${academy} home"><svg class="brand-mark" aria-hidden="true" width="39" height="39" viewBox="0 0 42 42" fill="none"><rect width="42" height="42" rx="10" fill="currentColor"/><path d="M16 23c-4.2-4.2-3.5-9.8.3-13.1 3.6-3.2 8.7-2.7 12.2.8 3.7 3.7 3.6 8.5.1 12.1-2.4 2.5-4.5 3.8-7.3 2.6l-6.4 7a2.1 2.1 0 0 1-3.1-.1L10 30.6a2.1 2.1 0 0 1 .1-3.1L16 23Z" fill="#fff"/><path d="m14.8 21.5 7.6 5.1" stroke="currentColor" stroke-width="1.9"/><circle cx="33.6" cy="8.3" r="2.8" fill="#e7fb67"/></svg><span><strong>NEW CENTURY</strong> <small>TABLE TENNIS ACADEMY</small></span></a>`;
  const current = (slug, path, group) => path === slug ? ' aria-current="page"' : group === slug ? ' aria-current="location"' : '';
  const header = ({path, group}) => `<a class="skip" href="#main">Skip to content</a><header class="site-header"><div class="header-inner wrap">${brand()}<nav class="desktop-nav" aria-label="Main navigation">${nav.map(([label,slug])=>`<a href="${link(slug)}"${current(slug,path,group)}>${label}</a>`).join('')}</nav><div class="header-actions">${button('Free trial', '/grptraining-free-trial', 'primary', 'up')}<details class="mobile-nav"><summary aria-label="Navigation menu">${icon('menu', 23)}</summary><nav aria-label="Mobile navigation">${nav.map(([label,slug])=>`<a href="${link(slug)}"${current(slug,path,group)}>${label}${icon('arrow',17)}</a>`).join('')}<a href="${link('/member-resources')}">Member resources${icon('arrow',17)}</a></nav></details></div></div></header>`;
  const footer = () => `<footer class="site-footer"><div class="wrap footer-grid"><div class="footer-intro">${brand()}<p>Table tennis for every stage of your game.<br>Katong, Singapore.</p>${textLink('Find us on Google Maps', directions, 'up')}</div>${footerGroups.map(([label, links])=>`<div class="footer-col"><h2>${label}</h2>${links.map(([name,to])=>`<a href="${link(to)}">${name}</a>`).join('')}</div>`).join('')}</div><div class="wrap footer-end"><span>© ${new Date().getFullYear()} ${academy}</span><a href="mailto:${email}">Email</a><a href="${socials}">Facebook</a>${preview ? '<span class="preview-label">Redesign preview</span>' : ''}</div></footer>`;
  const crumbs = (label, group) => `<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="${link('/')}">Home</a><span aria-hidden="true">/</span>${group && group[0] !== label ? `<a href="${link(group[1])}">${escape(group[0])}</a><span aria-hidden="true">/</span>` : ''}<span aria-current="page">${escape(label)}</span></nav>`;
  const intro = ({label,title,desc,actions='',image='',trail='',kicker='Academy · Singapore',wide=false}) => `<section class="inner-hero${image ? ' inner-hero--photo' : ''}${wide?' inner-hero--wide':''}"><div class="wrap">${crumbs(label,trail)}<div class="inner-hero-grid"><div class="inner-hero-copy"><p class="eyebrow"><span></span>${escape(kicker)}</p><h1>${escape(title)}</h1><p class="section-lead">${escape(desc)}</p>${actions ? `<div class="actions">${actions}</div>` : ''}</div>${image ? `<figure>${photo(image,{eager:true,sizes:'(max-width: 760px) 94vw, 520px'})}</figure>` : ''}</div></div></section>`;
  const faqList = list => `<div class="faq-list">${list.map(([question,answer])=>`<details><summary>${escape(question)}<span class="faq-icon">${icon('plus',18)}</span></summary><div class="faq-answer"><p>${escape(answer)}</p></div></details>`).join('')}</div>`;
  const faqSchema = list => ({'@type':'FAQPage', mainEntity:list.map(([question,answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))});
  const cta = ({eyebrow='Your next move', title='Ready to play?', desc='Tell us who’s playing and what you’d like to work on. We’ll help you find the right session.', primary=['Request a junior trial','/grptraining-free-trial'], secondary=['Ask on WhatsApp',chat()] }={}) => `<section class="wrap closing-wrap"><div class="closing"><span class="court-lines" aria-hidden="true"></span><div><p class="eyebrow"><span></span>${escape(eyebrow)}</p><h2>${escape(title)}</h2><p>${escape(desc)}</p></div><div class="actions">${button(...primary,'lime')}${button(...secondary,'white-line',secondary[1].startsWith('https://wa.me/') ? 'chat' : 'arrow')}</div></div></section>`;
  const gallery = (items) => `<div class="gallery-grid">${items.map(([id,caption])=>`<figure><a href="${asset(`media/${id}-${imageSpec[id].sources.at(-1)[0]}.webp`)}" data-gallery aria-label="Enlarge photo: ${escape(caption)}">${photo(id,{sizes:'(max-width: 700px) 90vw, 400px'})}<span class="gallery-icon">${icon('up',18)}</span></a><figcaption>${escape(caption)}</figcaption></figure>`).join('')}</div>`;
  const layout = (page) => {
    const canonical = page.canonical || (page.new ? '' : external(page.path));
    const og = `${origin}${asset('media/social.jpg')}`;
    const title = `${page.title} | ${page.path === '/' ? academy : 'New Century Table Tennis'}`;
    const organization = {'@type':'SportsActivityLocation','@id':`${official}/#academy`,name:academy,url:`${official}/`,image:og,description:'Table tennis coaching, group lessons and table rentals in Katong, Singapore.',telephone:'+65 8859 1269',email,address:{'@type':'PostalAddress',streetAddress:'865 Mountbatten Road, #07-02',postalCode:'437844',addressLocality:'Singapore',addressCountry:'SG'},sameAs:[socials]};
    const graph = [organization, { '@type': 'WebPage', name:page.title, ...(canonical ? {url:canonical} : {}), about:{'@id':organization['@id']} }, ...((page.schema || []))];
    return `<!doctype html>
<html lang="en-SG"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="${escape(page.desc)}"><meta name="theme-color" content="#faf9f6"><meta name="robots" content="${preview || page.noindex ? 'noindex, follow' : 'index, follow'}"><title>${escape(title)}</title>${canonical ? `<link rel="canonical" href="${escape(canonical)}">` : ''}<meta property="og:type" content="website"><meta property="og:locale" content="en_SG"><meta property="og:site_name" content="${academy}"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(page.desc)}"><meta property="og:url" content="${escape(canonical || `${origin}${link(page.path)}`)}"><meta property="og:image" content="${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="A table tennis player training at New Century"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(title)}"><meta name="twitter:description" content="${escape(page.desc)}"><meta name="twitter:image" content="${og}"><link rel="icon" href="${asset('mark.svg')}" type="image/svg+xml"><link rel="preload" href="${asset('fonts/barlow-condensed-bold-latin.woff2')}" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${asset('site.css')}"><script type="application/ld+json">${asJson({'@context':'https://schema.org','@graph':graph})}</script><script type="module" src="${asset('site.js')}"></script></head><body>${header(page)}<main id="main">${page.body}</main>${footer()}<a class="whatsapp" href="${escape(chat('Hi New Century, I’d like to ask about table tennis at Katong.'))}" aria-label="Chat with New Century on WhatsApp">${icon('chat',24)}<span>WhatsApp</span></a><dialog class="lightbox" aria-label="Enlarged facility photo"><form method="dialog"><button class="lightbox-close" aria-label="Close photo">${icon('close',25)}</button></form><figure><img alt="" width="900" height="620"><figcaption></figcaption></figure></dialog></body></html>`;
  };
  return {link,asset,external,button,textLink,photo,intro,cta,faqList,faqSchema,gallery,layout};
}
