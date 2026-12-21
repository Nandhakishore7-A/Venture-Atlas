import {ideas,featured,byId,match,shuffle,skillNames,sectors,profiles} from './core.mjs'
import {icon,card,grid,qPage,introQuiz,paste,matched,pageSize} from './ui.mjs'
import {workbench,timeline,forecast,plan} from './brief.mjs'
import {setupPalettes} from './palettes.mjs'
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const page=document.body.dataset.page,key='nf.venture.v1'
let state={},storable=true,timer
const toast=text=>{clearTimeout(timer);$('#toast').textContent=text;$('#toast').classList.add('show');timer=setTimeout(()=>$('#toast').classList.remove('show'),3200)}
try{state=JSON.parse(localStorage.getItem(key)||'{}')||{};localStorage.setItem(key,JSON.stringify(state))}catch{storable=false}
let saved=new Set(Array.isArray(state.saved)?state.saved.filter(s=>byId.has(s)):[])
let done={},active=byId.get(state.active)||featured[0],week=0
for(const i of ideas){const a=state.done?.[i.slug];if(Array.isArray(a))done[i.slug]=[...new Set(a.filter(n=>Number.isInteger(n)&&n>=0&&n<12))]}
function persist(){
 try{localStorage.setItem(key,JSON.stringify({active:active.slug,saved:[...saved],done}));return true}
 catch{storable=false;toast('Storage unavailable. Changes last only on this page.');return false}
}
const item=()=>page==='brief'?byId.get(document.body.dataset.slug):active
function sync(){
 $('#count').hidden=!saved.size;$('#count').textContent=saved.size
 all('[data-save]').forEach(b=>{
 const s=b.dataset.save, on=saved.has(s)
 b.setAttribute('aria-pressed',on)
 b.setAttribute('aria-label',(on?'Remove from saved: ':'Save ')+byId.get(s).name)
 if(b.querySelector('span'))b.querySelector('span').textContent=on?'Saved':'Save idea'
 })
}
const currentTasks=()=>done[item().slug]||[]
function updatePlan(){
 if(page!=='plan')return
 $('#timeline').innerHTML=timeline(active,week,currentTasks())
 $('#progress').textContent=currentTasks().length+' of 12 complete'
}
function loadPlan(){
 $('main').innerHTML=plan(active);week=0;updatePlan()
}
if(page==='plan')loadPlan()
if(page==='brief')all('[data-task]').forEach(x=>x.checked=currentTasks().includes(+x.dataset.task))

