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
