/*
  MORE PLACES TO VISIT (not in the official plan)
  Shown on explore.html. Visitors can add any of them to their own copy of the plan (saved only in their browser).
  Fields:
    id        short unique name, never change it once people have added the place (their picks use it)
    name, area, category (food | fun | shopping | heritage | park | museum)
    lat, lng  map position; "approx: true" means the pin is only roughly placed
    mapsQuery what to search in Google Maps for directions
    hours     opening hours as text
    duration  suggested time needed, in minutes
    prices    [{label, value}] approximate prices; leave empty if not confirmed
    priceNote short warning about the prices; checked = when they were looked up
    source    {label, href} where the prices came from
    tips      extra lines shown in the photo panel
    summary   one line on the card; about = longer text in the photo panel
    photos    Wikimedia Commons searches (fallback); folder = photos/<folder>/1.jpg …
    suggest   {day, start} slot pre-filled when someone adds it to the plan
*/
window.EXTRA_PLACES=[
  {
    id:'neon-square',name:'Neon Square',area:'DHA Phase 8, opposite Lahore Airport',category:'fun',
    lat:31.49856,lng:74.44459,mapsQuery:'Neon Square Lahore DHA Phase 8',
    hours:'Every day, 12:00 PM – 12:00 AM',duration:120,
    prices:[
      {label:'Entry',value:'Free'},
      {label:'Dinosaur Park (adult)',value:'Rs 500 weekdays · Rs 700 weekends'},
      {label:'Dinosaur Park (under 3 ft)',value:'Rs 250 weekdays · Rs 350 weekends'},
      {label:'Bumper cars',value:'Rs 400'},
      {label:'MegaBot ride',value:'Rs 250'},
      {label:'Fun Zone (kids, 90 min)',value:'Rs 800'}
    ],
    priceNote:'30 and 31 Dec are weekdays, so weekday prices should apply. It may run a separately ticketed New Year\'s Eve event.',
    source:{label:'neonsquare.pk/activities',href:'https://neonsquare.pk/activities/'},checked:'Dec 2026',
    tips:['A lit-up evening space with food spots, a dinosaur park and rides; best after dark','About 13 km from the hotel, on the far side of the airport'],
    summary:'Neon-lit evening hangout with food spots, a dinosaur park and rides. Free entry, pay per activity',
    about:'A newer evening destination in DHA Phase 8, opposite Lahore Airport, built for nights out: glowing neon installations, curated food spots, a life-size dinosaur park, bumper cars and other rides. Entry is free and you pay for each activity.',
    photos:'Neon Square Lahore',folder:'neon-square',suggest:{day:3,start:'20:15'}
  },
  {
    id:'monal',name:'The Monal Lahore',area:'Rooftop, Liberty Park & Ride Plaza, Gulberg III',category:'food',
    lat:31.50975,lng:74.34103,mapsQuery:'Monal Lahore Liberty Gulberg',
    hours:'About 12:30 PM – 1:00 AM (sources differ, check before going)',duration:90,
    prices:[
      {label:'One-person combo meals',value:'from about Rs 1,400'},
      {label:'Dinner buffet',value:'about Rs 3,200 + tax per person'},
      {label:'Typical dinner (à la carte)',value:'Rs 3,000 – 5,000 per person'},
      {label:'4-person mixed grill deal',value:'about Rs 8,300'}
    ],
    priceNote:'Menu and buffet prices change often and sources disagree, so treat these as a guide. Reserve a table: it gets very busy, especially on New Year\'s Eve.',
    source:{label:'MenuPak · Monal Lahore menu',href:'https://www.menupak.com/lahore/desi-food/monal-lahore-lahore'},checked:'Dec 2026',
    tips:['On the rooftop at Liberty roundabout, a few minutes from Liberty Market (Day 3)','Phone listed for reservations: 042-35789823'],
    summary:'Famous rooftop restaurant with city views, right next to Liberty Market. Dinner about Rs 3,000–5,000 per person',
    about:'The Lahore branch of the well-known Monal restaurant, on the rooftop of the parking plaza at Liberty roundabout in Gulberg. Desi, BBQ and continental food with an open-air view over the city. It is next to Liberty Market, so it fits naturally after shopping on Day 3.',
    photos:'Monal restaurant Lahore;Liberty roundabout Lahore',folder:'monal',suggest:{day:3,start:'20:00'}
  },
  {
    id:'joyland',name:'Joyland Lahore',area:'Fortress Stadium, Lahore Cantt',category:'fun',
    lat:31.53288,lng:74.36408,mapsQuery:'Joyland Fortress Stadium Lahore',
    hours:'Afternoon to late night (check the day\'s timings)',duration:150,
    prices:[
      {label:'Entry',value:'about Rs 100'},
      {label:'Unlimited-ride wristband',value:'Rs 750 – 1,200'},
      {label:'Single rides',value:'about Rs 100 – 350 each'},
      {label:'Bachelor\'s wristband (male visitors without family)',value:'about Rs 1,500'}
    ],
    priceNote:'Sources disagree and offers change; weekday wristbands have been cheaper. Confirm at the gate.',
    source:{label:'HamariWeb · Joyland Lahore',href:'https://hamariweb.com/directories/info/joyland-lahore-ticket-price'},checked:'Dec 2026',
    tips:['Inside Fortress Stadium, which also has Fortress Square mall and food','Groups of young men may need the bachelor\'s wristband'],
    summary:'Lahore\'s classic amusement park at Fortress Stadium. Unlimited-ride wristband about Rs 750–1,200',
    about:'A long-running amusement park inside Fortress Stadium with roller coasters, a Ferris wheel, bumper cars and other rides, next to Fortress Square mall and plenty of food. Good for a fun group evening; it could replace Packages Mall on Day 2.',
    photos:'Joyland Lahore;Fortress Stadium Lahore',folder:'joyland',suggest:{day:2,start:'18:30'}
  },
  {
    id:'food-street',name:'Fort Road Food Street',area:'Walled City, beside Badshahi Mosque',category:'food',
    lat:31.58723,lng:74.31162,mapsQuery:'Fort Road Food Street Lahore',
    hours:'About 12:00 PM – 1:00 AM',duration:90,
    prices:[
      {label:'Entry',value:'Free'},
      {label:'Rooftop dinner (e.g. Haveli)',value:'about Rs 1,500 – 3,000 per person'}
    ],
    priceNote:'Restaurant prices vary; the rooftop places with Badshahi views cost the most.',
    source:{label:'Graana · Haveli Restaurant',href:'https://www.graana.com/blog/haveli-restaurant-lahore-location-timings-more'},checked:'Dec 2026',
    tips:['Best after sunset, when Badshahi Mosque and the fort are lit up','Rooftop restaurants fill up in the evening; book for a big group'],
    summary:'Old havelis turned rooftop restaurants with views of the lit-up Badshahi Mosque. About Rs 1,500–3,000 per person',
    about:'A restored street of old Walled City houses whose rooftops are now restaurants looking straight at Badshahi Mosque and Lahore Fort. Famous for the view at night and for Lahori dishes like karahi, tikka and nihari.',
    photos:'Fort Road Food Street Lahore;Haveli restaurant Lahore Badshahi',folder:'fort-road-food-street',suggest:{day:3,start:'20:15'}
  },
  {
    id:'shalimar',name:'Shalimar Gardens',area:'GT Road, Baghbanpura',category:'heritage',
    lat:31.58712,lng:74.38215,mapsQuery:'Shalimar Gardens Lahore',
    hours:'About 8:00 AM – 6:00 PM',duration:75,
    prices:[
      {label:'Entry (Pakistani visitors, daytime)',value:'about Rs 20 – 50'},
      {label:'Entry (foreign visitors)',value:'about Rs 500'}
    ],
    priceNote:'No official price list found and sources differ; it is a very small fee either way.',
    source:{label:'Zameen · Shalimar Gardens guide',href:'https://www.zameen.com/blog/shalimar-gardens-lahore.html'},checked:'Dec 2026',
    tips:['UNESCO World Heritage Site together with Lahore Fort','On the way east, so it pairs with the Wagah trip'],
    summary:'Terraced Mughal garden from 1641, a UNESCO site with fountains and pools. Entry about Rs 20–50',
    about:'Laid out by Emperor Shah Jahan in 1641, the Shalimar Gardens step down in three terraces with long pools, hundreds of fountains and marble pavilions. It is listed by UNESCO together with Lahore Fort.',
    photos:'Shalimar Gardens Lahore',folder:'shalimar-gardens',suggest:{day:2,start:'08:15'}
  },
  {
    id:'lahore-zoo',name:'Lahore Zoo',area:'Mall Road (Shahrah-e-Quaid-e-Azam)',category:'fun',
    lat:31.55668,lng:74.32553,mapsQuery:'Lahore Zoo Mall Road',
    hours:'Every day, 9:00 AM – sunset',duration:90,
    prices:[
      {label:'Entry',value:'Rs 100'},
      {label:'Holoverse, VR and mixed-reality rooms',value:'charged separately'}
    ],
    priceNote:'The Punjab government confirmed in 2025 that the base ticket stays Rs 100.',
    source:{label:'Express Tribune, 2025',href:'https://tribune.com.pk/story/2537505/punjab-minister-denies-hike-in-lahore-zoo-entry-fees'},checked:'Dec 2026',
    tips:['About 1.5 km from the hotel, close to Bagh-e-Jinnah'],
    summary:'One of the oldest zoos in South Asia, on Mall Road near the hotel. Entry Rs 100',
    about:'Opened in 1872, Lahore Zoo is one of the oldest zoos in South Asia, with big cats, elephants, birds and a reptile house, plus newer extras like a Holoverse and virtual-reality rooms.',
    photos:'Lahore Zoo',folder:'lahore-zoo',suggest:{day:3,start:'09:30'}
  },
  {
    id:'bagh-e-jinnah',name:'Bagh-e-Jinnah',area:'Mall Road, opposite Governor House',category:'park',
    lat:31.55239,lng:74.32885,mapsQuery:'Bagh-e-Jinnah Lahore',
    hours:'Daytime, every day',duration:60,
    prices:[{label:'Entry',value:'Free'}],
    priceNote:'',source:null,checked:'Dec 2026',
    tips:['The Quaid-e-Azam Library is inside the park','Close to Lahore Zoo and the hotel'],
    summary:'Historic botanical garden with the Quaid-e-Azam Library. Free entry',
    about:'The old Lawrence Gardens: a large 19th-century botanical garden with huge trees, lawns and the Quaid-e-Azam Library in a colonial-era hall. A calm place for a walk and group photos.',
    photos:'Bagh-e-Jinnah Lahore;Quaid-e-Azam Library Lahore',folder:'bagh-e-jinnah',suggest:{day:3,start:'12:30'}
  },
  {
    id:'shahi-hammam',name:'Shahi Hammam',area:'Inside Delhi Gate, Walled City',category:'heritage',
    lat:31.58209,lng:74.32601,mapsQuery:'Shahi Hammam Lahore',
    hours:'Daytime (check before going)',duration:30,
    prices:[],
    priceNote:'No current ticket price found. It is a small fee paid at the entrance.',
    source:null,checked:'Dec 2026',
    tips:['A 2-minute walk from Wazir Khan Mosque (Day 3) and from the nashta spot (Day 2)'],
    summary:'Restored 17th-century royal bathhouse with painted frescoes, steps from Wazir Khan Mosque',
    about:'A Mughal bathhouse built in 1635 by Wazir Khan, restored and opened to visitors. Its domed rooms are covered in frescoes, and glass floor panels show the old heating channels underneath.',
    photos:'Shahi Hammam Lahore',folder:'shahi-hammam',suggest:{day:3,start:'10:30'}
  },
  {
    id:'data-darbar',name:'Data Darbar',area:'Near Bhati Gate',category:'heritage',
    lat:31.57893,lng:74.30371,mapsQuery:'Data Darbar Lahore',
    hours:'Open 24 hours',duration:45,
    prices:[{label:'Entry',value:'Free'}],
    priceNote:'',source:null,checked:'Dec 2026',
    tips:['Dress modestly; shoes are left at the entrance','Very crowded on Thursday evenings'],
    summary:'Shrine of Data Ganj Bakhsh, one of South Asia\'s most visited shrines. Free',
    about:'The shrine of the 11th-century Sufi saint Ali Hujwiri (Data Ganj Bakhsh), with a large marble courtyard. It is one of the most visited shrines in South Asia and serves free food (langar) to visitors.',
    photos:'Data Darbar Lahore',folder:'data-darbar',suggest:{day:3,start:'10:45'}
  },
  {
    id:'jallo-park',name:'Jallo Park',area:'Jallo, on the road to Wagah',category:'park',
    lat:31.57176,lng:74.47453,mapsQuery:'Jallo Park Lahore',
    hours:'Daytime, every day',duration:75,
    prices:[
      {label:'Entry',value:'about Rs 50 – 150 (not confirmed)'},
      {label:'Rides and the wildlife section',value:'charged separately'}
    ],
    priceNote:'No official current price found.',
    source:{label:'Zameen · Jallo Park guide',href:'https://www.zameen.com/blog/guide-jallo-park-lahore.html'},checked:'Dec 2026',
    tips:['On the way to Wagah, about 15 km east of the city'],
    summary:'Big family park with a botanical garden and wildlife section, on the way to Wagah',
    about:'A large park on the eastern edge of Lahore with lawns, a botanical garden, a wildlife section and rides. It sits on the road to Wagah, so it could fit before the border ceremony on Day 2 if other stops are shortened.',
    photos:'Jallo Park Lahore',folder:'jallo-park',suggest:{day:2,start:'14:15'}
  },
  {
    id:'emporium-mall',name:'Emporium Mall',area:'Johar Town',category:'shopping',
    lat:31.46702,lng:74.26598,mapsQuery:'Emporium Mall Lahore',
    hours:'Late morning to about 10–11 PM',duration:150,
    prices:[{label:'Entry',value:'Free (cinema, food court and play areas cost extra)'}],
    priceNote:'',source:null,checked:'Dec 2026',
    tips:['About 12 km south-west of the hotel, so allow 30–45 minutes each way'],
    summary:'One of the largest malls in Pakistan, with a cinema, food court and indoor fun zone',
    about:'A huge mall in Johar Town with hundreds of brand stores, a big food court, a cinema, a hypermarket and an indoor play area. Bigger than Packages Mall, but further from the rest of the plan.',
    photos:'Emporium Mall Lahore',folder:'emporium-mall',suggest:{day:2,start:'18:30'}
  }
];
