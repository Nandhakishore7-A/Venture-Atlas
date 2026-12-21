import {rows} from './ideas.mjs'
export const profiles=['Student','Working professional','Freelancer','Founder']
export const skillNames=['Writing','Design','Video & audio','Spreadsheets','Automation','Teaching','Research','Sales']
export const methods=['By hand','No-code','Code']
export const channels=['Direct outreach','Community groups','Share a demo','Partner referrals']
export const times=['Up to 5 hours','6–10 hours','11+ hours']
export const budgets=[500,1500,5000]
export const price=n=>'₹'+Number(n).toLocaleString('en-IN',{maximumFractionDigits:0})
export const titleCase=s=>s.split(' ').map((w,i)=>i&&['and','by','of','to','for','in'].includes(w)?w:w[0].toUpperCase()+w.slice(1)).join(' ')
export const sectors=[], ideas=[]
export const recipes=[
 // What the founder does, how to prepare the pilot, how to verify it and the risk.
 ['Writing','Group the material by reader question. Draft a short answer in the buyer’s own vocabulary and attach a source note to each statement.','Have the buyer mark unsupported claims and try the draft with a first-time reader.','Polished copy can hide unsupported details. Keep the source beside each claim.'],
 ['Design','Sort approved references by a visible trait. Build a labelled grid with one reference per tile, then export a mobile-size preview.','Compare colours, labels and proportions against the originals. Check whether someone can find a requested example in under a minute.','Confirm permission to use the images. Screens can misrepresent physical materials.'],
 ['Video & audio','Make a timecoded transcript. Mark three self-contained moments and give each a short caption, start time and end time.','Play each cut against the original. Check names, context and speaker permission before sharing.','A compelling edit can change the speaker’s meaning. Get approval before release.'],
 ['Spreadsheets','Keep the original rows. Extract consistent units into a second sheet, mark missing fields and group rows by the decision the buyer makes.','Reconcile counts against the original and hand-check five rows, including an exception.','Mixed units and duplicate entries can distort the result. Show excluded rows.'],
 ['Automation','Map one trigger to one output. Create a table with source, owner, status and next action. Generate proposed updates in a separate review column.','Run one normal case, one duplicate and one incomplete case. Require approval before any change leaves the sheet.','Automatic updates can create duplicate work. Keep the first run read-only.'],
 ['Teaching','Choose one task the learner must complete. Break it into an example, a guided attempt and an independent check.','Ask a new learner to use it without help. Have an instructor verify answers before distributing.','A plausible answer can teach an error. Include a reviewed reference for each step.'],
 ['Research','Tag each example by theme and retain its source. Count recurring patterns and include one exception alongside the strongest pattern.','Ask the buyer which finding changes a decision and verify the source behind it together.','A small sample can hide exceptions. Keep observations separate from guesses.'],
 ['Sales','Choose a buyer segment, identify one recurring request and draft two offers using the same approved facts.','Check every price and term, then compare replies from the same type of buyer.','Interest is easy to overcount. Track paid commitments separately from replies.']
]
function skillFor(output,input){
 if(/clip|reel|timestamp|soundtrack|audio repair|subtitle|cut sequence/.test(output))return 2
 if(/gallery|visual|lookbook|photo|catalogue|labels|mockup|poster|showcase|mood board|swatch|pairing|style|picture|storyboard|frame|album|shot |design|preview|colour/.test(output))return 1
 if(/quiz|practice|recall|rubric|training|drill|learning|lesson|glossary|workshop|exercise|demonstration|study |field guide/.test(output))return 5
 if(/cost|price|trend|measurement|reconciliation|sizing|balance|chart|sheet|variance|margin|forecast|estimate|rate |count|utilisation|sales|dashboard|occupancy|yield|heatmap|comparison|demand/.test(output))return 3
 if(/queue|tracker|planner|calendar|timetable|schedule|index|checklist|register|ledger|board|rotation|reminder|alert|roster|directory|allocation|inventory|manifest|log$/.test(output))return 4
 if(/quote|offer|lead|bundle|outreach|follow-up|promo|campaign|pitch|proposal|ad slot|preorder/.test(output))return 7
 if(/report|review|audit|pattern|analysis|feedback|research|map|digest|theme|evidence|finder|survey|clusters/.test(output+' '+input))return 6
 return 0
}
const audiences=[
 'a fabric market or a boutique supplier','an independent creator community','a campus engineering lab or a maker meetup','a tutoring network or an alumni group','a local merchant association','a food entrepreneurs group','a neighbourhood business group','a developer meetup or a product community','a small-business networking event','a local property or design meetup','a transport trade association','a producer group or a growers market','a campus club or an event organiser','a freelancer community','a local industrial estate or trade exhibition'
]
const specials={
 'searchable-swatch-catalogue':['Swatch Studio','Help fabric wholesalers find a matching weave in seconds with a visual library tagged by colour, material and finish.',1],
 'highlight-reel-brief':['Podcast Clip Finder','Mark the best moments in a long interview and give the editor timestamps, hooks and context for each cut.',2],
 'robot-kit-field-guide':['Robot Kit Companion','Turn a robotics club’s build log into illustrated kit instructions that a new member can follow.',3]
}
let sector=-1
for(const line of rows.trim().split('\n')){
 if(line.startsWith('#')){sector++;sectors.push(line.slice(1));continue}
 const [buyer,...items]=line.split('|')
 for(const item of items){
 const [input,output]=item.split('>'),slug=output.replaceAll(/[^a-zA-Z0-9]+/g,'-').toLowerCase()
 const skill=skillFor(output,input),special=specials[slug],name=special?.[0]||titleCase(output)
 const article=/^(a|e|i|o|u)/i.test(output)?'an':'a'
 const deliverable=/s$/.test(output)&&!/(ss|sis)$/.test(output)?output:article+' '+output
 const summary=special?.[1]||[`Turn ${input} into ${deliverable} for ${buyer}.`,`Help ${buyer} create ${deliverable} from ${input}.`,`Give ${buyer} ${deliverable} built from ${input}.`][ideas.length%3]
 const method=skill===4?(/queue|alert|finder|check|index|tracker/.test(output)?2:1):[1,3].includes(skill)?1:0
 const slot=method===2||skill===2?2:method===1||skill===6?1:0
 const prof=[0,2,2,1,3,0,1,3][skill],channel=[0,2,2,3,0,1,1,3][skill]
 const fee=[750,1500,2500,1200,2200,900,1400,1250][skill]+(method===2?800:0)
 ideas.push({slug,buyer,sector,skill,input,output,deliverable,name,summary,art:special?.[2]||0,method,slot,channel,prof,fee,reach:audiences[sector],cost:Math.round(fee*.15),budget:budgets[slot]})
 }}
