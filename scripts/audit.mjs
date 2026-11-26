import {mkdir, writeFile} from 'node:fs/promises';
import lighthouse from 'lighthouse';
import {launch} from 'chrome-launcher';

const site = (process.env.PREVIEW_URL || 'http://localhost:4173').replace(/\/$/,'');
const paths = process.argv.slice(2);
if (!paths.length) paths.push('/', '/programs/', '/grptraining-free-trial/', '/training-facility/');
const chrome = await launch({chromeFlags:['--headless=new','--no-sandbox','--disable-dev-shm-usage']});
const result = [];
try {
  for(const path of paths) {
    const url=`${site}${path}`;
    const run=await lighthouse(url,{port:chrome.port,output:'json',logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo']});
    const lhr=run?.lhr;
    if (!lhr || lhr.runtimeError) throw new Error(lhr?.runtimeError?.message || `Audit failed at ${url}`);
    const a=lhr.audits;
    result.push({url, ...Object.fromEntries(Object.entries(lhr.categories).map(([name,{score}])=>[name,Math.round(100*score)])),
      LCP_s:Math.round(a['largest-contentful-paint'].numericValue/10)/100, CLS:Math.round(a['cumulative-layout-shift'].numericValue*1000)/1000,
      TBT_ms:Math.round(a['total-blocking-time'].numericValue), transfer_kb:Math.round(a['total-byte-weight'].numericValue/1024),
      failedA11y:lhr.categories.accessibility.auditRefs.filter(ref=>a[ref.id].score===0).map(ref=>ref.id),
      failedSEO:lhr.categories.seo.auditRefs.filter(ref=>a[ref.id].score===0).map(ref=>ref.id)});
  }
  await mkdir('qa-output',{recursive:true});
  const file = process.env.AUDIT_NAME || 'lighthouse';
  await writeFile(`qa-output/${file}.json`,JSON.stringify(result,null,2)+'\n');
  console.table(result.map(({failedSEO,failedA11y,...values})=>({...values, failedSEO:failedSEO.join(', '), failedA11y:failedA11y.join(', ')})));
} finally { await chrome.kill(); }
