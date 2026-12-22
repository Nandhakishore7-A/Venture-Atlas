// Bundle a file that can be opened directly without a local web server.
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import vm from 'node:vm'
const read=name=>fs.readFileSync('src/'+name+'.mjs','utf8').replace(/^import .*$/gm,'').replace(/^export /gm,'').replaceAll('\r\n','\n')
const asset=(file,type)=>'data:'+type+';base64,'+fs.readFileSync('src/'+file).toString('base64')
const logoImage=asset('nf.svg','image/svg+xml')
const style=fs.readFileSync('dist/styles.css','utf8').replaceAll('\r\n','\n').replace(/url\(\/?features\.jpg\)/,'url('+asset('features.jpg','image/jpeg')+')')
let common=['ideas','core','ui','brief','palettes'].map(read).join('\n')
common=common.replaceAll('/nf.svg',logoImage).replace('/ascent.jpg',asset('ascent.jpg','image/jpeg'))
// Local navigation is rendered from an allowlist. No raw URL text becomes markup.
let main=read('main')
const code=`(()=>{
'use strict'
${common}
let current, abort
function listen(...args){document.addEventListener(...args,{signal:abort.signal})}
function mount(){
${main.replaceAll('document.addEventListener(','listen(').replace("window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})",'')}
}
function drawRoute(){
 const route=location.hash.slice(1)||'/'
 const name=route.split('/')[1]
 const slug=route.split('/')[2]
 const i=name==='ideas'?byId.get(slug):null
 const renderers=new Map([['explore',()=>explore(false)],['plan',()=>plan()],['saved',()=>explore(true)],['directory',directory],['match',matchHeading],['palettes',palettePage]])
 const id=i?'brief':renderers.has(name)?name:'home'
 const body=i?detail(i):(renderers.get(name)||home)()
 abort?.abort();abort=new AbortController();current=route
 document.body.dataset.page=id;document.body.dataset.slug=i?.slug||''
 document.body.innerHTML='<a class="skip" href="#main">Skip to content</a>'+header(id)+'<main id="main">'+body+'</main>'+footer
 document.title=(i?.name||document.querySelector('h1').innerText.replaceAll('\\n',' '))+' | NexFounders'
 mount();window.scrollTo(0,0)
}
window.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a)return
 const to=a.getAttribute('href')
 if(to.startsWith('#')){e.preventDefault();document.getElementById(to.slice(1))?.scrollIntoView();return}
 if(to.startsWith('/')){e.preventDefault();if(to===current)drawRoute();else location.hash=to}
})
window.addEventListener('hashchange',drawRoute)
drawRoute()
})()`.replaceAll('document.addEventListener(\'click\',ev=>','listen(\'click\',ev=>')
new vm.Script(code)
const hash=s=>createHash('sha256').update(s).digest('base64')
if(code.includes('</script>'))throw Error('Unescaped end tag')
const html=`<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${hash(code)}'; style-src 'sha256-${hash(style)}'; img-src data:; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'"><title>Venture Atlas | NexFounders</title><style>${style}</style></head><body><noscript>Enable JavaScript to use this offline version.</noscript><script>${code}</script></body></html>`
fs.writeFileSync('Venture-Atlas.html',html)
console.log('Offline app built',Buffer.byteLength(html),'bytes')

