import {icon,heading} from './ui.mjs'
import {shuffle} from './core.mjs'
export const themes=`Founder Red|Warm|191817 E63B16 FF8358 FFD7BD FBF4EA
Ink Garden|Earth|133930 21705A 99BD65 E7D899 FAF8EC
Voltage|Bold|181242 4735DB ECA8FF E4FC49 F9F8FF
Midnight Radio|Dark|110F1D F56C96 9F82E5 362957 FBF1FA
Blue Hour|Cool|102545 1957B6 719DE4 BFD7EE F4F9FF
Spice Market|Warm|481514 BE2512 EF8737 F4C374 FFF0CF
Iris Paper|Soft|302642 7252AC BCAFE0 E9D6FA F9F3FE
Berry Soda|Bold|391442 B20D5D E44892 FFBE94 FFF4EA
Iron Pine|Dark|132627 DDF978 4FBBB5 295854 F2FAED
Salt Water|Cool|0D3347 036783 5BBEB4 BAE2E5 F4FBF9
Saffron Sky|Warm|381B08 9E4111 FFA826 FFDE86 FFF5DB
Terracotta|Earth|39241F 994424 BF704C DCB49B FAF0E0
Cold Brew|Earth|2C211B 7B4F35 AF8968 E4C8A3 F8F2EA
Clay Studio|Soft|422B32 9C4957 E69693 F5CAC0 FFF4EE
Lilac Rain|Cool|202657 5744B6 9F96F5 C8CBFF F6F7FF
Deep Orbit|Dark|0B162F 74DDF9 6173EC 1F3258 E3F3FF
Signal Lime|Bold|122510 37622D C6FF3A E1FF94 F6FFEF
Apricot Sun|Soft|4C3029 974226 F7A77A FAD9B6 FFF6EA
Sea Glass|Soft|1A3740 2D656A 80BAB1 BFE2D0 F3F9F6
Red Rock|Dark|261414 FF764C F5B45B 522927 FFE9D8
Electric Sea|Bold|091E32 003EC0 00C5F5 81F9EE F5FBFE
Matcha Cream|Earth|29301A 586B24 ADC36D E6DB9E F6F3E2
Graphite|Dark|161718 E1E4EF 959CAA 393B40 F8F8F8
Rose Print|Warm|400C1D A5123C EE4864 F5BFAE FCF0E7
Monsoon|Cool|172339 2D50A2 6C98BD B9C8CB EDF4F8
Cacao Mint|Earth|2F1C22 68432A 85C499 C2D4AB F6F6E0
Marigold|Warm|351811 A4320D E96813 FFC628 FFF4CF
Candy Shop|Bold|231348 7023C3 FF5E8A FFDD43 FFF9F5
Silver Fern|Soft|293B35 406350 99B39C CFDDCA F7F9F3
Pixel Bloom|Dark|180F2E F7AEFA F65784 462164 F9EDFC`.split('\n').map((line,id)=>{
 const [name,mood,values]=line.split('|')
 return {id,name,mood,colors:values.split(' ').map(hex=>'#'+hex)}
})
export const tone=(c)=>{const [r,g,b]=c.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b}
export const contrast=(a,b)=>(Math.max(tone(a),tone(b))+.05)/(Math.min(tone(a),tone(b))+.05)
export const hueStyles=themes.map(({id,colors:c,mood})=>{
 const list=mood==='Dark'?[c[4],c[1],c[2],c[3],c[0]]:c
 return `.hue${id}{${c.map((v,n)=>'--c'+n+':'+v+';--t'+n+':'+(tone(v)>.179?'#000':'#fff')+';').join('')}--fg:${list[0]};--bg:${list[4]};--key:${list[1]};--on:${tone(list[1])>.179?'#000':'#fff'};}`
}).join('\n')
export const cssTokens=t=>`:root {\n${t.colors.map((c,n)=>'  --colour-'+(n+1)+': '+c+';').join('\n')}\n}`
export const strip=t=>`<div class="swatches hue${t.id}">${t.colors.map((c,j)=>`<button class="sw${j}" data-hex="${c}" aria-label="Copy ${c}">${c}</button>`).join('')}</div>`
export const paletteGrid=list=>list.map(t=>`<article class="huecard">${strip(t)}<div class="row"><button data-see="${t.id}">${t.name}</button><button class="link" data-see="${t.id}" aria-label="Preview ${t.name}">Preview</button></div></article>`).join('')
export function sample(t){
 return `<div class="row"><h2>${t.name}</h2><button class="btn line small" data-css="${t.id}">${icon('copy')}Copy CSS</button></div>
 <div class="test hue${t.id}"><div><b>${icon('star')} Studio</b><h3>Make room<br>for colour.</h3><span>See the collection</span></div><i></i></div>${strip(t)}
 <div class="row"><small>Text contrast · ${contrast(t.colors[0],t.colors[4]).toFixed(1)} to 1</small><button class="link" data-random>Try another</button></div>`
}
export const palettePage=()=>`<div class="wrap block">${heading('NexFounders studio','Colour palettes','Explore 30 colour combinations. Tap a swatch to copy its hex code, or preview the whole palette on a sample page.')}
<div class="row paletteTools"><select aria-label="Filter palettes" id="mood"><option value="">All styles</option>${[...new Set(themes.map(t=>t.mood))].map(m=>`<option>${m}</option>`).join('')}</select><button class="btn dark" data-mix>${icon('shuffle')}Shuffle palettes</button></div>
<div id="palettes" class="grid">${paletteGrid(themes)}</div>
<dialog id="sample"><div class="row"><div class="eyebrow">Website preview</div><button aria-label="Close preview" data-dismiss>${icon('close')}</button></div><div id="sampleBody"></div></dialog></div>`
export function setupPalettes(toast){
 const q=s=>document.querySelector(s),dialog=q('#sample')
 let list=themes,selected=null
 const draw=()=>{const mood=q('#mood').value;const old=list[0];list=shuffle(themes.filter(t=>!mood||t.mood===mood));if(list[0]===old)list.push(list.shift());q('#palettes').innerHTML=paletteGrid(list)}
 draw();q('#mood').addEventListener('change',draw)
 async function copy(text){try{await navigator.clipboard.writeText(text);if(dialog.open){const s=q('#sampleBody small');s.textContent='Copied to clipboard'}else toast(text+' copied')}catch{window.prompt('Copy this value',text)}}
 document.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b)return
 const d=b.dataset
 if('mix' in d)draw()
 if('hex' in d)copy(d.hex)
 if('dismiss' in d)dialog.close()
 if('css' in d)copy(cssTokens(themes[+d.css]))
 if('see' in d||'random' in d){
 selected='see' in d?themes[+d.see]:shuffle(list.filter(t=>t!==selected))[0]
 q('#sampleBody').innerHTML=sample(selected)
 if(!dialog.open)dialog.showModal()
 }
 })
}

