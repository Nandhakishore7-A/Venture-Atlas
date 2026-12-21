import {ideas,featured,profiles,skillNames,methods,channels,budgets,times,sectors,price,steps,recipes,checklist,promptFor,money} from './core.mjs'
import {heading,icon,saveBtn,kicker,art,url,card} from './ui.mjs'
const tabs=['Research','Product','Marketing','Feedback']
export const workbench=(i,t=0)=>`<div class="chips">${tabs.map((x,n)=>`<button data-prompt="${n}" aria-pressed="${n===t}">${x}</button>`).join('')}</div><textarea id="prompt" spellcheck="false" aria-label="Editable prompt" rows="8">${promptFor(i,t)}</textarea><div class="actions"><button class="btn dark small" data-copy>${icon('copy')}Copy prompt</button><button data-prompt="${t}">Reset prompt</button></div>`
export const tasks=(i,n,done=[])=>`<div class="tasks">${checklist(i)[n].map((t,j)=>`<label><input type="checkbox" data-task="${n*3+j}" ${done.includes(n*3+j)?'checked':''}><span>${t}</span></label>`).join('')}</div>`
export const timeline=(i,n=0,done=[])=>`<div class="weeks">${steps.map((w,j)=>`<button data-week="${j}" aria-pressed="${n===j}"><small>Week ${j+1} · ${done.filter(k=>Math.floor(k/3)===j).length}/3</small>${w}</button>`).join('')}</div><h3>${steps[n]}</h3>${tasks(i,n,done)}`
export const plan=(i=featured[0])=>`<div class="wrap narrow block">${heading('Launch plan','Four weeks to a paid pilot','Choose an idea to make it your working project. Your checklist is saved separately for each idea.')}
 <div class="panel"><label>Active idea<select id="active">${[...ideas].sort((a,b)=>a.name.localeCompare(b.name)).map(x=>`<option value="${x.slug}" ${i===x?'selected':''}>${x.name} · ${sectors[x.sector]}</option>`).join('')}</select></label>
 <p>${i.summary}</p><a href="${url(i)}" class="link">Read the business brief</a></div>
 <section class="part"><div class="row"><h2>Weekly tasks</h2><span id="progress"></span></div><div id="timeline">${timeline(i)}</div></section>
 <section class="part"><h2>Prompt workshop</h2><p>Edit a prompt and copy it to the AI tool of your choice. Keep customer data out.</p><div id="bench">${workbench(i)}</div></section></div>`
export const forecast=(fee,cost,orders,budget)=>{
 const m=money(fee,cost,orders,budget)
 return `<div><small>Revenue</small><strong>${price(m.sales)}</strong></div><div><small>After pilot costs</small><strong>${price(m.profit)}</strong></div><div><small>Break-even</small><strong>${m.breakEven===null?'No margin':m.breakEven+' orders'}</strong></div>`
}
const calculator=i=>`<div class="panel model"><div class="row"><h3>Test your assumptions</h3><button data-money-reset>Reset</button></div>
 <div class="inputs">${[['Price per order (₹)',i.fee],['Cost per order (₹)',i.cost],['Paid orders',5],['Launch spend (₹)',i.budget]].map(([x,y])=>`<label>${x}<input type="number" inputmode="numeric" min="0" step="1" max="1000000" value="${y}"></label>`).join('')}</div>
 <div class="forecast" aria-live="polite">${forecast(i.fee,i.cost,5,i.budget)}</div><p class="muted">Revenue minus variable costs and launch spend. Allow separately for your time, taxes and ongoing overhead.</p></div>`
