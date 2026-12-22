// Personal costs are computed from the selected traveller's share of real expenses.
window.TripBudget=(()=>{
const dates=['Dec 25','Dec 26','Dec 27','Dec 28','Dec 29','Dec 30','Dec 31','Jan 1','Jan 2'];
const allowances=[40,39,36,36,42,34,38,41,34];
const choices=[
 'Lunch at 314 if open, then lagman. Skip the Rockettes and Empire State tickets. Visit the marquee, park, windows and tree for free.',
 'Wicked cocoa, share a pizza and finish with peanut noodles. Choose one dessert. The bridge, memorial plaza and Staten Island Ferry are free.',
 'Buns in Flushing, a sweet-corn arepa in Jackson Heights and a light dinner. Save dessert for Caffè Panna. The Gantry Plaza skyline is free.',
 'Split a Levain cookie, get two tacos and a truffle cocoa. Use Central Park and the public library instead of two museums. Pick Woorijip for dinner.',
 'Keep the Met with student ID. Do the Belmont walk instead of the train show. This is the night for Italian food and a scoop at Sugar Hill.',
 'Try a black sesame puff after a pizza lunch. Pick just one paid experience for the week beyond the Met. The library, cathedral and Christmas lights are the free route.',
 'Leave room for a sit-down Harlem lunch. Split strudel and get a frankie before the evening. Fort Tryon Park and the Apollo exterior are free.',
 'Save for a small dark cocoa in SoHo. Choose fish tacos or vegan noodles at Chelsea Market. Reserve a free Whitney ticket if 25 or under.',
 'Pick a slice and a good final meal. Take the Central Park walk and see Times Square. Skip the dessert queue and museum tickets unless money remains.'
];
const fmt=n=>'$'+n.toFixed(2).replace(/\.00$/,'');
const key='nyc-budget-v1';
let who=0,fixed=0,limit=500;
try{const p=JSON.parse(localStorage.getItem(key));if(p&&[0,1,2].includes(p.who)&&Number.isFinite(p.fixed)&&p.fixed>=0&&p.limit>0&&Number.isFinite(p.limit)){who=p.who;fixed=p.fixed;limit=p.limit}}catch{}
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function plan(){
 const left=Math.max(0,limit-fixed-55-30);
 const tickets=Math.min(75,Math.max(0,left-340));
 const food=Math.min(340,left-tickets);
 let raw=0;
 const daily=allowances.map(a=>{const before=Math.round(raw*food/340);raw+=a;return Math.round(raw*food/340)-before});
 return {tickets,food,daily};
}
function daily(n){
 if(!dates[n])return '';
 const p=plan();
 return `<details class="eats mini"><summary>Food target ${fmt(p.daily[n])} · lower-cost route</summary><p>${choices[n]}</p><p class="smallprint">One person, including breakfast, tax and tips. Swap in these options instead of buying every stop. ${p.tickets<17?'Skip paid entry unless you make room for it.':''}</p></details>`;
}
function render(S){
 const p=plan(),root=document.getElementById('moneyPlan');
 if(!root)return;
 const spent={Food:0,Tickets:0,Transit:0,Other:0};
 for(const e of S.exp){
  if(e.sm||!e.s.includes(who))continue;
  spent[['Food','Tickets','Transit'].includes(e.c)?e.c:'Other']+=Number(e.a)/e.s.length;
 }
 const total=Object.values(spent).reduce((a,b)=>a+b,0)+fixed;
 const available=limit-total;
 const planned=fixed+Math.max(55,spent.Transit)+Math.max(p.tickets,spent.Tickets)+Math.max(p.food,spent.Food)+Math.max(30,spent.Other);
 root.innerHTML=`<div class="foodLine"><div><div class="kicker">Personal budget · 9 days</div><h2>${fmt(Math.abs(available))} ${available>=0?'left':'over budget'}</h2></div><b>${fmt(total)} of ${fmt(limit)} used</b></div>
 <progress style="width:100%;accent-color:#12684c;height:16px" max="${limit}" value="${Math.min(total,limit)}" aria-label="Budget used"></progress>
 <div class="fbar"><label>Traveller<select id="capWho">${S.people.map((x,i)=>`<option value="${i}" ${i===who?'selected':''}>${esc(x)}</option>`).join('')}</select></label>
 <label>Spending limit ($)<input id="capLimit" type="number" value="${limit}" min="1" step="1"></label>
 <label>Bus, stay or other unlogged costs ($)<input id="capFixed" type="number" min="0" step="0.01" value="${fixed}"></label></div>
 <p class="smallprint">Uses your share of expenses below, whoever paid. Enter fixed costs only once. Sample expenses and saved food ideas are excluded. Settings stay on this device.</p>
 <div class="fbar">${Object.entries({Food:p.food,Transit:55,Tickets:p.tickets,Other:30}).map(([k,a])=>`<div style="flex:1 1 124px;border-left:3px solid #186852;padding-left:10px"><strong>${k==='Other'?'Cushion':k}</strong><div>${fmt(spent[k])} / ${fmt(a)}</div></div>`).join('')}</div>
 ${planned>limit+.005?`<p class="ticket">Cut ${fmt(planned-limit)} from remaining plans to keep the other allowances intact.</p>`:''}
 <p>${p.tickets>=17?'Allow $17 for the Met with student ID. '+(p.tickets>17?'That leaves up to '+fmt(p.tickets-17)+' for one other ticket including fees.':''):'Stick to free attractions.'} ${p.food<315?'This is a tight food budget. Pack breakfast and snacks and check the daily caps.':'Use simple breakfasts and keep a few bigger meals.'}</p>
 <p class="smallprint">Transit assumes one OMNY payment method, a $35 cap in week one and $20 for the final two days. Extra rides and shopping draw from the cushion.</p>
 <details><summary>Daily food limits and ticket swaps</summary>${dates.map((d,i)=>`<p style="margin-top:12px"><b>${d} · ${fmt(p.daily[i])}</b> — ${choices[i]}</p>`).join('')}</details>`;
 root.onchange=e=>{
 const val=e.target.valueAsNumber;
 if(e.target.id==='capWho')who=Number(e.target.value);
 if(e.target.id==='capFixed'&&Number.isFinite(val)&&val>=0)fixed=val;
 if(e.target.id==='capLimit'&&Number.isFinite(val)&&val>=1)limit=val;
 try{localStorage.setItem(key,JSON.stringify({who,fixed,limit}))}catch{}
 render(S);
 document.querySelectorAll('[data-budget-day]').forEach(el=>el.innerHTML=daily(+el.dataset.budgetDay));
 };
}
return {render,daily};
})();
