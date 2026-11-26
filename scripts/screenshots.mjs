import {mkdir} from 'node:fs/promises';
import {chromium, devices} from 'playwright';

const target = (process.env.PREVIEW_URL || 'http://localhost:4173').replace(/\/$/,'');
const output = process.env.SCREENSHOT_DIR || 'qa-output';
await mkdir(output,{recursive:true});
const b = await chromium.launch({channel:process.env.PLAYWRIGHT_CHANNEL || 'chrome',args:['--no-sandbox']});
const desktop={viewport:{width:1440,height:1010},deviceScaleFactor:1};
const mobile={...devices['iPhone 13'],deviceScaleFactor:1};
const frames=[
  ['home-desktop','/',desktop], ['home-mobile','/',mobile],
  ['programs-desktop','/programs/',desktop,'main .program-grid'],
  ['coach-desktop','/head-coach-founder/',desktop],
  ['facility-desktop','/training-facility/',desktop],
  ['trial-mobile','/grptraining-free-trial/',mobile],
  ['contact-mobile','/how-to-contact-us/',mobile],
  ['facility-gallery','/training-facility/',desktop,'main .gallery-grid'],
];
try {
  for(const [name,route,device,section] of frames) {
    const p=await b.newPage({...device,reducedMotion:'reduce'});
    const r=await p.goto(target+route,{waitUntil:'load'});
    if (!r?.ok()) throw new Error(`${r?.status()} at ${route}`);
    await p.evaluate(()=>document.fonts.ready);
    const anchor = section ? p.locator(section).first() : p.locator('main');
    if(section) await anchor.scrollIntoViewIfNeeded();
    await p.evaluate(async()=>{await Promise.allSettled([...document.images].filter(img=>{const box=img.getBoundingClientRect();return box.top<innerHeight+180 && box.bottom>0;}).map(img=>img.decode()));});
    if (name==='facility-gallery') await anchor.screenshot({path:`${output}/${name}.jpg`,type:'jpeg',quality:88});
    else {
      if(section) await p.evaluate(()=>scrollTo(0,0));
      await p.screenshot({path:`${output}/${name}.jpg`,quality:88});
    }
    await p.close();
  }
} finally {await b.close();}
