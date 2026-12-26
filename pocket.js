window.Pocket=(()=>{
 const e=wayEsc;
 const valid=x=>x&&Number.isFinite(x.lat)&&Number.isFinite(x.lng);
 const point=x=>x.lat+','+x.lng;
 const time=t=>{let h=Math.floor(t/60)%24;return (h%12||12)+':'+String(Math.floor(t%60)).padStart(2,'0')+(h<12?' AM':' PM')};
 const url=(to,from,mode='walking',via=[])=>{
  const q=new URLSearchParams({api:1,destination:point(to),travelmode:mode});
  if(from)q.set('origin',point(from));
  if(via.length)q.set('waypoints',via.map(point).join('|'));
  return 'https://www.google.com/maps/dir/?'+q;
 };
 const link=(href,label,cls='')=>'<a target="_blank" rel="noopener" class="'+cls+'" href="'+e(href)+'">'+e(label)+'</a>';
 const places=()=>Washrooms.rows.map(r=>({name:r[1],lat:r[2],lng:r[3],why:r[4]}));
 const dots=s=>[...TRIP.along.filter(x=>!(s.wayHide||[]).includes(x.name)),...(s.myWay||[])].filter(valid);
 const station=x=>x?.wiki==='Brooklyn_Bridge'?{...x,lat:40.7122,lng:-74.0045,name:'Brooklyn Bridge · Manhattan entrance'}:x;
 function routes(s,d){
  const p=TRIP.computeDay(s,d),seen=new Set(),all=dots(s);
  const parts=p.legs.map((l,i)=>{
   const sort=x=>TRIP.hav(l.a,x);
   const via=NYC3D.onTheWay(l,all,p.st).filter(x=>{if(seen.has(x.name))return false;seen.add(x.name);return true}).sort((a,b)=>sort(a)-sort(b));
   const a=l.a===p.home?{...l.a,name:'Home'}:station(l.a);
   const b=l.b===p.home?{...l.b,name:'Home'}:station(l.b);
   return {a,b,l,via,mode:l.mode==='walk'?'walking':'transit'};
  });
  return {p,parts};
 }
 function file(s){
  const mark=(x,label,desc,color)=>'<Placemark><name>'+e(label)+'</name><description>'+e(desc||'')+'</description><Style><IconStyle><color>'+color+'</color></IconStyle></Style><Point><coordinates>'+x.lng+','+x.lat+',0</coordinates></Point></Placemark>';
  const folder=(n,body)=>'<Folder><name>'+e(n)+'</name>'+body+'</Folder>';
  let xml='';
  for(let d=0;d<s.days;d++){
   const p=TRIP.computeDay(s,d);
   xml+=folder('Day '+(d+1),p.st.map((x,i)=>mark(x,'D'+(d+1)+' · '+(i+1)+' '+x.name,time(p.arr[i])+' · '+(x.tip||x.desc||''),'ff00c8ff')).join(''));
  }
  const extra=[...dots(s),...(s.cands||[]).filter(x=>x.status==='pending'&&valid(x))];
  xml+=folder('On the way',extra.map(x=>mark(x,x.name,x.why||x.addr,'ff212121')).join(''));
  xml+=folder('Washrooms',places().map(x=>mark(x,x.name,x.why,'ffe88519')).join(''));
  return '<?xml version="1.0" encoding="UTF-8"?><kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>New York · All nine days</name>'+xml+'</Document></kml>';
 }
 function download(s){
  const a=document.createElement('a'),u=URL.createObjectURL(new Blob([file(s)],{type:'application/vnd.google-earth.kml+xml'}));
  a.href=u;a.download='NYC-all-days.kml';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);
 }
 function closest(x){
  return places().map(w=>({...w,m:Math.round(TRIP.hav(w,x)*1000)})).sort((a,b)=>a.m-b.m);
 }
 const dist=m=>m>=1000?(m/1000).toFixed(1)+' km':Math.max(10,Math.round(m/10)*10)+' m';
 function mount(get,forced,choose){
  const root=document.getElementById('pocket');
  const phone=matchMedia('(max-width: 800px)');
  const today=()=>Math.floor((Date.parse(new Intl.DateTimeFormat('sv-SE',{timeZone:'America/New_York'}).format(new Date()))-Date.parse(get().start))/86400000);
  let d=forced??Math.max(0,Math.min(get().days-1,today()||0));
  let focus='',full=!phone.matches;
  const modal=document.createElement('dialog');modal.className='pathSheet';document.body.appendChild(modal);
  function show(title,html){
   modal.innerHTML='<header><b>'+e(title)+'</b><button data-pk="close" aria-label="Close">✕</button></header><div class="sheetBody">'+html+'</div>';
   if(!modal.open)modal.showModal();modal.scrollTop=0;
  }
  function wc(x){
   x=station(x);
   show('Find a washroom','<button class="pkBlue" data-pk="gps">Use my location</button><p>Distances are straight-line estimates. Check posted hours and holiday closures.</p><div id="wcLive" aria-live="polite"></div>'+link('https://www.google.com/maps/search/?api=1&query=public+restroom+near+me','Search more in Google Maps ↗'));
   list(x,'Near '+x.name);
   function list(origin,label){
    const el=modal.querySelector('#wcLive');if(!el)return;
    el.innerHTML='<h3>'+e(label)+'</h3>'+closest(origin).slice(0,6).map(w=>'<section><b>'+e(w.name)+'</b><p>'+dist(w.m)+' · '+e(w.why)+'</p>'+link(url(w),'Walk here ↗','pkBlue')+'</section>').join('');
   }
   const btn=modal.querySelector('[data-pk="gps"]');
   btn.onclick=()=>{
    const fail=()=>{btn.textContent='Location unavailable · Try again';btn.disabled=false};
    if(!navigator.geolocation)return fail();
    btn.disabled=true;btn.textContent='Finding nearby washrooms…';
    navigator.geolocation.getCurrentPosition(({coords})=>{
     if(!btn.isConnected)return;
     const here={lat:coords.latitude,lng:coords.longitude};
     btn.textContent='Refresh my location';btn.disabled=false;
     list(here,closest(here)[0].m>2000?'No saved washroom within 2 km. Nearest listings':'Nearest to you');
    },fail,{timeout:9000,maximumAge:60000});
   };
  }
  function maps(){
   const s=get(),{parts,p}=routes(s,d);
   let chunks=[],walk=[];
   function flush(){if(walk.length>1)chunks.push({mode:'walking',seq:walk});walk=[]}
   for(const part of parts){
    const {a,b,mode,via}=part;
    if(mode==='transit'){
     flush();chunks.push({mode,seq:[a,b],via});continue;
    }
    if(!walk.length)walk=[a];
    for(const x of [...via,b]){
     walk.push(x);
     if(walk.length===5){flush();walk=[x]}
    }
   }
   flush();
   show('Google Maps · Day '+(d+1),'<button data-pk="download" class="pkGold">Download all days + all dots · KML</button><p>'+s.stops.length+' trip stops, '+dots(s).length+' optional places, saved pending pins and '+places().length+' washrooms. The home marker is excluded. Custom stops are included.</p><details><summary>How to open one trip map</summary><p>On a computer, open '+link('https://www.google.com/mymaps','Google My Maps')+', create a map, choose Import and select the KML. That gives you one map of pins. Use the sections below on your phone for directions.</p></details><h3>Open one section at a time</h3><p>Walking links include nearby dots and up to three intermediate places. Transit links go directly between stops. Optional detours add time.</p>'+
   (!p.home&&p.st.length?link(url(station(p.st[0])),'Current location → first stop ↗','pkBlue'):'')+
   chunks.map(({seq,mode,via},i)=>'<section><b>'+(i+1)+' · '+(mode==='walking'?'Walk':'Transit')+'</b><p>'+seq.map(x=>e(x.name)).join(' → ')+'</p>'+link(url(seq.at(-1),seq[0],mode,seq.slice(1,-1)),'Open in Google Maps ↗','pkBlue')+(via?.length?'<p>Optional near transit</p>'+via.map(x=>link(url(x),x.name+' ↗')).join(' · '):'')+'</section>').join(''));
  }
  function render(){
   const s=get();d=Math.max(0,Math.min(d,s.days-1));
   const {p,parts}=routes(s,d);
   const i=Math.max(0,focus?p.st.findIndex(x=>x.id===focus):p.st.findIndex(x=>!x.done));
   const x=p.st[i],complete=p.st.every(v=>v.done),christmas=d===0&&s.start===TRIP.START;
   const date=n=>new Date(Date.parse(s.start)+n*86400000).toLocaleDateString('en-US',{timeZone:'UTC',weekday:'short',month:'short',day:'numeric'});
   const opt=Array.from({length:s.days},(_,j)=>'<option value="'+j+'" '+(j===d?'selected':'')+'>Day '+(j+1)+' · '+date(j)+'</option>').join('');
   const home=s.home?link(url(s.home,null,'transit'),'Take me home ↗','pkHome'):'';
   const leg=j=>parts[p.home?j:j-1];
   const here=x?closest(station(x))[0]:null;
   const prev=root.querySelector('.pkBody')?.dataset.key;
   const key=d+'-'+x?.id;
   const opened=prev===key?[...root.querySelectorAll('details[open]')].map(z=>[...root.querySelectorAll('details')].indexOf(z)):[];
   root.innerHTML='<div class="pkBar"><select id="pkDate" aria-label="Choose day">'+opt+'</select><button class="pkBlue" data-pk="wc">WC · Washrooms</button><button class="pkGold" data-pk="maps">Google Maps ↗</button><button data-pk="switch">'+(full?'Route list':'3D map & edits')+'</button></div>'+
    '<div class="pkBody" data-key="'+e(key)+'" '+(full?'hidden':'')+'>'+
    (christmas?'<div class="pkTonight"><b>Christmas · Call it a night</b><p>Skip the shops. Warm up at Grand Central only if nearby. Save the tree for Dec 30.</p>'+home+'</div>':'')+
    (x&&(!complete||focus)?'<article class="pkNext"><div class="pkLabel">'+(christmas?'Optional stop':(focus?'Selected':'Up next')+' · '+(i+1)+' / '+p.st.length)+' · '+time(p.arr[i])+'</div><h2>'+e(x.name)+'</h2>'+
     '<div class="pkLine">'+link(url(station(x),null,leg(i)?.mode||'walking'),'Go from here ↗','pkGold')+'<button data-pk="wc">WC · '+dist(here.m)+'</button></div>'+
     '<div class="pkNear">'+link(url(here),'WC · '+here.name+' ↗')+'<small>'+e(here.why)+' · Distance from stop</small></div>'+
     (x.wiki==='Brooklyn_Bridge'?'<p>Use a restroom before crossing. Start by City Hall in Manhattan and walk to Brooklyn.</p>':'')+
     (x.wiki==='Staten_Island_Ferry'?'<p>Whitehall → St. George → Whitehall. Get off and reboard. The round trip is free.</p>':'')+
     (leg(i)?'<div class="pkLeg">'+link(url(station(x),leg(i).a,leg(i).mode),'From '+leg(i).a.name+' → '+(leg(i).mode==='walking'?'walk':'transit')+' · ~'+leg(i).l.t+' min ↗')+'</div>':'')+
     Retry.controls(s,x)+Food.atStop(p,i,d,'timeline')+'<details><summary>Stop tips & alternatives</summary><p>'+e(x.tip||x.desc||'')+'</p>'+(TRIP.FILM[x.name]?'<p>'+e(TRIP.FILM[x.name])+'</p>':'')+'</details></article>':'<p>Day complete. Select another day or review a stop below.</p>')+
     (s.retryNotice?Retry.notice(s):'')+'<div class="pkHeading"><b>Route · Day '+(d+1)+'</b>'+(christmas?'':home)+'</div>'+
     p.st.map((v,j)=>{
      const a=leg(j);
      return '<section class="pkRow '+(j===i?'picked':'')+'"><button data-pk="pick" data-i="'+j+'"><span>'+(v.done?'✓':j+1)+'</span><strong>'+e(v.name)+'<small>'+time(p.arr[j])+(a?' · '+(a.mode==='walking'?'Walk':'Transit')+' ~'+a.l.t+' min':'')+'</small></strong></button>'+
      link(url(station(v),a?.a,a?.mode),'Route ↗')+(a?.via.length?'<details><summary>● '+a.via.length+' places on the way</summary>'+a.via.map(w=>link(url(w),w.name+' ↗')).join('')+'</details>':'')+'</section>';
     }).join('')+'<details><summary>Progress & retries</summary>'+Retry.board(s)+'</details><details><summary>Food, budget & crowd plan</summary>'+TripBudget.daily(d)+Food.overview(d)+Food.pressure(p,time)+Food.extras(d)+'</details></div>';
   root.classList.toggle('pkFull',full);
   opened.forEach(n=>{const el=root.querySelectorAll('details')[n];if(el)el.open=true});
  }
  const top=()=>root.scrollIntoView({block:'start'});
  root.onchange=ev=>{
   if(ev.target.id!=='pkDate')return;
   d=+ev.target.value;focus='';
   if(forced!=null){location.href='day.html?d='+(d+1);return}
   choose(d,full);render();top();
  };
  function click(ev){
   const b=ev.target.closest('[data-pk]');if(!b)return;
   const state=get(),a=b.dataset.pk,p=TRIP.computeDay(state,d);
   if(a==='wc')wc(p.st.find(x=>x.id===focus)||p.st.find(x=>!x.done)||p.st[0]||state.home||{name:'Midtown',lat:40.75,lng:-73.98});
   if(a==='maps')maps();
   if(a==='download')download(state);
   if(a==='close')modal.close();
   if(a==='switch'){full=!full;render();choose(d,full);top()}
   if(a==='pick'){focus=p.st[+b.dataset.i]?.id;render();top()}
  }
  root.addEventListener('click',click);modal.addEventListener('click',click);
  render();
  return {render,day:()=>d,reset(){focus='';render();if(!full)top()},map(n){d=n;full=true;focus='';render()},sync(n){if(full&&Number.isInteger(n))d=n;render()}};
 }
 return {mount,file,routes};
})();
