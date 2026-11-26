import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { execFileSync } from 'node:child_process';
import { chromium, devices } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';
import { serve } from './serve.mjs';
import { originalRoutes } from '../src/content.mjs';
import { official } from '../src/ui.mjs';

const basePath = process.env.BASE_PATH || '';
let server, local, browser;
let url = process.env.PREVIEW_URL?.replace(/\/$/, '');
const pathTo = path => path === '/' ? `${url}/` : `${url}${path}/`;
const contexts = {desktop:{viewport:{width:1440,height:1000}}, mobile:{...devices['iPhone 13'],deviceScaleFactor:1}};
const handoffs = {
  '/grptraining-free-trial':'Open the free trial form',
  '/children-youth-grp-register':'Open junior registration',
  '/adult-grptraining-reg':'Open adult registration',
  '/individual-training-reg':'Open the private lesson request',
  '/table-rental-booking':'Choose a rental option',
  '/book-online':'Open Wix Book Online',
  '/2026-novdec-holidays-training-camp-reg':'Open camp registration',
  '/renewal-children-youth-grp':'Open junior renewal',
  '/term4-grplesson-reg':'Open Term 4 renewal',
  '/2026-nctt-championships-rppp':'Open event registration',
  '/enquiry-feedback-form':'Open the enquiry form',
};

before(async () => {
  if (!url) {
    execFileSync(process.execPath, ['scripts/build.mjs'], {stdio:'inherit'});
    server = await serve(0);
    local = `http://127.0.0.1:${server.address().port}`;
    url = `${local}${basePath}`;
  }
  browser = await chromium.launch({channel:process.env.PLAYWRIGHT_CHANNEL || 'chrome',args:['--no-sandbox']});
});
after(async () => { await browser?.close(); if (server) await new Promise(resolve => server.close(resolve)); });

test('legacy routes plus four new destinations resolve with unique titles, one H1 and preview indexing disabled', async () => {
  const paths = [...Object.keys(originalRoutes),'/programs','/competitions','/member-resources','/site-directory'];
  const titles = new Set();
  const assets = new Set();
  await Promise.all(paths.map(async path => {
    const res = await fetch(pathTo(path));
    assert.equal(res.status,200,path);
    const markup = await res.text();
    const title = markup.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title),path);
    titles.add(title);
    assert.equal([...markup.matchAll(/<h1(?:\s|>)/g)].length,1,path);
    assert.match(markup,/name="robots" content="noindex, follow"/);
    if (path in originalRoutes) assert.ok(markup.includes(`rel="canonical" href="${official}${path}"`),path);
    if (path in handoffs) {
      assert.ok(markup.includes(`href="${official}${path}"`),path);
      assert.ok(markup.includes(handoffs[path]),path);
      assert.doesNotMatch(markup,/<(?:input|iframe)\b|<form(?! method="dialog")/i);
    }
    const origin = new URL(res.url).origin;
    for (const [,asset] of markup.matchAll(/(?:src|href)="(\/[^"#]+\.(?:webp|png|svg|css|js|woff2))"/g)) assets.add(`${origin}${asset}`);
  }));
  for(const asset of assets) assert.equal((await fetch(asset,{method:'HEAD'})).status,200,asset);
  assert.equal(titles.size,40);
  assert.equal((await fetch(pathTo('/not-a-real-academy-page'))).status,404);
});

