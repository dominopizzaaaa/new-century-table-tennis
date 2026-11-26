import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createUI, official } from '../src/ui.mjs';
import { originalRoutes } from '../src/content.mjs';
import { makePages } from '../src/pages.mjs';

const out = fileURLToPath(new URL('../dist/', import.meta.url));
const root = new URL('../', import.meta.url);
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
const origin = new URL(process.env.SITE_ORIGIN || 'http://localhost:4173').origin;
const preview = process.env.PREVIEW !== 'false';
if (base && !/^\/[a-z\d-]+$/i.test(base)) throw new Error('BASE_PATH must be a single project slug');
if (!preview) throw new Error('This is a Wix companion preview, not a production replacement.');
const ui = createUI({base,origin,preview});
const pages = makePages(ui);
const routes = new Set(pages.map(({path}) => path));
if (routes.size !== pages.length) throw new Error('Duplicate page');
for (const route of Object.keys(originalRoutes)) {
  if (!routes.has(route)) throw new Error(`Missing legacy route ${route}`);
}
for (const {path,body} of pages) {
  for (const [,href] of body.matchAll(/href="([^"#]+)"/g)) {
    if (!href.startsWith(`${base}/`) || href.startsWith('//')) continue;
    const candidate = href.slice(base.length).replace(/\/$/, '') || '/';
    if (candidate.startsWith('/media/')) { await readFile(new URL(`../public${candidate}`, import.meta.url)); continue; }
    if (!routes.has(candidate)) throw new Error(`Broken preview link ${path} → ${href}`);
  }
}
await rm(out, {recursive:true,force:true});
await mkdir(out, {recursive:true});
await cp(new URL('public/',root), out, {recursive:true});
await Promise.all(pages.map(async page => {
  const folder = join(out, page.path);
  await mkdir(folder, {recursive:true});
  await writeFile(join(folder,'index.html'),ui.layout(page));
}));
await writeFile(join(out,'404.html'),ui.layout({path:'/404',new:true,title:'Page not found',desc:'Find table tennis programs and contact New Century Table Tennis Academy.',body:ui.intro({label:'404',title:'That ball went long.',desc:'This preview page isn’t available. Use the directory or visit the original academy website.',actions:ui.button('Browse all pages','/site-directory')+ui.button('Original website',official,'line','up')})}));
await writeFile(join(out,'.nojekyll'),'');
await writeFile(join(out,'robots.txt'),'User-agent: *\nAllow: /\n');
console.log(`Generated ${pages.length} pages at ${origin}${base || '/'}, including ${Object.keys(originalRoutes).length} original paths. Preview indexing is disabled.`);
