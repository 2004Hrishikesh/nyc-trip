// Trip progress stays in the same device-local plan as the route and expenses.
window.Retry=(()=>{
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
 const bull='Charging Bull and Fearless Girl', ferry='Staten Island Ferry at sunset';
 const day=(s,d)=>s.stops.filter(x=>x.day===d);
 const same=(a,b)=>a.name===b.name&&TRIP.hav(a,b)<0.2;
 const when=t=>{const m=Math.round(t)%1440;return (Math.floor(m/60)%12||12)+':'+String(m%60).padStart(2,'0')+(m<720?' AM':' PM')};
 function now(s){
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',hourCycle:'h23',hour:'2-digit',minute:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  return {d:(Date.parse(parts.year+'-'+parts.month+'-'+parts.day)-Date.parse(s.start))/86400000,m:+parts.hour*60+Number(parts.minute)};
 }
 function insert(s,x,d,j){
  const st=day(s,d),before=st[j];
  s.stops.splice(before?s.stops.indexOf(before):st.length?s.stops.indexOf(st.at(-1))+1:s.stops.length,0,x);
 }
 function blocked(x){
  return x.lock!=null||x.target||/ticket|show|museum|theatre|theater/i.test(x.kind)||/SUMMIT|Empire State Building|Concert for Peace|Cloisters|The Met$|Frick|MoMA|Train Show|Broadway matinee|Whitney|Radio City Christmas/i.test(x.name);
 }
 function fit(s,item){
  const stop=item.stop,today=now(s);
  const lastDone=s.stops.reduce((m,x)=>x.done?Math.max(m,x.day):m,-1);
  const start=Math.max(stop.day,today.d,lastDone);
  const future=s.stops.find(x=>!x.done&&same(stop,x)&&x.day>stop.day&&x.day>=start);
  if(future){
   const p=TRIP.computeDay(s,future.day);
   if(future.day>today.d||p.arr[p.st.indexOf(future)]>today.m)return {existing:future};
  }
  if(blocked(stop))return null;
  let best=null;
  for(let d=start;d<s.days;d++){
   const p=TRIP.computeDay(s,d);
   const floor=Math.max(p.st.findLastIndex(x=>x.done)+1,d===stop.day?item.pos+1:0);
   for(let j=floor;j<=p.st.length;j++){
    const a=p.st[j-1],b=p.st[j];
    if(!a&&!b)continue;
    const near=Math.min(a?TRIP.hav(stop,a):Infinity,b?TRIP.hav(stop,b):Infinity);
    if(near>2.5)continue;
    const postBoat=stop.name===bull&&a?.name===ferry;
    const x={...stop,day:d,done:false,retryFrom:item.origin,at:0};
    if(stop.name===bull){
     x.mins=Math.max(45,stop.mins);x.queue=[35,60,'Save time for Chinatown'];
     x.tip='Take your Bull photo first. If the line stalls, try a side angle and keep dinner on track.';
    }
    const st=p.st.slice();st.splice(j,0,x);
    const q=TRIP.computeDay({...s,stops:st},d),arrival=q.arr[j];
    if(d===today.d&&arrival<today.m+5)continue;
    if(d===stop.day&&arrival<item.time+25)continue;
    if(arrival<480 || arrival+x.mins>1320 || q.end>Math.max(1380,p.end))continue;
    if(q.st.some((v,k)=>k!==j&&TRIP.late(v,q.arr[k])))continue;
    // Do not push completed visits or protected stops. Limit delays to other venues.
    if(p.st.some((v,k)=>k>=j&&(v.done||q.arr[k+1]-p.arr[k]>(blocked(v)?15:90))))continue;
    if(/Bridge walk|Little Island|Gantry Plaza|Central Park|High Line|Unisphere|Strawberry Fields|Arch|Bow Bridge|Washington St/.test(x.name)&&arrival+x.mins>1000)continue;
    if(/bakery|lunch|food|dinner|pizza|cream|chocolate|pastry|cafe/i.test(x.kind+' '+x.name)&&(arrival<600||arrival+x.mins>1230))continue;
    const detour=q.legs.reduce((v,l)=>v+l.t,0)-p.legs.reduce((v,l)=>v+l.t,0);
    if(detour>60)continue;
    const score=(postBoat?-500:0)+near*20+Math.max(0,detour)+Math.max(0,q.end-p.end)*.25+(d-start)*4;
    if(!best||score<best.score)best={x,j,d,score};
   }
  }
  return best;
 }
 function schedule(s,r){
  const slot=fit(s,r);
  if(!slot)return;
  if(slot.existing)r.link=slot.existing.id;
  else {insert(s,slot.x,slot.d,slot.j);r.link=slot.x.id}
 }
 function record(s,action,id){
  const list=s.retries??=[];
  const x=s.stops.find(x=>x.id===id);
  const r=list.find(r=>r.stop.id===id);
  if(action==='undo'){
   if(!s.retryUndo)return;
   s.stops=s.retryUndo.stops;s.retries=s.retryUndo.retries;
   delete s.retryUndo;delete s.retryNotice;return 'Restored your route';
  }
  const prev=JSON.parse(JSON.stringify({stops:s.stops,retries:list}));
  let message;
  if(action==='visited'&&x){
   x.done=!x.done;
   message=x.done?'Visited · '+x.name:'Back on the plan · '+x.name;
   if(x.done){
    for(const other of s.stops.slice()){
     if(other!==x&&!other.done&&same(x,other)&&other.lock==null&&other.day>=x.day&&(other.retryFrom!=null||other.name==='Rockefeller Center tree')){
      s.stops.splice(s.stops.indexOf(other),1);
      for(const item of list)if(item.link===other.id)item.link=x.id;
     }
    }
   }
  }else if(action==='miss'&&x&&!x.done){
   const p=TRIP.computeDay(s,x.day),pos=p.st.indexOf(x);
   const previous=list.find(z=>z.link===id);
   if(previous)list.splice(list.indexOf(previous),1);
   s.stops.splice(s.stops.indexOf(x),1);
   const entry={stop:x,pos,time:p.arr[pos],origin:previous?.origin??x.day};
   list.push(entry);schedule(s,entry);
   message=describe(s,entry);
  }else if(action==='find'&&r&&!s.stops.some(v=>v.id===r.link)){
   schedule(s,r);message=describe(s,r);
  }else if(action==='restore'&&r&&!s.stops.some(v=>v.id===r.link)){
   if(r.stop.day>=s.days)return;
   insert(s,r.stop,r.stop.day,r.pos);
   list.splice(list.indexOf(r),1);message='Returned to Day '+(r.stop.day+1)+' · '+r.stop.name;
  }else if(action==='resolve'&&r&&!s.stops.some(v=>v.id===r.link)){
   r.resolved=true;message='Visited · '+r.stop.name;
  }else return;
  for(const row of list)if(!row.resolved&&!s.stops.some(v=>v.id===row.link)&&!blocked(row.stop)&&row.stop.id!==id)schedule(s,row);
  prev.check=signature(s);s.retryUndo=prev;s.retryNotice=message;
  return message;
 }
 function describe(s,r){
  const x=s.stops.find(v=>v.id===r.link);
  if(!x)return r.stop.name+' · Missed Day '+(r.origin+1)+(blocked(r.stop)?' · Check booking or hours':' · No nearby slot yet');
  const p=TRIP.computeDay(s,x.day),j=p.st.indexOf(x);
  return x.name+' · Day '+(x.day+1)+' at '+when(p.arr[j])+(j?' after '+p.st[j-1].name:'');
 }
 function button(a,id,label){
  return '<button type="button" data-progress="'+a+'" data-place="'+esc(id)+'">'+label+'</button>';
 }
 function controls(s,x){
  const moved=s.retries?.find(r=>r.link===x.id);
  return '<div class="progressBtns">'+(moved?'<b>Retry from Day '+(moved.origin+1)+'</b>':'')+
   button('visited',x.id,x.done?'✓ Visited · Unmark':'Visited')+
   (x.done?'':button('miss',x.id,'Missed it'))+'</div>';
 }
 function notice(s){
  return s.retryNotice?'<div class="progressBtns notice" role="status">'+esc(s.retryNotice)+button('undo','','Undo')+'</div>':'';
 }
 function board(s,inMap=false){
  const rows=s.retries||[],done=s.stops.filter(x=>x.done).length+rows.filter(r=>r.resolved).length;
  const pending=rows.filter(r=>!r.resolved&&!s.stops.some(x=>x.id===r.link&&x.done));
  return '<section class="retryBoard"><b>'+done+' visited · '+pending.length+' to retry</b>'+notice(s)+
   pending.map(r=>{
    const x=s.stops.find(x=>x.id===r.link);
    return '<div class="retryItem">'+(describe(s,r)===s.retryNotice?'':esc(describe(s,r)))+'<div class="progressBtns">'+(x?
     inMap?button('jump',x.id,'View retry on map'):'<a href="day.html?d='+(x.day+1)+'#s-'+encodeURIComponent(x.id)+'">View retry ↗</a>':
     (!blocked(r.stop)?button('find',r.stop.id,'Find a slot'):'')+(r.stop.day<s.days?button('restore',r.stop.id,'Put back on Day '+(r.stop.day+1)):'')+button('resolve',r.stop.id,'Visited later'))+'</div></div>';
   }).join('')+'<small>Missed it moves the stop to a later nearby opening when possible. Check venue hours and ticket rules. Saved on this device.</small></section>';
 }
 function signature(s){
  return JSON.stringify([s.start,s.days,s.starts,s.stops,s.retries]).split('').reduce((a,c)=>(Math.imul(a,31)+c.charCodeAt(0))>>>0,0);
 }
 function validate(s){
  if(s.retryUndo && s.retryUndo.check!==signature(s)){delete s.retryUndo;delete s.retryNotice}
 }
 return {controls,board,notice,record,validate};
})();
