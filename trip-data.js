/* NYC holiday itinerary. Times are minutes after midnight in New York. */
window.TRIP = (() => {
  const H = (h,m=0)=>60*h+m;
  const START="2026-12-25";
  const days = [
  {
    "title": "Christmas arrival and Midtown lights",
    "blurb": "Peter Pan arrives at Port Authority at 10:50 AM. Go home to unpack, rest and have lunch before the 2 PM sightseeing route. All ticketed stops are optional.",
    "late": [],
    "stops": [
      {
        "name": "Radio City Christmas Spectacular",
        "lat": 40.76,
        "lng": -73.9799,
        "mins": 150,
        "kind": "Show",
        "wiki": "Radio_City_Christmas_Spectacular",
        "desc": "The Rockettes at Radio City. The arrival target includes an hour before curtain. No reservation is assumed.",
        "uniq": "Running since 1933.",
        "tip": "Optional 4 PM show. Buy only if you can get here by 3 PM. Otherwise see the marquee for free and spend the afternoon at Central Park and the Plaza.",
        "photo": "",
        "at": 900,
        "shot": 0,
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": true
      },
      {
        "name": "Fifth Avenue holiday windows",
        "lat": 40.7634,
        "lng": -73.9739,
        "mins": 55,
        "kind": "Holiday",
        "wiki": "Fifth_Avenue",
        "desc": "Bergdorf Goodman’s windows, the Tiffany landmark store and the big department-store displays, walking down Fifth Avenue toward Rockefeller Center.",
        "uniq": "Each store spends all year on one set of windows.",
        "tip": "Enjoy the windows after the show. If crowded, keep moving toward Fifth Avenue and 57th Street.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "flex": false,
        "outdoor": true,
        "view": false,
        "target": false,
        "queue": [
          30,
          30,
          "Keep walking if blocked"
        ]
      },
      {
        "name": "Rockefeller Center tree",
        "lat": 40.7587,
        "lng": -73.9787,
        "mins": 80,
        "kind": "Holiday",
        "wiki": "Rockefeller_Center_Christmas_Tree",
        "desc": "The giant Norway spruce above the skating rink, with the Channel Gardens angels leading up to it.",
        "uniq": "The tree every Christmas movie cuts to.",
        "tip": "Look from the edge of the plaza. If security sends you into a long loop, walk south and try again Dec 30.",
        "photo": "From the Channel Gardens on Fifth Avenue: angels in front, tree behind.",
        "at": 0,
        "shot": 1,
        "flex": true,
        "outdoor": true,
        "view": false,
        "target": false,
        "queue": [
          60,
          60,
          "Use the first open sightline"
        ]
      },
      {
        "name": "Dinner near Herald Square",
        "lat": 40.749,
        "lng": -73.987,
        "at": 0,
        "mins": 65,
        "kind": "Break",
        "desc": "Walk down Fifth to Herald Square. Keep dinner close to the Empire State Building.",
        "tip": "Try the Chickwich at Chick Chick, 424 Fifth Ave, on the way down. Call first on Christmas. Keep a packed sandwich as backup.",
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Empire State Building at night",
        "lat": 40.7484,
        "lng": -73.9857,
        "mins": 110,
        "kind": "Night",
        "wiki": "Empire_State_Building",
        "desc": "The Art Deco lobby and the open-air deck on the 86th floor, lit up for Christmas.",
        "uniq": "Open on Christmas night until late.",
        "tip": "Street view by default. Only book a deck if it is clear and within budget. Allow for security before timed entry.",
        "photo": "From the 86th floor, north up Fifth Avenue to the Chrysler Building.",
        "at": 0,
        "shot": 0,
        "flex": true,
        "outdoor": false,
        "view": true,
        "target": false,
        "queue": [
          45,
          120,
          "Street view if unbooked and longer"
        ]
      }
    ],
    "crowd": "Very busy",
    "weather": "Morning showers or wet flakes · 2–6°C",
    "advice": "After lunch leave at 2 PM. Walk from Radio City to the Plaza, then south along Fifth. No tickets assumed. If the tree approaches are jammed, save it for Dec 30.",
    "beg": 840,
    "guide": "<div class=\"localPlan\"><b>Midtown on foot</b><p><strong>30 min for windows · 60 min for the tree</strong><br>If the tree approach stalls, walk south to the library lions and Bryant Park. Skip paid decks in poor visibility. Without a show, use the afternoon for the Pond, Gapstow Bridge and Plaza.</p><a href=\"https://www.rockefellercenter.com/christmas-tree/\" target=\"_blank\" rel=\"noopener\">Tree hours</a><small>Allowances are included in the default schedule. No live queue data. Keep booked arrivals and allow time for security.</small></div>"
  },
  {
    "title": "Brooklyn Bridge to Staten Island at sunset",
    "blurb": "Walk into DUMBO, eat under the bridge and finish the waterfront. Cross to Lower Manhattan for the memorial, Wall Street and the free ferry. End in Chinatown.",
    "late": [
      [
        "Mulberry Street",
        "Walk under the lights after Ferrara. Rubirosa is an alternative to dim sum."
      ]
    ],
    "stops": [
      {
        "name": "Brooklyn Bridge walk",
        "lat": 40.7061,
        "lng": -73.9969,
        "mins": 72,
        "kind": "Walk",
        "wiki": "Brooklyn_Bridge",
        "desc": "The 1883 bridge’s raised wooden promenade between the stone towers, into Brooklyn.",
        "uniq": "You walk above the traffic, not beside it.",
        "tip": "Use the Manhattan pedestrian entrance by City Hall, not the vehicle ramp. The map pin marks the span. Walk toward DUMBO. Look back for the skyline.",
        "photo": "From the promenade with a stone arch in frame.",
        "at": 0,
        "shot": 1,
        "flex": false,
        "outdoor": true,
        "view": false,
        "target": false,
        "queue": [
          30,
          30,
          "Extra crossing time"
        ]
      },
      {
        "name": "Washington St and the Manhattan Bridge",
        "lat": 40.7033,
        "lng": -73.9894,
        "mins": 25,
        "kind": "Photo stop",
        "wiki": "Manhattan_Bridge",
        "desc": "The cobbled street where the Manhattan Bridge fills the gap between old brick warehouses.",
        "uniq": "The Empire State Building sits inside the bridge’s arch.",
        "tip": "Get the Sergio Leone poster view from the sidewalk. Take turns shooting the other two friends. No need to wait for an empty street.",
        "photo": "Once Upon a Time in America (1984) · Frame the Manhattan Bridge between the warehouses from the Washington Street sidewalk at Water Street.",
        "at": 0,
        "shot": 1,
        "flex": false,
        "outdoor": true,
        "view": false,
        "target": false,
        "queue": [
          20,
          30,
          "Photo from the sidewalk"
        ]
      },
      {
        "name": "Jane's Carousel",
        "lat": 40.7045,
        "lng": -73.9915,
        "mins": 4,
        "kind": "Hidden gem",
        "wiki": "Jane's_Carousel",
        "desc": "A restored 1922 carousel in a glass box on the East River, with the Brooklyn Bridge and Lower Manhattan right behind.",
        "uniq": "Ride a carousel with the Manhattan skyline wrapped around you.",
        "tip": "See the carousel from outside and walk along the river. Ride only if open.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Jacques Torres Chocolate",
        "lat": 40.7032,
        "lng": -73.9917,
        "mins": 15,
        "kind": "Hot chocolate",
        "wiki": "Jacques_Torres",
        "desc": "Thick hot chocolate made in the shop window.",
        "uniq": "The spicy “Wicked” hot chocolate is the one to order.",
        "tip": "Split a spicy Wicked cocoa if you have time before lunch.",
        "photo": "",
        "at": 600,
        "shot": 0,
        "veg": "Check for gelatin and animal fat in toppings, cake and pastry.",
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false,
        "queue": [
          10,
          30,
          "Skip if behind"
        ]
      },
      {
        "name": "Juliana's Pizza",
        "lat": 40.7026,
        "lng": -73.9935,
        "mins": 75,
        "kind": "Pizza",
        "wiki": "Juliana's_Pizza",
        "desc": "Coal-oven pizza from Patsy Grimaldi, right under the Brooklyn Bridge.",
        "uniq": "Coal ovens are banned for new restaurants, so the old ones are special.",
        "tip": "Ask about the wait. Leave DUMBO by 1:40 PM. If you cannot sit down by 1:05 PM, get a slice to go.",
        "photo": "",
        "at": 690,
        "shot": 0,
        "veg": "The classic margherita, or the white pie.",
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false,
        "queue": [
          40,
          90,
          "Takeout if the line runs over"
        ]
      },
      {
        "name": "9/11 Memorial",
        "lat": 40.7115,
        "lng": -74.0134,
        "mins": 30,
        "kind": "Memorial",
        "wiki": "National_September_11_Memorial_%26_Museum",
        "desc": "Two reflecting pools in the footprints of the Twin Towers, edged with the names of the victims.",
        "uniq": "The quietest place in Lower Manhattan.",
        "tip": "The pools are free. The museum needs a timed ticket.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false,
        "queue": [
          10,
          30,
          "Plaza only"
        ]
      },
      {
        "name": "The Oculus",
        "lat": 40.7114,
        "lng": -74.011,
        "mins": 10,
        "kind": "Architecture",
        "wiki": "World_Trade_Center_station_(PATH)",
        "desc": "Calatrava’s white ribbed hall, a station and mall underneath.",
        "uniq": "It looks like a bird about to take off.",
        "tip": "Free to walk through.",
        "photo": "From the east end of the hall, pointing straight up along the ribs.",
        "at": 0,
        "shot": 0,
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Wall Street and Federal Hall",
        "lat": 40.7073,
        "lng": -74.0102,
        "mins": 8,
        "kind": "Walk",
        "desc": "Look across Broad Street to the New York Stock Exchange and stop by Washington’s statue.",
        "tip": "Walk via Trinity Church. If tight on time head straight down Broadway to Whitehall.",
        "at": 0,
        "flex": true,
        "view": false,
        "outdoor": true,
        "target": false,
        "photo": "",
        "shot": 0,
        "wiki": "",
        "uniq": ""
      },
      {
        "name": "Charging Bull and Fearless Girl",
        "lat": 40.7056,
        "lng": -74.0134,
        "mins": 15,
        "kind": "Icon",
        "wiki": "Charging_Bull",
        "desc": "The 3.5-tonne bronze bull at Bowling Green, with Fearless Girl outside the Stock Exchange around the corner.",
        "uniq": "Arturo Di Modica dropped the bull here overnight in 1989 as a Christmas gift to the city, without permission. It never left.",
        "tip": "Take a good-luck photo at the Bull. If the line threatens the 4 PM ferry, tap Missed it for another chance on the way back.",
        "photo": "From low down at its side with Broadway behind it.",
        "at": 0,
        "shot": 0,
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false,
        "queue": [
          10,
          60,
          "Retry after the ferry if crowded"
        ]
      },
      {
        "name": "Staten Island Ferry at sunset",
        "lat": 40.7014,
        "lng": -74.0131,
        "mins": 150,
        "kind": "Free ride",
        "wiki": "Staten_Island_Ferry",
        "desc": "The free orange ferry to Staten Island and back, past the Statue of Liberty, just as the sun goes down and the skyline lights up.",
        "uniq": "A free boat with the best view of the Statue and the skyline.",
        "tip": "Take the free 4 PM boat. Stand right going out. Disembark at St. George around 4:25, walk the esplanade to Postcards for sunset and line up for 5 PM back. If delayed, take the next boat and shorten dinner.",
        "photo": "Right-hand rail going out: Statue of Liberty against the sunset.",
        "at": 940,
        "shot": 1,
        "flex": false,
        "outdoor": true,
        "view": false,
        "target": true,
        "queue": [
          30,
          60,
          "Allow one missed boat"
        ]
      },
      {
        "name": "Nom Wah Tea Parlor",
        "lat": 40.7143,
        "lng": -73.9981,
        "mins": 100,
        "kind": "Dinner",
        "wiki": "Nom_Wah_Tea_Parlor",
        "desc": "Dim sum on Doyers Street since 1920.",
        "uniq": "Chinatown on Christmas is a New York tradition, and this is its oldest dim sum room.",
        "tip": "Ask for vegetarian dim sum. For a quicker dinner, walk to Pecking House or Shu Jiao Fu Zhou.",
        "photo": "The bend in Doyers Street at dusk, under the lanterns.",
        "at": 1080,
        "shot": 1,
        "veg": "Verify vegetable fillings, cooking fat and broth. Skip uncertain dishes.",
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false,
        "queue": [
          60,
          90,
          "Switch to Pecking House if longer"
        ]
      },
      {
        "name": "Ferrara Bakery",
        "lat": 40.7189,
        "lng": -73.9972,
        "mins": 20,
        "kind": "Dessert",
        "wiki": "Ferrara_Bakery_and_Cafe",
        "desc": "Cannoli filled to order and espresso on Grand St, a block from the lights on Mulberry Street.",
        "uniq": "Open since 1892, one of the oldest pastry shops in the country.",
        "tip": "Walk down Mulberry St under the lights on the way.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "veg": "Check shell fat and gelatin before ordering.",
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      }
    ],
    "crowd": "Very busy",
    "weather": "Mostly cloudy · 3–8°C",
    "advice": "Leave at 9 AM. Keep the film photo. If behind, skip cocoa or the Oculus. Leave the Bull by 3:30 PM. Tap Missed it to try again after the ferry.",
    "beg": 540,
    "guide": "<div class=\"localPlan\"><b>Brooklyn → Financial District → St. George → Chinatown</b><p><strong>20 min for photos · 40 min for pizza</strong><br>Get the poster view from the sidewalk. Leave DUMBO by 1:40 PM. If downtown after 3:10, head directly to Whitehall. Miss 4 PM? Take the 4:30 and cut the shore walk. The ferry passes Liberty Island without landing there.</p><a href=\"https://www.nyc.gov/html/dot/html/ferrybus/siferryschedule.shtml\" target=\"_blank\" rel=\"noopener\">Free ferry timetable</a> · <a href=\"https://statenislandferry.com/explore-staten-island/postcards-a-9-11-memorial/\" target=\"_blank\" rel=\"noopener\">Postcards memorial</a><small>Allowances are included in the default schedule. No live queue data. Keep booked arrivals and allow time for security.</small></div>"
  },
  {
    "title": "Queens on the 7 · Flushing to the East River",
    "blurb": "Start at the far end and work west. Main Street, two World’s Fair landmarks, lunch in Jackson Heights, then the Long Island City waterfront and dinner.",
    "late": [],
    "stops": [
      {
        "name": "Flushing food crawl, Main St",
        "lat": 40.7594,
        "lng": -73.8302,
        "mins": 30,
        "kind": "Food",
        "wiki": "Flushing,_Queens",
        "desc": "Start along Main Street with bubble tea and a shared snack.",
        "uniq": "Busier than Manhattan’s Chinatown and full of food you won’t find in the rest of the city.",
        "tip": "Pick one counter with a short line. Save your appetite for Jackson Heights.",
        "photo": "Main St and Roosevelt Ave, under the signs, looking up from the subway exit.",
        "at": 0,
        "shot": 1,
        "veg": "Ask for a scallion pancake cooked in vegetable oil.",
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Unisphere",
        "lat": 40.7464,
        "lng": -73.8451,
        "mins": 25,
        "kind": "Icon",
        "wiki": "Unisphere",
        "desc": "The giant steel globe from the 1964 World’s Fair in Flushing Meadows Corona Park.",
        "uniq": "The Men in Black globe, twelve stories tall.",
        "tip": "One stop back on the 7 to Mets–Willets Point, then a short walk through the park.",
        "photo": "From the front path with the whole globe and the fountain pool in frame.",
        "at": 0,
        "shot": 1,
        "flex": false,
        "outdoor": true,
        "view": false,
        "target": false
      },
      {
        "name": "Queens Museum · NYC Panorama",
        "lat": 40.7458,
        "lng": -73.8469,
        "mins": 90,
        "kind": "Museum",
        "desc": "The whole city in miniature beside the Unisphere. Race to find the bridge, your block and the ferry route.",
        "tip": "Sunday from 11 AM. Pay what you wish, $6 suggested for students. Reserve ahead. If unavailable, walk the park to the New York State Pavilion exterior.",
        "at": 660,
        "flex": false,
        "view": false,
        "outdoor": false,
        "target": false,
        "photo": "",
        "shot": 0,
        "wiki": "",
        "uniq": "",
        "queue": [
          30,
          30,
          "Park walk if full"
        ]
      },
      {
        "name": "Arepa Lady",
        "lat": 40.7491,
        "lng": -73.8885,
        "mins": 85,
        "kind": "Lunch",
        "desc": "A Jackson Heights street-cart story on 37th Avenue. Try the sweet corn arepa with cheese at 77-17.",
        "tip": "Order the sweet corn and cheese arepa. Ask for takeout if seats are full. Leave by 3 PM.",
        "at": 0,
        "flex": false,
        "view": false,
        "outdoor": false,
        "target": false,
        "photo": "",
        "shot": 0,
        "wiki": "",
        "uniq": "",
        "veg": "Plain cheese arepa. Ask about shared griddles.",
        "queue": [
          40,
          60,
          "Order to go if longer"
        ]
      },
      {
        "name": "Pepsi-Cola sign",
        "lat": 40.7501,
        "lng": -73.9566,
        "mins": 8,
        "kind": "Photo stop",
        "desc": "Vintage red letters on the Long Island City waterfront.",
        "tip": "Walk south along the river to the gantries. For wind or delays, skip straight to the piers.",
        "at": 0,
        "flex": true,
        "view": false,
        "outdoor": true,
        "target": false,
        "photo": "",
        "shot": 0,
        "wiki": "",
        "uniq": ""
      },
      {
        "name": "Gantry Plaza State Park at sunset",
        "lat": 40.7464,
        "lng": -73.958,
        "mins": 60,
        "kind": "View",
        "wiki": "Gantry_Plaza_State_Park",
        "desc": "Old railroad gantries on the East River with the Pepsi-Cola sign and Midtown straight across the water.",
        "uniq": "The best view of the UN, the Chrysler and the Empire State Building in one line.",
        "tip": "Stay on the piers for the Midtown lights. At 5 PM turn inland for Vernon Boulevard.",
        "photo": "From the pier with the gantries in front and Midtown lighting up behind.",
        "at": 960,
        "shot": 1,
        "flex": false,
        "outdoor": true,
        "view": false,
        "target": true
      },
      {
        "name": "Centro Pizza Bar",
        "lat": 40.7448,
        "lng": -73.9536,
        "mins": 60,
        "kind": "Dinner",
        "desc": "47-23 Vernon Boulevard, a few blocks inland from Gantry Plaza.",
        "tip": "Split the regular Neapolitan pie three ways. Head to Vernon Blvd–Jackson Av for the 7 home.",
        "at": 0,
        "flex": false,
        "view": false,
        "outdoor": false,
        "target": false,
        "photo": "",
        "shot": 0,
        "wiki": "",
        "uniq": "",
        "veg": "Plain mozzarella and tomato pie."
      }
    ],
    "crowd": "Moderate",
    "weather": "Cloudy · 6–11°C",
    "advice": "Follow the 7 west from Flushing. Finish each neighborhood on foot. Leave Jackson Heights by 3 PM for sunset. Skip the sign first if behind.",
    "beg": 540,
    "guide": "<div class=\"localPlan\"><b>Queens · Follow the 7 west</b><p><strong>40 min for lunch lines</strong><br>If lunch is slow, order to go. Stay for the Panorama beside the Unisphere. Film fans can swap Flushing and the park for the Museum of the Moving Image at opening. Dub a scene together, then go straight to Long Island City. Allow $12 with student ID plus online fee.</p><a href=\"https://queensmuseum.org/visit/\" target=\"_blank\" rel=\"noopener\">Panorama tickets</a> · <a href=\"https://movingimage.org/event/behind-the-screen/\" target=\"_blank\" rel=\"noopener\">Film activities</a><small>Allowances are included in the default schedule. No live queue data. Keep booked arrivals and allow time for security.</small></div>"
  },
  {
    "title": "Dinosaurs and Bryant Park",
    "blurb": "Dinosaurs, Levain and Strawberry Fields before a single ride to the theatre district. Finish on foot at Bryant Park, Macy’s and Koreatown.",
    "late": [
      [
        "Times Square",
        "A short visit after dinner can free up your last day."
      ]
    ],
    "stops": [
      {
        "name": "American Museum of Natural History",
        "lat": 40.7813,
        "lng": -73.974,
        "mins": 230,
        "kind": "Museum",
        "wiki": "American_Museum_of_Natural_History",
        "desc": "The blue whale, the dinosaur halls and the Origami Holiday Tree.",
        "uniq": "The museum from Night at the Museum; Ross’s dream job.",
        "tip": "Extended holiday hours this week. Get there for opening and do the dinosaurs on the 4th floor first.",
        "photo": "",
        "at": 600,
        "shot": 0,
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false,
        "queue": [
          90,
          90,
          "Try another open entrance"
        ]
      },
      {
        "name": "Levain Bakery",
        "lat": 40.7799,
        "lng": -73.9805,
        "mins": 35,
        "kind": "Snack",
        "wiki": "Levain_Bakery",
        "desc": "Six-ounce cookies, crisp outside and gooey inside.",
        "uniq": "The cookie New Yorkers queue in the cold for.",
        "tip": "Get the chocolate chip walnut and share it.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "veg": "Check for gelatin and animal fat in toppings, cake and pastry.",
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false,
        "queue": [
          30,
          30,
          "Share one cookie"
        ]
      },
      {
        "name": "Strawberry Fields",
        "lat": 40.7757,
        "lng": -73.9753,
        "mins": 30,
        "kind": "Walk",
        "desc": "The Imagine mosaic opposite the Dakota. Finish the Upper West Side walk here.",
        "tip": "Take the 1, 2 or 3 from 72nd Street to Times Square after the park. If wet, go directly from Levain.",
        "at": 0,
        "flex": true,
        "view": false,
        "outdoor": true,
        "target": false,
        "photo": "",
        "shot": 0,
        "wiki": "",
        "uniq": ""
      },
      {
        "name": "Los Tacos No. 1, Times Square",
        "lat": 40.7574,
        "lng": -73.9878,
        "mins": 30,
        "kind": "Lunch",
        "wiki": "",
        "desc": "Standing-room tacos on handmade tortillas, the line New Yorkers wait in.",
        "uniq": "Started at Chelsea Market and became the city’s favourite taco.",
        "tip": "Order at the counter, eat standing up. Fast.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "veg": "Cactus tacos for everyone or chicken on corn tortillas. Check griddle and cooking fat.",
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Museum of Broadway",
        "lat": 40.7577,
        "lng": -73.9843,
        "mins": 55,
        "kind": "Museum",
        "wiki": "",
        "desc": "Costumes, set models and the story of Broadway from the 1860s to now, a block from the theatres.",
        "uniq": "Opened in 2022, the only museum about Broadway.",
        "tip": "Only a short visit fits on a packed day. For the full museum, skip a later stop. Otherwise walk Shubert Alley.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Bryant Park Winter Village",
        "lat": 40.7536,
        "lng": -73.9832,
        "mins": 75,
        "kind": "Holiday",
        "wiki": "Bryant_Park",
        "desc": "Rink, tree and glass-box holiday shops behind the library.",
        "uniq": "Free skating if you bring your own skates.",
        "tip": "The shops close in early January.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "flex": false,
        "outdoor": true,
        "view": false,
        "target": false,
        "queue": [
          45,
          60,
          "Choose one stall"
        ]
      },
      {
        "name": "Angelina hot chocolate",
        "lat": 40.7538,
        "lng": -73.9851,
        "mins": 25,
        "kind": "Hot chocolate",
        "wiki": "",
        "desc": "The Paris tearoom’s famously thick “L’Africain” hot chocolate, by Bryant Park.",
        "uniq": "Thick enough to stand a spoon in. The Paris original opened in 1903.",
        "tip": "Pick one cocoa. For a truffle cup stay at Bryant Park and try No Chewing Allowed instead.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "veg": "Check for gelatin and animal fat in toppings, cake and pastry.",
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Macy's Herald Square windows",
        "lat": 40.7508,
        "lng": -73.9887,
        "mins": 25,
        "kind": "Holiday",
        "wiki": "Macy's_Herald_Square",
        "desc": "Macy’s flagship holiday windows, the store from Miracle on 34th Street.",
        "uniq": "Santaland and the windows have been a tradition since the 1870s.",
        "tip": "Windows are lit late, so this is a good after-dinner walk.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Hangawi",
        "lat": 40.7466,
        "lng": -73.9853,
        "mins": 75,
        "kind": "Dinner",
        "wiki": "Koreatown,_Manhattan",
        "desc": "A hushed, all-vegetarian Korean restaurant up a flight of stairs off 32nd St: shoes off at the door, low tables, temple-style food.",
        "uniq": "Korean temple cuisine in a room that feels like a mountain teahouse, two blocks from Macy’s.",
        "tip": "Reserve if splurging. For a quicker meal, try Chick Chick by Bryant Park before walking down to Macy’s.",
        "photo": "",
        "at": 1140,
        "shot": 0,
        "veg": "Everything here is vegetarian, so all three of you eat the same.",
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      }
    ],
    "crowd": "Busy",
    "weather": "Possible rain · 3–10°C",
    "advice": "Walk from the dinosaur halls to Levain and Strawberry Fields. Then head to the theatre district. Skip the Broadway museum if you prefer the free library and Bryant Park.",
    "beg": 510,
    "guide": "<div class=\"localPlan\"><b>Upper West Side → Midtown</b><p><strong>90 min for AMNH entry · 30 min for cookies</strong><br>If the Levain line turns the corner, go to Strawberry Fields. Without a Broadway museum ticket, visit the library and watch the rink from Bryant Park. Skate only with a reserved slot and room for rentals.</p><a href=\"https://www.amnh.org/plan-your-visit\" target=\"_blank\" rel=\"noopener\">AMNH</a> · <a href=\"https://bryantpark.org/activities/ice-skating\" target=\"_blank\" rel=\"noopener\">Rink</a><small>Allowances are included in the default schedule. No live queue data. Keep booked arrivals and allow time for security.</small></div>"
  },
  {
    "title": "The Met to the Bronx’s Little Italy",
    "blurb": "The Met and lunch on the Upper East Side, then the Bronx for the garden, Arthur Avenue and Belmont.",
    "late": [],
    "stops": [
      {
        "name": "The Met",
        "lat": 40.7794,
        "lng": -73.9632,
        "mins": 140,
        "kind": "Museum",
        "wiki": "Metropolitan_Museum_of_Art",
        "desc": "The Christmas tree hung with 18th-century angels and a Neapolitan nativity, plus the Temple of Dendur.",
        "uniq": "One of the greatest museums in the world, and the angel tree only appears in December.",
        "tip": "Allow an hour for entry. If the garden is booked, leave by 12:20 PM and head straight to lunch.",
        "photo": "The Temple of Dendur by the slanted glass wall.",
        "at": 600,
        "shot": 0,
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false,
        "queue": [
          60,
          60,
          "Prioritize Dendur and armor"
        ]
      },
      {
        "name": "Chicken Insider",
        "lat": 40.7817,
        "lng": -73.9502,
        "mins": 50,
        "kind": "Lunch",
        "desc": "Walk east to 1752 Second Avenue for a crisp chicken cutlet on a potato bun.",
        "tip": "Ask for ranch on the side. Leave by 1:35 PM for a 3 PM garden entry. Check the live route before ordering.",
        "at": 0,
        "flex": false,
        "view": false,
        "outdoor": false,
        "target": false,
        "photo": "",
        "shot": 0,
        "wiki": "",
        "uniq": "",
        "veg": "For a meatless option, Delizia 92 at 1762 Second Ave lists a plain cheese slice just up the block.",
        "queue": [
          25,
          40,
          "Order ahead if possible"
        ]
      },
      {
        "name": "Holiday Train Show, Botanical Garden",
        "lat": 40.8636,
        "lng": -73.8796,
        "mins": 115,
        "kind": "Holiday",
        "wiki": "New_York_Botanical_Garden",
        "desc": "Model trains running past more than 190 New York landmarks made of bark, leaves and seeds.",
        "uniq": "Every building is made from plants.",
        "tip": "Target a 3 PM timed entry. Allow extra time for the Bronx transfer and confirm your ticket.",
        "photo": "",
        "at": 900,
        "shot": 0,
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": true,
        "queue": [
          60,
          60,
          "Follow timed entry"
        ]
      },
      {
        "name": "Arthur Avenue Retail Market",
        "lat": 40.8546,
        "lng": -73.8879,
        "mins": 20,
        "kind": "Food",
        "wiki": "Arthur_Avenue",
        "desc": "Belmont’s covered market. Look for fresh mozzarella and the cigar roller.",
        "uniq": "Many New Yorkers say this, not Mulberry Street, is the real Little Italy.",
        "tip": "Check closing hours. If stalls are shut, continue to 187th Street.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "veg": "An eggplant parm hero at Mike’s Deli, and fresh mozzarella.",
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "187th St and Belmont Ave",
        "lat": 40.8555,
        "lng": -73.8873,
        "mins": 15,
        "kind": "Film",
        "wiki": "A_Bronx_Tale",
        "desc": "The Belmont corner A Bronx Tale is set around, where Calogero grows up between his father and Sonny.",
        "uniq": "Chazz Palminteri grew up in this neighborhood. Most of the street scenes were actually filmed on 30th Avenue in Astoria, Queens.",
        "tip": "",
        "photo": "The corner with the old storefronts behind.",
        "at": 0,
        "shot": 0,
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Enzo’s of Arthur Avenue",
        "lat": 40.8544,
        "lng": -73.8882,
        "mins": 90,
        "kind": "Dinner",
        "wiki": "Arthur_Avenue",
        "desc": "Dinner at 2339 Arthur Avenue in Belmont.",
        "uniq": "Finish the neighbourhood walk with an Italian dinner.",
        "tip": "Listed open Tuesday. Confirm holiday seating at (718) 733-4455.",
        "photo": "",
        "at": 1050,
        "shot": 0,
        "veg": "Ask for meat-free pasta and confirm the sauce.",
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      }
    ],
    "crowd": "Busy",
    "weather": "Partly sunny · 2–9°C",
    "advice": "See the Temple of Dendur and the arms galleries first. Make one northbound transfer after lunch. Without garden tickets, go straight to Belmont and see the market before closing.",
    "beg": 510,
    "guide": "<div class=\"localPlan\"><b>Upper East Side → Belmont</b><p><strong>60 min for the Met · 25 min for lunch lines</strong><br>See Dendur and armor first. If garden tickets are sold out, explore the Arthur Avenue market, fresh mozzarella shops and the Bronx Tale street corner. Keep dinner here. No extra ride for dessert.</p><a href=\"https://www.metmuseum.org/plan-your-visit\" target=\"_blank\" rel=\"noopener\">Met admission</a> · <a href=\"https://www.nybg.org/event/holiday-train-show-2026/\" target=\"_blank\" rel=\"noopener\">Train show</a><small>Allowances are included in the default schedule. No live queue data. Keep booked arrivals and allow time for security.</small></div>"
  },
  {
    "title": "Skyline, Broadway and the tree",
    "blurb": "Start by Grand Central, walk west to Broadway and loop back via Radio City and Fifth Avenue. Paid stops are optional.",
    "late": [],
    "stops": [
      {
        "name": "Summit One Vanderbilt",
        "lat": 40.7531,
        "lng": -73.9787,
        "mins": 165,
        "kind": "View",
        "wiki": "One_Vanderbilt",
        "desc": "Mirrored rooms 1,000 feet up, where the floor, walls and ceiling all reflect the city.",
        "uniq": "You stand on mirrors above Midtown.",
        "tip": "Choose a morning ticket if available. Check visibility and bring sunglasses. The Morgan Library is the indoor backup.",
        "photo": "The mirrored Transcendence room at sunset.",
        "at": 540,
        "shot": 1,
        "flex": true,
        "outdoor": false,
        "view": true,
        "target": true,
        "queue": [
          75,
          120,
          "Protect any booked matinee"
        ]
      },
      {
        "name": "Grand Central whispering gallery",
        "lat": 40.7527,
        "lng": -73.9772,
        "mins": 20,
        "kind": "Hidden gem",
        "wiki": "Grand_Central_Terminal",
        "desc": "The Main Concourse, its starry ceiling, and the tiled arches where a whisper crosses the room.",
        "uniq": "Stand in opposite corners outside the Oyster Bar and whisper into the wall.",
        "tip": "Below the main concourse by the Oyster Bar, whisper into opposite corners. Rotate so all three can try it.",
        "photo": "From the west balcony over the concourse, clock in the middle.",
        "at": 0,
        "shot": 1,
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "New York Public Library and the lions",
        "lat": 40.7532,
        "lng": -73.9822,
        "mins": 15,
        "kind": "Landmark",
        "wiki": "New_York_Public_Library_Main_Branch",
        "desc": "Patience and Fortitude on the steps, and the Rose Main Reading Room upstairs under its painted sky.",
        "uniq": "Free, and one of the most beautiful rooms in the city.",
        "tip": "Free to walk in; be quiet in the reading room.",
        "photo": "The lions from the bottom of the steps, Fifth Avenue behind.",
        "at": 0,
        "shot": 0,
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Joe's Pizza, Broadway",
        "lat": 40.7546,
        "lng": -73.9871,
        "mins": 20,
        "kind": "Pizza",
        "wiki": "Joe's_Pizza",
        "desc": "The classic New York slice: thin, foldable, a little greasy.",
        "uniq": "The slice your friends will argue about.",
        "tip": "Fold it in half to eat it.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "veg": "A plain cheese slice.",
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Broadway matinee",
        "lat": 40.758,
        "lng": -73.987,
        "mins": 195,
        "kind": "Show",
        "wiki": "Broadway_theatre",
        "desc": "A 2 PM show in one of the 41 Broadway theatres around Times Square.",
        "uniq": "Nowhere else has this many big musicals within a few blocks.",
        "tip": "Target a 1:30 PM arrival for a 2 PM curtain. Confirm the theatre and actual running time.",
        "photo": "",
        "at": 810,
        "shot": 0,
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": true
      },
      {
        "name": "The Halal Guys (original cart)",
        "lat": 40.7615,
        "lng": -73.9794,
        "mins": 50,
        "kind": "Dinner",
        "wiki": "The_Halal_Guys",
        "desc": "The famous cart on 53rd and Sixth with the white sauce and the queue.",
        "uniq": "Started as a hot dog cart in 1990 and became a global chain.",
        "tip": "Takeaway only; easy, cheap and fast.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "veg": "Falafel or chicken only. Ask about cooking fat and shared surfaces.",
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false,
        "queue": [
          35,
          45,
          "Skip if longer"
        ]
      },
      {
        "name": "Radio City and the Time-Life Building",
        "lat": 40.7603,
        "lng": -73.9805,
        "mins": 15,
        "kind": "Film",
        "wiki": "Time-Life_Building",
        "desc": "Radio City’s neon marquee, and across Sixth Avenue the Time-Life Building from Mad Men.",
        "uniq": "Two landmarks of Mid-century New York on one corner.",
        "tip": "",
        "photo": "Radio City’s marquee from across Sixth Avenue.",
        "at": 0,
        "shot": 0,
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "St. Patrick’s Cathedral",
        "lat": 40.7585,
        "lng": -73.976,
        "mins": 25,
        "kind": "Landmark",
        "wiki": "St._Patrick's_Cathedral_(Manhattan)",
        "desc": "The neo-Gothic cathedral on Fifth Avenue, candle-lit and decorated for the holidays.",
        "uniq": "A marble cathedral squeezed between skyscrapers.",
        "tip": "Free. Visitors are welcome between services.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Saks Fifth Avenue light show",
        "lat": 40.758,
        "lng": -73.9772,
        "mins": 20,
        "kind": "Holiday",
        "wiki": "Saks_Fifth_Avenue",
        "desc": "The whole facade becomes a light show set to music, with the holiday windows below.",
        "uniq": "A ten-storey department store turned into a light show.",
        "tip": "Check the evening programme on site. The windows are a fallback.",
        "photo": "",
        "at": 1080,
        "shot": 0,
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Dinner and a warm break",
        "lat": 40.761,
        "lng": -73.982,
        "at": 1140,
        "mins": 70,
        "kind": "Break",
        "desc": "Take a break west of Sixth Avenue. Return only if you want a second look at the tree.",
        "tip": "Pick somewhere with seats and a vegetarian option. Check holiday hours.",
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Rockefeller Center tree",
        "lat": 40.7587,
        "lng": -73.9787,
        "mins": 80,
        "kind": "Holiday",
        "wiki": "Rockefeller_Center_Christmas_Tree",
        "desc": "The giant Norway spruce above the skating rink, with the Channel Gardens angels leading up to it.",
        "uniq": "The tree every Christmas movie cuts to.",
        "tip": "Last look only if you missed it on Christmas. If access lanes are packed, skip it.",
        "photo": "From the Channel Gardens on Fifth Avenue: angels in front, tree behind.",
        "at": 1290,
        "shot": 1,
        "flex": true,
        "outdoor": true,
        "view": false,
        "target": false,
        "queue": [
          60,
          60,
          "Only if you missed it on Christmas"
        ]
      }
    ],
    "crowd": "Very busy",
    "weather": "Sunny · 1–7°C",
    "advice": "One Midtown walk. Visit Grand Central even if you skip SUMMIT. Leave lunch by 1 PM for a booked show. Otherwise walk Shubert Alley and the theatre marquees.",
    "beg": 465,
    "guide": "<div class=\"localPlan\"><b>Grand Central → Broadway → Fifth</b><p><strong>75 min for SUMMIT · 35 min for the cart</strong><br>If the cart is packed, stick with pizza and walk on to Radio City. With no show, try the whispering gallery, explore the library and take turns filming one continuous walk through Shubert Alley. Avoid standby lines.</p><a href=\"https://www.rockefellercenter.com/christmas-tree/\" target=\"_blank\" rel=\"noopener\">Tree access</a><small>Allowances are included in the default schedule. No live queue data. Keep booked arrivals and allow time for security.</small></div>"
  },
  {
    "title": "Fort Tryon, Harlem and New Year’s Eve",
    "blurb": "Walk Fort Tryon Park, then explore Harlem along Lenox and 125th. Choose one evening plan after the diner.",
    "late": [],
    "stops": [
      {
        "name": "The Met Cloisters",
        "lat": 40.8649,
        "lng": -73.9319,
        "mins": 110,
        "kind": "Museum",
        "wiki": "The_Cloisters",
        "desc": "A medieval monastery rebuilt stone by stone on a hill over the Hudson, home of the Unicorn Tapestries.",
        "uniq": "Real 12th-century cloisters with a view of the George Washington Bridge. There is nothing else like it in the Americas.",
        "tip": "Opens at 10 AM on Thursday. Allow for the uphill park walk. Choose the free Fort Tryon paths if skipping admission.",
        "photo": "Linden Terrace in Fort Tryon Park, looking down the Hudson to the bridge.",
        "at": 600,
        "shot": 1,
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Sylvia's",
        "lat": 40.8086,
        "lng": -73.9446,
        "mins": 120,
        "kind": "Lunch",
        "wiki": "Sylvia's_Restaurant",
        "desc": "Harlem’s soul food landmark since 1962: fried chicken, waffles, candied yams, cornbread.",
        "uniq": "The “Queen of Soul Food” started this place on Lenox Avenue, a short walk from your house.",
        "tip": "Check sides for meat stock. If the line runs over an hour, drop the ice cream stop or eat at Tom’s instead.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "veg": "Mac and cheese, candied yams, cornbread, and waffles with eggs. Skip the collard greens: they are cooked with meat.",
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false,
        "queue": [
          70,
          90,
          "Diner if longer"
        ]
      },
      {
        "name": "Sugar Hill Creamery",
        "lat": 40.8041,
        "lng": -73.9479,
        "mins": 20,
        "kind": "Ice cream",
        "wiki": "",
        "desc": "Ask for Chairperson of the Board at 184 Lenox Avenue, near 119th Street.",
        "uniq": "A Harlem creamery with a blueberry cheesecake flavour called Chairperson of the Board.",
        "tip": "From Sylvia’s walk south on Lenox to 119th, then back toward the Studio Museum. Check holiday hours.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "veg": "Check for gelatin and animal fat in toppings, cake and pastry.",
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Studio Museum in Harlem",
        "lat": 40.8084,
        "lng": -73.9476,
        "mins": 60,
        "kind": "Museum",
        "wiki": "Studio_Museum_in_Harlem",
        "desc": "Art by Black artists in a brand-new seven-storey building on 125th Street.",
        "uniq": "Reopened in November 2025 after seven years, in a building made for it.",
        "tip": "Open Wednesday to Sunday from 11 AM. Check New Year’s Eve hours.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Apollo Theater",
        "lat": 40.81,
        "lng": -73.95,
        "mins": 15,
        "kind": "Photo stop",
        "wiki": "Apollo_Theater",
        "desc": "The marquee where Ella Fitzgerald, James Brown and Michael Jackson were discovered.",
        "uniq": "Amateur Night here has launched careers since 1934.",
        "tip": "",
        "photo": "From across 125th Street with the red marquee and the street in front.",
        "at": 0,
        "shot": 0,
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Tom's Restaurant",
        "lat": 40.8055,
        "lng": -73.9654,
        "mins": 55,
        "kind": "Dinner",
        "wiki": "Tom's_Restaurant",
        "desc": "The diner on Broadway and 112th whose sign opens every Seinfeld coffee-shop scene.",
        "uniq": "Monk’s Café on TV, a Columbia student diner in real life.",
        "tip": "Cheap, quick, and a block from the cathedral.",
        "photo": "The “Restaurant” sign on the corner.",
        "at": 990,
        "shot": 0,
        "veg": "Grilled cheese, eggs, pancakes and fries.",
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "New Year’s Eve Concert for Peace",
        "lat": 40.8038,
        "lng": -73.9618,
        "mins": 165,
        "kind": "Show",
        "wiki": "Cathedral_of_St._John_the_Divine",
        "desc": "An annual New Year’s Eve concert at St. John the Divine. Admission requires a ticket.",
        "uniq": "A cathedral tradition since 1984.",
        "tip": "Only with a confirmed ticket. For a no-cover night, skip the concert and choose one of the bars in the evening guide.",
        "photo": "",
        "at": 1095,
        "shot": 0,
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      }
    ],
    "crowd": "Moderate uptown",
    "weather": "Cloudy · 2–9°C",
    "advice": "Finish Harlem before heading west to Morningside Heights. The cathedral concert is ticketed. For music and a midnight countdown, pick one bar below instead.",
    "beg": 525,
    "guide": "<div class=\"localPlan\"><b>New Year’s Eve · Pick one evening</b><p><strong>45 min for an NYE door line</strong><br>Finish uptown first. Skip the concert for either bar. Only plan on bar entry if everyone is 21+ with ID. Call ahead for age rules, cover and capacity. Drinks and tips cost extra. Stay local if full. Avoid Times Square.</p><p><b>Gadfly · Chelsea</b><br>258 W 15th St. Take the 1 to 14 St after dinner. Aim for 7 PM. Walk-ins advertised with no cover and no package. <a href=\"tel:+12124666372\">Call Gadfly</a></p><p><b>Peck Slip Social · Seaport</b><br>36 Peck Slip. Leave uptown by 7 PM for the 9 PM band. No cover reported by <a href=\"https://heyfreenyc.com/events/new-years-eve-no-cover-free-bubbly-peck-slip-social-seaport\" target=\"_blank\" rel=\"noopener\">Hey Free NYC</a>. It is a small room. <a href=\"tel:+12122170449\">Confirm with the bar</a></p><p>All ages backup · Grab dessert near the diner, walk past the cathedral and count down at home. Check late subway changes before heading out.</p><a href=\"https://moments.community/event/c2a02e6b-4046-4954-ae60-7396b1c83406\" target=\"_blank\" rel=\"noopener\">Gadfly event</a> · <a href=\"https://www.peckslipsocial.com/events\" target=\"_blank\" rel=\"noopener\">Peck Slip calendar</a> · <a href=\"https://www.stjohndivine.org/calendar/58068/new-years-eve-concert-for-peace\" target=\"_blank\" rel=\"noopener\">Concert tickets</a><small>Allowances are included in the default schedule. No live queue data. Keep booked arrivals and allow time for security.</small></div>"
  },
  {
    "title": "Village to Chelsea · rooftop sunset and free Whitney",
    "blurb": "Sleep in, walk the Village, take the High Line to Chelsea and enjoy sunset above the Hudson before the Whitney. Return south for dinner.",
    "late": [
      [
        "Comedy Cellar",
        "A basement club where famous comics drop in unannounced. Late shows; book online."
      ],
      [
        "Mamoun's Falafel",
        "Falafel on MacDougal St since 1971, open very late."
      ]
    ],
    "stops": [
      {
        "name": "Washington Square Arch",
        "lat": 40.7312,
        "lng": -73.9973,
        "mins": 30,
        "kind": "Landmark",
        "wiki": "Washington_Square_Arch",
        "desc": "The marble arch and its holiday tree at the bottom of Fifth Avenue, with street performers in the park.",
        "uniq": "Stanford White’s arch, the front door of Greenwich Village.",
        "tip": "Sleep in: the day starts at 11.",
        "photo": "The arch with the tree in front, from the fountain.",
        "at": 660,
        "shot": 1,
        "flex": false,
        "outdoor": true,
        "view": false,
        "target": false
      },
      {
        "name": "Friends apartment building",
        "lat": 40.7324,
        "lng": -74.0053,
        "mins": 10,
        "kind": "Photo stop",
        "wiki": "Friends",
        "desc": "The corner of Bedford and Grove in the opening shots of Friends.",
        "uniq": "Everyone knows the building; few know how small and quiet the corner is.",
        "tip": "People live here, so keep it quiet.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "L'Industrie Pizzeria",
        "lat": 40.7332,
        "lng": -74.005,
        "mins": 105,
        "kind": "Pizza",
        "wiki": "",
        "desc": "The burrata slice from the Brooklyn pizzeria that became the city’s most talked-about slice.",
        "uniq": "Sourdough crust, a whole burrata torn over the top after it leaves the oven.",
        "tip": "Allow up to 75 minutes in line. Aim to leave by 1:45 PM. If late, go straight to Chelsea Market.",
        "photo": "",
        "at": 720,
        "shot": 0,
        "veg": "Plain burrata or margherita. Ask for a clean cutter.",
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false,
        "queue": [
          75,
          90,
          "Chelsea Market if longer"
        ]
      },
      {
        "name": "The High Line",
        "lat": 40.7428,
        "lng": -74.0068,
        "mins": 40,
        "kind": "Walk",
        "wiki": "High_Line",
        "desc": "An old elevated freight railway turned into a garden walk above the streets, starting right outside the Whitney.",
        "uniq": "Look for former railway tracks between the plantings.",
        "tip": "Walk north from Gansevoort St to 14th St, then come down to the river.",
        "photo": "Looking up Tenth Avenue from the viewing window over 17th St.",
        "at": 0,
        "shot": 0,
        "flex": false,
        "outdoor": true,
        "view": false,
        "target": false
      },
      {
        "name": "Chelsea Market",
        "lat": 40.7424,
        "lng": -74.0061,
        "mins": 25,
        "kind": "Food hall",
        "desc": "Explore the old factory on Ninth Avenue. Warm up before the river walk.",
        "tip": "Try Los Mariscos or Very Fresh Noodles if you skipped the pizza. Holiday hours vary.",
        "at": 0,
        "flex": false,
        "view": false,
        "outdoor": false,
        "target": false,
        "photo": "",
        "shot": 0,
        "wiki": "",
        "uniq": "",
        "veg": "Vegan dan dan noodles."
      },
      {
        "name": "Little Island",
        "lat": 40.742,
        "lng": -74.0103,
        "mins": 25,
        "kind": "Hidden gem",
        "wiki": "Little_Island_at_Pier_55",
        "desc": "A park on 132 concrete tulips, floating on the Hudson.",
        "uniq": "Opened in 2021 and unlike any park anywhere.",
        "tip": "Leave by 3:45 PM for the rooftop. If running late go straight to Pier 57.",
        "photo": "From the southwest lookout at sunset, tulip pots below.",
        "at": 0,
        "shot": 1,
        "flex": false,
        "outdoor": true,
        "view": false,
        "target": false,
        "queue": [
          10,
          30,
          "Skip if running late"
        ]
      },
      {
        "name": "Pier 57 Rooftop Park",
        "lat": 40.7431,
        "lng": -74.0101,
        "mins": 65,
        "kind": "Free terrace",
        "desc": "Free harbor and Lower Manhattan views across from Little Island. Sunset around 4:38 PM.",
        "tip": "Aim for 3:50 PM at the south entrance. Allow 30 minutes to reach the roof before the 4:38 sunset. If blocked, use the river path.",
        "at": 950,
        "flex": false,
        "view": true,
        "outdoor": true,
        "target": true,
        "photo": "",
        "shot": 0,
        "wiki": "",
        "uniq": "",
        "queue": [
          30,
          30,
          "River path if closed"
        ]
      },
      {
        "name": "Whitney Museum",
        "lat": 40.7397,
        "lng": -74.0089,
        "mins": 125,
        "kind": "Museum",
        "wiki": "Whitney_Museum",
        "desc": "American art from Hopper to today, with outdoor terraces on every floor looking over the Hudson and the High Line.",
        "uniq": "The terraces are the best free-feeling view downtown.",
        "tip": "Reserve Free Friday Nights for Jan 1, 5–10 PM. Aim for a 5:15 slot after sunset. If full, enjoy the rooftop longer and head to dinner.",
        "photo": "From the top terrace looking south down the Hudson.",
        "at": 1035,
        "shot": 0,
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false,
        "queue": [
          60,
          60,
          "Reserve free entry"
        ]
      },
      {
        "name": "Via Carota",
        "lat": 40.7331,
        "lng": -74.0036,
        "mins": 105,
        "kind": "Dinner",
        "wiki": "West_Village",
        "desc": "A candlelit West Village trattoria with ivy outside: cacio e pepe, green salad with 20 leaves, roasted vegetables.",
        "uniq": "The restaurant New Yorkers queue for on a quiet Grove St corner.",
        "tip": "Only with a short wait and enough budget. Otherwise grab dinner at Chelsea Market before leaving the neighborhood.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "veg": "Lots: cacio e pepe, the big green salad, roasted vegetables.",
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false,
        "queue": [
          45,
          180,
          "Only with a table or short list"
        ]
      },
      {
        "name": "Morgenstern's Finest Ice Cream",
        "lat": 40.7272,
        "lng": -73.9999,
        "mins": 30,
        "kind": "Ice cream",
        "wiki": "",
        "desc": "Dense, old-style American ice cream in dozens of flavours, on West Houston St.",
        "uniq": "Open until late every night, so New Yorkers come for a scoop after dinner.",
        "tip": "Get a flight of small scoops to try several flavours.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "veg": "Check for gelatin and animal fat in toppings, cake and pastry.",
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "SoHo cast-iron district",
        "lat": 40.724,
        "lng": -74.002,
        "mins": 30,
        "kind": "Walk",
        "wiki": "SoHo_Cast_Iron_Historic_District",
        "desc": "Cast-iron buildings and cobbles on Greene and Mercer Streets, with the shop windows lit at night.",
        "uniq": "The largest collection of cast-iron buildings in the world.",
        "tip": "",
        "photo": "",
        "at": 0,
        "shot": 0,
        "flex": false,
        "outdoor": false,
        "view": false,
        "target": false
      }
    ],
    "crowd": "Busy",
    "weather": "Sunny · 2–6°C",
    "advice": "Keep the 10 AM departure. Aim for Pier 57 by 3:50 PM. If delayed, drop Little Island. Reserve a free Whitney slot after 5 PM.",
    "beg": 600,
    "guide": "<div class=\"localPlan\"><b>Village → Chelsea → Village</b><p><strong>75 min for pizza · 30 min for rooftop entry</strong><br>If the slice line is long, continue up the High Line to Chelsea Market. Reach the rooftop entrance by 3:50 PM. If the roof closes, watch sunset from Little Island. If Whitney tickets run out, stay by the river for blue hour.</p><p><b>Optional · First sunrise of 2027</b><br>Only if everyone wakes up early and skies are clear. Aim for the <a href=\"https://www.google.com/maps/search/?api=1&amp;query=Brooklyn+Bridge+Pedestrian+Walkway+Manhattan+Entrance\" target=\"_blank\" rel=\"noopener\">City Hall bridge entrance</a> by 7 AM. Sunrise is around 7:20. Return on the Manhattan side for breakfast and walk north through SoHo to Washington Square by 11. Otherwise leave home at 10 as planned.</p><a href=\"https://pier57nyc.com/rooftop/\" target=\"_blank\" rel=\"noopener\">Pier 57 roof</a> · <a href=\"https://whitney.org/visit/free-friday-nights\" target=\"_blank\" rel=\"noopener\">Whitney free nights</a><small>Allowances are included in the default schedule. No live queue data. Keep booked arrivals and allow time for security.</small></div>"
  },
  {
    "title": "Central Park, MoMA and the theatre district",
    "blurb": "Start at the Frick façade and walk through Central Park. Choose frozen hot chocolate only with a short wait. Finish with MoMA, Times Square and a slice of cheesecake.",
    "late": [
      [
        "Times Square at night",
        "Saturday is busy; go for a last look at the lights."
      ],
      [
        "Empire State Building lights",
        "Look up from 34th St: the top changes colour for the holidays."
      ]
    ],
    "stops": [
      {
        "name": "The Frick Collection",
        "lat": 40.7713,
        "lng": -73.9672,
        "mins": 15,
        "kind": "Exterior",
        "wiki": "Frick_Collection",
        "desc": "Old Masters in Henry Clay Frick’s Fifth Avenue mansion: Vermeer, Rembrandt and Holbein, hung as he lived with them.",
        "uniq": "Reopened in 2025 after a long renovation, with rooms upstairs open for the first time.",
        "tip": "Look at the mansion from Fifth Avenue. If you want a timed museum visit, skip Serendipity to protect MoMA.",
        "photo": "",
        "at": 660,
        "shot": 0,
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false
      },
      {
        "name": "Bethesda Terrace and Bow Bridge",
        "lat": 40.7741,
        "lng": -73.9709,
        "mins": 50,
        "kind": "Walk",
        "desc": "Cross the tiled arcade, then walk to Bow Bridge for the lake and skyline.",
        "tip": "If icy, skip the bridge and stick to the main paths. For more park time, skip the Frick and start here.",
        "at": 0,
        "flex": false,
        "view": false,
        "outdoor": true,
        "target": false,
        "photo": "",
        "shot": 0,
        "wiki": "",
        "uniq": ""
      },
      {
        "name": "Gapstow Bridge and the Plaza",
        "lat": 40.7669,
        "lng": -73.9736,
        "mins": 10,
        "kind": "Walk",
        "desc": "Walk south past the Pond for the towers above the stone bridge.",
        "tip": "Head east for frozen chocolate or south down Fifth to MoMA.",
        "at": 0,
        "flex": false,
        "view": false,
        "outdoor": true,
        "target": false,
        "photo": "",
        "shot": 0,
        "wiki": "",
        "uniq": ""
      },
      {
        "name": "Serendipity 3",
        "lat": 40.7618,
        "lng": -73.9648,
        "mins": 80,
        "kind": "Hot chocolate",
        "wiki": "Serendipity_3",
        "desc": "Frozen hot chocolate in a pink, cluttered parlour from 1954.",
        "uniq": "The dessert from the film Serendipity, invented here.",
        "tip": "Allow an hour in line. Leave by 2:20 PM for MoMA. If the quote runs longer, save dessert for Junior’s.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "veg": "Check for gelatin and animal fat in toppings, cake and pastry.",
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false,
        "queue": [
          60,
          120,
          "Protect MoMA"
        ]
      },
      {
        "name": "MoMA",
        "lat": 40.7616,
        "lng": -73.9775,
        "mins": 145,
        "kind": "Museum",
        "wiki": "Museum_of_Modern_Art",
        "desc": "Starry Night, Monet’s Water Lilies, Warhol’s soup cans and Frida Kahlo, plus the sculpture garden.",
        "uniq": "The museum that defined modern art.",
        "tip": "Allow up to an hour for entry. Start on floor five. Aim to leave by 5:15 PM.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false,
        "queue": [
          60,
          60,
          "Enter by 3 PM"
        ]
      },
      {
        "name": "Times Square",
        "lat": 40.758,
        "lng": -73.9855,
        "mins": 40,
        "kind": "Icon",
        "wiki": "Times_Square",
        "desc": "The screens, the red TKTS steps and the crowds, at the crossroads of Broadway and Seventh Avenue.",
        "uniq": "There is nowhere else this bright.",
        "tip": "Keep phones and wallets in front pockets, and ignore costumed characters asking for photos: they expect a tip.",
        "photo": "From the top of the red steps looking south.",
        "at": 0,
        "shot": 0,
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false,
        "queue": [
          30,
          30,
          "Extra walking time"
        ]
      },
      {
        "name": "Junior's (Times Square)",
        "lat": 40.7582,
        "lng": -73.9866,
        "mins": 95,
        "kind": "Dinner",
        "wiki": "Junior's",
        "desc": "Brooklyn’s famous cheesecake diner, with a big menu and bigger slices.",
        "uniq": "Cheesecake since 1950.",
        "tip": "Share a slice: they are enormous.",
        "photo": "",
        "at": 0,
        "shot": 0,
        "veg": "Cheesecake, blintzes, grilled cheese and egg dishes.",
        "flex": true,
        "outdoor": false,
        "view": false,
        "target": false,
        "queue": [
          45,
          60,
          "Take out cheesecake if longer"
        ]
      }
    ],
    "crowd": "Busy",
    "weather": "Partly sunny · 3–6°C",
    "advice": "Walk south via the Pond and Plaza. Leave Serendipity by 2:20 PM to protect MoMA. Finish the galleries by 5:15 PM.",
    "beg": 570,
    "guide": "<div class=\"localPlan\"><b>Central Park → MoMA → Broadway</b><p><strong>60 min for dessert · 60 min for MoMA entry</strong><br>Skip the Serendipity wait and go straight to MoMA. For a crowded gallery, do the next room and loop back once. Take one Times Square photo and go. If Junior’s is full, order a slice to go.</p><a href=\"https://www.moma.org/visit/\" target=\"_blank\" rel=\"noopener\">MoMA hours</a><small>Allowances are included in the default schedule. No live queue data. Keep booked arrivals and allow time for security.</small></div>"
  }
];
  const FILM = {
    'Grand Central whispering gallery': 'Carlito’s Way (1993): Pacino’s final shootout runs up the Park Avenue escalators in this terminal. Cary Grant also flees through here in North by Northwest.',
    'Washington St and the Manhattan Bridge': 'Once Upon a Time in America (1984): the boys walking under the bridge, the famous poster shot, was filmed at this exact corner, Water and Washington St.',
    '187th St and Belmont Ave': 'A Bronx Tale (1993) is set on these blocks. Most street scenes were actually shot on 30th Ave in Astoria, Queens, because it looked like Belmont used to.',
    'Friends apartment building': 'Friends: the outside of Monica and Rachel’s building. The show itself was shot on a set in Los Angeles.',
    'Washington Square Arch': 'When Harry Met Sally (1989): Sally drops Harry off right under this arch at the very start.',
    'The Plaza': 'Home Alone 2 (1992): Kevin checks in here with his dad’s credit card.',
    'Rockefeller Center tree': 'Home Alone 2 ends at this tree, and Elf’s big finale is right here too.',
    'Wollman Rink': 'Serendipity (2001) and Love Story (1970) both skate on this rink.',
    'Serendipity 3': 'Serendipity (2001): John Cusack and Kate Beckinsale share the frozen hot chocolate here.',
    'American Museum of Natural History': 'Night at the Museum (2006): the T. rex skeleton in the lobby is the one that comes to life.',
    'The Met': 'Gossip Girl: Blair and her friends hold court on these front steps.',
    'Empire State Building at night': 'Sleepless in Seattle, An Affair to Remember and Elf all end up at the top.',
    'Radio City Christmas Spectacular': 'Mad Men: the Time-Life Building, home of Sterling Cooper Draper Pryce from season 4, is directly across Sixth Avenue at No. 1271.',
    'Radio City and the Time-Life Building': 'Mad Men: Sterling Cooper Draper Pryce moves into the Time-Life Building, 1271 Sixth Avenue, in season 4.',
    'Staten Island Ferry at sunset': 'Working Girl (1988) opens with Melanie Griffith riding this ferry to work.',
    'Unisphere': 'Men in Black (1997): the finale happens in this park, with the old World’s Fair towers as the hidden flying saucers.',
    "Tom's Restaurant": 'Seinfeld: the outside of Monk’s Café, where Jerry, George, Elaine and Kramer sit in nearly every episode.',
    'Times Square': 'Vanilla Sky (2001): Tom Cruise runs through a completely empty Times Square at dawn.',
    'New York Public Library and the lions': 'Ghostbusters (1984) opens in this library, and Carrie’s wedding in Sex and the City is set here.'
  };

  /* Small only-in-NYC spots. They show up as dots when a walking route passes within about 150 m. */
  const A = (name, lat, lng, why, wiki = '', kind = 'nyc', veg = '') => ({ name, lat, lng, why, wiki, kind, veg });
  const along = [
    A('Fearless Girl', 40.7069, -74.0112, 'The bronze girl facing down the New York Stock Exchange.', 'Fearless_Girl'),
    A('Federal Hall', 40.7073, -74.0102, 'George Washington took the oath here; his statue stares down Wall Street.', 'Federal_Hall'),
    A('Trinity Church', 40.7081, -74.0121, 'Alexander Hamilton’s grave, at the top of Wall Street.', 'Trinity_Church_(Manhattan)'),
    A('St. Paul’s Chapel', 40.7114, -74.0093, 'Manhattan’s oldest church; it survived 9/11 a block away.', "St._Paul's_Chapel"),
    A('Stone Street', 40.7042, -74.0105, 'A cobbled 1600s lane of old pubs in the Financial District.', 'Stone_Street_(Manhattan)'),
    A('Fraunces Tavern', 40.7034, -74.0113, 'Where Washington said goodbye to his officers in 1783.', 'Fraunces_Tavern'),
    A('Woolworth Building lobby', 40.7124, -74.0081, 'A gilded “cathedral of commerce” from 1913.', 'Woolworth_Building'),
    A('Ghostbusters firehouse', 40.7196, -74.0066, 'Hook & Ladder 8, the HQ in Ghostbusters. Still a working firehouse.', 'Hook_%26_Ladder_8'),
    A('Irish Hunger Memorial', 40.7145, -74.0160, 'A real Irish hillside and stone cottage on a Battery Park City rooftop.', 'Irish_Hunger_Memorial'),
    A('Grimaldi’s', 40.7026, -73.9934, 'Coal-oven pizza under the Brooklyn Bridge.', "Grimaldi's_Pizzeria"),
    A('Campbell bar', 40.7527, -73.9776, 'A 1920s tycoon’s office hidden inside Grand Central, now a cocktail bar.', 'The_Campbell'),
    A('Library lions, Patience and Fortitude', 40.7532, -73.9822, 'The marble lions guarding the main New York Public Library, where Ghostbusters opens.', 'Patience_and_Fortitude'),
    A('Chrysler Building lobby', 40.7516, -73.9755, 'Art deco lobby of red marble and a ceiling mural. Free on weekdays.', 'Chrysler_Building'),
    A('Tudor City overlook', 40.7490, -73.9712, 'A bridge over 42nd St with a straight view down to the UN.', 'Tudor_City'),
    A('St. Patrick’s Cathedral', 40.7585, -73.9760, 'Neo-Gothic cathedral right across from Rockefeller Center.', "St._Patrick's_Cathedral_(Manhattan)"),
    A('Paley Park', 40.7603, -73.9758, 'A pocket park with a 20-foot waterfall wall off Fifth Avenue.', 'Paley_Park'),
    A('Algonquin Hotel', 40.7557, -73.9838, 'Dorothy Parker’s Round Table, and a resident hotel cat.', 'Algonquin_Hotel'),
    A('Koreatown, 32nd St', 40.7478, -73.9870, 'A block of Korean barbecue and karaoke stacked several floors high.', 'Koreatown,_Manhattan'),
    A('Flatiron Building', 40.7411, -73.9897, 'The famous wedge, 6 feet wide at its tip.', 'Flatiron_Building'),
    A('The first Shake Shack', 40.7414, -73.9882, 'The original kiosk in Madison Square Park.', 'Shake_Shack'),
    A('Stonewall Inn', 40.7338, -74.0021, 'The 1969 uprising that started the gay rights movement. A national monument.', 'Stonewall_Inn'),
    A('Hess Triangle', 40.7339, -74.0019, 'A 25-inch mosaic triangle on the pavement: the smallest private property in the city.', 'Hess_triangle'),
    A('Carrie Bradshaw’s stoop', 40.7355, -74.0036, '66 Perry St, the Sex and the City brownstone. Admire from the pavement.', ''),
    A('Magnolia Bakery', 40.7359, -74.0050, 'The original cupcake shop on Bleecker St.', 'Magnolia_Bakery'),
    A('Jefferson Market Library', 40.7344, -73.9990, 'A Victorian Gothic courthouse turned public library.', 'Jefferson_Market_Library'),
    A('75½ Bedford St', 40.7311, -74.0050, 'The narrowest house in the city, 9½ feet wide. Edna St. Vincent Millay lived here.', '75½_Bedford_Street'),
    A('Chumley’s', 40.7323, -74.0054, 'An unmarked Prohibition speakeasy door. “86” may have started here.', "Chumley's"),
    A('Cafe Wha?', 40.7302, -74.0003, 'The basement where Bob Dylan and Jimi Hendrix got their start.', 'Cafe_Wha%3F'),
    A('Strand Bookstore', 40.7333, -73.9908, '18 miles of books. The $1 carts outside are part of the fun.', 'Strand_Bookstore'),
    A('Doyers Street', 40.7144, -73.9982, 'Chinatown’s crooked “Bloody Angle” lane.', 'Doyers_Street'),
    A('Mulberry Street', 40.7192, -73.9973, 'What is left of Little Italy, strung with lights.', 'Mulberry_Street'),
    A('Economy Candy', 40.7194, -73.9886, 'A candy store stacked floor to ceiling since 1937.', 'Economy_Candy'),
    A('Essex Market', 40.7186, -73.9878, 'The Lower East Side’s market hall since 1940.', 'Essex_Market'),
    A('New York Earth Room', 40.7262, -73.9985, 'An upstairs SoHo loft filled with 140 tonnes of dirt. It’s art.', 'The_New_York_Earth_Room'),
    A('The Broken Kilometer', 40.7247, -74.0016, '500 brass rods laid out on a gallery floor.', 'The_Broken_Kilometer'),
    A('Fanelli Cafe', 40.7250, -73.9989, 'A SoHo bar serving since 1847.', 'Fanelli_Cafe'),
    A('Red Rooster', 40.8083, -73.9447, 'Marcus Samuelsson’s Harlem restaurant on Lenox Avenue.', 'Red_Rooster_(restaurant)'),
    A('Schomburg Center', 40.8143, -73.9409, 'The world’s leading library of Black history and culture.', 'Schomburg_Center_for_Research_in_Black_Culture'),
    A('Strivers’ Row', 40.8183, -73.9451, 'Two perfect rows of 1890s Harlem townhouses.', "Strivers'_Row"),
    A('Hamilton Grange', 40.8211, -73.9475, 'Alexander Hamilton’s own house, moved twice.', 'Hamilton_Grange_National_Memorial'),
    A('Riverside Church', 40.8121, -73.9630, 'The tallest church in the US, with a 74-bell carillon.', 'Riverside_Church'),
    A('Grant’s Tomb', 40.8134, -73.9632, 'The largest mausoleum in North America.', "Grant's_Tomb"),
    A('Hungarian Pastry Shop', 40.8037, -73.9637, 'Columbia’s candlelit pastry café, unchanged for decades.', 'Hungarian_Pastry_Shop'),
    A('Cathedral of St. John the Divine', 40.8038, -73.9619, 'One of the largest cathedrals in the world, still unfinished after 130 years.', 'Cathedral_of_St._John_the_Divine'),
    A('Heather Garden, Fort Tryon Park', 40.8605, -73.9330, 'Garden path with Hudson views on the way to the Cloisters.', 'Fort_Tryon_Park'),
    A('Strawberry Fields', 40.7757, -73.9751, 'The “Imagine” mosaic for John Lennon.', 'Strawberry_Fields_(memorial)'),
    A('The Dakota', 40.7764, -73.9762, 'The gothic apartment house from Rosemary’s Baby, where Lennon lived.', 'The_Dakota'),
    A('Alice in Wonderland statue', 40.7754, -73.9665, 'A bronze Alice you are allowed to climb on.', 'Alice_in_Wonderland_(sculpture)'),
    A('Balto', 40.7697, -73.9711, 'The statue of the sled dog who carried medicine to Nome in 1925.', 'Balto'),
    A('Belvedere Castle', 40.7794, -73.9691, 'A tiny castle on a rock over Turtle Pond.', 'Belvedere_Castle'),
    A('Zabar’s', 40.7838, -73.9796, 'The Upper West Side’s food hall since 1934.', "Zabar's"),
    A('Café Sabarsky, Neue Galerie', 40.7813, -73.9603, 'Viennese café with Sachertorte and Klimt upstairs.', 'Neue_Galerie_New_York'),
    A('FAO Schwarz', 40.7590, -73.9786, 'The toy store with the giant floor piano from Big.', 'FAO_Schwarz'),
    A('Madonia Brothers Bakery', 40.8553, -73.8875, 'Arthur Avenue bread and cannoli since 1918.', '', 'sweet'),
    A('Casa Della Mozzarella', 40.8548, -73.8878, 'Fresh mozzarella made all morning on Arthur Avenue.', '', 'food'),
    A('Pepsi-Cola sign', 40.7475, -73.9577, 'The giant red 1930s sign on the Queens waterfront.', 'Pepsi-Cola_sign'),
    A('Postcards', 40.6468, -74.0765, 'Staten Island’s 9/11 memorial: two white wings facing the harbor where the towers stood.', 'Postcards_(memorial)'),
    // film and TV spots
    A('Time-Life Building (Mad Men)', 40.7607, -73.9812, 'Sterling Cooper Draper Pryce’s home from season 4: 1271 Sixth Avenue. Its lobby is a landmark.', 'Time-Life_Building', 'film'),
    A('McGee’s Pub (How I Met Your Mother)', 40.7649, -73.9829, 'The real Irish pub the writers drank in, which became MacLaren’s.', '', 'film', 'Pub food with veggie burgers and fries.'),
    A('Gray’s Papaya (How I Met Your Mother)', 40.7784, -73.9816, 'The hot dog stand Marshall and Ted swear by.', 'Gray%27s_Papaya', 'film', 'Exterior photo or papaya drink only.'),
    A('Madison Square Garden (How to Lose a Guy in 10 Days)', 40.7505, -73.9935, 'Ben takes Andie to a Knicks game at the Garden.', 'Madison_Square_Garden', 'film'),
    A('Ghostbusters firehouse', 40.7197, -74.0066, 'Hook & Ladder 8 in Tribeca, still a working firehouse with the Ghostbusters sign inside.', 'Hook_%26_Ladder_8', 'film'),
    A('Carrie Bradshaw’s stoop (Sex and the City)', 40.7353, -74.0038, '66 Perry St: Carrie’s front steps. It’s a private home, so look from the sidewalk.', '', 'film'),
    // food, sweets and shops: only shown when a walk passes right by them
    A("Russ & Daughters", 40.7225, -73.9884, 'The “appetizing” shop since 1914: bagels, lox, babka.', 'Russ_%26_Daughters', 'food', 'A bagel with scallion cream cheese, or egg salad.'),
    A("Lombardi's", 40.72159, -73.99561, 'America’s first licensed pizzeria, coal oven on Spring St since 1905.', "Lombardi's", 'food', 'Margherita pie.'),
    A('Lexington Candy Shop', 40.7770, -73.9542, 'A 1925 luncheonette with a soda fountain: egg creams and malts.', 'Lexington_Candy_Shop', 'sweet', 'Grilled cheese, pancakes, egg creams.'),
    A('Grand Central Oyster Bar', 40.7523, -73.9772, 'Under the tiled vaults since 1913; Don and Roger’s lunch spot in Mad Men.', 'Grand_Central_Oyster_Bar', 'film'),
    A('Lhasa Fast Food', 40.7476, -73.8917, 'Tibetan momos in a back room hidden behind a phone shop.', '', 'food', 'Ask for the vegetable momos.'),
    A('Nan Xiang Xiao Long Bao', 40.7595, -73.8324, 'Ask about vegetarian options on Prince St.', '', 'food', 'Ask for the vegetable dumplings.'),
    A("Schott NYC", 40.72318, -73.99383, "The New York leather jacket maker behind the original Perfecto motorcycle jacket.", "Schott_NYC", 'shop', ""),
    A("Lady M (Bryant Park)", 40.75278, -73.98362, "Mille crêpe cakes: twenty paper-thin crêpes stacked with cream.", "", 'sweet', ""),
    A("Lady M (Upper East Side)", 40.77556, -73.96221, "The original mille crêpe cake boutique.", "", 'sweet', ""),
    A("Carlo's Bakery", 40.75708, -73.99021, "The Cake Boss bakery: lobster tails and rainbow cakes.", "Carlo's_Bake_Shop", 'sweet', ""),
    A("Dominique Ansel Bakery", 40.72517, -74.00295, "Where the Cronut was invented. Go early.", "Dominique_Ansel", 'sweet', ""),
    A("Veniero's", 40.72947, -73.98448, "Italian pastry shop since 1894: cannoli and cheesecake.", "Veniero's", 'sweet', ""),
    A("Junior's (Times Square)", 40.75822, -73.98663, "The famous New York cheesecake.", "Junior's", 'sweet', ""),
    A("Breads Bakery", 40.73681, -73.99168, "Chocolate babka that New Yorkers swear by.", "", 'sweet', ""),
    A("Doughnut Plant", 40.71634, -73.98854, "Square jelly doughnuts and crème brûlée doughnuts since 1994.", "Doughnut_Plant", 'sweet', ""),
    A("Mamoun's Falafel", 40.73024, -74.00043, "Falafel on MacDougal St since 1971, open very late.", "Mamoun's", 'food', "All vegetarian falafel and hummus."),
    A("Joe's Pizza (Carmine St)", 40.73057, -74.00209, "The original Joe’s, since 1975.", "Joe's_Pizza", 'food', "Cheese slice."),
    A("Murray's Cheese", 40.731, -74.00303, "New York’s oldest cheese shop, since 1940. Free tastes.", "Murray's_Cheese", 'food', ""),
    A("Xi’an Famous Foods (Chinatown)", 40.71513, -73.99732, "Hand-ripped noodles that started in a Flushing basement.", "Xi'an_Famous_Foods", 'food', "Spicy cold-skin noodles are vegetarian."),
    A("Di Palo's Fine Foods", 40.7192, -73.99655, "An Italian deli run by the same family since 1925.", "", 'food', ""),
    A("Kossar's Bagels", 40.71641, -73.98879, "Bialys and bagels since 1936.", "Kossar's_Bagels_%26_Bialys", 'food', "Bagels and bialys with cream cheese."),
    A("Los Tacos No. 1 (Times Square)", 40.75742, -73.98781, "Tacos New Yorkers queue for.", "", 'food', "The nopal (cactus) taco."),
    A("Nintendo New York", 40.75798, -73.97941, "Nintendo’s flagship store at Rockefeller Center.", "Nintendo_New_York", 'shop', ""),
    A("Tiffany & Co. Landmark", 40.76275, -73.97384, "The Breakfast at Tiffany’s store, with its holiday windows.", "Tiffany_%26_Co._Flagship", 'shop', ""),
    A("Bergdorf Goodman windows", 40.76346, -73.97393, "The most elaborate holiday windows on Fifth Avenue.", "Bergdorf_Goodman", 'shop', ""),
    A("Books Kinokuniya", 40.75406, -73.98491, "A Japanese bookstore and stationery shop facing Bryant Park.", "", 'shop', ""),
    A("Midtown Comics", 40.75485, -73.9884, "A huge comic store above Times Square.", "Midtown_Comics", 'shop', ""),
    A("MoMA Design Store", 40.72292, -73.99798, "Clever design gifts from the Museum of Modern Art.", "", 'shop', ""),
    A("Kith", 40.72605, -73.99436, "The New York sneaker and streetwear shop with a cereal bar inside.", "Kith_(brand)", 'shop', ""),
    A("Pearl River Mart", 40.72047, -74.00079, "A Chinese department store that has been a downtown classic since 1971.", "Pearl_River_Mart", 'shop', ""),
    A("Books of Wonder", 40.73869, -73.99438, "The children’s bookstore that inspired You’ve Got Mail.", "Books_of_Wonder", 'shop', ""),
    A("Grand Central Market", 40.7523, -73.97596, "A small food market inside Grand Central.", "", 'food', ""),
    A("Bleecker Street Pizza", 40.73212, -74.00356, "The Nonna Maria slice, a Village late-night favorite.", "", 'food', "Cheese and Nonna Maria slices are vegetarian."),
    A("LEGO Store Fifth Avenue", 40.75866, -73.97764, "Rockefeller Center’s LEGO store with a brick-built city.", "", 'shop', ""),
    A("Black Tap", 40.72387, -74.00422, "The over-the-top CrazyShake milkshakes, piled with cake and candy.", "", 'sweet', "Share one milkshake.")
  ];
  // Never rewrite a saved itinerary without an explicit choice.
  function migratePrevious(st,uid=()=> 'r'+Math.random().toString(36).slice(2,10)) {
    if((st.planVer||0)<9 && Array.isArray(st.stops)){
      // Legacy seed name fingerprints distinguish hand-added places without a source.
      const seeds=new Set([3424564178,2635808554,4093183773,488235508,2326884882,2440741941,833342452,1252281948,1845936454,2026266544,3372254439,205707238,1560299808,755909158,2298287640,3297533900,2156548341,290469846,713073210,546407989,2631504495,4162908337,774544717,1518393501,3814091682,1166866249,2927541858,2939389040,4285061451,229959650,2398983127,2286042995,175449224,3505160586,1979043141,2228801316,2357536033,1185444594,312635757,2656066505,3188001517,3819255205,3577275573,3693602326,3322557215,3707838990,1078879028,2941995477,2219270674,792899291,2916584544,437379029,801899317,2420008006,3691694639,3209907523,1842279124,1751701714,1085484480,2582937311,1100135304,3000603401,2367636589,4029481858,4259821388,4113401507,3359693439,1371016026,1702844860,3348964469,2788505480,3444247423,2403030,4116471671,3910265909,642146555,1252297391,2729375659,4240405050,3556126188,2363023389,3575435525,3541268800,518579168,2279336618,972473419,2581632569,577264141,3888055742]);
      const custom=st.stops.filter(x=>x.src||!seeds.has(Array.from(x.name||'').reduce((v,c)=>(31*v+c.codePointAt(0))>>>0,0)));
      const stops=seedStops(uid);
      for(const old of st.stops){
        if(custom.includes(old)) continue;
        const match=stops.find(x=>x.name===old.name && x.day===old.day)||stops.find(x=>x.name===old.name);
        if(!match) continue;
        if(old.lock!=null)match.lock=old.lock;
        if(old.done)match.done=true;
      }
      for(const x of custom)stops.push({...x,day:Math.max(0,Math.min(days.length-1,x.day||0))});
      Object.assign(st,{planVer:9,routeRevision:16,start:START,days:days.length,beg:H(9),filter:'all',stops});
      return st;
    }
    if(st.planVer!==9 || st.routeRevision===16 || !Array.isArray(st.stops))return st;
    const prior=[[[2440741941, 40.76, -73.9799, 150], [2326884882, 40.7634, -73.9739, 35], [1252297391, 40.749, -73.987, 65], [1252281948, 40.7484, -73.9857, 75], [801899317, 40.7587, -73.9787, 30]], [[1845936454, 40.7061, -73.9969, 45], [2026266544, 40.7033, -73.9894, 15], [205707238, 40.7045, -73.9915, 40], [3372254439, 40.7032, -73.9917, 25], [1560299808, 40.7026, -73.9935, 60], [755909158, 40.7115, -74.0134, 50], [2298287640, 40.7114, -74.011, 20], [3297533900, 40.7056, -74.0134, 20], [2156548341, 40.7014, -74.0131, 105], [833342452, 40.7143, -73.9981, 75], [2631504495, 40.7189, -73.9972, 30]], [[4162908337, 40.7527, -73.9772, 30], [774544717, 40.7594, -73.8302, 75], [1518393501, 40.7464, -73.8451, 25], [3814091682, 40.7479, -73.8918, 75], [1166866249, 40.7464, -73.958, 75], [2927541858, 40.7424, -73.9827, 65], [2939389040, 40.7411, -73.9897, 15], [4285061451, 40.7422, -73.9896, 40]], [[229959650, 40.7813, -73.974, 180], [2398983127, 40.7799, -73.9805, 20], [2286042995, 40.7574, -73.9878, 30], [175449224, 40.7577, -73.9843, 100], [1979043141, 40.7536, -73.9832, 45], [2228801316, 40.7538, -73.9851, 25], [2357536033, 40.7466, -73.9853, 100], [1185444594, 40.7508, -73.9887, 25]], [[312635757, 40.7794, -73.9632, 150], [2656066505, 40.7971, -73.9348, 60], [3188001517, 40.8636, -73.8796, 80], [3819255205, 40.8546, -73.8879, 40], [3577275573, 40.8555, -73.8873, 15], [2729375659, 40.8544, -73.8882, 90], [3322557215, 40.8041, -73.9479, 30]], [[3505160586, 40.7531, -73.9787, 100], [1078879028, 40.7532, -73.9822, 30], [2941995477, 40.7546, -73.9871, 20], [2219270674, 40.758, -73.987, 195], [792899291, 40.7615, -73.9794, 30], [2916584544, 40.7603, -73.9805, 15], [437379029, 40.7585, -73.976, 25], [2420008006, 40.758, -73.9772, 20], [4240405050, 40.761, -73.982, 115], [801899317, 40.7587, -73.9787, 35]], [[3691694639, 40.8649, -73.9319, 110], [1842279124, 40.8086, -73.9446, 70], [1751701714, 40.8084, -73.9476, 90], [1085484480, 40.81, -73.95, 15], [2582937311, 40.8055, -73.9654, 55], [1100135304, 40.8038, -73.9618, 165]], [[3000603401, 40.7312, -73.9973, 30], [2367636589, 40.7324, -74.0053, 10], [4029481858, 40.7332, -74.005, 45], [4259821388, 40.7397, -74.0089, 120], [4113401507, 40.7428, -74.0068, 40], [3359693439, 40.742, -74.0103, 35], [1371016026, 40.7331, -74.0036, 90], [1702844860, 40.7272, -73.9999, 30], [3348964469, 40.724, -74.002, 30]], [[2788505480, 40.7713, -73.9672, 90], [3444247423, 40.7618, -73.9648, 60], [2403030, 40.7616, -73.9775, 150], [4116471671, 40.758, -73.9855, 30], [3910265909, 40.7582, -73.9866, 75]]], origins=[[[0, 0], [0, 1], [0, 4], [0, 2], [0, 3]], [[1, 0], [1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], null, [1, 7], [1, 8], [1, 9], [1, 10]], [[2, 1], [2, 2], null, [2, 3], null, [2, 4], [2, 5]], [[3, 0], [3, 1], null, [3, 2], [3, 3], [3, 4], [3, 5], [3, 7], [3, 6]], [[4, 0], [4, 1], [4, 2], [4, 3], [4, 4], [4, 5]], [[5, 0], [2, 0], [5, 1], [5, 2], [5, 3], [5, 4], [5, 5], [5, 6], [5, 7], [5, 8], [5, 9]], [[6, 0], [6, 1], [4, 6], [6, 2], [6, 3], [6, 4], [6, 5]], [[7, 0], [7, 1], [7, 2], [7, 4], null, [7, 5], null, [7, 3], [7, 6], [7, 7], [7, 8]], [[8, 0], null, null, [8, 1], [8, 2], [8, 3], [8, 4]]];
    const groups=prior.map((_,i)=>st.stops.filter(s=>s.day===i));
    const matches=(s,p)=>p && !s.src && s.lat===p[1] && s.lng===p[2] &&
      Array.from(s.name||'').reduce((v,c)=>(31*v+c.codePointAt(0))>>>0,0)===p[0];
    const standard=st.stops.length===prior.flat().length && groups.every((g,i)=>
      g.length===prior[i].length && g.every((s,j)=>matches(s,prior[i][j]) && s.lock==null && s.mins===prior[i][j][3]));
    const fresh=days.flatMap((d,i)=>d.stops.map((x,j)=>{
      const pos=origins[i][j], old=pos && groups[pos[0]][pos[1]];
      return {...(old||{id:uid(),src:''}),...x,day:i};
    }));
    if(standard)st.stops=fresh;
    else {
      // Preserve custom ordering, locks, durations, additions and deletions.
      for(const s of st.stops) {
        const i=prior.findIndex(g=>g.some(p=>matches(s,p)));
        if(i<0)continue;
        const j=prior[i].findIndex(p=>matches(s,p));
        days.forEach((d,k)=>d.stops.forEach((x,l)=>{
          const pos=origins[k][l];
          if(pos && pos[0]===i && pos[1]===j && (x.name===s.name || s.lock==null)){
            Object.assign(s,x,{mins:s.mins,at:s.at,target:s.target});
          }
        }));
      }
    }
    st.routeRevision=16;
    return st;
  }
  function migrate19(st,uid){
    migratePrevious(st,uid);
    if(st.crowds===18 && !st.bull19){
      const bull=days[1].stops.find(x=>x.wiki==='Charging_Bull');
      for(const x of st.stops||[])if(x.wiki===bull.wiki&&!x.src){
        if(x.mins===5)x.mins=bull.mins;
        if(x.tip?.startsWith('Optional walk-by.'))x.tip=bull.tip;
        x.flex=false;x.queue=bull.queue;
      }
      st.bull19=true;
    }
    if(st.crowds===18 || st.planVer!==9 || !Array.isArray(st.stops))return st;
    const edits=[[0, 1, {"mins": 35}], [0, 2, {"mins": 20}], [0, 4, {"mins": 75}], [1, 0, {"mins": 42}], [1, 1, {"mins": 8, "tip": "Stand on the sidewalk, not in the street; cars do come through.", "photo": "Washington St at Water St, Empire State Building framed under the arch."}], [1, 2, {"mins": 10}], [1, 3, {"tip": "Split a Wicked cocoa with ancho and chipotle. If the line is over ten minutes, keep walking to lunch."}], [1, 4, {"mins": 70, "tip": "Share a margherita. If quoted over 20 minutes, get a plain slice nearby and eat along the waterfront. Leave DUMBO by 1 PM."}], [1, 5, {"mins": 40}], [1, 6, {"mins": 15}], [1, 7, {"mins": 15}], [1, 8, {"mins": 8}], [1, 9, {"mins": 120}], [1, 10, {"mins": 60, "tip": "Ask for vegetarian dim sum. Over 15 minutes? Walk to Shu Jiao Fu Zhou for peanut noodles or Pecking House for the classic chicken sandwich."}], [2, 0, {"mins": 45}], [2, 2, {"mins": 60}], [2, 3, {"mins": 55, "tip": "Allow 15 minutes for the line. Order to go if seats are full. Explore 37th Avenue before returning to the 7."}], [2, 4, {"mins": 20}], [3, 0, {"mins": 180}], [3, 1, {"mins": 20}], [3, 4, {"mins": 100, "tip": "Only with a suitable timed ticket around 3:30. For a free afternoon, walk to Bryant Park and the library."}], [3, 5, {"mins": 45}], [3, 8, {"mins": 100}], [4, 0, {"mins": 135, "tip": "Opens 10 AM. Closed Wednesdays, Christmas Day and New Year’s Day, so today is the day. Don’t try to see it all."}], [4, 1, {"mins": 40, "tip": "Ask for spicy ranch on the side. Leave by 1:20 PM for a booked 3 PM Bronx entry. Check transit before lunch."}], [4, 2, {"mins": 80}], [4, 3, {"mins": 40, "tip": "If the market has closed, walk 187th Street and check the shops instead."}], [5, 0, {"mins": 100}], [5, 2, {"mins": 30}], [5, 5, {"mins": 30}], [5, 9, {"mins": 115}], [5, 10, {"mins": 35}], [6, 1, {"mins": 70, "tip": "Ask which sides use vegetable oil and vegetarian stock. If the wait exceeds 20 minutes, eat at Tom’s earlier."}], [6, 3, {"mins": 90}], [7, 2, {"mins": 45, "tip": "Give the line 15 minutes. If longer, head to Chelsea Market for fish tacos or vegan dan dan noodles."}], [7, 3, {"mins": 55}], [7, 4, {"mins": 65}], [7, 5, {"mins": 30, "tip": "Walk the overlooks before the sun sets, then cross to Pier 57.", "at": 930}], [7, 6, {"mins": 50, "tip": "Use the south entrance, then stairs or elevator. Stay through sunset. If the roof closes, use the waterfront path.", "at": 970}], [7, 7, {"mins": 85}], [7, 8, {"mins": 65}], [8, 2, {"mins": 15}], [8, 3, {"mins": 35, "tip": "Go only with a reservation or a wait under 15 minutes. Otherwise walk west to MoMA and save dessert for Junior’s."}], [8, 4, {"mins": 120, "tip": "Start on floor five. Saturday closing is normally 5:30 PM. Aim to enter by 3 PM. Skip dessert first if late."}], [8, 5, {"mins": 15}], [8, 6, {"mins": 75}]];
    for(const stop of st.stops){
      if(stop.src)continue;
      const rows=edits.filter(([d,j])=>days[d].stops[j].name===stop.name);
      const row=rows.find(([d])=>d===stop.day)||rows[0];
      if(!row)continue;
      const [d,j,prior]=row, current=days[d].stops[j];
      for(const k of Object.keys(prior))if(stop[k]===prior[k])stop[k]=current[k];
      if(current.queue)stop.queue=current.queue;
    }
    st.crowds=18;
    return st;
  }
  const begin=(state,d)=>state.starts?.[d] ?? (state.planVer===9?activeDays[d]?.beg:state.planVer===8?(d===0?525:days[d]?.beg):null) ?? state.beg;
  const deadline=s=>s.lock ?? (s.target?s.at:null);
  const late=(s,t)=>deadline(s)!=null && Math.round(t)>deadline(s);
  /* Same rules as the main page's day check. */
  const hav = (a, b) => { const R = 6371, r = x => x * Math.PI / 180, dLa = r(b.lat - a.lat), dLo = r(b.lng - a.lng); const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)) };
  function computeDay(state, d) {
    const st = state.stops.filter(s => s.day === d), home = state.useHome && state.home && st.length ? state.home : null;
    const pts = home ? [home, ...st, home] : st, legs = [];
    for (let i = 1; i < pts.length; i++) { const km = hav(pts[i - 1], pts[i]) * 1.3; legs.push(window.NYC3D ? NYC3D.leg(pts[i - 1], pts[i]) : km <= 1.8 ? { km, mode: 'walk', t: km / 4.8 * 60, w: km } : { km, mode: 'subway', t: 16 + km / 25 * 60, w: .8 }) }
    if(state.planVer>=8) for(const leg of legs) leg.t=Math.ceil(leg.t*1.15);
    const arr = []; let t = begin(state,d), li = 0;
    st.forEach((s, i) => { if (home || i) { legs[li].dep = t; t += legs[li++].t } t=Math.max(t,s.lock ?? s.at ?? 0); arr.push(t); t += (+s.mins || 0) });
    if (home && st.length) { legs[li].dep = t; t += legs[li].t }
    return { st, legs, arr, home, end: st.length ? t : begin(state,d), walk: legs.reduce((a, l) => a + l.w, 0) };
  }
  function seedStops(uid) { const out = []; activeDays.forEach((d, i) => d.stops.forEach(s => out.push({ id: uid(), day: i, src: '', ...s }))); return out }
  const christmas={...days[0],beg:H(19),title:'Christmas · Warm up and head home',
    weather:'Cold evening · 1–4°C',crowd:'Very busy outside',
    blurb:'Already cold? Go straight home. Only stop at Grand Central if you are close. No shops, queues or tickets required.',
    advice:'Tonight is optional. Warm up inside Grand Central and use the lower-level washrooms. Keep Rockefeller and Fifth Avenue for Dec 30. Tomorrow still starts at 9 AM.',
    guide:'<div class="localPlan"><b>Already out?</b><p>Use directions from your location. Skip the detour if your ride home is easier. The tree is lit all Christmas Day, so there is no rush.</p><a href="https://grandcentralterminal.com/about/" target="_blank" rel="noopener">Terminal info</a></div>',
    stops:[{name:'Grand Central Terminal',lat:40.7527,lng:-73.9772,kind:'Indoor break',mins:25,flex:true,at:0,
      desc:'Main Concourse, information clock and constellation ceiling. No shopping required.',
      tip:'Only if nearby. Follow the signs to the lower Dining Concourse for public restrooms. Head home when ready.',
      wiki:'Grand_Central_Terminal',photo:'Look up at the painted ceiling from the Main Concourse.'}]};
  const activeDays=[christmas,...days.slice(1)];
  activeDays[5].advice='Catch the Christmas sights you skipped. See the Empire State Building from Fifth near the library, then Radio City, Saks windows and the Rockefeller tree in the evening.';
  function migrate(st,uid=()=> 'n'+Math.random().toString(36).slice(2)){
    migrate19(st,uid);
    if(st.evening20||st.start!==START||!Array.isArray(st.stops))return st;
    const drop=x=>x.day===0&&!x.done&&x.lock==null&&!x.src&&x.retryFrom==null&&days[0].stops.some(o=>o.name===x.name&&o.lat===x.lat&&o.lng===x.lng);
    const first=st.stops.filter(x=>x.day===0);
    if(first.some(drop)){
      st.stops=st.stops.filter(x=>!drop(x));
      if(first.every(x=>drop(x)||x.done)&&!first.some(x=>x.name===christmas.stops[0].name)){
        const at=st.stops.findIndex(x=>x.day>0);
        st.stops.splice(at<0?st.stops.length:at,0,{...christmas.stops[0],id:uid(),day:0,src:''});
      }
      delete st.retryUndo;delete st.retryNotice;
    }
    st.evening20=true;
    return st;
  }
  return { begin, deadline, late, days:activeDays, seedStops, computeDay, hav, along, migrate, FILM, START, BEGIN: H(9) };
})();
