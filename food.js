/* Local business review snapshots, menu listings and planning allowances, Dec 22, 2026. */
window.Food = (() => {
const places = [
  {
    "id": 5,
    "days": [
      2
    ],
    "name": "Jacques Torres",
    "type": "Cocoa",
    "order": "Wicked hot chocolate",
    "price": 9,
    "label": "Spicy",
    "tip": "After the DUMBO waterfront, ask for Wicked with ancho and chipotle. Split a cup first if you are unsure about the heat.",
    "web": "https://mrchocolate.com/products/hot-chocolate-wicked",
    "addr": "66 Water St, Brooklyn, NY 11201",
    "rating": 4.1,
    "count": 715,
    "phone": "7188751269",
    "estimate": true,
    "veg": false
  },
  {
    "id": 13,
    "days": [
      5,
      7
    ],
    "name": "Sugar Hill Creamery",
    "type": "Ice cream",
    "order": "Chairperson of the Board",
    "price": 6,
    "label": "Top pick",
    "tip": "Blueberry cheesecake in a scoop. This is the dessert to save room for after the Bronx. Ask about the day’s flavours.",
    "web": "https://www.sugarhillcreamery.com/menu",
    "addr": "184 Malcolm X Blvd, New York, NY 10026",
    "rating": 4.5,
    "count": 345,
    "phone": "2126349004",
    "estimate": false,
    "veg": false
  },
  {
    "id": 155,
    "days": [
      7
    ],
    "name": "Doaba Deli",
    "type": "Dinner",
    "order": "Vegetarian thali",
    "price": 10,
    "label": "Detour",
    "tip": "A tiny counter with several curries. Go instead of Tom’s and allow extra walking time to the cathedral. Take out if the tables are full.",
    "web": "https://www.corner.inc/place/pyewmYzcXpGd",
    "addr": "945 Columbus Ave, New York, NY 10025",
    "rating": 4.5,
    "count": 260,
    "phone": "2122222636",
    "estimate": false,
    "veg": true
  },
  {
    "id": 2,
    "days": [
      2
    ],
    "name": "Shu Jiao Fu Zhou",
    "type": "Dinner",
    "order": "Peanut noodles",
    "price": 3.5,
    "label": "Cash only",
    "tip": "Trade the Nom Wah wait for a quick bowl. Go straight from the ferry and aim for 6 PM. Bring cash. Contains peanuts.",
    "web": "https://ny.eater.com/maps/best-restaurants-chinatown-manhattan-nyc",
    "addr": "295 Grand St, New York, NY 10002",
    "rating": 4.5,
    "count": 1802,
    "phone": "2126252532",
    "estimate": false,
    "veg": false
  },
  {
    "id": 51,
    "days": [
      3
    ],
    "name": "Arepa Lady",
    "type": "Lunch",
    "order": "Arepa de chocolo",
    "price": 10.5,
    "label": "Top pick",
    "tip": "Swap Jackson Diner for a buttery sweet-corn cake with cheese. Choose it plain. Aim to leave Jackson Heights by 3:10 for Gantry Plaza.",
    "web": "https://toast.app/r/arepa-lady-jackson-heights-77-17-37th-ave/order?diningOption=pickup",
    "addr": "77-17 37th Ave, Jackson Heights, NY 11372",
    "rating": 4.5,
    "count": 620,
    "phone": "9177451111",
    "estimate": false,
    "veg": true
  },
  {
    "id": 55,
    "days": [
      8
    ],
    "name": "Los Mariscos",
    "type": "Lunch",
    "order": "Two battered fish tacos",
    "price": 9.9,
    "label": "Top pick",
    "tip": "Use the West 15th Street entrance at Chelsea Market. Swap the L’Industrie queue for crisp fish and lime. Check New Year’s Day hours.",
    "web": "https://www.losmariscos1.com/menu/",
    "addr": "409 W 15th St, New York, NY 10011",
    "rating": 4.6,
    "count": 925,
    "phone": "2129204986",
    "estimate": false,
    "veg": false
  },
  {
    "id": 27,
    "days": [
      6,
      9
    ],
    "name": "Bibble & Sip",
    "type": "Bakery",
    "order": "Black sesame walnut cream puff",
    "price": 6.5,
    "label": "Top pick",
    "tip": "Walk over after the matinee before heading to Radio City. Split one for the nutty praline centre. Ask what is left before lining up.",
    "web": "https://bibble-sip.square.site/",
    "addr": "253 W 51st St, New York, NY 10019",
    "rating": 4.4,
    "count": 6106,
    "phone": "6466495116",
    "estimate": false,
    "veg": false
  },
  {
    "id": 73,
    "days": [
      1,
      4
    ],
    "name": "Tengri Tagh",
    "type": "Dinner",
    "order": "Beef lagman",
    "price": 15.95,
    "label": "Worth $1 extra",
    "tip": "After the windows, walk south for springy hand-pulled noodles with peppers and beef. Call first on Christmas. Skip the extra observation deck to save money.",
    "web": "https://www.tengritaghny.com/rf1oje5r/tengri-tagh-uyghur-cuisine-new-york-10018/menu",
    "addr": "144 W 37th St, New York, NY 10018",
    "rating": 4.7,
    "count": 1088,
    "phone": "6468700222",
    "estimate": false,
    "veg": false
  },
  {
    "id": 88,
    "days": [
      4,
      6
    ],
    "name": "No Chewing Allowed!",
    "type": "Cocoa",
    "order": "Truffle hot chocolate",
    "price": 9,
    "label": "Winter stall",
    "tip": "At Bryant Park, let the chocolate truffle melt in the cup. Choose this instead of a second hot chocolate at Angelina.",
    "web": "https://nochewingallowed.com/pages/locations",
    "addr": "Bryant Park Winter Village, Manhattan, NY",
    "rating": 4.3,
    "count": 115,
    "estimate": false,
    "veg": false
  },
  {
    "id": 120,
    "days": [
      1
    ],
    "name": "314",
    "type": "Lunch",
    "order": "12-inch Margherita",
    "price": 16,
    "label": "Share",
    "tip": "Call first. Two lunch pizzas for three come to about $10.67 each if the $16 lunch deal runs. Holiday service is unconfirmed.",
    "web": "https://bar314nyc.com/",
    "addr": "3143 Broadway, New York, NY 10027",
    "rating": 4.5,
    "count": 176,
    "phone": "6466827645",
    "estimate": false,
    "veg": true
  },
  {
    "id": 106,
    "days": [
      1
    ],
    "name": "La Salle Dumpling Room",
    "type": "Lunch",
    "order": "Pork soup dumplings",
    "price": 12.95,
    "label": "Backup",
    "tip": "Right next door to 314. Let the broth cool before biting. If both close, eat the backup sandwich you packed.",
    "web": "https://www.allmenus.com/ny/new-york/498418-la-salle-dumpling-room/menu/",
    "addr": "3141 Broadway, New York, NY 10027",
    "rating": 4,
    "count": 358,
    "phone": "2129610300",
    "estimate": false,
    "veg": false
  },
  {
    "id": 74,
    "days": [
      1,
      4
    ],
    "name": "Woorijip",
    "type": "Dinner",
    "order": "House kimbap",
    "price": 6.5,
    "label": "Quick bite",
    "tip": "Grab-and-go near the Empire State Building. The classic contains ham and egg. Check holiday opening before heading down to Koreatown.",
    "web": "https://woorijip32.com/menu/",
    "addr": "12 W 32nd St, New York, NY 10001",
    "rating": 4,
    "count": 3077,
    "phone": "2122441115",
    "estimate": false,
    "veg": false
  },
  {
    "id": 150,
    "days": [
      1,
      7
    ],
    "name": "Roti Roll",
    "type": "Lunch",
    "order": "Aloo gobi muttar frankie",
    "price": 6.5,
    "label": "By the cathedral",
    "tip": "Potatoes, peas and cauliflower wrapped in a roti. A quick dinner if you spent longer than planned in Harlem.",
    "web": "https://order.online/store/roti-roll-bombay-frankie-new-york-55182",
    "addr": "994 Amsterdam Ave, New York, NY 10025",
    "rating": 4,
    "count": 487,
    "phone": "2126661500",
    "estimate": false,
    "veg": true
  },
  {
    "id": 70,
    "days": [
      2
    ],
    "name": "Figo",
    "type": "Ice cream",
    "order": "Stracciatella · 8 oz",
    "price": 10.9,
    "label": "Share",
    "tip": "Swap Ferrara for milk gelato flecked with dark chocolate. Split the listed 8 oz size or ask for the smallest cup.",
    "web": "https://figoilgelato.com/",
    "addr": "178 Mulberry St, New York, NY 10012",
    "rating": 4.6,
    "count": 653,
    "phone": "2122266758",
    "estimate": false,
    "veg": false
  },
  {
    "id": 3,
    "days": [
      2
    ],
    "name": "Chinatown Ice Cream Factory",
    "type": "Ice cream",
    "order": "Black sesame scoop",
    "price": 9,
    "label": "Pick one",
    "tip": "Nutty and roasty. Choose this over Figo if you are staying on Bayard Street. Check the flavour board first.",
    "web": "",
    "addr": "65 Bayard St, New York, NY 10013",
    "rating": 4.2,
    "count": 3294,
    "phone": "2126084170",
    "estimate": false,
    "veg": false
  },
  {
    "id": 7,
    "days": [
      3
    ],
    "name": "Ganesh Temple Canteen",
    "type": "Lunch",
    "order": "Masala dosa",
    "price": 7,
    "label": "Detour",
    "tip": "Go instead of the Main Street crawl. Allow another 45 minutes for the round trip from the 7. Respect the temple setting.",
    "web": "https://canteen.nyganeshtemple.org/",
    "addr": "143-09 Holly Ave, Flushing, NY 11355",
    "rating": 4.3,
    "count": 374,
    "phone": "7184608493",
    "estimate": false,
    "veg": true
  },
  {
    "id": 54,
    "days": [
      3
    ],
    "name": "Shanghai You Garden",
    "type": "Lunch",
    "order": "Six pan-fried pork buns",
    "price": 10.95,
    "label": "Share",
    "tip": "Stay near Main Street if the clock is tight. Split the buns three ways so you still have room for Jackson Heights.",
    "web": "",
    "addr": "135-33 40th Rd, Flushing, NY 11354",
    "rating": 4.1,
    "count": 1797,
    "phone": "7188862286",
    "estimate": false,
    "veg": false
  },
  {
    "id": 22,
    "days": [
      3
    ],
    "name": "Caffè Panna",
    "type": "Ice cream",
    "order": "Cookies ’n Panna with cream",
    "price": 10,
    "label": "Detour",
    "tip": "Check the flavour board after Flatiron. Walk east instead of visiting Eataly. Skip a long queue. The price is a budget allowance.",
    "web": "https://www.caffepanna.com/",
    "addr": "77 Irving Pl, New York, NY 10003",
    "rating": 4.5,
    "count": 800,
    "phone": "9174751162",
    "estimate": true,
    "veg": false
  },
  {
    "id": 8,
    "days": [
      3
    ],
    "name": "Lhasa Fast Food",
    "type": "Lunch",
    "order": "Eight steamed momos",
    "price": 10,
    "label": "Share",
    "tip": "An alternative to Arepa Lady, a block away on 37th Avenue. Ask about the filling. Start with a little chilli sauce.",
    "web": "",
    "addr": "76-03 37th Ave, Jackson Heights, NY 11372",
    "rating": 4.3,
    "count": 800,
    "phone": "3479526934",
    "estimate": false,
    "veg": false
  },
  {
    "id": 83,
    "days": [
      4
    ],
    "name": "Levain Bakery",
    "type": "Bakery",
    "order": "Chocolate chip walnut cookie",
    "price": 5.75,
    "label": "Share",
    "tip": "Break one warm cookie into thirds after the museum. Save room for tacos. Contains walnuts.",
    "web": "https://levainbakery.com/",
    "addr": "167 W 74th St, New York, NY 10023",
    "rating": 4.6,
    "count": 10000,
    "phone": "9174643769",
    "estimate": false,
    "veg": false
  },
  {
    "id": 0,
    "days": [
      4,
      9
    ],
    "name": "Los Tacos No. 1",
    "type": "Lunch",
    "order": "Two grilled cactus tacos",
    "price": 10.5,
    "label": "Meatless",
    "tip": "Order nopal on corn tortillas. Ask about the cooking surface if strict vegetarian. Keep the order simple at the lunch rush.",
    "web": "https://www.lostacos1.com/menus/",
    "addr": "229 W 43rd St, New York, NY 10036",
    "rating": 4.7,
    "count": 3659,
    "phone": "12125744696",
    "estimate": false,
    "veg": true
  },
  {
    "id": 14,
    "days": [
      5
    ],
    "name": "Casa Della Mozzarella",
    "type": "Dinner",
    "order": "The Casa hero",
    "price": 15,
    "label": "Early stop",
    "tip": "Stop here first after the train show, ideally by 4:45 PM. Ask for the price before ordering. For a meatless alternative, ask for fresh mozzarella and tomato on bread.",
    "web": "",
    "addr": "604 E 187th St, Bronx, NY 10458",
    "rating": 4.8,
    "count": 357,
    "phone": "7183643867",
    "estimate": true,
    "veg": false
  },
  {
    "id": 131,
    "days": [
      6,
      9
    ],
    "name": "Sacco Pizza",
    "type": "Dinner",
    "order": "Two plain slices",
    "price": 8,
    "label": "Quick bite",
    "tip": "A few blocks west of the theatre crowds. Use the slice counter if you want to avoid another long cart queue.",
    "web": "",
    "addr": "819 9th Ave, New York, NY 10019",
    "rating": 4.1,
    "count": 532,
    "phone": "2125827765",
    "estimate": true,
    "veg": true
  },
  {
    "id": 57,
    "days": [
      7
    ],
    "name": "Hungarian Pastry Shop",
    "type": "Bakery",
    "order": "Poppyseed strudel",
    "price": 5.67,
    "label": "By the cathedral",
    "tip": "Order poppyseed or apple before the concert. If full, take it to go. Check New Year’s Eve closing time.",
    "web": "https://www.hungarianpastryshop.com/menus",
    "addr": "1030 Amsterdam Ave, New York, NY 10025",
    "rating": 4.3,
    "count": 248,
    "phone": "2128664230",
    "estimate": false,
    "veg": false
  },
  {
    "id": 68,
    "days": [
      8
    ],
    "name": "MarieBelle",
    "type": "Cocoa",
    "order": "Dark hot chocolate · 4 oz",
    "price": 8,
    "label": "Top pick",
    "tip": "Swap the long dinner for this SoHo detour after Little Island. Ask for a small dark cup European style. Confirm Jan 1 hours before leaving the Village.",
    "web": "https://mariebelle.com/pages/cacao-bar",
    "addr": "484 Broome St, New York, NY 10013",
    "rating": 4.3,
    "count": 745,
    "phone": "2129256999",
    "estimate": false,
    "veg": false
  },
  {
    "id": 31,
    "days": [
      8
    ],
    "name": "Very Fresh Noodles",
    "type": "Lunch",
    "order": "Very spicy vegan dan dan",
    "price": 16.75,
    "label": "Shared food hall",
    "tip": "The vegetarian option beside Los Mariscos at Chelsea Market. Order only if you like serious heat. Sesame sauce, fried broad beans and cucumber. Confirm holiday hours.",
    "web": "https://www.veryfreshnoodles.com/",
    "addr": "409 W 15th St, New York, NY 10011",
    "rating": 4.4,
    "count": 1780,
    "phone": "3322156161",
    "estimate": false,
    "veg": true
  },
  {
    "id": 47,
    "days": [
      9
    ],
    "name": "7th Street Burger",
    "type": "Dinner",
    "order": "Single cheeseburger",
    "price": 9,
    "label": "Quick bite",
    "tip": "Only worth it if heading toward Penn Station or Herald Square. Otherwise stay near the theatre district and choose Sacco.",
    "web": "https://locations.7thstreetburger.com/find-a-location",
    "addr": "485 7th Ave, New York, NY 10018",
    "rating": 4.3,
    "count": 337,
    "phone": "8772459364",
    "estimate": true,
    "veg": false
  }
];
const dates=['Dec 25','Dec 26','Dec 27','Dec 28','Dec 29','Dec 30','Dec 31','Jan 1','Jan 2'];
const areas=['West Harlem & Midtown','DUMBO & Chinatown','Queens & Flatiron','Museum to Koreatown','Bronx & Harlem','Theatre District','Uptown','Chelsea & SoHo','Midtown'];
const leads=['Lunch near home','After the bridge','Queens lunch','Tacos & truffles','A scoop in Harlem','After the matinee','Before the concert','A Hudson River walk','Skip the long lines'];
const cash=n=>'$'+n.toFixed(2).replace(/\.00$/,'');
const key='nyc-food-order-v1';
let basket={},day=0,kind='All',cap=0,veggie=false,selected=false,top=false;
function read(){try{basket=JSON.parse(localStorage.getItem(key))||{}}catch{basket={}}}
read();
const qty=p=>Number.isInteger(basket[p.id])&&basket[p.id]>0&&basket[p.id]<=9?basket[p.id]:0;
const style=document.createElement('style');
style.textContent=`
.eats{font:15px/1.48 Inter,system-ui,sans-serif;--pine:#13473e;--milk:#fffaf0;--orange:#ffca4a;--leaf:#286253;color:#162d28;overflow-wrap:anywhere;text-align:left}
.eats *{box-sizing:border-box}.eats h2,.eats h3,.eats p{margin:0;color:inherit;line-height:1.35}
.eats a{color:inherit;text-underline-offset:3px;text-decoration:underline;font-weight:650}
.eats button,.eats select{font:inherit;font-weight:650;cursor:pointer;background:white;color:#163d33;border:1px solid #b9c9c2;border-radius:10px;padding:8px 12px;min-height:42px;max-width:100%}
.eats button[aria-pressed=true],.eats button.addDish{background:var(--pine);border-color:var(--pine);color:#fff}
.eats button:hover{box-shadow:inset 0 0 0 2px #db9a38}
.eats button:focus-visible,.eats select:focus-visible{outline:3px solid #d48422;outline-offset:2px}
.eats .foodBanner{background:var(--pine);color:white;padding:clamp(20px,4vw,44px);border-radius:20px;position:relative;overflow:hidden}
.foodBanner:after{content:"";position:absolute;right:-34px;top:-54px;width:210px;height:210px;border:26px double #ffcf5e;border-radius:50%;opacity:.16;pointer-events:none}
.eats .foodBanner h2{font:700 clamp(32px,5vw,60px)/1.1 Georgia,serif;letter-spacing:-1px;margin:9px 0}
.eats .foodBanner p{max-width:640px;font-size:16px;color:#f5f4df}
.eats .kicker{font:800 11px/1.45 Inter,system-ui;letter-spacing:1.6px;text-transform:uppercase}
.foodBanner .kicker{color:#ffdc87}.eats .fbar{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin:12px 0}
.eats .fbar label{display:grid;gap:4px;flex:1 1 130px;font-size:13px;font-weight:650}
.eats .fbar select{width:100%;font-size:16px}
.eats .fgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:14px}
.eats .dish{border-radius:15px;display:flex;flex-direction:column;gap:10px;padding:18px;background:white;color:#122e27;border:1px solid #d1d9ce;border-top:5px solid var(--stripe,#20785c);min-width:0}
.eats .dish h3{font-size:20px;line-height:1.16;letter-spacing:-.45px}
.eats .foodLine{display:flex;justify-content:space-between;align-items:center;gap:7px;flex-wrap:wrap}
.eats .dish .order{background:#f6f2e8;padding:11px;border-radius:9px;font-weight:700}
.eats .cost{font-size:17px;white-space:nowrap}
.eats .smallprint{font-size:13px;color:#486259;line-height:1.5}
.eats .dish .fnav{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:auto;font-size:14px}
.eats .fnav a{padding:6px 0}
.eats .chosen{outline:2px solid #2b8a6e;outline-offset:-1px}
.eats .rating{font-weight:750;color:#754a07;font-size:13px}
.eats .qty{display:flex;align-items:center;gap:10px}
.eats .qty button{min-width:42px}
.eats .ticket{background:#ffe5a3;border-radius:12px;padding:12px 15px;margin-bottom:14px}
.eats .ticket b{font-size:17px}
.eats .flag{display:inline-block;color:#286253;font-size:12px;font-weight:750}
.eats .fempty{padding:26px 0}
.eats.panel{background:var(--milk);margin:18px auto 32px;max-width:1240px;border-radius:20px;padding:14px}
.eats .controls{padding:0 5px}
.eats.mini{background:#fff8e8;border:1px solid #dfd6bd;border-radius:13px;margin:12px 0;padding:12px}
.eats.mini summary{cursor:pointer;font-weight:750;padding:4px 0}
.eats.mini .fgrid{margin:10px 0;grid-template-columns:repeat(auto-fit,minmax(min(275px,100%),1fr))}
.eats.mini .dish{padding:12px;font-size:14px}.eats.mini .dish h3{font-size:18px}
.eats.mini .dish .order{padding:8px}
.eats .boarding{display:grid;grid-template-columns:74px 1fr;gap:10px;margin:10px 0}
.eats .boarding b{font-variant-numeric:tabular-nums}
.eats .boarding span{border-left:2px solid #d1b25b;padding-left:10px}
.eats .boarding span:last-child{font-weight:700}
@media(max-width:650px){.eats .foodBanner{padding:14px}.eats .foodBanner h2{font-size:26px;margin:5px 0}.eats .foodBanner p{font-size:14px}.eats .fbar label:first-child{flex:1 1 100%}.eats .fbar label{flex:1 1 98px}.eats .fbar{gap:6px;margin:8px 0}.eats .ticket{padding:9px;margin:8px 0}.eats.panel{margin:0 -8px 15px;padding:8px}.eats .fbar button{font-size:13px;padding:7px 9px}.eats .fgrid{gap:11px}.eats .dish{padding:14px}}
`;
document.head.append(style);
const intro=`<section class="eats mini"><div class="kicker">Dec 25 · Peter Pan arrival</div>
<div class="boarding"><b>10:50 AM</b><span>Port Authority Bus Terminal. Collect your bag and follow subway signs toward Times Sq–42 St.</span>
<b>11:10 AM</b><span>Take the uptown 1 local toward Van Cortlandt Park to 125 St at Broadway. Allow extra time for the passage and luggage. <a href="https://www.mta.info/" target="_blank" rel="noopener">MTA status</a></span>
<b>12 PM</b><span>Home target. Drop the suitcase, change and relax. Call <a href="tel:+12129610300">La Salle</a> or <a href="tel:+16466827645">314</a> for lunch.</span>
<b>12:40 PM</b><span>Eat on Broadway near home or bring lunch back. Holiday hours are unconfirmed. Pack a sandwich in case both close.</span>
<b>2 PM</b><span>Target departure for Midtown. A 4 PM show would require a ticket and a 3 PM arrival. If the bus runs late, take the free lights walk instead.</span></div>
<a href="https://www.rockettes.com/christmas/calendar/" target="_blank" rel="noopener">Check show tickets</a> · <a href="https://www.google.com/maps/dir/?api=1&origin=Port+Authority+Bus+Terminal+NYC&destination=125th+Street+and+Broadway+Manhattan+NY&travelmode=transit" target="_blank" rel="noopener">Transit directions</a></section>`;
const tags={'Cocoa':'#a94c29','Ice cream':'#7463ae','Bakery':'#d5911c'};
const disclaimer='Prices are per listed order before any extra tax or tip. Online prices can differ. ~ means a planning estimate. Ratings and review counts are local listing snapshots from Dec 22, 2026. Confirm holiday hours, ingredients and shared cooking surfaces.';
function buttons(p){
 const n=qty(p);
 return n?`<div class="foodLine"><div class="qty"><button data-qty="-1" aria-label="Remove one ${p.name} order">−</button><b>${n}</b><button data-qty="1" aria-label="Add one ${p.name} order" ${n>=9?'disabled':''}>+</button></div><b>${cash(n*p.price)}</b></div>`:`<button class="addDish" data-qty="1" aria-label="Save one ${p.name} order">+ Save order</button>`;
}
function dish(p,n){
 const maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name+', '+p.addr);
 let tip=p.tip;
 if(n===7&&p.id===13)tip='Try blueberry cheesecake after the Studio Museum before heading west to the cathedral.';
 if(n===9&&p.id===27)tip='Get a cream puff after MoMA instead of waiting for a table at Serendipity.';
 if(n===4&&p.id===73)tip='A warm bowl just south of Bryant Park. Choose it in place of the sit-down dinner in Koreatown.';
 if(n===1&&p.id===150)tip='A backup lunch farther down Amsterdam Ave. Call before walking over on Christmas.';
 if(n===6&&p.id===88)tip='Only if you pass Bryant Park before the matinee. Protect your theatre arrival time.';
 return `<article class="dish ${qty(p)?'chosen':''}" data-dish="${p.id}" style="--stripe:${tags[p.type]||'#20785c'}">
 <div class="foodLine"><span class="kicker">${p.type} · ${p.label}</span><span class="rating">★ ${p.rating.toFixed(1)} <span class="smallprint">(${p.count.toLocaleString('en-US')})</span></span></div>
 <div><h3>${p.name}</h3><div class="smallprint">${p.addr.split(',')[0]} · ${p.days.map(d=>dates[d-1]).join(' / ')}</div></div>
 <div class="order foodLine"><span>${p.order}</span><span class="cost">${p.estimate?'~':''}${cash(p.price)}</span></div>
 ${p.veg?'<span class="flag">Meatless meal option</span>':''}
 <p>${tip}</p><div class="fnav"><a href="${maps}" target="_blank" rel="noopener">Map ↗</a>${p.web?`<a href="${p.web}" target="_blank" rel="noopener">Details ↗</a>`:''}${p.phone?`<a href="tel:+${p.phone.length===10?'1':''}${p.phone}">Call</a>`:''}</div>
 <div class="orderButtons">${buttons(p)}</div></article>`;
}
const list=n=>{
 const a=places.filter(p=>!n||p.days.includes(n));
 const first=[null,120,5,51,0,14,27,150,55,0][n];
 return a.sort((x,y)=>Number(y.id===first)-Number(x.id===first));
};
function mini(n,arrive=false){
 const picks=list(n);
 if(!picks.length)return '';
 return (n===1&&arrive?intro:'')+`<details class="eats mini" data-eatday="${n}"><summary>${leads[n-1]} · ${picks.length} food picks</summary><p class="smallprint">Choose a swap along the original route. Saving an order only updates your food budget.</p><div class="fgrid">${picks.map(p=>dish(p,n)).join('')}</div><p class="smallprint">${disclaimer}</p></details>`;
}
function totals(){
 const count=places.reduce((a,p)=>a+qty(p),0);
 if(!count)return '<b>Save orders to split the estimate three ways.</b>';
 const total=places.reduce((a,p)=>a+qty(p)*p.price,0);
 return `<div class="foodLine"><b>${count} saved order${count===1?'':'s'} · ${cash(total)}</b><span>${cash(total/3)} each if split three ways</span></div><div class="smallprint">Total across all days. Use + for extra portions. Saved on this device, separate from paid expenses.</div>`;
}
const root=document.querySelector('#foodRoot');
function show(){
 if(!root)return;
 const filtered=list(day).filter(p=>(kind==='All'||kind===p.type)&&(cap===0||p.price<=cap)&&(!veggie||p.veg)&&(!selected||qty(p))&&(!top||p.rating>=4.5));
 root.innerHTML=`<div class="foodBanner"><div class="kicker">NYC · Dec 25 – Jan 2 · ${places.length} places</div><h2>What to eat on the way</h2><p>Pick a day or plan for three. <a href="#split">Personal budget →</a></p></div>
 <div class="controls"><div class="fbar">
 <label>Route<select id="fdDay"><option value="0">All nine days</option>${dates.map((d,i)=>`<option value="${i+1}" ${i+1===day?'selected':''}>${d} · ${areas[i]}</option>`).join('')}</select></label>
 <label>Order<select id="fdKind">${['All','Lunch','Dinner','Cocoa','Ice cream','Bakery'].map(k=>`<option ${kind===k?'selected':''}>${k}</option>`).join('')}</select></label>
 <label>Price per order<select id="fdCap">${[0,5,10,15].map(k=>`<option value="${k}" ${cap===k?'selected':''}>${k?'Up to $'+k:'Any price'}</option>`).join('')}</select></label></div>
 <div class="fbar"><button data-food="veg" aria-pressed="${veggie}">Meatless meals</button><button data-food="top" aria-pressed="${top}">★ 4.5+</button><button data-food="saved" aria-pressed="${selected}">Saved only</button><button data-food="clear">Clear filters</button></div>
 <div class="ticket" aria-live="polite" id="foodTotal">${totals()}</div>
 <div class="foodLine"><b>${filtered.length} picks${day?' · '+areas[day-1]:''}</b>${day?`<a href="day.html?d=${day}">Day route ↗</a>`:''}</div>
 <p class="smallprint" style="margin:7px 0 14px">~ estimated · check holiday hours · alternatives to scheduled stops</p><details class="smallprint" style="margin-bottom:12px"><summary>Prices and ratings</summary>${disclaimer}</details></div>
 <div class="fgrid">${filtered.map(p=>dish(p,day)).join('')||'<p class="fempty">No matches. Clear filters to see the whole guide.</p>'}</div>`;
}
document.addEventListener('change',e=>{
 const id=e.target.id;
 if(id==='fdDay')day=+e.target.value;
 else if(id==='fdKind')kind=e.target.value;
 else if(id==='fdCap')cap=+e.target.value;
 else return;
 show();document.getElementById(id).focus({preventScroll:true});
});
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-qty],[data-food],[data-foodday]');
 if(!btn)return;
 if(btn.hasAttribute('data-qty')){
  const card=btn.closest('[data-dish]'),p=places.find(x=>x.id===+card.dataset.dish);
  read();basket[p.id]=Math.max(0,Math.min(9,qty(p)+Number(btn.dataset.qty)));
  try{localStorage.setItem(key,JSON.stringify(basket))}catch{alert('Could not save this order. Check browser storage.');read();return}
  document.querySelectorAll('[data-dish="'+p.id+'"]').forEach(el=>{
    el.classList.toggle('chosen',!!qty(p));el.querySelector('.orderButtons').innerHTML=buttons(p);
  });
  if(root)root.querySelector('#foodTotal').innerHTML=totals();
  if(selected&&!qty(p))show();
  else (card.querySelector('[data-qty="'+btn.dataset.qty+'"]:not(:disabled)')||card.querySelector('button'))?.focus({preventScroll:true});
  return;
 }
 const action=btn.dataset.food;
 if(action==='veg')veggie=!veggie;
 else if(action==='top')top=!top;
 else if(action==='saved')selected=!selected;
 else {day=Number(btn.dataset.foodday)||0;cap=0;kind='All';selected=veggie=top=false}
 show();
 if(action)root.querySelector('[data-food="'+action+'"]').focus({preventScroll:true});
});
window.addEventListener('pageshow',()=>{read();show();document.querySelectorAll('details.eats [data-dish]').forEach(el=>{const p=places.find(x=>x.id===+el.dataset.dish);el.classList.toggle('chosen',!!qty(p));el.querySelector('.orderButtons').innerHTML=buttons(p)})});
show();
return {mini,arrival:intro};
})();
