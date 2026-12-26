// City listings marked operational and year-round, checked Dec 22, 2026.
// Additional facilities 2000–2002 use approximate destinations from the venue guides.
window.Washrooms=(()=>{
 const rows=[[575, "Port Authority · South Wing, main level", 40.75687, -73.99253, "6 AM – 1 AM", [1, 9]], [1021, "Port Authority · level 2 crossover", 40.7569, -73.99245, "6 AM – 1 AM", [1, 9]], [14, "550 Madison · by Black Box Coffee", 40.76147, -73.973505, "Everyday 7:00 am-11:00 pm", [1, 6, 9]], [825, "645 Fifth Avenue · public space", 40.759207, -73.976087, "Everyday 8:00 am-10:00 pm", [1, 6, 9]], [669, "725 Fifth Avenue · public space", 40.762319, -73.973895, "Everyday 8:00 am-10:00 pm", [1, 9]], [125, "Herald Square", 40.750455, -73.987505, "8am-9pm", [1, 4]], [376, "Greeley Square Park", 40.748533, -73.98846, "8am-9pm", [1, 4]], [203, "825 Eighth Avenue · public space", 40.762238, -73.986944, "Everyday 6:00 am-9:00 pm", [1, 4, 6, 9]], [749, "575 Fifth Avenue · public space", 40.756276, -73.978243, "Everyday 7:00 am-12:00 am", [1, 4, 6]], [424, "Central Park · Dairy area", 40.769105, -73.974625, "6:30 AM-9:00 PM", [1, 9]], [29, "Bryant Park · 40th St carousel", 40.753347, -73.98418, "Hours vary. Use the 42nd St side if closed.", [1, 4, 6, 9]], [602, "Fulton Street · outside A/C gates", 40.710532, -74.009096, "7 AM–7 PM, closed noon–1 PM for cleaning", [2]], [107, "Brooklyn Bridge Park · Pier 1", 40.70267, -73.99522, "Winter 7 AM–10 PM", [2]], [1094, "Brooklyn Bridge Park Pier 2 - Uplands", 40.700859, -73.996308, "Winter 7 AM–10 PM", [2]], [100, "2 WTC · North Concourse, main level", 40.71215, -74.01076, "8 AM–9 PM · near Westfield management offices", [2]], [823, "Castle Clinton National Monument", 40.703407, -74.016429, "9am - 4:30pm", [2]], [811, "Wall St. Pier 11 Ferry Landing", 40.703174, -74.006189, "Open all days, 5am-10pm", [2]], [175, "Columbus Park · Chinatown", 40.71486, -74.0001, "8 AM–4 PM · go before dusk", [2]], [164, "Grand Central · outside fare gates", 40.751816, -73.976715, "7 AM–7 PM, closed noon–1 PM for cleaning", [3, 6]], [723, "College Point Blvd Soccer Fields", 40.75101, -73.8338, "8 AM–4 PM · go before dusk", [3]], [420, "Flushing Meadows · Passerelle", 40.75166, -73.8433, "8 AM–4 PM · go before dusk", [3]], [255, "34th Ave & 64th St · modular unit", 40.752214, -73.898848, "7am-10pm", [3]], [977, "Hunter’s Point South Park", 40.74198, -73.9608, "11:00am-10:00pm", [3]], [463, "Madison Square Park · automated toilet", 40.741309, -73.987845, "8am-8pm", [3]], [877, "Union Square Park", 40.73645, -73.9899, "12:00pm-11:00pm", [3]], [839, "Sheep Meadow", 40.77305, -73.9744, "6:00am-11:00pm", [4]], [886, "Belvedere Castle", 40.780427, -73.969136, "7 AM–8 PM", [4]], [323, "St. Agnes Library, NYPL", 40.784843, -73.977454, "During library hours only. Check holiday closures.", [4]], [951, "Pilgrim Hill & Conservatory Water", 40.77398, -73.9665, "6:00am-11:00pm", [5, 9]], [573, "Ciccarone Park", 40.8559, -73.8866, "8 AM–4 PM · go before dusk", [5]], [339, "Belmont Library", 40.854353, -73.887884, "During library hours only. Check holiday closures.", [5]], [720, "Malcolm X Plaza · modular unit", 40.798498, -73.952518, "7am-10pm", [5, 7]], [276, "53rd Street Library, NYPL", 40.760815, -73.977365, "During library hours only. Check holiday closures.", [6, 9]], [405, "Fort Tryon Park", 40.86077, -73.9328, "8:30am-9:00pm", [7]], [737, "St. Nicholas Park", 40.81371, -73.9509, "8 AM–4 PM · go before dusk", [7]], [526, "Harlem Library, NYPL", 40.806169, -73.943317, "During library hours only. Check holiday closures.", [7]], [642, "Morningside Park", 40.80247, -73.959, "6:00am-11:00pm", [7]], [150, "Morningside Heights Library, NYPL", 40.806139, -73.964777, "During library hours only. Check holiday closures.", [7]], [804, "Washington Square Park Western Half", 40.73075, -73.9983, "8 AM–4 PM · go before dusk", [8]], [284, "Hudson River Park Pier 45", 40.732905, -74.010783, "9am - 12am", [8]], [670, "High Line · near 14th St", 40.73949, -74.0082, "8 AM–4 PM · go before dusk", [8]], [805, "Pier 57 · ground floor", 40.74354, -74.010294, "Ground floor 6 AM–1 AM", [8]], [941, "Little Island", 40.741724, -74.010743, "6am - 9pm", [8]], [571, "Pier 40 · courtyard tunnel", 40.728807, -74.011616, "Courtyard tunnel 6 AM–midnight", [8]], [415, "Cooper Square Modular", 40.727796, -73.991362, "7am-10pm", [8]], [484, "153 East 53rd Street · public space", 40.758406, -73.970038, "Everyday 7:00am-11:00pm", [9]], [741, "58th Street Library, NYPL", 40.762194, -73.969383, "During library hours only. Check holiday closures.", [9]], [696, "Penn Station · outside fare gates", 40.750588, -73.993581, "7 AM–7 PM, closed noon–1 PM for cleaning", [9]], [2000, "Bryant Park · 42nd St behind NYPL", 40.75412, -73.98272, "Dec Mon–Wed 7 AM–10 PM, Thu–Sun to midnight. Jan 7 AM–10 PM.", [1, 4, 6, 9]], [2001, "Whitehall · Staten Island Ferry terminal", 40.7013, -74.013, "Ask inside before boarding. Hours unverified.", [2]], [2002, "Grand Central · Dining Concourse", 40.75265, -73.97726, "Follow the lower-level signs. Check access on arrival.", [1, 3, 6]]];
 const notes=[
 'Try the lower Dining Concourse at Grand Central. The South Wing at Port Authority is another option. Holiday security or building closures may affect entry.',
 'Go before the bridge. There is no toilet on the span. Use Pier 1 in Brooklyn, 2 WTC after the memorial, then Whitehall before the ferry. Most park toilets will be closed by Chinatown dinner.',
 'Go before leaving home for Flushing. Use the Queens Museum while visiting. Flushing and Jackson Heights library branches list Sunday closures. Ask at lunch, then use the Hunter’s Point South pavilion near Gantry Plaza.',
 'Go inside AMNH before leaving if visiting. Bryant Park on 42nd Street is the best Midtown break. Check Herald Square before the evening walk.',
 'Use the Met ground floor and NYBG while inside. The Belmont library is a daytime backup. Ask at dinner before the ride home.',
 'Break at Grand Central before Midtown, then Bryant Park or the theatre once admitted. Try 550 Madison after Rockefeller Center.',
 'The Cloisters restroom is on the ground level. Use Malcolm X Plaza in Harlem. Do not count on libraries late on New Year’s Eve. Use the diner or your evening venue.',
 'Try Washington Square early. The Whitney has facilities on floors −1, 3, 7 and 8 if admitted. Use Little Island or Pier 57 before heading to SoHo for the evening.',
 'Use the museum before leaving. MoMA has facilities near the escalators. Use 825 Eighth Avenue or Port Authority before heading through Times Square.'
 ];
 const links=['https://bryantpark.org/the-park/public-restrooms','https://brooklynbridgepark.org/','https://nycgovparks.org/parks/hunters-point-south-park/facilities/bathrooms','https://bryantpark.org/the-park/public-restrooms','https://www.nybg.org/','https://bryantpark.org/the-park/public-restrooms','https://www.metmuseum.org/visit-guides/accessibility-at-the-met-cloisters','https://whitney.org/visit/map','https://www.moma.org/visit/'];
 const disclaimer='Listed hours only. Holiday schedules, winter closures and cleaning can change access. Public listings are separate from ticketed venues.';
 const source='https://data.cityofnewyork.us/Facilities-and-Structures/Public-Restrooms/i7jb-7jku';
 const css=document.createElement('style');
 css.textContent=`
 .wcBox{background:#ecf6ff;color:#102f46;border:1px solid #accde0;border-radius:12px;font:14px/1.45 Inter,system-ui,sans-serif;padding:11px;margin:10px 0;overflow-wrap:anywhere}
 .wcBox summary{font-weight:750;cursor:pointer;padding:3px 0}.wcBox p,.wcPop p{color:inherit;font-size:14px;margin:9px 0}
 .wcBox a,.wcPop a{color:#064e79;font-weight:700;text-decoration:underline;text-underline-offset:2px}
 .wcPlace{border-top:1px solid #bdd5e5;padding:10px 0 4px;margin-top:6px}
 .wcPlace small{display:block;color:#37596a;font-size:13px;margin-top:3px}
 .wcToggle{position:absolute;z-index:6;top:66px;right:14px;border:2px solid white;border-radius:22px;background:#083f6a;color:white;min-height:40px;font-weight:750;font-size:14px;cursor:pointer;padding:0 13px}
 .wcToggle[aria-pressed=true]{background:#ffe191;color:#0d2d49}
 .wcDot{width:36px;height:36px;border:2px solid white;border-radius:9px;background:#005b97;color:#fff!important;font:bold 13px system-ui!important;box-shadow:0 2px 6px #0006;cursor:pointer;padding:0!important;z-index:4}
 .wcPop{z-index:8}.wcPop .maplibregl-popup-content{background:white;color:#102f46;padding:14px 23px 14px 14px;font:14px/1.4 system-ui}.wcPop button{color:#102f46}
 .wcJump{display:inline-block;background:#d3edff;color:#073558!important;font-weight:700;border-radius:12px;padding:7px 11px;text-decoration:none}
 .wcBox[open]{scroll-margin-top:20px}
 `;
 document.head.append(css);
 const url=r=>'https://www.google.com/maps/dir/?api=1&travelmode=walking&destination='+r[2]+','+r[3];
 const place=(r,dist='')=>`<div class="wcPlace"><a target="_blank" rel="noopener" href="${url(r)}">${r[1]} ↗</a><small>${dist}${r[4]}</small></div>`;
 const relevant=n=>rows.filter(r=>r[5].includes(n+1));
 function day(n){
  if(!notes[n])return '';
  return `<details class="wcBox" id="wcDay${n}"><summary>WC · ${relevant(n).length} public washroom options</summary><p>${notes[n]}</p><p>${disclaimer} Tap a name for walking directions.</p>${relevant(n).map(r=>place(r)).join('')}<p><a href="${source}" target="_blank" rel="noopener">NYC listings</a> · <a href="${links[n]}" target="_blank" rel="noopener">Venue guide</a></p></details>`;
 }
 function at(s,minutes,n){
  const options=rows.filter(r=>{
    if(r[1].includes('Library')&&([0,2,6,7].includes(n)||minutes>=1020||minutes<660))return false;
    if(r[4].includes('4 PM')&&minutes>=960)return false;
    if(r[0]===823&&minutes>=990)return false;
    if([602,164,696].includes(r[0])&&((minutes>=720&&minutes<780)||minutes>=1140))return false;
    if([125,376,203,405,941].includes(r[0])&&minutes>=1260)return false;
    if([669,825,770,977,107,1094,255,720].includes(r[0])&&minutes>=1320)return false;
    return true;
  }).map(r=>({r,m:Math.round(TRIP.hav(s,{lat:r[2],lng:r[3]})*100)*10})).sort((a,b)=>a.m-b.m);
  const closest=options.slice(0,2);
  const nearby=closest.filter(x=>x.m<=1200);
  const more='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('public restroom near '+s.name+' New York City');
  return `<details class="wcBox"><summary>WC · ${nearby.length?'Washrooms near this stop':'Plan a break before this stop'}</summary>
  ${!nearby.length||nearby[0].m>550?'<p>No close public option confirmed. Go before leaving the previous venue or ask staff if you’re a customer.</p>':''}
  ${nearby.map(x=>place(x.r,'~'+x.m+' m straight-line from stop · ')).join('')}
  <p><a target="_blank" rel="noopener" href="${more}">Search this area ↗</a></p><small>Walking distances can be longer. Check signs for holiday or maintenance closures.</small></details>`;
 }
 function pins(map,n){
  return (n==='all'?rows:relevant(n)).map(r=>{
   const el=document.createElement('button');el.className='wcDot';el.textContent='WC';el.type='button';el.title=r[1];el.setAttribute('aria-label','Washroom at '+r[1]);
   const pop=new maplibregl.Popup({className:'wcPop',offset:20}).setHTML(place(r)+'<p>Check posted hours.</p>');
   return new maplibregl.Marker({element:el}).setLngLat([r[3],r[2]]).setPopup(pop).addTo(map);
  });
 }
 return {day,at,pins,rows};
})();