export const featured=ideas.filter(i=>i.art)
export const byId=new Map(ideas.map(i=>[i.slug,i]))
export function shuffle(arr){
 const a=[...arr]
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
export const money=(fee,cost,orders,budget)=>{
 const margin=fee-cost
 return {sales:orders*fee,profit:orders*margin-budget,breakEven:margin>0?Math.ceil(budget/margin):null}
}
export function match(items,answers){
 const chosen=(k,v)=>answers[k]?.includes(v)
 return items.map(i=>{
 let score=0;const reasons=[]
 const add=(k,v,n,label)=>{if(chosen(k,v)){score+=n;reasons.push(label)}}
 add('sectors',i.sector,12,sectors[i.sector]);add('skills',i.skill,10,skillNames[i.skill])
 add('methods',i.method,4,methods[i.method]);add('profiles',i.prof,3,profiles[i.prof])
 add('channels',i.channel,3,channels[i.channel])
 for(const k of ['time','budget'])if(answers[k]?.length){
 if(i.slot<=answers[k][0]){score+=5;reasons.push(k==='time'?'Fits your week':'Within budget')}
 else score-=35
 }
 return {i,score,reasons}
 }).sort((a,b)=>b.score-a.score).slice(0,10)
}
export function promptFor(i,type){
 const task=[
 'List five non-leading questions about the last time the buyer did this work. Mark which assumption each question tests. Never invent interview results.',
 recipes[i.skill][1]+' Return a small draft of the deliverable with source references, missing information and a review checklist.',
 'Draft a 60-word introduction for a potential buyer and a 15-second demonstration using only supplied facts. Ask for a paid pilot without promising outcomes.',
 'Summarise the supplied trial feedback. Separate reported pain, observed behaviour and requests. Suggest a next test and one reason to stop.'
 ][type]
 return `I am testing ${i.name} with ${i.buyer}.\nInput: ${i.input}. Output: ${i.output}.\nTrial fee: ${price(i.fee)} for one delivery.\n\n${task}\n\nUse only the approved examples below. Flag unknowns. Do not contact anyone or take actions.\n[Insert anonymised examples here]`
}
export const steps=['Meet buyers','Deliver a pilot','Build a repeatable process','Test repeat sales']
export const checklist=i=>[
 [`Ask five ${i.buyer} contacts for a short call through ${i.reach}.`.replace('five '+i.buyer+' contacts','five people who work with '+i.buyer),`Ask them to show how they last handled ${i.input}. Record time spent and any mistakes.`,`Show a rough example of ${i.deliverable}. Ask who could approve ${price(i.fee)} for one delivery.`],
 [`Get permission to use one redacted example of ${i.input}. Agree on what a usable result looks like.`,recipes[i.skill][1],`Ask the buyer to use the result in their next real task. Record payment, time spent and requested changes.`],
 [`Write a reusable template for ${i.deliverable}. List the fields you need before work begins.`,'Run a second example with different inputs. Time each step before automating it.',recipes[i.skill][2]],
 [`Show a before-and-after demo in ${i.reach}. Use a fictional example unless sharing is approved.`,`Quote ${price(i.fee)} to three new prospects and ask the first buyer for a repeat order.`,'Compare paid orders with delivery hours and costs. Continue after two paid trials. If nobody pays, change the offer before buying ads.']
]

