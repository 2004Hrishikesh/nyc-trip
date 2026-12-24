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
      7
    ],
    "name": "Sugar Hill Creamery",
    "type": "Ice cream",
    "order": "Chairperson of the Board",
    "price": 6,
    "label": "Top pick",
    "tip": "Blueberry cheesecake in a scoop. Go after Sylvia’s before the Studio Museum. Confirm holiday hours.",
    "web": "https://www.sugarhillcreamery.com/menu",
    "addr": "184 Malcolm X Blvd, New York, NY 10026",
    "rating": 4.5,
    "count": 345,
    "phone": "2126349004",
    "estimate": false,
    "veg": false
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
    "tip": "Ask for noodles without lard or meat broth. If unsure, skip. Bring cash. Contains peanuts.",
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
    "tip": "Order the sweet corn and cheese version, plain. Explore 37th Avenue while it cooks.",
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
    "id": 201,
    "days": [
      1
    ],
    "name": "La Salle Dumpling Room",
    "type": "Lunch",
    "order": "Six steamed vegetable dumplings",
    "price": 10.95,
    "label": "Backup",
    "tip": "Right next to 314. Confirm vegetable filling and no meat broth. Check holiday hours before walking over.",
    "web": "https://www.allmenus.com/ny/new-york/498418-la-salle-dumpling-room/menu/",
    "addr": "3141 Broadway, New York, NY 10027",
    "rating": 4,
    "count": 358,
    "phone": "2129610300",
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
    "id": 202,
    "days": [
      5
    ],
    "name": "Casa Della Mozzarella",
    "type": "Dinner",
    "order": "Fresh mozzarella, tomato and basil on bread",
    "price": 15,
    "label": "Early stop",
    "tip": "Ask for a custom sandwich with no cold cuts. Check the price and closing time before leaving the garden.",
    "web": "",
    "addr": "604 E 187th St, Bronx, NY 10458",
    "rating": 4.8,
    "count": 357,
    "phone": "7183643867",
    "estimate": true,
    "veg": true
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
    "tip": "Split a poppyseed or apple strudel before deciding on your evening plans. Check New Year’s Eve closing time.",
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
    "tip": "Only if skipping the Whitney and heading south early. Call before walking to SoHo on Jan 1.",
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
    "id": 203,
    "days": [
      5
    ],
    "name": "Chicken Insider",
    "type": "Chicken burgers",
    "order": "Original Chicken Sandwich",
    "price": 8.99,
    "label": "Best fit",
    "tip": "Fried cutlet, greens and a potato bun. Ask for spicy ranch on the side, skip extras and eat it hot. Keep the walk east from the Met for lunch.",
    "web": "https://www.toasttab.com/local/order/chicken-insider-1752-2nd-ave/item-original-chicken-sandwich_78354e90-5f6f-4fdb-833b-04aefbd4e8c1",
    "addr": "1752 Second Ave, New York, NY",
    "rating": 4.7,
    "count": 255,
    "phone": "6468640034",
    "estimate": false,
    "veg": false
  },
  {
    "id": 204,
    "days": [
      2
    ],
    "name": "Pecking House",
    "type": "Chicken burgers",
    "order": "Classic Sandwich",
    "price": 16.99,
    "label": "Chinatown",
    "tip": "Choose the classic thigh sandwich with pickles instead of the chili oil version. Ask for sauce on the side. Swap for Nom Wah after the ferry. Online price.",
    "web": "https://www.peckinghouse.com/menu",
    "addr": "83 Henry St Shop 1, New York, NY",
    "rating": 4.3,
    "count": 94,
    "phone": "6463603351",
    "estimate": false,
    "veg": false
  },
  {
    "id": 205,
    "days": [
      1,
      4,
      6
    ],
    "name": "Chick Chick",
    "type": "Chicken burgers",
    "order": "Chickwich",
    "price": 16,
    "label": "Midtown",
    "tip": "Crisp chicken, pickles, lettuce and Monterey Jack near the library. Get the single and ask for sauce separately. Check Christmas service. Online price.",
    "web": "https://www.chickchicknyc.com/",
    "addr": "424 Fifth Ave, New York, NY",
    "rating": 4.5,
    "count": 26,
    "phone": "",
    "estimate": false,
    "veg": false
  },
  {
    "id": 206,
    "days": [
      7
    ],
    "name": "CHOCnyc",
    "type": "Cake",
    "order": "Classic chocolate cake slice",
    "price": 7.5,
    "label": "Inwood",
    "tip": "Mocha ganache between chocolate layers. Only if exploring Inwood before the Cloisters. Check holiday hours and allow 35 extra minutes.",
    "web": "https://www.chocnyc.com/copy-of-location-info-hours",
    "addr": "4996 Broadway, New York, NY",
    "rating": 4.7,
    "count": 258,
    "phone": "",
    "estimate": false,
    "veg": false
  },
  {
    "id": 207,
    "days": [
      6,
      9
    ],
    "name": "Mia’s Brooklyn Bakery",
    "type": "Cake",
    "order": "Chocolate fudge cake slice",
    "price": 9.75,
    "label": "Times Square",
    "tip": "Share a fudge slice after the matinee or swap the Junior’s wait for takeout.",
    "web": "https://miasbrooklyn.com/times-square-bakery/",
    "addr": "716 Seventh Ave, New York, NY",
    "rating": 4.2,
    "count": 446,
    "phone": "9172614437",
    "estimate": false,
    "veg": false
  },
  {
    "id": 208,
    "days": [
      2,
      8
    ],
    "name": "Eileen’s Special Cheesecake",
    "type": "Cake",
    "order": "Classic plain mini cheesecake",
    "price": 6.5,
    "label": "Little Italy",
    "tip": "Go in place of Ferrara after Chinatown. Aim for 7:15 PM. On Jan 1 only go if you reach SoHo early and confirm hours.",
    "web": "https://eileens-special-cheesecake.square.site/",
    "addr": "17 Cleveland Pl, New York, NY",
    "rating": 4.6,
    "count": 2158,
    "phone": "2129665585",
    "estimate": false,
    "veg": false
  },
  {
    "id": 209,
    "days": [
      8
    ],
    "name": "L.A. Burdick",
    "type": "Cocoa",
    "order": "Dark drinking chocolate",
    "price": 10,
    "label": "SoHo",
    "tip": "A thick cup on Prince Street if heading south early. Pick this or MarieBelle. Check holiday hours before leaving Chelsea.",
    "web": "https://www.burdickchocolate.com/pages/location/new-york-city-soho",
    "addr": "156 Prince St, New York, NY",
    "rating": 4.3,
    "count": 194,
    "phone": "2127960143",
    "estimate": true,
    "veg": false
  },
  {
    "id": 210,
    "days": [
      3
    ],
    "name": "Centro Pizza Bar",
    "type": "Dinner",
    "order": "Regular Neapolitan pie",
    "price": 21.95,
    "label": "Share for three",
    "tip": "Mozzarella and tomato sauce. Around $7.32 each before tax if split three ways. A short walk from the waterfront.",
    "web": "https://www.ordercentropizzabar.com/",
    "addr": "47-23 Vernon Blvd, Long Island City, NY",
    "rating": 4.4,
    "count": 801,
    "phone": "7183611965",
    "estimate": false,
    "veg": true
  }
];
const dates=['Dec 25','Dec 26','Dec 27','Dec 28','Dec 29','Dec 30','Dec 31','Jan 1','Jan 2'];
const areas=['West Harlem & Midtown','DUMBO & Chinatown','Queens & LIC','Museum to Koreatown','Upper East Side & Bronx','Theatre District','Uptown','Chelsea & SoHo','Midtown'];
const leads=['Lunch near home','After the bridge','Queens lunch','Tacos & truffles','Lunch and Belmont','After the matinee','Harlem treats','A Hudson River walk','Skip the long lines'];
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
.holidayRisk{margin:10px 0;padding:10px;background:#163f39;color:#fafffa;border-radius:9px;line-height:1.5}.holidayRisk b{color:#ffe192}.holidayRisk small{display:block;color:#d6ede7}.localStop{font:14px/1.4 system-ui,sans-serif;min-width:0;overflow-wrap:anywhere;margin:8px 0}
.localStop summary{cursor:pointer;list-style:none}
.localStop summary::-webkit-details-marker{display:none}
.localStop .waitLine{font-size:13px;background:#ffedcc;color:#6f3808;border-radius:8px;padding:6px 9px}
.waitNote{margin:6px 0 9px}
.localStop .buffer{display:block;color:inherit;font-weight:600;margin-top:5px}
.stops li>.sideStop{grid-column:2/-1;margin:0 0 6px}
.sideStop>summary{padding:4px 0}
.sideStop[open]{border-bottom:1px solid #92aba2;padding-bottom:6px}
.eatHint,.moreHint{display:block;font-size:13px;font-weight:700;margin:4px 0}
.eatHint{color:#126143}.moreHint{color:#406080;font-size:12px}
.localStop .eats.mini{padding:6px 9px;margin:6px 0}
.localStop .eats summary,.tour .eats summary,.tour .wcBox summary{color:#144332;font-size:14px;display:block;min-height:0}
.localStop .dish h3,.tour .dish h3,.localStop .dish p,.callout .localStop .wcBox p{color:#122e27}
.localStop .eats.mini .fgrid{grid-template-columns:minmax(0,1fr)}
.localStop .dish{min-width:0}
.localStop .wcBox{padding:5px 8px}
.gpin.withFood .gpin-dot{position:relative}
.gpin.withFood .gpin-dot:after{content:'🍴';font-size:12px;position:absolute;right:-11px;top:-10px;border-radius:50%;padding:3px;background:#126143;border:1px solid white}
.tour .tph.on{height:82px}
.tour .localStop small{font-size:12px}
.tour .nav{z-index:3}.tour .localStop>summary{color:#fdd372}.tour .localStop .localPlan a,.callout .localPlan a{color:#abebff}
@media(min-width:601px){.hero .callout{overflow-y:auto;max-height:calc(100% - 118px)}.hero .callout .ph{height:85px}}
@media(max-width:600px){.mapwrap:has(.tour.on){height:85svh}.mapwrap .tour.on{max-height:66%}.tour .tph.on{display:none}.tour .nav{padding:6px 8px}.tour .nav button{min-height:44px}}
`;
document.head.append(style);
const intro=`<section class="eats mini"><div class="kicker">Dec 25 · Peter Pan arrival</div>
<div class="boarding"><b>10:50 AM</b><span>Port Authority Bus Terminal. Collect your bag and follow subway signs toward Times Sq–42 St.</span>
<b>11:10 AM</b><span>Take the uptown 1 local toward Van Cortlandt Park to 125 St at Broadway. Allow extra time for the passage and luggage. <a href="https://www.mta.info/" target="_blank" rel="noopener">MTA status</a></span>
<b>12 PM</b><span>Home target. Drop the suitcase, change and relax. Call <a href="tel:+12129610300">La Salle</a> or <a href="tel:+16466827645">314</a> for lunch.</span>
<b>12:40 PM</b><span>Eat on Broadway near home or bring lunch back. Holiday hours are unconfirmed. Pack a sandwich in case both close.</span>
<b>2 PM</b><span>Target departure for Midtown. A 4 PM show would require a ticket and a 3 PM arrival. If the bus runs late, take the free lights walk instead.</span></div>
<a href="https://www.rockettes.com/christmas/calendar/" target="_blank" rel="noopener">Check show tickets</a> · <a href="https://www.google.com/maps/dir/?api=1&origin=Port+Authority+Bus+Terminal+NYC&destination=125th+Street+and+Broadway+Manhattan+NY&travelmode=transit" target="_blank" rel="noopener">Transit directions</a></section>`;
const tags={'Cake':'#c54b73','Chicken burgers':'#bf5320','Cocoa':'#a94c29','Ice cream':'#7463ae','Bakery':'#d5911c'};
const disclaimer='Prices are per listed order before any extra tax or tip. Online prices can differ. ~ means a planning estimate. Ratings and review counts are local listing snapshots from Dec 22, 2026. Confirm holiday hours, ingredients and shared cooking surfaces.';
function buttons(p){
 const n=qty(p);
 return n?`<div class="foodLine"><div class="qty"><button data-qty="-1" aria-label="Remove one ${p.name} order">−</button><b>${n}</b><button data-qty="1" aria-label="Add one ${p.name} order" ${n>=9?'disabled':''}>+</button></div><b>${cash(n*p.price)}</b></div>`:`<button class="addDish" data-qty="1" aria-label="Save one ${p.name} order">+ Save order</button>`;
}
function dish(p,n){
 const maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name+', '+p.addr);
 let tip=p.tip;
 if(n===9&&p.id===27)tip='Get a cream puff after MoMA instead of waiting for a table at Serendipity.';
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
 const first=[null,120,5,51,0,203,27,13,55,0][n];
 return a.sort((x,y)=>Number(y.id===first)-Number(x.id===first));
};
function mini(n,arrive=false){
 const picks=list(n);
 if(!picks.length)return '';
 return (n===1&&arrive?intro:'')+`<details class="eats mini" data-eatday="${n}"><summary>${leads[n-1]} · ${picks.length} food picks</summary><p class="smallprint">No beef or pork. Ask about broth, lard, tallow, shared fryers and gelatin in desserts. For lighter chicken, order sauce on the side and skip chili oil. Saving an order only updates your food budget.</p><div class="fgrid">${picks.map(p=>dish(p,n)).join('')}</div><p class="smallprint">${disclaimer}</p></details>`;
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
 root.innerHTML=`<div class="foodBanner"><div class="kicker">NYC · Dec 25 – Jan 2 · ${places.length} places</div><h2>What to eat on the way</h2><p>No beef or pork. Ask about broth, lard, tallow, shared fryers and gelatin in desserts. For lighter chicken, order sauce on the side and skip chili oil. <a href="#split">Personal budget →</a></p></div>
 <div class="controls"><div class="fbar">
 <label>Route<select id="fdDay"><option value="0">All nine days</option>${dates.map((d,i)=>`<option value="${i+1}" ${i+1===day?'selected':''}>${d} · ${areas[i]}</option>`).join('')}</select></label>
 <label>Order<select id="fdKind">${['All','Lunch','Dinner','Chicken burgers','Cake','Cocoa','Ice cream','Bakery'].map(k=>`<option ${kind===k?'selected':''}>${k}</option>`).join('')}</select></label>
 <label>Price per order<select id="fdCap">${[0,5,10,15,20,25].map(k=>`<option value="${k}" ${cap===k?'selected':''}>${k?'Up to $'+k:'Any price'}</option>`).join('')}</select></label></div>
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
// Match by place, never by position in an edited itinerary.
const picks = new Map([
 ['Dinner near Herald Square',[205]], ['Jacques Torres Chocolate',[5]],
 ['Nom Wah Tea Parlor',[204,2,3]],['Ferrara Bakery',[208,70]],
 ['Arepa Lady',[51]],['Centro Pizza Bar',[210]],['Levain Bakery',[83]],
 ['Los Tacos No. 1, Times Square',[0]],['Bryant Park Winter Village',[88,205]],
 ['Chicken Insider',[203]],['Arthur Avenue Retail Market',[202]],
 ['New York Public Library and the lions',[205,88]],["Joe's Pizza, Broadway",[131,207]],
 ['Broadway matinee',[27]],['The Met Cloisters',[206]],['Sugar Hill Creamery',[13]],
 ["Tom's Restaurant",[57]],['Chelsea Market',[55,31]],['SoHo cast-iron district',[68,209,208]],
 ['MoMA',[27]],['Times Square',[207,0,131]]
]);
const waits=new Map([
 ['Radio City Christmas Spectacular',['60 min','Arrival buffer','With tickets, arrive an hour before curtain. Without tickets, see the marquee and head to Fifth Avenue.']],
 ['Fifth Avenue holiday windows',['15–30 min','5 min per window','Keep moving along the opposite sidewalk if viewing lanes clog.']],
 ['Rockefeller Center tree',['30–60+ min','10 min','Take the first clear view from an open approach. Skip a second security loop.']],
 ['Empire State Building at night',['60–120+ min','20 min before buying','Skip the deck and photograph the tower from the street.']],
 ['Brooklyn Bridge walk',['15–30 min','No photo line','Extra walking time in crowds. Keep moving past the towers and look back for the skyline.']],
 ['Washington St and the Manhattan Bridge',['15–30 min','5 min','Use the sidewalk for the film shot, then continue to the waterfront.']],
 ['Jacques Torres Chocolate',['15–30 min','10 min','If the counter is backed up, go straight to lunch.']],
 ["Juliana's Pizza",['60–90+ min','20 min','Ask for the quoted wait. Get a plain slice nearby if the line is long. Leave DUMBO by 1:40 PM.']],
 ['9/11 Memorial',['10–30 min','15 min','This is the outdoor plaza. Skip the separately ticketed museum and continue to the Oculus.']],
 ['Charging Bull and Fearless Girl',['30–60+ min','Walk by','If the line is long, retry after the ferry. The quick option is a photo from the side.']],
 ['Staten Island Ferry at sunset',['30–60 min','3:40 PM at Whitehall','One missed Saturday sailing adds about 30 minutes. If you take the 4:30 boat, shorten the shore walk.']],
 ['Nom Wah Tea Parlor',['45–90+ min','15 min','Walk to Pecking House or get peanut noodles. Ask about cooking fat and stock.']],
 ['Arepa Lady',['30–60 min','40 min','Order to go to protect the waterfront.']],
 ['Chicken Insider',['15–40 min','25 min','Ask for the pickup estimate. Keep the Bronx transfer clear.']],
 ['Queens Museum · NYC Panorama',['15–30 min','15 min','If admission is backed up, see the Pavilion exterior and keep lunch in Jackson Heights.']],
 ['American Museum of Natural History',['45–90 min','30 min before buying','Try the 81st Street Rose Center entrance. Without a ticket, walk to Strawberry Fields if both lines are long.']],
 ['Levain Bakery',['15–30 min','10 min','Share one cookie or continue to Strawberry Fields.']],
 ['Bryant Park Winter Village',['30–60 min','10 min','For the popular stalls only. Walk the rink perimeter and try the library instead.']],
 ['The Met',['30–60+ min','30 min before buying','Ask staff about open entrances. Prioritize Dendur and armor. Leave by 12:20 if you booked the Bronx garden.']],
 ['Holiday Train Show, Botanical Garden',['30–60 min','Timed entry','If sold out, go straight to Arthur Avenue. With tickets, keep the entry time and skip the market if delayed.']],
 ['Summit One Vanderbilt',['60–120+ min','20 min before buying','Without a ticket, go to Grand Central. With a matinee, skip the library and leave for the theatre by 1 PM.']],
 ['Broadway matinee',['30 min','Arrival buffer','Follow your theatre’s entry instructions. Skip standby and walk Shubert Alley if unbooked.']],
 ['The Halal Guys (original cart)',['20–45 min','10 min','Continue to Radio City. Save your appetite for dinner.']],
 ["Sylvia's",['45–90 min','20 min','Try an earlier diner meal and a scoop in Harlem.']],
 ['New Year’s Eve Concert for Peace',['45 min','Arrival buffer','Confirm tickets before going. For a bar, check ID rules and capacity first. Leave a full venue after 45 minutes.']],
 ["L'Industrie Pizzeria",['45–90+ min','15 min','Walk the High Line to Chelsea Market for fish tacos or vegan noodles.']],
 ['Little Island',['10–30 min','5 min','Leave by 3:45 PM for Pier 57. Skip the island if delayed.']],
 ['Pier 57 Rooftop Park',['10–30 min','10 min','If closed or full, stay on the public river path for sunset.']],
 ['Whitney Museum',['30–60 min','Reserved slot','Free Friday can sell out. If you have no reservation and entry is full, enjoy blue hour along the river.']],
 ['Via Carota',['90–180+ min','15 min','Skip the walk-in list. Eat near Chelsea Market before heading south.']],
 ['Serendipity 3',['60–120+ min','15 min','Go directly to MoMA and get dessert after.']],
 ['MoMA',['30–60 min','25 min before buying','Enter by 3 PM if possible. Start on floor five and skip crowded rooms.']],
 ['Times Square',['15–30 min','One photo','Jan 2 pedestrian congestion only. Walk past the screens and exit west for dinner.']],
 ["Junior's (Times Square)",['30–60 min','15 min','Order cheesecake to go or try Mia’s fudge cake.']]
]);
const getPicks=s=>(picks.get(s.name)||[]).map(id=>places.find(p=>p.id===id)).filter(Boolean);
function flag(el,s){
 const a=getPicks(s);
 if(!a.length)return;
 el.classList.add('withFood');
 el.setAttribute('aria-label',el.getAttribute('aria-label')+' · Food options including '+a[0].name);
}
function pressure(p,clock){
 if(!p.st.length)return '';
 const stamp=t=>clock(t)+(t>=1440?' next day':'');
 let shift=0,first='',allowed=0;
 for(let i=0;i<p.st.length;i++){
  const s=p.st[i],prev=p.st[i-1];
  if(i)shift=Math.max(0,shift-Math.max(0,p.arr[i]-p.arr[i-1]-Number(prev.mins)-p.legs[p.home?i:i-1].t));
  if(!first&&TRIP.late(s,p.arr[i]+shift))first='First target at risk · '+safe(s.name)+' around '+stamp(p.arr[i]+shift)+' (goal '+stamp(TRIP.deadline(s))+').';
  if(s.queue){
   const held=Math.min(Number(s.mins),s.queue[0]);
   allowed+=held;
   shift+=Math.max(0,s.queue[1]-held);
  }
 }
 if(!allowed)return '';
 return '<div class="holidayRisk"><b>Heavy crowds · '+allowed+' min built in</b><br>Home around '+stamp(p.end)+' with the suggested exits. If you stay for every high-end wait, home around '+stamp(p.end+shift)+'. '+first+'<small>Stop times include queues and slow walks. Stress test only. A missed entry or closing time may mean skipping a stop.</small></div>';
}
const safe=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');

function slack(p,i){
 let room=0;
 for(let k=i+1;k<p.st.length;k++){
  const leg=p.legs[p.home?k:k-1];
  room+=Math.max(0,p.arr[k]-p.arr[k-1]-Number(p.st[k-1].mins)-leg.t);
  const target=TRIP.deadline(p.st[k]);
  if(target!=null){
   const name=p.st[k].name.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
   const left=Math.floor(room+target-p.arr[k]);
   return left<=60?'<small class="buffer">'+(left<=0?'No extra time':left+' min spare')+' before '+name+' if all other stops stay on schedule.</small>':'';
  }
 }
 return '';
}
function formatExit(t){
 const m=Math.round(t)%1440;
 return (Math.floor(m/60)%12||12)+':'+String(m%60).padStart(2,'0')+(m>=720?' PM':' AM');
}
function atStop(p,i,d,mode){
 const s=p.st[i],q=waits.get(s.name),food=getPicks(s);
 const foodText=food.map(x=>x.name+' '+(x.estimate?'~':'')+cash(x.price)).join(' · ');
 const side=mode==='side',timeline=mode==='timeline';
 const line=s.queue?
 '<div class="waitLine"><b>'+Math.min(s.queue[0],Number(s.mins))+' min included</b> · '+(q?q[0]:'up to '+s.queue[1]+' min')+' crowd estimate<br>'+safe(s.queue[2])+' · Leave by '+formatExit(p.arr[i]+Number(s.mins))+'</div>':
 q?'<div class="waitLine"><b>'+q[0]+'</b> '+(q[1]==='Arrival buffer'?'arrival buffer':'busy-day estimate')+' · '+(q[1]==='Arrival buffer'?'booked show':(/^\d+ min/.test(q[1])?'Cutoff '+q[1]:q[1]))+'</div>':'';
 const film=side&&TRIP.FILM[s.name]?'<span class="eatHint">🎬 '+safe(TRIP.FILM[s.name])+'</span>':'';
 const panel=(q?'<div class="waitNote">'+q[2]+slack(p,i)+'</div>':'')+
 (food.length?'<details class="eats mini stopEats"><summary>'+foodText+' ▾</summary><small>No beef or pork. Check broth, cooking fat and gelatin. Prices before tax and tip. ~ estimated.</small><div class="fgrid">'+food.map(x=>dish(x,d+1)).join('')+'</div></details>':'')+
 (timeline?'':Washrooms.at(s,p.arr[i],d));
 if(!side)return '<section class="localStop">'+line+panel+'</section>';
 return '<details class="localStop sideStop" data-row="'+d+'-'+i+'"><summary>'+line+film+(foodText?'<span class="eatHint">'+foodText+'</span>':'')+'<span class="moreHint">'+(q?'Backup · ':'')+(foodText?'Orders · ':'')+'Washrooms ▾</span></summary>'+panel+'</details>';
}
function overview(d){
 return '<div class="localStop"><small>Holiday planning estimates, not live lines or guaranteed maximums. Switch plans if a quoted wait exceeds the allowance. Allow for security with booked tickets.</small>'+Food.mini(d+1,d===0)+'</div>';
}

function extras(d){
 return TRIP.days[d]?.guide?'<details class="localStop"><summary>Day '+(d+1)+' · '+(d===6?'NYE bars and backup plans':'Nearby alternatives and links')+' ▾</summary>'+TRIP.days[d].guide+'</details>':'';
}
return {pressure,mini,arrival:intro,atStop,flag,overview,extras};
})();
