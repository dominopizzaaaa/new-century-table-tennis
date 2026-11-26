import { address, chat, directions, email, escape, icon, socials } from './ui.mjs';
import { faq, groups, memberFaq, originalRoutes, programData, venueGallery } from './content.mjs';
import { homepage, programCards, storyCards } from './home.mjs';

const newRoutes = { '/programs':'All programs', '/competitions':'Competition and events', '/member-resources':'Member resources', '/site-directory':'All pages' };
const trials = '/grptraining-free-trial';
const junior = '/grouptraining-children-youth';
const adult = '/grouptraining-adult';
const contact = '/how-to-contact-us';
const calendar = '/2026-term-1-to-4';
const talk = chat('Hi New Century, can you help me choose a table tennis session?');
const BOOK = ['Booking', '/programs'];
const TRAIN = ['Programs', '/programs'];
const MEMBER = ['Member resources', '/member-resources'];
const TOUR = ['Competition','/competitions'];

const handoffs = [
  [trials,'Try a junior class for free','A complimentary 30-minute group training experience for children and teens aged 5–16.','Open the free trial form',[['Check the term calendar','The form asks you to choose a class date and session. If you’re unsure which slot to choose, ask the academy before submitting.'],['Have a few details ready','The form asks about the student’s age, current playing level and parent or guardian contact details.'],['Wait for confirmation','Submitting requests a trial. The academy confirms your place by WhatsApp or email before you attend.']],[calendar,junior,adult],TRAIN],
  ['/children-youth-grp-register','Register for junior group lessons','For families ready to enrol a child aged 5–12 or a teen aged 13–16 in group training.','Open junior registration',[['Before you register','Check the latest lesson times, group fees and policies. Have the player’s details and a parent or guardian contact ready.']],[junior,calendar,trials],TRAIN],
  ['/adult-grptraining-reg','Register for adult group lessons','Start or return to table tennis in a small group for adults aged 17 and above.','Open adult registration',[['Before you register','Review the lesson credits and listed sessions. If the form only lists past dates or doesn’t offer your age group, ask the academy about current options on WhatsApp. The adult program does not include a free trial.']],[adult,calendar],TRAIN],
  ['/individual-training-reg','Request a private lesson','Share who’s playing, when you’d like to train and what you want to practise.','Open the private lesson request',[['How confirmation works','A coach must be available for the proposed session. The academy will confirm the time and share payment details on WhatsApp.']],[ '/private-lessons','/mode-of-payment'],TRAIN],
  ['/table-rental-booking','Request a table','Choose hourly rental, ask about a 12-hour package or use existing rental credits. The academy handles requests on WhatsApp.','Choose a rental option',[['Review the terms','Choose an option and review its terms on the official rental page. If using credits, have your rental package number ready.'],['Send your request on WhatsApp','For a table request, have the date, start time, duration and number of tables ready. The academy checks availability before confirming your request.']],[ '/rental-of-table-tennis-table','/getting-here'],BOOK],
  ['/book-online','Wix Book Online','This is the academy’s original services widget. Table rental uses a separate WhatsApp request.','Open Wix Book Online',[['Not seeing a service?','An empty list does not mean classes or tables are full. For group classes, private coaching or table rental, use the dedicated program links.']],[junior,adult,'/table-rental-booking'],BOOK],
  ['/2026-novdec-holidays-training-camp-reg','Nov/Dec 2026 camp registration','Use the academy’s original form to request sessions for the 2026 year-end junior camp.','Open camp registration',[['Before you register','Review the camp schedule and choose your sessions. Availability and final instructions are confirmed by the academy.']],[ '/2026-novdec-holidays-training-camp','/holiday-training-programme'],TRAIN],
  ['/renewal-children-youth-grp','Renew junior group lessons','Use the academy’s original renewal form if your child is already training with New Century.','Open junior renewal',[['Before you renew','Have the player details ready. Use the live form for applicable terms, renewal options and any eligibility requirements.']],[calendar,'/mode-of-payment','/term4-grplesson-reg'],MEMBER],
  ['/term4-grplesson-reg','2026 Term 4 renewal','Existing families can review Term 4 renewal and the optional competition programme on the academy’s original form.','Open Term 4 renewal',[['For current students','Use the academy’s live form to check group lesson times, eligibility and any competition options that still apply.']],[ '/renewal-children-youth-grp',calendar],MEMBER],
  ['/2026-nctt-championships-rppp','2026 Championships registration','The live event form is the source for entry categories, fees and current registration status.','Open event registration',[['Check the event rules and status','Review eligibility and the number of categories you can enter before sharing player details or making payment.']],[ '/2026-nctt-championships','/competitions'],TOUR],
  ['/enquiry-feedback-form','Send an enquiry or feedback','Use the academy’s original contact form to ask a question or share feedback.','Open the enquiry form',[['Prefer a chat?','You can also contact the academy on WhatsApp or send an email. No details are collected by this preview.']],[contact,'/getting-here'],['Contact',contact]],
];

