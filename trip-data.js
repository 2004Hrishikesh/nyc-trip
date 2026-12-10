/* The week: seven full days, 9 AM to late, built around places that only exist in New York.
   Each stop: name, lat, lng, minutes there, kind, wiki title (for photo + summary), what you'll see,
   why it's only-in-NYC, good to know, best photo (or '' for phone-down), start-no-earlier-than time (minutes), shot (one of the day's top photos). */
window.TRIP = (() => {
  const H = (h, m = 0) => h * 60 + m;
  const S = (name, lat, lng, mins, kind, wiki, desc, uniq, tip, photo, at = 0, shot = 0) => ({ name, lat, lng, mins, kind, wiki, desc, uniq, tip, photo, at, shot });
  const days = [
    { title: 'Castles uptown, lights downtown', blurb: 'A medieval monastery over the Hudson, Harlem soul food, then the Fifth Avenue lights after dark and an all-vegetarian Korean temple-food dinner in Koreatown.',
      stops: [
        S('The Met Cloisters', 40.8649, -73.9319, 110, 'Museum', 'The_Cloisters', 'A medieval monastery rebuilt stone by stone on a hill over the Hudson, home of the Unicorn Tapestries.', 'Real 12th-century cloisters with a view of the George Washington Bridge. There is nothing else like it in the Americas.', 'Opens 10 AM, closed Wednesdays. Ten minutes from your house on the A train.', 'Linden Terrace in Fort Tryon Park, looking down the Hudson to the bridge.', H(10), 1),
        S('Little Red Lighthouse', 40.8503, -73.9470, 30, 'Hidden gem', "Jeffrey's_Hook_Light", 'The tiny red lighthouse from the 1942 children’s book, sitting right under the George Washington Bridge.', 'A storybook lighthouse dwarfed by one of the world’s busiest bridges.', 'Walk down through Fort Washington Park; the path can be icy in December.', 'From the riverside path to the south, so the bridge towers over the lighthouse.'),
        S("Sylvia's", 40.8086, -73.9446, 70, 'Food', "Sylvia's_Restaurant", 'Harlem’s soul food landmark since 1962: fried chicken, waffles, candied yams, cornbread.', 'The “Queen of Soul Food” started this place on Lenox Avenue, a short walk from your house.', 'Busy around Sunday gospel brunch; a weekday lunch is easy.', ''),
        S('Apollo Theater', 40.8100, -73.9500, 20, 'Photo stop', 'Apollo_Theater', 'The marquee where Ella Fitzgerald, James Brown and Michael Jackson were discovered.', 'Amateur Night here has launched careers since 1934.', 'Amateur Night is on Wednesdays if you want to come back.', 'From across 125th Street with the red marquee and the street in front.'),
        S('Serendipity 3', 40.7618, -73.9648, 45, 'Hot chocolate', 'Serendipity_3', 'Frozen hot chocolate in a pink, cluttered parlour from 1954.', 'The dessert from the film Serendipity, invented here.', 'Long waits. Book a table or aim for mid-afternoon.', ''),
        S('Rockefeller Center tree', 40.7587, -73.9787, 40, 'Holiday', 'Rockefeller_Center_Christmas_Tree', 'The giant Norway spruce above the skating rink, with the Channel Gardens angels leading up to it.', 'The tree every Christmas movie cuts to.', 'Lit from early morning to around midnight. Come straight after sunset.', 'From the Channel Gardens on Fifth Avenue: angels in front, tree behind.', H(16, 45), 1),
        S('Saks Fifth Avenue light show', 40.7580, -73.9772, 20, 'Holiday', 'Saks_Fifth_Avenue', 'The whole facade becomes a light show set to music, with the holiday windows below.', 'A ten-storey department store turned into a light show.', 'The show repeats every few minutes after dark.', ''),
        S('Hangawi', 40.7466, -73.9853, 100, 'Dinner', 'Koreatown,_Manhattan', 'A hushed, all-vegetarian Korean restaurant up a flight of stairs off 32nd St: shoes off at the door, low tables, temple-style food.', 'Korean temple cuisine in a room that feels like a mountain teahouse, two blocks from Macy’s.', 'Book ahead for December. Try the mushroom hot stone rice and the emperor’s platter.', '', H(19)),
        S("Macy's Herald Square windows", 40.7508, -73.9887, 25, 'Holiday', "Macy's_Herald_Square", 'Macy’s flagship holiday windows, the store from Miracle on 34th Street.', 'Santaland and the windows have been a tradition since the 1870s.', 'Windows are lit late, so this is a good after-dinner walk.', '')
      ] },
    { title: 'Harbor, the Bridge, DUMBO and Mulberry St', blurb: 'A free ferry past the Statue, the Charging Bull, a walk over the Brooklyn Bridge to DUMBO, the best hot chocolate in Brooklyn, the skyline lighting up from Pier 1, then the Union Square holiday market and pizza on Mulberry Street.',
      stops: [
        S('Staten Island Ferry', 40.7014, -74.0131, 95, 'Free ride', 'Staten_Island_Ferry', 'The free orange ferry to Staten Island and back, past the Statue of Liberty, with 20 minutes on Staten Island at St. George.', 'A free boat with the best view of the Statue and the skyline.', 'Free and runs around the clock. At St. George, walk 5 minutes to Postcards, Staten Island’s 9/11 memorial on the water facing Lower Manhattan, then catch the next boat back.', 'Right-hand rail going out: Statue of Liberty with the harbor behind.', 0, 1),
        S('Charging Bull and Fearless Girl', 40.7056, -74.0134, 20, 'Icon', 'Charging_Bull', 'The 3.5-tonne bronze bull at Bowling Green, two blocks from Wall Street, with Fearless Girl now staring down the Stock Exchange around the corner.', 'Arturo Di Modica dropped the bull here overnight in 1989 as a Christmas gift to the city, without permission. It never left.', 'Go straight off the ferry, before 10 AM, or the queue to touch it runs down Broadway. Fearless Girl is a 3-minute walk, outside the NYSE on Broad St.', 'Skip the front-on photo everyone takes: shoot the bull from low down at its side with Broadway behind it.'),
        S('9/11 Memorial', 40.7115, -74.0134, 50, 'Memorial', 'National_September_11_Memorial_%26_Museum', 'Two reflecting pools in the footprints of the Twin Towers, edged with the names of the victims.', 'The quietest place in Lower Manhattan.', 'The pools are free. The museum needs a timed ticket.', ''),
        S('The Oculus', 40.7114, -74.0110, 20, 'Architecture', 'World_Trade_Center_station_(PATH)', 'Calatrava’s white ribbed hall, a station and mall underneath.', 'It looks like a bird about to take off.', 'Free to walk through.', 'From the east end of the hall, pointing straight up along the ribs.'),
        S('Brooklyn Bridge walk', 40.7061, -73.9969, 50, 'Walk', 'Brooklyn_Bridge', 'The 1883 bridge’s raised wooden promenade between the stone towers, into Brooklyn.', 'You walk above the traffic, not beside it.', 'About 1.3 miles. Crowded midday, so keep moving and stay in the walking lane.', 'From the promenade with a stone arch in frame.'),
        S("Juliana's Pizza", 40.7026, -73.9935, 60, 'Food', "Juliana's_Pizza", 'Coal-oven pizza from Patsy Grimaldi, right under the Brooklyn Bridge.', 'Coal ovens are banned for new restaurants, so the old ones are special.', 'A line forms at opening; get there before noon.', ''),
        S("Jane's Carousel", 40.7045, -73.9915, 15, 'Hidden gem', "Jane's_Carousel", 'A restored 1922 carousel in a glass box on the East River.', 'Ride a carousel with the Manhattan skyline wrapped around you.', 'Rides are a couple of dollars.', ''),
        S('Washington St and the Manhattan Bridge', 40.7033, -73.9894, 15, 'Photo stop', 'Manhattan_Bridge', 'The cobbled street where the Manhattan Bridge fills the gap between old brick warehouses.', 'The Empire State Building sits inside the bridge’s arch.', 'Stand on the sidewalk, not in the street; cars do come through.', 'Washington St at Water St, Empire State Building framed under the arch.', 0, 1),
        S('Jacques Torres Chocolate', 40.7032, -73.9917, 30, 'Hot chocolate', 'Jacques_Torres', 'Thick hot chocolate made in the shop window.', 'The spicy “Wicked” hot chocolate is the one to order.', 'Small shop, so take it to go and walk.', ''),
        S('Brooklyn Bridge Park, Pier 1 at sunset', 40.7020, -73.9967, 35, 'View', 'Brooklyn_Bridge_Park', 'The lawn and promenade at the foot of the Brooklyn Bridge, looking straight across at Lower Manhattan as the towers light up.', 'The whole downtown skyline and the bridge in one frame, from a busy waterfront park.', 'Sunset is about 4:30 PM. Stay ten minutes after for the lights to come on.', 'From the Pier 1 promenade railing: the skyline straight ahead, the Brooklyn Bridge on the right, just after sunset.', H(16, 5), 1),
        S('Union Square Holiday Market', 40.7359, -73.9911, 60, 'Holiday', 'Union_Square,_Manhattan', 'Over 150 red-and-white stalls of local makers, hot cider and mini doughnuts, right on the square.', 'The holiday market New Yorkers actually shop at.', 'Open until about 8 PM. Busy and well lit. Try the hot apple cider.', '', H(17, 15)),
        S('Rubirosa', 40.7227, -73.9960, 80, 'Dinner', 'Nolita', 'Thin, crisp pies in a buzzing Nolita room; the famous tie-dye pizza swirls vodka sauce, tomato and pesto.', 'A Staten Island family pizza recipe served on Mulberry Street.', 'Book ahead or put your names down early; it is always full.', '', H(19)),
        S('Ferrara Bakery', 40.7189, -73.9972, 30, 'Dessert', 'Ferrara_Bakery_and_Cafe', 'Cannoli filled to order and espresso on Grand St, a block from the lights on Mulberry Street.', 'Open since 1892, one of the oldest pastry shops in the country.', 'Walk down Mulberry St under the lights on the way.', '')
      ] },
    { title: 'Christmas Eve: Dickens and the Village', blurb: 'Dickens’s own manuscript of A Christmas Carol, a park floating on the Hudson, carols under the Washington Square Arch, and a late comedy show.',
      stops: [
        S('The Morgan Library', 40.7492, -73.9814, 90, 'Museum', 'Morgan_Library_%26_Museum', 'J.P. Morgan’s private library, three tiers of books, and every December Dickens’s handwritten manuscript of A Christmas Carol.', 'You can read Dickens’s crossings-out in his own handwriting, on Christmas Eve.', 'Opens 10:30 AM. Check holiday hours for Christmas Eve.', 'From the East Room doorway: all three tiers of books.', H(10, 30), 1),
        S('Grand Central whispering gallery', 40.7527, -73.9772, 30, 'Hidden gem', 'Grand_Central_Terminal', 'The Main Concourse, its starry ceiling, and the tiled arches where a whisper crosses the room.', 'Stand in opposite corners outside the Oyster Bar and whisper into the wall.', 'The ceiling’s constellations are painted backwards.', 'From the west balcony over the concourse, clock in the middle.'),
        S('Grand Central Oyster Bar', 40.7523, -73.9772, 60, 'Food', 'Grand_Central_Oyster_Bar', 'Oysters and pan roast under the tiled vaults, open since 1913.', 'Don and Roger’s lunch spot in Mad Men.', 'Sit at the counter for the pan roast.', ''),
        S('Chelsea Market', 40.7424, -74.0060, 50, 'Food', 'Chelsea_Market', 'A food hall inside the old Nabisco factory, where the Oreo was invented.', 'Los Tacos No. 1 inside has some of the best tacos in the city.', 'Busy; graze rather than sit.', ''),
        S('Little Island', 40.7420, -74.0103, 30, 'Hidden gem', 'Little_Island_at_Pier_55', 'A park on 132 concrete tulips, floating on the Hudson.', 'Opened in 2021 and unlike any park anywhere.', 'Free. Climb to the southwest lookout for sunset (about 4:32 PM).', 'From the southwest lookout at sunset, tulip pots below.', H(16), 1),
        S('Friends apartment building', 40.7324, -74.0053, 10, 'Photo stop', 'Friends', 'The corner of Bedford and Grove in the opening shots of Friends.', 'Everyone knows the building; few know how small and quiet the corner is.', 'People live here, so keep it quiet.', ''),
        S('Carols at the Washington Square Arch', 40.7312, -73.9973, 45, 'Holiday', 'Washington_Square_Arch', 'Christmas Eve carolling under the lit arch and its own Christmas tree.', 'A Village tradition that goes back about a century.', 'Check this year’s time with the Washington Square Association.', 'The arch with the tree in front, from the fountain.', H(17, 30)),
        S('Via Carota', 40.7331, -74.0036, 90, 'Dinner', 'West_Village', 'A candlelit West Village trattoria with ivy outside: cacio e pepe, green salad with 20 leaves, roasted vegetables.', 'The restaurant New Yorkers queue for on a quiet Grove St corner.', 'Walk-in only: put your names down early in the afternoon and they text you. Check its Christmas Eve hours.', '', H(18, 30)),
        S('Comedy Cellar', 40.7302, -74.0004, 90, 'Night', 'Comedy_Cellar', 'A basement club where famous comics drop in unannounced.', 'You never know who will walk on stage.', 'Book online; holiday shows sell out. Phones are locked in pouches.', '', H(21))
      ] },
    { title: 'Christmas Day: skates, dim sum, the city from the 86th floor', blurb: 'Skating under the skyline, the Plaza from Home Alone 2, the Christmas Spectacular, dim sum on Doyers Street, and the Empire State Building at night.',
      stops: [
        S('Wollman Rink', 40.7678, -73.9742, 80, 'Holiday', 'Wollman_Rink', 'Skating in Central Park with the Midtown towers rising over the trees.', 'Skating on Christmas morning in Central Park.', 'Book a timed slot online; Christmas sells out.', '', H(10)),
        S('Gapstow Bridge', 40.7667, -73.9740, 15, 'Photo stop', 'Gapstow_Bridge', 'A little stone bridge over the Pond, with the skyline behind it.', 'The view from Home Alone 2 and a hundred other films.', '', 'From the north side of the Pond: bridge, water and Midtown towers.', 0, 1),
        S('The Plaza', 40.7646, -73.9744, 20, 'Film', 'Plaza_Hotel', 'The lobby and the Pulitzer Fountain out front.', 'Eloise lives here and Kevin checked in here in Home Alone 2.', 'The lobby is open to look around.', ''),
        S('Bethesda Terrace and Bow Bridge', 40.7740, -73.9708, 40, 'Walk', 'Bethesda_Terrace_and_Fountain', 'The Angel of the Waters, the tiled arcade below, and the cast-iron bridge across the Lake.', 'Look up in the arcade: the ceiling is made of Minton tiles.', '', 'Bow Bridge from the shore, not from the bridge itself.'),
        S('Radio City Christmas Spectacular', 40.7600, -73.9799, 100, 'Show', 'Radio_City_Christmas_Spectacular', 'The Rockettes’ kick line in the Art Deco music hall.', 'Running since 1933.', 'Book now: Christmas Day shows sell out.', '', H(14)),
        S('Nom Wah Tea Parlor', 40.7143, -73.9981, 75, 'Dinner', 'Nom_Wah_Tea_Parlor', 'Dim sum on Doyers Street since 1920.', 'Chinatown on Christmas is a New York tradition, and this is its oldest dim sum room.', 'Expect a wait; put your name down and walk Mott St.', 'The bend in Doyers Street at dusk, under the lanterns.', H(17), 1),
        S('Empire State Building at night', 40.7484, -73.9857, 90, 'Night', 'Empire_State_Building', 'The Art Deco lobby and the open-air deck on the 86th floor, lit up for Christmas.', 'Open on Christmas night until late.', 'Buy a timed ticket online.', 'From the 86th floor, north up Fifth Avenue to the Chrysler Building.', H(19, 30))
      ] },
    { title: 'The Met, then A Bronx Tale’s Belmont', blurb: 'The Met’s angel tree, a 1925 luncheonette, model trains made of bark at the Botanical Garden, then Arthur Avenue, the Bronx neighborhood A Bronx Tale is set in, and late jazz in Harlem.',
      stops: [
        S('The Met', 40.7794, -73.9632, 140, 'Museum', 'Metropolitan_Museum_of_Art', 'The Christmas tree hung with 18th-century angels and a Neapolitan nativity, plus the Temple of Dendur.', 'One of the greatest museums in the world, and the angel tree only appears in December.', 'Opens 10 AM, closed Wednesdays. Don’t try to see it all.', 'The Temple of Dendur by the slanted glass wall.', H(10)),
        S('Lexington Candy Shop', 40.7770, -73.9542, 45, 'Food', 'Lexington_Candy_Shop', 'A 1925 luncheonette with a soda fountain: egg creams, malts, grilled cheese.', 'Barely changed in a century.', 'Order an egg cream, a New York drink with neither egg nor cream.', ''),
        S('Holiday Train Show, Botanical Garden', 40.8636, -73.8796, 90, 'Holiday', 'New_York_Botanical_Garden', 'Model trains running past more than 190 New York landmarks made of bark, leaves and seeds.', 'Every building is made from plants.', 'Timed tickets; holiday weekends sell out.', '', H(14, 30)),
        S('Arthur Avenue Retail Market', 40.8546, -73.8879, 40, 'Food', 'Arthur_Avenue', 'The covered market of the Bronx’s Little Italy: fresh mozzarella, cured meats, a cigar roller.', 'Many New Yorkers say this, not Mulberry Street, is the real Little Italy.', 'Bring cash for the stalls.', ''),
        S('187th St and Belmont Ave', 40.8555, -73.8873, 15, 'Film', 'A_Bronx_Tale', 'The Belmont corner A Bronx Tale is set around, where Calogero grows up between his father and Sonny.', 'Chazz Palminteri grew up in this neighborhood. Most of the street scenes were actually filmed on 30th Avenue in Astoria, Queens.', '', 'The corner with the old storefronts behind.'),
        S("Dominick's", 40.8544, -73.8882, 90, 'Dinner', 'Arthur_Avenue', 'Family-style tables, no menu, no check: the waiter tells you what’s cooking and what you owe.', 'An Arthur Avenue institution since the 1960s.', 'Cash only, no reservations. Go hungry.', '', H(17, 30)),
        S("Minton's Playhouse", 40.8054, -73.9525, 90, 'Night', "Minton's_Playhouse", 'The Harlem club where bebop was born in the 1940s, Thelonious Monk on the house piano.', 'The birthplace of a whole kind of music, near your house.', 'Check the schedule and book a table.', '', H(20, 30))
      ] },
    { title: 'Dinosaurs, mirrors in the sky and Broadway', blurb: 'The museum from Night at the Museum, Levain cookies, Summit’s mirror rooms at sunset, hot chocolate in Bryant Park, then a Broadway show and a late slice.',
      stops: [
        S('American Museum of Natural History', 40.7813, -73.9740, 140, 'Museum', 'American_Museum_of_Natural_History', 'The blue whale, the dinosaur halls and the Origami Holiday Tree.', 'The museum from Night at the Museum; Ross’s dream job.', 'Opens 10 AM. Do the dinosaurs on the 4th floor first.', '', H(10)),
        S('Levain Bakery', 40.7799, -73.9805, 20, 'Snack', 'Levain_Bakery', 'Six-ounce cookies, crisp outside and gooey inside.', 'The cookie New Yorkers queue in the cold for.', 'Get the chocolate chip walnut and share it.', ''),
        S('Summit One Vanderbilt', 40.7531, -73.9787, 90, 'View', 'One_Vanderbilt', 'Mirrored rooms 1,000 feet up, where the floor, walls and ceiling all reflect the city.', 'You stand on mirrors above Midtown.', 'Book a slot around 3:45 PM for sunset at about 4:33.', 'The mirrored Transcendence room at sunset.', H(15, 45), 1),
        S('Bryant Park Winter Village', 40.7536, -73.9832, 45, 'Holiday', 'Bryant_Park', 'Rink, tree and glass-box holiday shops behind the library.', 'Free skating if you bring your own skates.', 'The shops close in early January.', ''),
        S('Angelina hot chocolate', 40.7538, -73.9851, 25, 'Hot chocolate', '', 'The Paris tearoom’s famously thick “L’Africain” hot chocolate, by Bryant Park.', 'Thick enough to stand a spoon in.', 'Check it’s open before you go.', ''),
        S('Broadway show', 40.7580, -73.9870, 165, 'Show', 'Broadway_theatre', 'A show in one of the 41 Broadway theatres around Times Square.', 'Nowhere else has this many big musicals within a few blocks.', 'Same-day discounts at the TKTS booth under the red steps, or on TodayTix.', '', H(19)),
        S("Joe's Pizza, Broadway", 40.7546, -73.9871, 20, 'Snack', "Joe's_Pizza", 'The classic New York slice: thin, foldable, a little greasy.', 'The slice your friends will argue about.', 'Open late. Fold it in half to eat it.', '')
      ] },
    { title: 'SoHo, then Queens on the 7 train, and jazz', blurb: 'Lox from a 1914 shop and SoHo’s cast iron, then out to Queens on the 7 train: Flushing’s Chinatown, the Unisphere, an Indian lunch in Jackson Heights and the skyline from Gantry Plaza at sunset. Back for a beer at the oldest Irish bar in town, pierogi, then jazz at the Village Vanguard.',
      stops: [
        S('Russ & Daughters', 40.7225, -73.9884, 30, 'Food', 'Russ_%26_Daughters', 'The “appetizing” shop since 1914: bagels, lox, herring, babka.', 'A shop type that barely exists anywhere else.', 'Take a number at the door.', '', H(9, 30)),
        S('SoHo cast-iron district', 40.7240, -74.0020, 60, 'Walk', 'SoHo_Cast_Iron_Historic_District', 'Cast-iron buildings and cobbles on Greene and Mercer Streets.', 'The largest collection of cast-iron buildings in the world.', '', ''),
        S('Flushing food crawl, Main St', 40.7594, -73.8302, 50, 'Food', 'Flushing,_Queens', 'New York’s biggest Chinatown, at the end of the 7 train: soup dumplings, hand-pulled noodles, bubble tea and street snacks around Main St.', 'Busier than Manhattan’s Chinatown and full of food you won’t find in the rest of the city.', 'Very crowded and lively by day. Nan Xiang Xiao Long Bao on Prince St is the famous soup-dumpling spot.', 'Main St and Roosevelt Ave, under the signs, looking up from the subway exit.', H(12, 15), 1),
        S('Unisphere', 40.7464, -73.8451, 20, 'Icon', 'Unisphere', 'The giant steel globe from the 1964 World’s Fair in Flushing Meadows Corona Park.', 'The Men in Black globe, twelve stories tall.', 'One stop back on the 7 to Mets–Willets Point, then a short walk through the park.', 'From the front path with the whole globe and the fountain pool in frame.', 0, 1),
        S('Jackson Diner, Jackson Heights', 40.7479, -73.8918, 60, 'Lunch', 'Jackson_Heights,_Queens', 'A famous Indian restaurant on 74th St in Little India, with a big lunch buffet.', 'Jackson Heights may be the most varied neighborhood on earth: Indian, Nepali, Tibetan and Colombian food on one block.', 'Walk 74th St after: sari shops, Patel Brothers and Tibetan momos hidden behind a phone shop.', '', H(14, 20)),
        S('Gantry Plaza State Park at sunset', 40.7464, -73.9580, 35, 'View', 'Gantry_Plaza_State_Park', 'Old railroad gantries on the East River with the Pepsi-Cola sign and Midtown straight across the water.', 'The best view of the UN, the Chrysler and the Empire State Building in one line.', 'Sunset is about 4:35 PM. Busy riverside park, one stop from Grand Central.', 'From the pier with the gantries in front and Midtown lighting up behind.', H(16, 5), 1),
        S("McSorley's Old Ale House", 40.7287, -73.9897, 40, 'Night', "McSorley's_Old_Ale_House", 'Sawdust on the floor and two choices: light or dark.', 'Open since the 1850s; Lincoln is said to have drunk here.', 'Cash only.', ''),
        S('Veselka', 40.7290, -73.9870, 60, 'Dinner', 'Veselka', 'A Ukrainian diner in the East Village since 1954: pierogi and borscht.', 'An East Village fixture for seventy years.', '', '', H(18, 15)),
        S('Village Vanguard', 40.7360, -74.0016, 100, 'Night', 'Village_Vanguard', 'A tiny red basement jazz club open since 1935.', 'Coltrane, Monk and Bill Evans recorded live albums in this room.', 'Book the 8 PM set online.', '', H(20))
      ] }
  ];
  /* For the vegetarian in the group (eggs are fine). Where a place has little for him, a nearby alternative so you can eat together. */
  const VEG = {
    "Sylvia's": 'Mac and cheese, candied yams, cornbread, and waffles with eggs. Skip the collard greens: they are cooked with meat.',
    "Serendipity 3": 'Frozen hot chocolate and desserts: all fine.',
    'Hangawi': 'Everything here is vegetarian, so all three of you eat the same.',
    "Juliana's Pizza": 'The classic margherita, or the white pie.',
    'Jacques Torres Chocolate': 'Hot chocolate and pastries: all fine.',
    'Union Square Holiday Market': 'Plenty: grilled cheese, mini doughnuts, dumplings and cider stalls.',
    'Rubirosa': 'The tie-dye and classic pies are vegetarian, and so is the vodka-sauce pasta.',
    'Ferrara Bakery': 'Cannoli and pastries: all fine.',
    'Grand Central Oyster Bar': 'Not much for him here. He can get a ‘Shroom Burger (a fried portobello, no meat) at Shake Shack in the Dining Concourse, one floor down, and join you at the counter.',
    'Chelsea Market': 'Plenty: the nopal (cactus) taco at Los Tacos No. 1, plus falafel, dumplings and pastries.',
    'Via Carota': 'Lots: cacio e pepe, the big green salad, roasted vegetables.',
    'Nom Wah Tea Parlor': 'Vegetable dumplings, scallion pancakes and egg rolls marked vegetarian. Most other dumplings have pork or shrimp, so ask.',
    'Lexington Candy Shop': 'Grilled cheese, pancakes, eggs any style, egg creams.',
    'Arthur Avenue Retail Market': 'An eggplant parm hero at Mike’s Deli, and fresh mozzarella.',
    "Dominick's": 'There is no menu: tell the waiter one of you is vegetarian and you get pasta marinara or eggplant parmigiana.',
    "Minton's Playhouse": 'Only a few sides. Eat properly at Dominick’s first and come here for the music.',
    'Levain Bakery': 'Cookies: all fine.',
    'Angelina hot chocolate': 'Hot chocolate and pastries: all fine.',
    "Joe's Pizza, Broadway": 'A plain cheese slice.',
    'Russ & Daughters': 'A bagel with scallion cream cheese, or the egg salad.',
    'Yonah Schimmel Knish Bakery': 'Every knish here is vegetarian.',
    'Flushing food crawl, Main St': 'Scallion pancakes, vegetable buns and dumplings, egg tarts and bubble tea. He eats properly at Jackson Heights next.',
    'Jackson Diner, Jackson Heights': 'The best vegetarian meal of the week: half the buffet is vegetarian, plus samosas and dosas.',
    "Veselka": 'Potato-and-cheese pierogi and the vegetarian borscht.'
  };
  days.forEach(d => d.stops.forEach(s => { if (VEG[s.name]) s.veg = VEG[s.name] }));
  const FILM = {
    'Grand Central whispering gallery': 'Carlito’s Way (1993): Pacino’s final shootout runs up the Park Avenue escalators in this terminal. Cary Grant also flees through here in North by Northwest.',
    'Washington St and the Manhattan Bridge': 'Once Upon a Time in America (1984): the boys walking under the bridge, the famous poster shot, was filmed at this exact corner, Water and Washington St.',
    '187th St and Belmont Ave': 'A Bronx Tale (1993) is set on these blocks. Most street scenes were actually shot on 30th Ave in Astoria, Queens, because it looked like Belmont used to.',
    'Friends apartment building': 'Friends: the outside of Monica and Rachel’s building. The show itself was shot on a set in Los Angeles.',
    'Carols at the Washington Square Arch': 'When Harry Met Sally (1989): Sally drops Harry off right under this arch at the very start.',
    'The Plaza': 'Home Alone 2 (1992): Kevin checks in here with his dad’s credit card.',
    'Rockefeller Center tree': 'Home Alone 2 ends at this tree, and Elf’s big finale is right here too.',
    'Wollman Rink': 'Serendipity (2001) and Love Story (1970) both skate on this rink.',
    'Serendipity 3': 'Serendipity (2001): John Cusack and Kate Beckinsale share the frozen hot chocolate here.',
    'American Museum of Natural History': 'Night at the Museum (2006): the T. rex skeleton in the lobby is the one that comes to life.',
    'The Met': 'Gossip Girl: Blair and her friends hold court on these front steps.',
    'Empire State Building at night': 'Sleepless in Seattle, An Affair to Remember and Elf all end up at the top.',
    'Radio City Christmas Spectacular': 'Mad Men: the Time-Life Building, home of Sterling Cooper Draper Pryce from season 4, is directly across Sixth Avenue at No. 1271.',
    'Staten Island Ferry': 'Working Girl (1988) opens with Melanie Griffith riding this ferry to work.',
    'Unisphere': 'Men in Black (1997): the finale happens in this park, with the old World’s Fair towers as the hidden flying saucers.'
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
    A('Time Out Market rooftop', 40.7036, -73.9915, 'Free rooftop in DUMBO with a Brooklyn Bridge view.', 'Empire_Stores'),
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
    A('Gray’s Papaya (How I Met Your Mother)', 40.7784, -73.9816, 'The hot dog stand Marshall and Ted swear by.', 'Gray%27s_Papaya', 'film', 'The hot dogs are beef. The papaya drink is fine.'),
    A('Madison Square Garden (How to Lose a Guy in 10 Days)', 40.7505, -73.9935, 'Ben takes Andie to a Knicks game at the Garden.', 'Madison_Square_Garden', 'film'),
    A('Ghostbusters firehouse', 40.7197, -74.0066, 'Hook & Ladder 8 in Tribeca, still a working firehouse with the Ghostbusters sign inside.', 'Hook_%26_Ladder_8', 'film'),
    A('Carrie Bradshaw’s stoop (Sex and the City)', 40.7353, -74.0038, '66 Perry St: Carrie’s front steps. It’s a private home, so look from the sidewalk.', '', 'film'),
    A('Tom’s Restaurant (Seinfeld)', 40.8055, -73.9654, 'The diner whose sign opens every Seinfeld coffee-shop scene, on Broadway at 112th.', 'Tom%27s_Restaurant', 'film', 'Grilled cheese, eggs and pancakes.'),
    // food, sweets and shops: only shown when a walk passes right by them
    A('Lhasa Fast Food', 40.7476, -73.8917, 'Tibetan momos in a back room hidden behind a phone shop.', '', 'food', 'Ask for the vegetable momos.'),
    A('Patel Brothers', 40.7481, -73.8914, 'The famous Indian grocery: spices, snacks and sweets.', '', 'shop'),
    A('Raja Sweets', 40.7490, -73.8929, 'Indian sweets and chaat: jalebi, gulab jamun, barfi.', '', 'sweet', 'All vegetarian.'),
    A('Nan Xiang Xiao Long Bao', 40.7595, -73.8324, 'Michelin-listed soup dumplings on Prince St.', '', 'food', 'Ask for the vegetable dumplings.'),
    A("Schott NYC", 40.72318, -73.99383, "The New York leather jacket maker behind the original Perfecto motorcycle jacket.", "Schott_NYC", 'shop', ""),
    A("Lady M (Bryant Park)", 40.75278, -73.98362, "Mille crêpe cakes: twenty paper-thin crêpes stacked with cream.", "", 'sweet', ""),
    A("Lady M (Upper East Side)", 40.77556, -73.96221, "The original mille crêpe cake boutique.", "", 'sweet', ""),
    A("Carlo's Bakery", 40.75708, -73.99021, "The Cake Boss bakery: lobster tails and rainbow cakes.", "Carlo's_Bake_Shop", 'sweet', ""),
    A("Dominique Ansel Bakery", 40.72517, -74.00295, "Where the Cronut was invented. Go early.", "Dominique_Ansel", 'sweet', ""),
    A("Veniero's", 40.72947, -73.98448, "Italian pastry shop since 1894: cannoli and cheesecake.", "Veniero's", 'sweet', ""),
    A("Junior's (Times Square)", 40.75822, -73.98663, "The famous New York cheesecake.", "Junior's", 'sweet', ""),
    A("Breads Bakery", 40.73681, -73.99168, "Chocolate babka that New Yorkers swear by.", "", 'sweet', ""),
    A("Doughnut Plant", 40.71634, -73.98854, "Square jelly doughnuts and crème brûlée doughnuts since 1994.", "Doughnut_Plant", 'sweet', ""),
    A("Sugar Hill Creamery", 40.80407, -73.94786, "Harlem ice cream with flavors named after the neighborhood.", "", 'sweet', ""),
    A("Mamoun's Falafel", 40.73024, -74.00043, "Falafel on MacDougal St since 1971, open very late.", "Mamoun's", 'food', "All vegetarian falafel and hummus."),
    A("Joe's Pizza (Carmine St)", 40.73057, -74.00209, "The original Joe’s, since 1975.", "Joe's_Pizza", 'food', "Cheese slice."),
    A("Murray's Cheese", 40.731, -74.00303, "New York’s oldest cheese shop, since 1940. Free tastes.", "Murray's_Cheese", 'food', ""),
    A("Xi’an Famous Foods (Chinatown)", 40.71513, -73.99732, "Hand-ripped noodles that started in a Flushing basement.", "Xi'an_Famous_Foods", 'food', "Spicy cold-skin noodles are vegetarian."),
    A("Di Palo's Fine Foods", 40.7192, -73.99655, "An Italian deli run by the same family since 1925.", "", 'food', ""),
    A("Kossar's Bagels", 40.71641, -73.98879, "Bialys and bagels since 1936.", "Kossar's_Bagels_%26_Bialys", 'food', "Bagels and bialys with cream cheese."),
    A("Eataly Flatiron", 40.74221, -73.98958, "An Italian food hall across from the Flatiron Building.", "Eataly", 'food', "Plenty of pasta and pizza."),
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
    A("The Halal Guys (original cart)", 40.76145, -73.97935, "The famous cart on 53rd and 6th with the white sauce.", "The_Halal_Guys", 'food', "Falafel platter."),
    A("LEGO Store Fifth Avenue", 40.75866, -73.97764, "Rockefeller Center’s LEGO store with a brick-built city.", "", 'shop', ""),
    A("Black Tap", 40.72387, -74.00422, "The over-the-top CrazyShake milkshakes, piled with cake and candy.", "", 'sweet', "Get the CrazyShakes; skip the beef burgers.")
  ];
  /* Older saved plans get the newer seed stops without losing anything the travellers added. */
  function migrate(st, uid) {
    if (st.planVer === 2) {
      const d = st.stops.findIndex(x => x.name === 'Staten Island Ferry');
      if (d >= 0 && !st.stops.some(x => /Charging Bull/.test(x.name))) { const b = days[1].stops.find(x => /Charging Bull/.test(x.name)); st.stops.splice(d + 1, 0, { id: uid(), day: st.stops[d].day, src: '', ...b }) }
      st.planVer = 3;
    }
    if (st.planVer === 3) {
      // no beef: swap the steakhouse, the burger tavern and the pastrami deli for places everyone can eat at
      const swap = { 'Keens Steakhouse': 'Hangawi', 'Minetta Tavern': 'Via Carota', "Katz's Delicatessen": 'Yonah Schimmel Knish Bakery' };
      const seed = {}; days.forEach(d => d.stops.forEach(s => { seed[s.name] = s }));
      st.stops = st.stops.map(x => { const n = swap[x.name]; return n && seed[n] ? { ...x, ...seed[n], id: x.id, day: x.day, done: false } : x });
      st.stops.forEach(x => { if (!x.veg && VEG[x.name]) x.veg = VEG[x.name] });
      st.planVer = 4;
    }
    if (st.planVer === 4) {
      // stay central: Dyker Heights and Gravesend were an hour-plus each way, so the evening moves to Pier 1, Union Square and Mulberry St
      const far = ['Dyker Heights Christmas lights', 'L&B Spumoni Gardens'], d = st.stops.find(x => far.includes(x.name) || x.name === 'Jacques Torres Chocolate');
      if (d) {
        const day = d.day; st.stops = st.stops.filter(x => !(x.day === day && far.includes(x.name)));
        const add = days[1].stops.filter(x => ['Brooklyn Bridge Park, Pier 1 at sunset', 'Union Square Holiday Market', 'Rubirosa', 'Ferrara Bakery'].includes(x.name) && !st.stops.some(y => y.name === x.name));
        const dayStops = st.stops.filter(x => x.day === day), at = dayStops.length ? st.stops.indexOf(dayStops[dayStops.length - 1]) + 1 : st.stops.length;
        st.stops.splice(at, 0, ...add.map(x => ({ id: uid(), day, src: '', ...x })));
      }
      st.planVer = 5;
    }
    if (st.planVer === 5) {
      // all five boroughs: Queens on Day 7 in place of the Tenement Museum and Yonah Schimmel; get off the ferry at St. George
      const seed = {}; days.forEach(d => d.stops.forEach(s => { seed[s.name] = s }));
      st.stops = st.stops.map(x => x.name === 'Staten Island Ferry' ? { ...x, mins: seed[x.name].mins, desc: seed[x.name].desc, tip: seed[x.name].tip } : x.name === "McSorley's Old Ale House" ? { ...x, at: 0 } : x.name === 'SoHo cast-iron district' ? { ...x, mins: seed[x.name].mins } : x);
      const r = st.stops.find(x => x.name === 'SoHo cast-iron district') || st.stops.find(x => x.name === 'Russ & Daughters');
      if (r) {
        const day = r.day;
        st.stops = st.stops.filter(x => !(x.day === day && ['Tenement Museum', 'Yonah Schimmel Knish Bakery'].includes(x.name)));
        const add = days[6].stops.filter(x => ['Flushing food crawl, Main St', 'Unisphere', 'Jackson Diner, Jackson Heights', 'Gantry Plaza State Park at sunset'].includes(x.name) && !st.stops.some(y => y.name === x.name));
        st.stops.splice(st.stops.indexOf(r) + 1, 0, ...add.map(x => ({ id: uid(), day, src: '', ...x })));
      }
      st.planVer = 6;
    }
    return st;
  }
  /* Same rules as the main page's day check. */
  const hav = (a, b) => { const R = 6371, r = x => x * Math.PI / 180, dLa = r(b.lat - a.lat), dLo = r(b.lng - a.lng); const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)) };
  function computeDay(state, d) {
    const st = state.stops.filter(s => s.day === d), home = state.useHome && state.home && st.length ? state.home : null;
    const pts = home ? [home, ...st, home] : st, legs = [];
    for (let i = 1; i < pts.length; i++) { const km = hav(pts[i - 1], pts[i]) * 1.3; legs.push(window.NYC3D ? NYC3D.leg(pts[i - 1], pts[i]) : km <= 1.8 ? { km, mode: 'walk', t: km / 4.8 * 60, w: km } : { km, mode: 'subway', t: 16 + km / 25 * 60, w: .8 }) }
    const arr = []; let t = state.beg, li = 0;
    st.forEach((s, i) => { if (home || i) { legs[li].dep = t; t += legs[li++].t } if (s.at && t < s.at) t = s.at; arr.push(t); t += (+s.mins || 0) });
    if (home && st.length) { legs[li].dep = t; t += legs[li].t }
    return { st, legs, arr, home, end: st.length ? t : state.beg, walk: legs.reduce((a, l) => a + l.w, 0) };
  }
  function seedStops(uid) { const out = []; days.forEach((d, i) => d.stops.forEach(s => out.push({ id: uid(), day: i, src: '', ...s }))); return out }
  return { days, seedStops, computeDay, hav, along, migrate, FILM, START: '2026-12-22', BEGIN: H(9) };
})();