let pool=shuffle(ideas),number=1
function results(){
 const q=$('#search').value.toLowerCase().trim().split(/\s+/).filter(Boolean)
 const sec=$('#sector').value,prof=$('#profile').value,bud=$('#budget').value
 const list=pool.filter(i=>(page!=='saved'||saved.has(i.slug))&&(!sec||+sec===i.sector)&&(!prof||+prof===i.prof)&&(!bud||i.slot<=+bud)&&q.every(w=>(i.name+' '+i.summary+' '+i.input+' '+i.buyer+' '+i.output+' '+sectors[i.sector]+' '+skillNames[i.skill]).toLowerCase().includes(w)))
 number=Math.max(1,Math.min(number,Math.ceil(list.length/pageSize)))
 $('#results').innerHTML=grid(list,number,page==='saved',!!(q.length||sec||prof||bud));sync()
}
if($('#results')){
 results()
 $('.filters').addEventListener('input',()=>{number=1;results()})
}
let picks=shuffle(featured)
const draw=()=>{$('#picks').innerHTML=picks.map(i=>card(i,true)).join('');sync()}
if($('#picks'))draw()
sync()
function runCalc(){
 const fields=all('.model input')
 const valid=fields.every(f=>f.value!==''&&f.checkValidity())
 $('.forecast').innerHTML=valid?forecast(...fields.map(x=>Number(x.value))):'Enter whole numbers from 0 to 1,000,000.'
}
$('.model')?.addEventListener('input',runCalc)
let answers={}
function stage(n){
 if(n===-1)answers={}
 const el=$('#quiz')
 el.classList.toggle('narrow',n!==3)
 el.innerHTML=n===-1?introQuiz():n===-2?paste():n===3?matched(match(pool,answers)):qPage(n,answers)
 sync();window.scrollTo(0,0);el.querySelector('h1').setAttribute('tabindex','-1');el.querySelector('h1').focus({preventScroll:true})
}
function analyse(){
 let bio=$('#bio').value.trim().toLowerCase()
 if(!bio){toast('Add a short bio first.');return}
 const keywords=[
 /writ|editor|blog|copywrit|content/,/design|figma|photo|illustrat/,/video|audio|podcast|film/,/sheet|excel|analyst|data/,/develop|python|automat|cod(e|ing)|engineer|program|robot/,/teach|tutor|trainer|coach/,/research|interview/,/market|sales|seller|selling/
 ]
 const tags=[/cloth|fabric|fashion|textile|tailor/,/creator|video|podcast|content/,/robot|electronic|hardware|iot/,/education|teach|tutor|learn/,/shop|retail|commerce/,/food|hotel|baker|restaurant/,/salon|repair|local/,/python|software|data|web|app |program/,/operations|agency|business/,/property|architect|interior/,/supply chain|deliver|logistic|freight/,/farm|agricultur/,/community|college|campus|club|event/,/freelanc|consult/,/manufactur|factory/]
 const find=(regexes,max)=>regexes.map((r,n)=>r.test(bio)?n:-1).filter(n=>n>=0).slice(0,max)
 answers={skills:find(keywords,4),sectors:find(tags,4),profiles:find([/student|college|undergrad/,/employee|professional|working/,/freelanc/,/founder|entrepreneur/],1)}
 bio='';$('#bio').value='';stage(0);toast(answers.skills.length||answers.profiles.length||answers.sectors.length?'Review your suggested choices in each step.':'No clear keywords. Choose your preferences manually.')
}
document.addEventListener('change',e=>{
 const el=e.target
 if(el.id==='active'&&byId.has(el.value)){active=byId.get(el.value);persist();loadPlan();$('#active').focus({preventScroll:true})}
 if(el.hasAttribute('data-task')){
 const t=new Set(currentTasks()),x=+el.dataset.task
 if(el.checked)t.add(x);else t.delete(x)
 done[item().slug]=[...t];persist();updatePlan()
 if(page==='plan')$('[data-task="'+x+'"]').focus({preventScroll:true})
 }
})
function menu(on){$('#menu').setAttribute('aria-expanded',on);$('#nav').classList.toggle('open',on);$('#menu').innerHTML=icon(on?'close':'menu')}
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
document.addEventListener('click',async e=>{
 const b=e.target.closest('button,a')
 if(!e.target.closest('header'))menu(false)
 if(!b)return
 const d=b.dataset
 if(b.id==='menu')menu(b.getAttribute('aria-expanded')!=='true')
 if('privacy' in d){$('#storageState').textContent=storable?'':'Local storage is unavailable in this browser.';$('[data-clear]').textContent='Clear local data';$('#privacy').showModal()}
 if('close' in d)$('#privacy').close()
 if('clear' in d){
 if(b.textContent==='Clear local data'){b.textContent='Confirm clearing saved ideas and progress';return}
 try{localStorage.removeItem(key);location.reload()}catch{$('#storageState').textContent='This browser blocks storage. Reload to reset this page.'}
 }
 if(d.save){
 const on=!saved.has(d.save)
 if(on)saved.add(d.save);else saved.delete(d.save)
 if(persist())toast(on?'Idea saved on this device':'Removed from saved ideas')
 if(page==='saved')results();else sync()
 }
 if('shuffle' in d){
 if(page==='home'){
 const first=picks[0];do{picks=shuffle(picks)}while(picks[0]===first);draw()
 }else{pool=shuffle(pool);number=1;results()}
 }
 if('reset' in d){all('.filters input,.filters select').forEach(x=>x.value='');number=1;results()}
 if(d.page){number=+d.page;results();$('.filters').scrollIntoView()}
 if(d.activate){active=byId.get(d.activate);persist()}
 if('moneyReset' in d){all('.model input').forEach(x=>x.value=x.defaultValue);runCalc()}
 if(d.start)stage(d.start==='quiz'?0:-2)
 if('stage' in d)stage(+d.stage)
 if('analyse' in d)analyse()
 if(d.opt){
 const v=+d.num,opts=answers[d.opt]||[],max=+d.max
 if(opts.includes(v))answers[d.opt]=opts.filter(x=>x!==v)
 else if(max===1)answers[d.opt]=[v]
 else if(opts.length<max)answers[d.opt]=[...opts,v]
 else{toast('Choose up to '+max+'. Deselect one to change it.');return}
 b.closest('fieldset').querySelectorAll('button').forEach(el=>{const on=answers[d.opt].includes(+el.dataset.num);el.setAttribute('aria-pressed',on);el.querySelector('svg').outerHTML=icon(on?'tick':'plus')})
 }
 if('week' in d){week=+d.week;updatePlan();$('[data-week="'+week+'"]').focus({preventScroll:true})}
 if('prompt' in d){$('#bench').innerHTML=workbench(item(),+d.prompt)}
 if('copy' in d){
 try{await navigator.clipboard.writeText($('#prompt').value);toast('Prompt copied')}
 catch{$('#prompt').select();toast('Select Copy to copy the highlighted text.')}
 }
})
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})


if(page==='palettes')setupPalettes(toast)
