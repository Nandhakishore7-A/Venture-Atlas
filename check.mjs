import fs from 'node:fs'
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {performance} from 'node:perf_hooks'
import {ideas,byId,featured,sectors,checklist,shuffle,match,money} from './src/core.mjs'
import {themes,tone,contrast,cssTokens,paletteGrid} from './src/palettes.mjs'
import {url,qPage,matched,grid} from './src/ui.mjs'
const files=fs.readdirSync('dist',{recursive:true,encoding:'utf8'}).map(x=>x.replaceAll('\\','/')).filter(x=>x.endsWith('index.html'))
const labels=new Set(),descriptions=new Set(),anchors=new Set(),pages=new Set(files.map(f=>'/'+f.slice(0,-10)))
const base=process.env.SITE_ORIGIN?new URL(process.env.SITE_ORIGIN).pathname.replace(/\/+$/,''):''
assert.equal(ideas.length,500);assert.equal(byId.size,500);assert.equal(featured.length,3)
assert.equal(sectors.length,15);assert.equal(themes.length,30)
assert.equal(files.length,507)
for(const t of themes){
 assert.equal(t.colors.length,5);for(const c of t.colors){assert.match(c,/^#[A-F0-9]{6}$/);assert.ok(tone(c)>=0&&tone(c)<=1)}
 assert.equal(cssTokens(t).split('--colour-').length,6);assert(contrast(t.colors[0],t.colors[4])>4.5)
}
assert.equal((paletteGrid(themes).match(/data-hex=/g)||[]).length,150)
for(const i of ideas){
 assert.match(i.slug,/^[a-z0-9-]+$/)
 assert(pages.has(url(i)));assert.equal(checklist(i).flat().length,12)
}
assert.equal(shuffle(ideas).length,500)
assert.equal(new Set(shuffle(ideas)).size,500)
assert.deepEqual(money(100,40,10,120),{sales:1000,profit:480,breakEven:2})
assert.equal(money(40,40,3,20).breakEven,null)
for(const field of [0,1,2])assert(qPage(field,{}).includes('data-stage'))
for(let i=0;i<15;i++){
 const r=match(shuffle(ideas),{sectors:[i]})
 assert.equal(r.length,10);assert(r.every(x=>x.i.sector===i));assert.equal(new Set(r.map(v=>v.i.slug)).size,10)
 assert.equal((matched(r).match(/<article/g)||[]).length,10)
}
assert.equal(match(ideas,{budget:[0],time:[0]}).filter(x=>x.i.budget<=500).length,10)
assert.equal((grid(ideas,42).match(/<article/g)||[]).length,8)
assert(grid([],1,true).includes('Save your first idea'))
let links=0
for(const file of files){
 const html=fs.readFileSync('dist/'+file,'utf8')
 assert.doesNotMatch(html,/\bundefined\b|\bNaN\b|join\.slack|on(click|error|load)=|javascript:|<iframe|<form\b/i)
 assert.equal((html.match(/<h1[> ]/g)||[]).length,1)
 assert(html.includes("connect-src 'none'")&&html.includes("form-action 'none'")&&html.includes("script-src 'self'"))
 assert(html.includes('name="referrer" content="no-referrer"'))
 assert(html.includes('rel="canonical"')||html.includes('content="noindex,follow"'))
 labels.add(html.match(/<title>([^<]+)<\/title>/)[1])
 descriptions.add(html.match(/name="description" content="([^"]+)"/)[1])
 for(const [,href] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
  assert(href.startsWith(base+'/'),href)
  const path=href.slice(base.length)
 links++
 if(path.endsWith('/'))assert(pages.has(path),path)
 else assert(fs.existsSync('dist'+path),path)
 if(file==='directory/index.html'&&path.startsWith('/ideas/'))anchors.add(path)
 }
 for(const [,anchor] of html.matchAll(/href="#([^"]+)"/g))assert(html.includes('id="'+anchor+'"'),anchor)
 for(const s of html.matchAll(/<(script|img|link)\b[^>]+>/g))if(!s[0].includes('canonical'))assert.doesNotMatch(s[0],/https?:|data:/)
}
assert.equal(labels.size,files.length);assert.equal(descriptions.size,files.length);assert.equal(anchors.size,500)
for(const f of fs.readdirSync('src').filter(x=>x.endsWith('.mjs'))){
 const js=fs.readFileSync('src/'+f,'utf8')
 assert.doesNotMatch(js,/fetch\(|XMLHttpRequest|new WebSocket|sendBeacon|document\.cookie|indexedDB|eval\(|new Function|location\.search|document\.write\(|BEGIN PRIVATE KEY|ghp_[a-zA-Z0-9]+/)
}
assert.doesNotMatch(fs.readFileSync('dist/styles.css','utf8'),/url\(['"]?http/i)
if(fs.existsSync('dist/sitemap.xml'))assert.equal(fs.readFileSync('dist/sitemap.xml','utf8').split('<loc>').length-1,506)
if(base){
 const built=await import('./dist/ui.mjs')
 assert.equal(built.url(ideas[0]),base+url(ideas[0]))
 for(const html of [built.home(),built.explore(false),built.grid(ideas,2),built.matched(match(ideas,{})),built.header('home')]){
  for(const [,href] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g))assert(href.startsWith(base+'/'),href)
 }
 assert(fs.readFileSync('dist/sitemap.xml','utf8').includes(new URL(process.env.SITE_ORIGIN).origin+base+'/ideas/'))
}
console.log({pages:files.length,distinctTitles:labels.size,uniqueDescriptions:descriptions.size,localLinks:links,discoverableBriefs:anchors.size,palettes:themes.length})
const first=['index.html','ascent.jpg','features.jpg','nf.svg','styles.css','main.mjs','core.mjs','ui.mjs','ideas.mjs','brief.mjs','palettes.mjs']
console.log('Uncompressed homepage and assets in bytes',first.reduce((n,f)=>n+fs.statSync('dist/'+f).size,0))
const start=performance.now()
let count=0,total=0
await Promise.all(Array.from({length:25},async(_,worker)=>{
 for(let n=0;n<40;n++){
 const data=await readFile('dist/'+files[(n*25+worker)%files.length])
 assert(data.includes('</html>'));total+=data.length;count++
 }
}))
console.log({localFileReads:count,concurrency:25,bytes:total,milliseconds:Math.round(performance.now()-start)})

