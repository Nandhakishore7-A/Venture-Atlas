import {palettePage,hueStyles} from './src/palettes.mjs'
import fs from 'node:fs'
import {ideas} from './src/core.mjs'
import {header,footer,home,explore,matchHeading,directory,url} from './src/ui.mjs'
import {detail,plan} from './src/brief.mjs'
const site=process.env.SITE_ORIGIN?new URL(process.env.SITE_ORIGIN):null
if(site&&(site.protocol!=='https:'||site.username||site.password||site.search||site.hash||!/^\/[A-Za-z0-9/_-]*$/.test(site.pathname)))throw Error('Use a clean HTTPS site URL for SITE_ORIGIN')
const base=site?site.pathname.replace(/\/+$/,''):''
const origin=site?site.origin+base:''
const prefix=html=>html.replace(/(\b(?:href|src)=")\/(?!\/)/g,'$1'+base+'/')
const esc=x=>x.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const out='dist',routes=[]
fs.mkdirSync(out,{recursive:true})
for(const file of fs.readdirSync('src'))fs.copyFileSync('src/'+file,out+'/'+file)
// Rewrite internal URLs in live-rendered templates as well as pre-rendered pages.
for(const file of ['ui.mjs','brief.mjs']){
 const path=out+'/'+file
 let code=prefix(fs.readFileSync(path,'utf8'))
 if(file==='ui.mjs')code=code.replace("=>'/ideas/'", "=>'"+base+"/ideas/'")
 fs.writeFileSync(path,code)
}
fs.writeFileSync(out+'/styles.css',fs.readFileSync(out+'/styles.css','utf8').replaceAll('url(/features.jpg)','url(features.jpg)'))
const policy="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"
function page(path,id,title,desc,html,slug='',index=true){
 const full=esc(title+' | NexFounders'),d=esc(desc),loc=esc(origin+path)
 const meta=(name,content)=>`<meta property="og:${name}" content="${content}">`
 const body=`<!doctype html><html lang="en-IN"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${policy}"><meta name="referrer" content="no-referrer">
<title>${full}</title><meta name="description" content="${d}">
${index?`<link rel="canonical" href="${loc}">`:'<meta name="robots" content="noindex,follow">'}
${meta('title',full)}${meta('description',d)}${meta('site_name','NexFounders Venture Atlas')}${meta('type',slug?'article':'website')}${origin?meta('image',origin+'/ascent.jpg')+meta('url',loc):''}
<link rel="icon" href="/nf.svg" type="image/svg+xml"><link rel="stylesheet" href="/styles.css"><script type="module" src="/main.mjs"></script>
</head><body data-page="${id}" data-slug="${slug}"><a class="skip" href="#main">Skip to content</a>${header(id)}<main id="main">${html}</main>${footer}</body></html>`
 fs.mkdirSync(out+path,{recursive:true});fs.writeFileSync(out+path+'index.html',prefix(body))
 if(index)routes.push(path)
}
page('/','home','Venture Atlas – 500 AI Business Ideas','Discover 500 AI business ideas across 15 sectors. Match your skills and budget to a buyer, estimate pilot costs and build a four-week launch plan.',home())
page('/explore/','explore','Explore AI Business Ideas by Industry','Browse 500 venture briefs by sector, founder profile and pilot budget, from fashion to robotics. Discover an idea you can test with a real customer.',explore(false))
page('/saved/','saved','Saved Ideas','Your personal collection of saved business ideas in this browser.',explore(true),'',false)
page('/plan/','plan','Four-Week Startup Launch Planner','Plan your first buyer interviews, deliver a paid pilot, test repeat orders and adapt AI prompts for your project.',plan())
page('/match/','match','Find a Business That Fits Your Skills','Answer a short quiz to match your experience, time and budget to ten AI business ideas.',matchHeading())
fs.appendFileSync(out+'/styles.css','\n'+hueStyles)
page('/palettes/','palettes','Colour Palette Explorer','Shuffle 30 five-colour palettes, copy hex codes and CSS variables, and preview text contrast on a sample page.',palettePage())
page('/directory/','directory','Venture Atlas Industry Directory','Find a venture brief by industry. This directory links to all 500 ideas in Venture Atlas.',directory())
for(const i of ideas)page(url(i),'brief',i.name+' – AI Business Idea',i.summary+' Explore a first offer, pilot budget and break-even calculator.',detail(i),i.slug)
fs.writeFileSync(out+'/robots.txt','User-agent: *\nAllow: /\n'+(origin?'Sitemap: '+origin+'/sitemap.xml\n':''))
if(origin)fs.writeFileSync(out+'/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(path=>'<url><loc>'+origin+path+'</loc></url>').join('\n')+'</urlset>')
else if(fs.existsSync(out+'/sitemap.xml'))fs.unlinkSync(out+'/sitemap.xml')
fs.writeFileSync(out+'/_headers',`/*
  Content-Security-Policy: ${policy}; frame-ancestors 'none'
  Referrer-Policy: no-referrer
  X-Content-Type-Options: nosniff
  Permissions-Policy: microphone=(), camera=(), geolocation=()
  X-Frame-Options: DENY
/*.jpg
  Cache-Control: public, max-age=86400
`)
console.log('Built',routes.length,'indexable routes and one local-only collection.',origin||'No fixed public origin.')
fs.writeFileSync(out+'/.nojekyll','')