export function makePages(ui) {
  const {link,external,button,textLink,intro,cta,faqList,faqSchema,gallery} = ui;
  const pages = [homepage(ui)];
  const label = path => originalRoutes[path] || newRoutes[path] || path;
  const sectionLinks = paths => `<div class="section-links">${paths.map(path => `<a href="${escape(link(path))}">${escape(label(path))}${icon('arrow',18)}</a>`).join('')}</div>`;
  const section = (heading, items) => `<div class="docs-section"><h2>${escape(heading)}</h2>${sectionLinks(items)}</div>`;
  const detail = (heading, paragraphs) => `<div class="article"><h2>${escape(heading)}</h2>${paragraphs.map(([heading,copy]) => `<h3>${escape(heading)}</h3><p>${escape(copy)}</p>`).join('')}</div>`;
  const dataPanel = (heading,data,actions='') => `<aside class="info-panel"><h2>${escape(heading)}</h2><dl>${data.map(([key,value])=>`<div><dt>${escape(key)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>${actions && `<div class="actions">${actions}</div>`}</aside>`;
  const liveButton = (path, copy = 'View the original page') => button(copy, external(path), 'line', 'up');
  const inner = (path, title, desc, body, opts={}) => {
    const {group,trail,kicker,image,actions,schema,noindex} = opts;
    pages.push({path, title, desc, group, schema, noindex, new: !originalRoutes[path], body: intro({label:label(path),title,desc,trail,kicker,image,actions,wide:!image}) + body});
  };

  inner('/programs','Find your game','Compare group lessons, private coaching, holiday camps, match play and table rental in Katong.',
    `<section class="compact wrap"><h2 class="visually-hidden">Compare programs</h2>${programCards(programData,ui)}<div class="support-strip">${textLink('Equipment shop','/tabletennis-accessories')}${textLink('Schedules & renewals','/member-resources')}${textLink('Ask about hosting an event','mailto:'+email+'?subject=Table%20Tennis%20Event','up')}</div></section>${cta()}`,
    {kicker:'Training programs',actions:button('Request a free junior trial',trials)+button('Ask us about programs',talk,'line','chat')});

  for (const p of programData) inner(p.path,p.label,p.desc,
    `<section class="section wrap detail-layout">${detail('What to expect',p.details)}${dataPanel('At a glance',p.facts,liveButton(p.path,'Live schedules and details'))}</section><section class="compact surface"><div class="wrap">${section('Keep exploring',p.related)}</div></section>${cta({title:'Take the next step.',desc:p.desc,primary:[p.action,p.target],secondary:['Ask on WhatsApp',talk]})}`,
    {trail:TRAIN,group:'/programs',kicker:p.line,image:p.image,actions:button(p.action,p.target)+(p.extra?button(...p.extra,'line'):button('Ask on WhatsApp',talk,'line','chat'))});

  for (const [path,title,desc,action,steps,related,trail] of handoffs) {
    inner(path,title,desc,
      `<section class="section wrap detail-layout">${detail(path===trials?'Your first visit, step by step':'Before you continue',steps)}<aside class="info-panel"><p class="eyebrow"><span></span> Booking on the live site</p><p>The academy’s original page opens next. Any information you enter is sent to the academy through its existing system, not through this preview.</p><div class="actions">${button(action,external(path),'primary','up')}</div></aside></section><section class="compact surface"><div class="wrap">${section('Helpful links',related)}</div></section>`,
      {trail,group:trail[1],kicker:path===trials?'First session · Katong':'Bookings & registrations',actions:button(action,external(path),'primary','up')+button('Ask on WhatsApp',talk,'line','chat'),noindex:true});
  }

  inner('/head-coach-founder','Meet Zhu Mu','The head coach and founder of New Century brings more than 20 years of playing and coaching experience to the table.',
    `<section class="section wrap detail-layout">${detail('Training with a purpose',[['From provincial player to head coach','Zhu Mu began playing at age five. He represented China’s Jilin provincial team from 1998 and served as captain during his seven years with the team.'],['Get the movement right first','New Century’s coaching approach starts with sound technique and regular feedback. As players progress, sessions work on applying those skills in a match.'],['Coaching for more than one level','Juniors can progress through beginner, intermediate and advanced training. Adults can start from scratch or return to the sport with group or private coaching.']])}${dataPanel('Experience',[['Role','Head coach and founder'],['Competitive background','Former Jilin provincial team captain'],['Experience','20+ years playing and coaching']],liveButton('/head-coach-founder','See the original coach archive'))}</section><section class="compact surface"><div class="wrap"><div class="section-head"><p class="eyebrow"><span></span> At the table</p><h2>The game in practice.</h2></div>${gallery([['coach','Zhu Mu in competition'],['private','Individual coaching'],['practice','Practice across the table']])}</div></section>${cta()}`,
    {kicker:'Head coach & founder',image:'coach',actions:button('Explore coaching programs','/programs')+button('Watch training examples','/training-video-sample','line')});

  inner('/training-facility','The Katong training hall','Play at a fully air-conditioned table tennis facility on level 7 of Katong Shopping Centre.',
    `<section class="section wrap"><div class="section-head section-head--split"><div><p class="eyebrow"><span></span> Facility gallery</p><h2>Take a look around.</h2></div><p class="section-lead">Sixteen ITTF-standard tables, sports flooring and space to move.</p></div>${gallery(venueGallery)}<dl class="data-grid"><div><dt>Tables</dt><dd>16 to ITTF standard</dd></div><div><dt>Table spacing</dt><dd>2 metres</dd></div><div><dt>Ceiling clearance</dt><dd>3.5 metres</dd></div></dl></section><section class="compact surface"><div class="wrap">${section('Plan your visit',['/getting-here','/table-rental-booking','/rental-of-table-tennis-table','/2019expansionandrelocated'])}<div class="support-strip">${textLink('Original facility page',external('/training-facility'),'up')}</div></div></section>${cta({title:'See you in Katong.',desc:'Check directions or find a program before your first visit.',primary:['Get directions','/getting-here'],secondary:['Explore programs','/programs']})}`,
    {kicker:'Katong · Singapore',image:'venue',actions:button('Get directions',directions,'primary','up')+button('Explore table rental','/rental-of-table-tennis-table','line')});

  inner('/training-video-sample','Student training stories','See examples of beginner, advanced and group practice from the academy’s training archive.',
    `<section class="section wrap">${storyCards()}<div class="support-strip">${textLink('Watch the original Wix video channels',external('/training-video-sample'),'up')}</div></section>${cta()}`,
    {kicker:'Student progress',image:'practice',actions:button('Watch training videos',external('/training-video-sample'),'primary','up')});

  inner('/competitions','Competition and events','Explore the junior competition module, archive of New Century events and team history.',
    `<section class="section wrap directory-grid"><div>${section('Events and championships',groups.Competition.slice(2))}</div><div>${section('Train for match day',['/competition-module','/new-century-competition-team','/training-video-sample'])}</div></section>${cta({title:'Ready for match play?',desc:'Explore the junior competition module or speak to the academy about which sessions fit your play.',primary:['Explore the competition module','/competition-module']})}`,
    {kicker:'Competition · Archive',image:'team',actions:button('Explore the competition module','/competition-module')+button('See past events','#archive','line')});
  // The competition index contains the archive below its main introduction.
  pages.at(-1).body = pages.at(-1).body.replace('class="section wrap directory-grid"','class="section wrap directory-grid" id="archive"');

  inner('/faq','Table tennis academy FAQs','Answers on the free junior trial, ages, adult coaching, table rental, term policies and finding the Katong training hall.',
    `<section class="section wrap faq-layout"><div class="section-head"><p class="eyebrow"><span></span> New to the academy</p><h2>First visit questions.</h2></div>${faqList(faq)}</section><section class="compact surface"><div class="wrap faq-layout"><div class="section-head"><p class="eyebrow"><span></span> Current players</p><h2>Schedules & policies.</h2>${textLink('Member resources','/member-resources')}${textLink('Read the original FAQ',external('/faq'),'up')}</div>${faqList(memberFaq)}</div></section>${cta()}`,
    {kicker:'Frequently asked questions',schema:[faqSchema([...faq,...memberFaq])],actions:button('Contact the academy',contact,'line')});

  inner(contact,'Contact New Century','Ask about coaching, check availability or plan your visit to the training hall at Katong Shopping Centre.',
    `<section class="section wrap"><h2 class="visually-hidden">Ways to contact the academy</h2><div class="contact-grid"><article class="contact-card"><span class="tile-icon">${icon('chat',23)}</span><h3>WhatsApp</h3><p>+65 8859 1269 · Customer service on WhatsApp only.</p>${textLink('Message the academy',talk,'up')}</article><article class="contact-card"><span class="tile-icon">${icon('location',23)}</span><h3>Visit Katong</h3><p>Katong Shopping Centre, level 7<br>${address}</p>${textLink('Open directions in Google Maps',directions,'up')}</article><article class="contact-card"><span class="tile-icon">${icon('mail',23)}</span><h3>Email or send feedback</h3><p>${email}</p>${textLink('Email the academy','mailto:'+email,'up')}<br>${textLink('Open enquiry page','/enquiry-feedback-form')}</article></div><div class="support-strip">${textLink('Plan your journey','/getting-here')}${textLink('Facebook',socials,'up')}</div></section>${cta({title:'Looking for a trial?',desc:'Junior players aged 5–16 can request a free 30-minute group class.',secondary:['Compare programs','/programs']})}`,
    {kicker:'Visit or get in touch',actions:button('Chat on WhatsApp',talk,'primary','chat')+button('Open enquiry form','/enquiry-feedback-form','line')});

  inner('/getting-here','Find us in Katong','Katong Shopping Centre, level 7. 865 Mountbatten Road, #07-02, Singapore 437844.',
    `<section class="section wrap detail-layout">${detail('Getting here',[['Via MRT or bus','The live academy page lists Dakota and Mountbatten MRT stations, and bus stop B92101 outside the shopping centre. Check a journey planner for current routes.'],['By car','Use the East Coast Parkway and Tanjong Katong Road. The shopping centre has a car park; nearby URA lots are also listed by the academy.'],['Once you arrive','Use the main lift lobby on level 1 or the central car park lifts on levels 3 and 4. Take the lift to level 7 and look for #07-02.']])}${dataPanel('Find the entrance',[['Building','Katong Shopping Centre'],['Unit','#07-02'],['Postcode','437844']],liveButton('/getting-here','See the original guide with photos'))}</section>`,
    {trail:['Contact',contact],group:contact,kicker:'Your first visit',image:'venue',actions:button('Get directions on Google Maps',directions,'primary','up')+button('Ask on WhatsApp',talk,'line','chat')});

  inner('/member-resources','Member resources','Find the training calendar, junior renewals, payment information and help with your next session.',
    `<section class="section wrap directory-grid"><div>${section('Your next term',groups.Members.slice(1))}</div><div>${section('Need help?',['/faq',contact,'/enquiry-feedback-form','/getting-here'])}</div></section>`,
    {kicker:'Schedules, renewals & payments',actions:button('Renew junior group lessons','/renewal-children-youth-grp')+button('See the training calendar',calendar,'line')});

  inner('/2026-nctt-championships','2026 New Century Championships','Find the official championship updates and match fixtures.',
    `<section class="section wrap detail-layout"><div class="article"><h2>Championship information</h2><p>Use the official championship page for documents and updates. The separate registration form lists entry rules and categories; check with the academy before paying or assuming entries are open.</p>${textLink('See championship registration information','/2026-nctt-championships-rppp')}</div><aside class="info-panel">${section('Related pages',['/competitions','/2024newcenturytabletennischampionships'])}</aside></section>`,
    {trail:TOUR, group:'/competitions', kicker:'2026 championship', image:'match', actions:button('View match fixtures','https://nctt.vercel.app/competition/10','primary','up')+liveButton('/2026-nctt-championships','Official championship updates')});

  const reference = [
    ['/2026-novdec-holidays-training-camp','Nov/Dec 2026 junior holiday camp','Seasonal coaching for juniors of all levels, from first strokes to friendly match play. Check which sessions are still available.','practice','Full dates and price options are listed on the academy’s live camp page. Confirm availability before choosing a session.',['/2026-novdec-holidays-training-camp-reg','/holiday-training-programme'],TRAIN,'View the full live camp schedule'],
    ['/tabletennis-accessories','Table tennis equipment shop','Visit the Katong retail area to see rackets and accessories. The academy lists complimentary assembly with racket purchases.','tables','Read the live product guide for examples of the equipment stocked, or contact the academy to check current stock.',[contact,'/getting-here'],TRAIN,'See featured products'],
    ['/historyandclients','Academy history & partners','Founded in 2013, New Century has hosted coaching, recreational play and local table tennis events.','venue','Read the academy’s original archive for its work with clients, partners and local table tennis events.',['/2019expansionandrelocated','/featured-in-straits-times','/competitions'],null,'Explore the original archive'],
    ['/2019expansionandrelocated','The 2019 Katong opening','New Century opened its expanded Katong training premises on 17 February 2019.','opening','The original gallery documents the opening. Visit the facility page for today’s hall and directions.',['/training-facility','/getting-here','/historyandclients'],null,'View the original opening gallery'],
    ['/featured-in-straits-times','New Century in The Straits Times','See the press clippings preserved in the academy’s original archive.',null,'Open the academy’s archive to read the original clippings. It is a record of published coverage, not an endorsement.',['/historyandclients','/training-video-sample'],null,'Open the press clippings'],
    ['/new-century-competition-team','Competition team archive','Explore photos and past competition teams from 2015 to 2022, including the 2021 ATT Singapore Table Tennis Invitational Challenge.','team','The academy was a venue partner for the 2021 invitational. Visit the original competition archive for year-by-year photos and event material.',['/competition-module','/2024newcenturytabletennischampionships','/competitions'],TOUR,'See the live team archive'],
    ['/2024newcenturytabletennischampionships','2024 Anniversary Championships','Fixtures and event material from the academy’s 10th Anniversary Table Tennis Championships.','match','The archive contains rules, event draws, fixtures and the match schedule, including links to Challonge. The 2024 event is closed.',['/events-1/new-century-10th-anniversary-table-tennis-championships-2024','/new-century-competition-team','/competitions'],TOUR,'View the original fixtures and material'],
    ['/events-page','Academy events listings','See the academy’s original listings, fixtures and event notices.',null,'Use the live page for event information and the competition index to browse the academy’s archive.',['/competitions','/2026-nctt-championships'],TOUR,'Open live event listings'],
    ['/events-1/new-century-10th-anniversary-table-tennis-championships-2024','2024 10th Anniversary Championships event','A past junior event held from 29 November to 1 December 2024 at the Katong training hall.',null,'Registration is closed. The original Wix event listing retains event details and sharing tools. Use the championship archive for fixtures and schedules.',['/2024newcenturytabletennischampionships','/competitions'],TOUR,'Open the original event listing'],
    [calendar,'2026 term calendar','Check the academy’s official Term 1–4 calendar before booking or requesting a lesson.',null,'Use the original calendar to confirm class days, term breaks and current timings.',[trials,'/renewal-children-youth-grp','/member-resources'],MEMBER,'Open the official 2026 calendar'],
    ['/mode-of-payment','Payment options','The academy lists PayNow, cash and cheque for applicable services. Follow the academy’s payment instructions after confirmation.',null,'For security, use the original academy page to verify the payment recipient and QR code. This preview does not collect payments.',['/member-resources',contact],MEMBER,'View official payment instructions'],
  ];
  for (const [path,title,desc,image,copy,related,trail,action] of reference) {
    inner(path,title,desc,
      `<section class="section wrap detail-layout"><div class="article"><h2>${path==='/mode-of-payment'?'Before you pay':'Good to know'}</h2><p>${escape(copy)}</p>${path==='/2026-novdec-holidays-training-camp'?textLink('Continue to camp registration','/2026-novdec-holidays-training-camp-reg'):''}</div><aside class="info-panel">${section('Related pages',related)}</aside></section>`,
      {trail,group:trail?.[1],kicker:'Academy information',image,actions:button(action,external(path),'primary','up')+(path==='/2026-novdec-holidays-training-camp'?button('Camp registration','/2026-novdec-holidays-training-camp-reg','line'):'')});
  }

  inner('/site-directory','All pages','Browse the academy’s public pages, including enrolment, term dates, historical events and original booking systems.',
    `<section class="section wrap directory-grid">${Object.entries(groups).map(([name,paths])=>section(name,paths)).join('')}</section>`,
    {kicker:'Site directory',actions:button('Visit the original website',external('/'),'line','up')});
  return pages;
}