export function detail(i){
 const r=recipes[i.skill], cap=i.budget, fee=price(i.fee)
 const labels=['The offer','Customer test','First build','Pilot budget','First campaign','AI prompts','Calculator','Growth test','Research']
 const pitch=`I’m building ${deliverableShort(i)} for ${i.buyer}. Could I show you a sample made from ${i.input}? A first delivery would cost ${fee}. What would you need to see before paying?`
 const parts=[
 `<h3>Who could buy this?</h3><p>Start with ${i.buyer} who already spend time working with ${i.input}. Ask who owns the task and how often it comes up. Look for introductions through ${i.reach}.</p><h3>What to sell</h3><p>Offer ${i.deliverable} for ${fee}, including one round of corrections. Agree on the output format before accepting the work.</p><blockquote>${pitch}</blockquote>`,
 `<p>Test the idea before you build software. These tasks also count towards week one of your launch plan.</p>${tasks(i,0)}<a class="link" href="/plan/" data-activate="${i.slug}">Continue in launch plan</a>`,
 `<h3>${methods[i.method]} · ${skillNames[i.skill]}</h3><p>Work with a redacted copy of ${i.input}. ${r[1]}</p><p>${r[2]}</p><aside class="warning"><b>Watch out</b><p>${r[3]}</p></aside>`,
 `<p>Use this as a ceiling. Start with existing tools and commit more only after a buyer agrees to test.</p>${[['Examples and buyer conversations',.2],['Pilot tools and production',.4],['Optional outreach test',.2],['Reserve for revisions',.2],['Total ceiling',1]].map(([x,v])=>`<div class="row cost"><span>${x}</span><b>${price(cap*v)}</b></div>`).join('')}`,
 `<h3>${channels[i.channel]}</h3><p>Reach ${i.buyer} through ${i.reach}. Start with a 15-second demonstration using a made-up example.</p><p><b>0–4 seconds</b> · Show the original mess of ${i.input}.</p><p><b>4–11 seconds</b> · Reveal ${i.deliverable} and show someone using it.</p><p><b>11–15 seconds</b> · Offer a first trial at ${fee}. Invite viewers to request a sample.</p><p>Track sample requests and paid trials separately. Stop at ${price(cap*.2)} if there are no qualified requests. Change the buyer or the proof before spending more.</p>`,
 `<p>Adapt these drafts before using an AI tool. Nothing is sent from this page.</p><div id="bench">${workbench(i)}</div>`,
 calculator(i),
 `<h3>From two trials to ten buyers</h3><p>After two paid trials, record the time needed to create ${i.deliverable}. If each order takes longer than the buyer will pay for, simplify the deliverable or adjust your fee.</p><p>Ask for one introduction per happy buyer. Once ten customers have paid, look for repeated requests before creating a subscription or automating delivery.</p><h3>When to reconsider</h3><p>If five conversations reveal no recurring need for ${i.output}, pause. Look at the last task buyers actually paid to solve.</p>`,
 `<p>This idea is a hypothesis. Prices, effort and budgets are illustrative. No demand or market size has been verified for ${i.name}.</p><p>Compare three current alternatives used by ${i.buyer}. Include the cost of doing it themselves. Record the date, source and price of each alternative.</p><p>Further reading from the U.S. Small Business Administration</p><ul><li><a class="link" rel="noreferrer noopener" target="_blank" href="https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis">Market research and competitive analysis</a></li><li><a class="link" rel="noreferrer noopener" target="_blank" href="https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs">Calculate startup costs</a></li></ul>`
 ]
 return `<div class="briefhero"><div class="wrap"><div class="row"><a class="link" href="/explore/">All ideas</a>${saveBtn(i,true)}</div>
 <div class="briefhead"><div>${kicker(sectors[i.sector])}<h1>${i.name}<span class="period">.</span></h1><p>${i.summary}</p>
 <div class="actions"><a class="btn red" data-activate="${i.slug}" href="/plan/">${icon('book')}Start a launch plan</a><a class="btn line" href="#part6">Run the numbers</a></div></div>
 <aside class="quote">${art(i)}<div class="pad"><small>Suggested first offer</small><h2>${fee} <small>/ order</small></h2><span>${price(cap)} pilot cap · ${times[i.slot].toLowerCase()} a week</span></div></aside></div></div></div>
 <div class="wrap reading"><nav aria-label="In this brief">${labels.map((s,n)=>`<a href="#part${n}">${s}</a>`).join('')}</nav><div>${parts.map((s,n)=>`<section id="part${n}" class="part"><h2>${labels[n]}</h2>${s}</section>`).join('')}</div></div>
 <div class="wrap related"><h2>More in ${sectors[i.sector]}</h2><div class="grid">${ideas.filter(x=>x.sector===i.sector&&x.buyer!==i.buyer).filter((x,n)=>n%5===i.skill%5).slice(0,3).map(x=>card(x)).join('')}</div></div>`
}
function deliverableShort(i){return i.deliverable}