test('mobile menu, keyboard navigation, and trial handoff work without submitting data', async () => {
  const page = await browser.newPage(contexts.mobile);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto(pathTo('/'));
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  assert.match(page.url(),/#main$/);
  const menu = page.getByLabel('Navigation menu');
  const mobileNav = page.getByRole('navigation',{name:'Mobile navigation'});
  await menu.focus();
  await page.keyboard.press('Enter');
  assert.ok(await mobileNav.isVisible());
  await page.keyboard.press('Escape');
  assert.equal(await mobileNav.isVisible(),false);
  assert.equal(await menu.evaluate(el=>el===document.activeElement),true);
  await menu.click();
  await mobileNav.getByRole('link',{name:'Programs'}).click();
  assert.equal(page.url(),pathTo('/programs'));
  await page.getByRole('link',{name:'Junior group lessons',exact:true}).first().click();
  await page.getByRole('link',{name:'Request a free junior trial',exact:true}).first().click();
  assert.equal(page.url(),pathTo('/grptraining-free-trial'));
  const officialLink = page.getByRole('link',{name:'Open the free trial form',exact:true}).first();
  assert.equal(await officialLink.getAttribute('href'),`${official}/grptraining-free-trial`);
  const chat = await page.getByRole('link',{name:'Chat with New Century on WhatsApp'}).getAttribute('href');
  assert.equal(new URL(chat).origin,'https://wa.me');
  assert.equal(new URL(chat).pathname,'/6588591269');
  assert.deepEqual(errors,[]);
  await page.close();
});

test('rental keeps the official WhatsApp request flow and championships link to official fixtures', async () => {
  const page = await browser.newPage(contexts.desktop);
  await page.goto(pathTo('/table-rental-booking'));
  assert.match(await page.locator('main').innerText(), /checks availability before confirming/);
  assert.equal(await page.getByRole('link',{name:'Choose a rental option',exact:true}).first().getAttribute('href'),`${official}/table-rental-booking`);
  await page.goto(pathTo('/2026-nctt-championships'));
  assert.equal(await page.getByRole('link',{name:'View match fixtures',exact:true}).getAttribute('href'),'https://nctt.vercel.app/competition/10');
  await page.close();
});

test('FAQ can expand and the facility dialog supports Escape, close button and focus restoration', async () => {
  const page = await browser.newPage(contexts.desktop);
  await page.goto(pathTo('/faq'));
  const question = page.getByText('Is the junior trial free?',{exact:true});
  await question.focus();
  await page.keyboard.press('Enter');
  assert.equal(await question.locator('..').getAttribute('open'),'');
  await page.goto(pathTo('/training-facility'));
  const thumbnail = page.getByRole('link',{name:'Enlarge photo: Katong training hall'});
  await thumbnail.click();
  assert.ok(await page.getByRole('dialog').isVisible());
  await page.keyboard.press('Escape');
  assert.equal(await page.getByRole('dialog').isVisible(),false);
  await page.waitForFunction(()=>document.activeElement?.hasAttribute('data-gallery'));
  assert.equal(await thumbnail.evaluate(el=>el===document.activeElement),true);
  await thumbnail.click();
  await page.getByRole('button',{name:'Close photo'}).click();
  assert.equal(await page.getByRole('dialog').isVisible(),false);
  await page.close();
});

test('motion plays on entry, once per visible card, and on native document navigation', async () => {
  const page = await browser.newPage({...contexts.desktop,reducedMotion:'no-preference'});
  await page.addInitScript(() => {
    window.transitionEvents = [];
    addEventListener('pagereveal', ({viewTransition}) => {
      window.transitionEvents.push(Boolean(viewTransition));
      window.routeMotionFinished = viewTransition?.finished.catch(() => {});
    });
  });
  await page.goto(pathTo('/'));
  const headline = page.locator('.hero-line > span').first();
  assert.equal(await headline.evaluate(el=>getComputedStyle(el).animationName),'motion-title');
  assert.equal(await page.locator('.hero-visual img').evaluate(el=>getComputedStyle(el).opacity),'1');
  await page.mouse.move(1,1);
  const programs = page.locator('#programs .program');
  await programs.first().scrollIntoViewIfNeeded();
  const cardsAreAnimating = () => [...document.querySelectorAll('#programs .program')]
    .every(el=>el.getAnimations().some(anim=>anim.id==='motion-reveal'));
  await page.waitForFunction(cardsAreAnimating);
  assert.deepEqual(await programs.evaluateAll(cards=>cards.map(el=>el.getAnimations().find(anim=>anim.id==='motion-reveal')?.effect.getTiming().delay)),[0,55,110]);
  await programs.evaluateAll(cards=>Promise.all(cards.flatMap(el=>el.getAnimations().map(anim=>anim.finished))));
  await page.evaluate(()=>scrollTo(0,0));
  await programs.first().scrollIntoViewIfNeeded();
  // Give the observer a rendering cycle without tying the test to a timeout.
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  assert.equal(await page.evaluate(cardsAreAnimating),false);
  const savedScroll = await page.evaluate(()=>scrollY);
  await page.waitForFunction(() => {
    const bar = getComputedStyle(document.querySelector('.site-header'),'::after');
    const scale = new DOMMatrixReadOnly(bar.transform).a;
    return bar.animationName === 'motion-read' && scale > 0 && scale < 1;
  });
  // A real pointer click avoids Playwright's auto-scrolling on a sticky header.
  const navLink = await page.locator('.desktop-nav').getByRole('link',{name:'Programs'}).boundingBox();
  await page.mouse.click(navLink.x+navLink.width/2,navLink.y+navLink.height/2);
  await page.waitForURL(pathTo('/programs'));
  await page.waitForFunction(()=>window.transitionEvents.includes(true));
  assert.equal(await page.locator('html').getAttribute('data-motion-path'),'transition');
  await page.evaluate(()=>window.routeMotionFinished);
  await page.goBack();
  await page.waitForURL(pathTo('/'));
  await page.evaluate(()=>window.routeMotionFinished);
  await page.waitForFunction(before=>Math.abs(scrollY-before)<80,savedScroll,{timeout:5000});
  assert.equal(await headline.evaluate(el=>getComputedStyle(el).animationName),'none');
  await page.close();
});

test('reduced motion and disabled JavaScript retain content and native navigation', async () => {
  const page = await browser.newPage({...contexts.mobile,reducedMotion:'reduce'});
  await page.addInitScript(() => {
    window.hadViewTransition = false;
    addEventListener('pagereveal', ({viewTransition}) => { window.hadViewTransition = Boolean(viewTransition); });
  });
  await page.goto(pathTo('/'));
  assert.equal(await page.locator('.hero-line > span').first().evaluate(el=>getComputedStyle(el).animationName),'none');
  const progress = await page.locator('.site-header').evaluate(el=>getComputedStyle(el,'::after').animationName);
  assert.equal(progress,'none');
  await page.locator('#programs .program').first().scrollIntoViewIfNeeded();
  assert.equal(await page.evaluate(()=>document.getAnimations().some(anim=>anim.id==='motion-reveal')),false);
  await page.getByLabel('Navigation menu').click();
  await page.getByRole('navigation',{name:'Mobile navigation'}).getByRole('link',{name:'Programs'}).click();
  await page.waitForURL(pathTo('/programs'));
  assert.equal(await page.evaluate(()=>window.hadViewTransition),false);
  assert.equal(await page.locator('.inner-hero-copy').evaluate(el=>getComputedStyle(el).animationName),'none');
  await page.close();

  const staticPage = await browser.newPage({...contexts.desktop,javaScriptEnabled:false});
  await staticPage.goto(pathTo('/'));
  assert.ok(await staticPage.getByRole('heading',{level:1}).isVisible());
  assert.equal(await staticPage.locator('#programs .program').first().evaluate(el=>getComputedStyle(el).opacity),'1');
  await staticPage.locator('.desktop-nav').getByRole('link',{name:'Coaches'}).click();
  await staticPage.waitForURL(pathTo('/head-coach-founder'));
  assert.ok(await staticPage.getByRole('heading',{level:1,name:'Meet Zhu Mu'}).isVisible());
  await staticPage.close();
});

test('key templates pass automated WCAG A/AA checks on desktop and mobile and fit 320px', async () => {
  const core=['/','/programs','/grouptraining-children-youth','/head-coach-founder','/training-facility','/faq','/how-to-contact-us','/grptraining-free-trial'];
  for (const [mode,settings] of Object.entries(contexts)) {
    const context = await browser.newContext(settings);
    const page = await context.newPage();
    for (const path of core) {
      await page.goto(pathTo(path));
      await page.evaluate(()=>document.fonts.ready);
      const result = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
      assert.deepEqual(result.violations.map(v=>[v.id,v.nodes.map(n=>n.target.join(' '))]),[],`${mode} ${path}`);
    }
    await page.close();
  }
  const narrow=await browser.newPage({viewport:{width:320,height:800}});
  for (const path of [...Object.keys(originalRoutes),'/programs','/competitions','/member-resources','/site-directory']) {
    await narrow.goto(pathTo(path));
    await narrow.evaluate(()=>document.fonts.ready);
    assert.ok(await narrow.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),path);
  }
  await narrow.close();
});
