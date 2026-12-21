import {ideas,featured,profiles,skillNames,methods,channels,budgets,times,sectors,price,steps,recipes,checklist,promptFor,money} from './core.mjs'
const icons={
 compass:'<circle cx="12" cy="12" r="9"/><path d="M16 8l-2.4 5.6L8 16l2.4-5.6z"/>',
 save:'<path d="M6 4a1.5 1.5 0 0 1 1.5-1.5h9A1.5 1.5 0 0 1 18 4v17l-6-4-6 4z"/>',
 spark:'<path d="M10 3c0 5-3 8-8 9 5 1 8 4 8 9 1-5 4-8 9-9-5-1-8-4-9-9zM19 2v6m-3-3h6"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
 shuffle:'<path d="M3 6h2c6 0 7 12 13 12h3m-4-4 4 4-4 4M3 18h2q2 0 4-3m5-6q2-3 4-3h3m-4-4 4 4-4 4"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
 time:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 coin:'<path d="M5 4h14M5 9h14M7 4h2a5 5 0 0 1 0 10H6l8 7"/>',
 search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5V3H3v13h2"/>',
 tick:'<path d="M4 12l5 5L20 6"/>',
 book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 star:'<path d="M12 2v20M2 12h20M5 5l14 14M5 19 19 5" stroke-width="3.3" stroke-linecap="butt"/>',
 pin:'<path d="m12 21-6-7a7.8 7.8 0 1 1 12 0z"/><circle cx="12" cy="9" r="2"/>'
}
export const icon=n=>`<svg class="icon ${n}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[n]}</svg>`
export const logo=`<a class="brand" href="/" aria-label="NexFounders home"><img src="/nf.svg" alt="" width="46" height="46">NexFounders</a>`
export const fit=`<a href="/match/" class="btn dark">${icon('compass')}Find my fit</a>`
export function header(page){
 const nav=(href,text,id)=>`<a href="/${href}" ${page===id?'aria-current="page"':''}>${text}</a>`
 return `<header><div class="wrap top">${logo}<nav id="nav" aria-label="Main">${nav('','Discover','home')}${nav('explore/','All ideas','explore')}${nav('plan/','Launch plan','plan')}${nav('palettes/','Palettes','palettes')}</nav><div class="tools"><a class="saved" aria-label="Saved ideas" href="/saved/" ${page==='saved'?'aria-current="page"':''}>${icon('save')}<span>Saved</span><b id="count" hidden></b></a>${fit}<button class="mob" id="menu" aria-label="Menu" aria-controls="nav" aria-expanded="false">${icon('menu')}</button></div></div></header>`
}
export const footer=`<footer><div class="wrap low">${logo}<span>Venture Atlas</span><a href="/explore/">All ideas</a><a href="/plan/">Launch plan</a><a href="/palettes/">Palettes</a><button data-privacy>${icon('lock')}Privacy &amp; data</button></div></footer>
<dialog id="privacy"><div class="row"><h2>Your data</h2><button aria-label="Close" data-close>${icon('close')}</button></div>
<p>Your saved ideas, current plan and checked tasks stay in this browser’s local storage. They’re visible to anyone using the same browser profile. Clearing site data removes them.</p><p>Searches, quiz answers, calculator inputs and prompt edits are processed on this page. The app has no database, analytics, ad scripts or AI connection. The host still receives ordinary page requests. External reading links open other sites.</p>
<p id="storageState"></p><button class="btn dark" data-clear>Clear local data</button></dialog><div id="toast" role="status"></div>`
export const saveBtn=(i,large=false)=>`<button class="bookmark${large?' btn line':''}" data-save="${i.slug}" aria-pressed="false" aria-label="Save ${i.name}">${icon('save')}${large?'<span>Save idea</span>':''}</button>`
export const url=i=>'/ideas/'+i.slug+'/'
export function art(i){
 if(i.art)return `<div class="picture art${i.art}" aria-hidden="true"></div>`
 const k=i.sector%5,shape=i.skill%4
 return `<div class="pattern pal${k} shape${shape}" aria-hidden="true"><i></i><i></i><i></i></div>`
}
export function card(i,cover=false,why=''){
 return `<article class="card ${cover?'cover':''}">${cover?art(i):''}${saveBtn(i)}<div class="pad"><small class="tag">${sectors[i.sector]}</small>
 <h3><a href="${url(i)}">${i.name}</a></h3><p>${i.summary}</p>
 ${why}<div class="facts"><span>${icon('time')}${times[i.slot]}/week</span><span>${icon('coin')}${price(i.budget).slice(1)} pilot cap</span></div></div></article>`
}
export const kicker=text=>`<div class="eyebrow">${icon('star')}${text}</div>`
export const shuffleBtn=`<button class="btn line small" data-shuffle>${icon('shuffle')}Shuffle</button>`
export const home=()=>`<section class="hero"><div class="heroInner"><img class="ascent" src="/ascent.jpg" width="1672" height="941" fetchpriority="high" alt="A founder climbing a vermilion staircase towards the sun">
<div class="wrap"><div class="intro">${kicker('Venture Atlas')}
<h1>Find your next<br><em>venture.</em></h1>
<p>Explore 500 AI business ideas across 15 sectors. Find one that fits your skills, time and budget.</p>
<div class="actions"><a href="/match/" class="btn red">${icon('spark')}Match me with ideas</a><a class="btn line" href="/explore/">${icon('grid')}Browse all ideas</a></div>
</div></div></div></section>
<section class="wrap highlights"><div class="row"><h2>Featured ideas<span class="period">.</span></h2>${shuffleBtn}</div><div class="grid" id="picks">${featured.map(i=>card(i,true)).join('')}</div></section>
<section class="wrap tail"><div>${kicker('Launch plan')}<h2>From an idea to a paid pilot.</h2><p>Pick a customer, test an offer and track four weeks of work.</p></div><a class="btn dark" href="/plan/">${icon('book')}Open launch plan</a></section>`
export function options(names,label){return `<option value="">${label}</option>`+names.map((x,n)=>`<option value="${n}">${x}</option>`).join('')}
export function heading(label,h,sub){return `<div class="heading">${kicker(label)}<h1>${h}<span class="period">.</span></h1><p>${sub}</p></div>`}
export const filters=`<div class="filters"><label>Search<div class="search">${icon('search')}<input type="search" id="search" placeholder="Idea, buyer or keyword" autocomplete="off" maxlength="120"></div></label>
<label>Sector<select id="sector">${options(sectors,'All sectors')}</select></label><label>Best fit<select id="profile">${options(profiles,'All profiles')}</select></label><label>Pilot budget<select id="budget">${options(budgets.map(v=>'Up to '+price(v)),'Any budget')}</select></label></div>`
export const empty=(saved,filtered)=>`<div class="empty"><h2>${filtered?'No ideas match these filters.':saved?'Save your first idea.':'No results.'}</h2><p>${filtered?'Try a shorter search or a different sector.':'Use the bookmark on any idea to keep it here on this device.'}</p>${filtered?'<button class="btn dark" data-reset>Clear filters</button>':'<a class="btn dark" href="/explore/">Browse ideas</a>'}</div>`
export const pageSize=12
export function grid(list,page,saved=false,filtered=false){
 const n=Math.ceil(list.length/pageSize),start=(page-1)*pageSize
 const pagebtn=(label,num)=>`<button class="btn line small" data-page="${num}">${label}</button>`
 return `<div class="row resultbar"><span role="status">${list.length?`${start+1}–${Math.min(list.length,start+pageSize)} of ${list.length} ideas`:'0 ideas'}</span><div class="actions">${filtered?'<button data-reset>Clear filters</button>':''}${list.length>1?shuffleBtn:''}</div></div>
 ${list.length?`<div class="grid">${list.slice(start,start+pageSize).map(i=>card(i)).join('')}</div>`:empty(saved,filtered)}
 ${n>1?`<div class="pages">${page>1?pagebtn('Previous',page-1):''}<span>Page ${page} of ${n}</span>${page<n?pagebtn('Next',page+1):''}</div>`:''}`
}
export const explore=saved=>`<div class="wrap block">${heading('Venture Atlas',saved?'Saved ideas':'All ideas',saved?'Compare your bookmarks. These stay in this browser.':'Search 500 ideas by buyer, sector and starting budget. Shuffle for a fresh mix.')}${filters}<div id="results">${grid(saved?[]:ideas,1,saved)}</div><p class="muted"><a href="/directory/">View the full directory by sector</a></p></div>`
export const directory=()=>`<div class="wrap block">${heading('All 500 ideas','Sector directory','Every venture brief, grouped by the customers you want to reach.')}${sectors.map((name,n)=>`<section class="catalogue"><h2>${name}</h2><ul>${ideas.filter(i=>i.sector===n).map(i=>`<li><a href="${url(i)}">${i.name}</a></li>`).join('')}</ul></section>`).join('')}</div>`
export const matchHeading=()=>`<div class="wrap narrow block" id="quiz">${introQuiz()}</div>`
export const introQuiz=()=>heading('Founder match','Find your fit','Get ten ideas that suit you, with a reason to try each one and a risk to watch.')+`<div class="choices">
<button class="panel" data-start="quiz">${icon('compass')}<strong>Answer a few questions</strong><p>Choose your skills, the markets you know and how you want to work.</p><span class="link">Start quiz</span></button>
<button class="panel" data-start="paste">${icon('book')}<strong>Use a short bio</strong><p>Paste a summary of your experience. Review the keywords we match on your device.</p><span class="link">Use my bio</span></button></div><p class="note">${icon('lock')}Your answers stay on this page. No account required.</p>`
export const qGroups=[
 [['profiles','Which role fits you today?',profiles,1],['skills','What can you do well?',skillNames,4]],
 [['sectors','Which sectors can you reach?',sectors,4],['channels','How would you reach customers?',channels,2]],
 [['methods','How would you deliver the first version?',methods,1],['time','How much time can you give it each week?',times,1],['budget','What could you spend on a test?',budgets.map(x=>'Up to '+price(x)),1]]
]
export function qPage(n,answers){
 return `<div class="row">${kicker('Founder match')}<button data-stage="-1">Change method</button></div><div class="stages">${['Skills','Market','Working style'].map((x,j)=>`<button class="${j<=n?'active':''}" data-stage="${j}">${j+1}. ${x}</button>`).join('')}</div>
 <h1>${['Your strengths','Your customers','Your working style'][n]}<span class="period">.</span></h1><p class="muted">Skip any question you’re unsure about.</p>
 ${qGroups[n].map(([key,text,opts,max])=>`<fieldset><legend>${text} <small>${max===1?'Choose one':'Up to '+max}</small></legend><div class="chips">${opts.map((opt,j)=>`<button data-opt="${key}" data-num="${j}" data-max="${max}" aria-pressed="${!!answers[key]?.includes(j)}">${icon(answers[key]?.includes(j)?'tick':'plus')}${opt}</button>`).join('')}</div></fieldset>`).join('')}
 <div class="row bottom"><button class="btn line" data-stage="${n-1}">Back</button><button class="btn red" data-stage="${n+1}">${n===2?'Show my 10 ideas':'Continue'}</button></div>`
}
export const paste=()=>heading('Founder match','Your experience','Use a few sentences about your skills and industries. Leave out names, links and contact details.')+`<label>Short bio<textarea id="bio" rows="6" maxlength="4000" placeholder="I’m a student building robots and teaching Python in a college club…" spellcheck="false" autocomplete="off"></textarea></label><div class="row bottom"><button class="btn line" data-stage="-1">Back</button><button class="btn red" data-analyse>Review my matches</button></div>`
export const matched=list=>heading('Founder match','Your ten ideas','These suggestions use your choices. Save any you’d like to test or change your answers to refine the mix.')+`<div class="actions"><button class="btn line small" data-stage="0">Edit answers</button><button data-stage="-1">Start over</button></div>
<div class="grid matchgrid">${list.map(({i,reasons})=>card(i,false,`<div class="why"><b>Fit</b> ${reasons.join(' · ')||'Exploration pick'}<br><b>Risk</b> ${recipes[i.skill][3]}<br><b>First step</b> Ask for one example of ${i.input}.</div>`)).join('')}</div>`

