/*
  THE OFFICIAL TRIP PLAN
  Edit the stops in PLAN_CSV below: one line per stop. Stops are ordered by "start" within each day.
  Columns:
    days      day numbers the stop belongs to, separated by | (the hotel is 1|2|3|4)
    name      shown in the list, on the pin and in the tooltip
    lat,lng   decimal degrees
    category  heritage | museum | shopping | fun | park | event | food | hotel | base   (base = starting point, no number)
    start,end 24h "HH:MM" or "9:30 AM"; optional. They drive the arrival estimates
    summary   one line shown in the list
    about     longer text shown when you hover the stop
    photos    optional. Wikimedia Commons searches separated by ; (tried in order until there are enough photos),
              or direct image URLs / local files (e.g. photos/badshahi.jpg) separated by |. Empty = search for the stop's name + "Lahore"
    folder    folder inside photos/ holding your own pictures for this stop, named 1.jpg, 2.jpg, 3.jpg …
              (jpg, jpeg, png or webp). If the folder has pictures they are shown; otherwise the slider uses "photos"
  Wrap any field that contains a comma in double quotes. Do not use the ` character.
*/
window.PLAN_CSV=`days,name,lat,lng,category,start,end,summary,about,photos,folder
1|2|3|4,Hotel · Lakshmi Chowk,31.5657,74.3264,base,,,Your hotel base for all three nights,"Every day's route starts here. Lakshmi Chowk is one of Lahore's best-known food areas, so dinner is never far away.",Lakshmi Chowk Lahore;Royal Park Lahore;Lahore street food,hotel-lakshmi-chowk
1,Lakshmi Chowk food street,31.5668,74.3247,food,18:00,20:00,"First evening walk and dinner: karahi, tikka, chargha and Lahori kulfi","A short walk from the hotel. After the drive from Peshawar, keep the first evening easy: walk the chowk, try karahi, tikka, chargha, fried fish (a winter favourite) and finish with kulfi or falooda.",Lakshmi Chowk Lahore;Lahori karahi;Lahore food street,lakshmi-chowk-food-street
1,Anarkali Bazaar & Mall Road stroll,31.5708,74.3108,shopping,20:15,21:45,"Evening stroll, window shopping and tea before bed","One of Lahore's oldest bazaars, about 2 km from the hotel. Many shops close around 9–10 PM, so treat it as a look-around and save serious shopping for Day 3.",Anarkali Bazaar Lahore;Mall Road Lahore,anarkali-bazaar
2,Androon Lahore · Lahori nashta,31.5821,74.3254,food,06:15,07:45,Leave the hotel at 6:00 AM for a classic Walled City breakfast at Delhi Gate,"Halwa puri, chanay, nihari, siri paye, kulchay and a tall glass of lassi in the old city as it wakes up. Wazir Khan Mosque and the Shahi Hammam are a 5-minute walk inside Delhi Gate if the group wants a look before heading back. December mornings are cold and foggy, so bring jackets.",Delhi Gate Lahore;Walled City of Lahore;Halwa puri,androon-lahore-nashta
2,Back to hotel · rest,31.5657,74.3264,hotel,08:00,09:45,Return to the hotel to rest and freshen up after the early start,A break after the early breakfast before the afternoon plan.,Lakshmi Chowk Lahore;Royal Park Lahore,hotel-lakshmi-chowk
2,Lahore Fort (Shahi Qila),31.5880,74.3150,heritage,10:00,11:45,"Historic fort complex, courtyards and Mughal architecture","Inscribed by UNESCO in 1981 together with the Shalimar Gardens. The fort grew over several Mughal reigns and holds palaces, halls and courtyards.",Lahore Fort,lahore-fort
2,Badshahi Mosque,31.5881,74.3106,heritage,11:45,12:45,Explore the grand Mughal mosque next to the fort and take group photographs,"Completed in 1673 under Emperor Aurangzeb, this red sandstone mosque is one of the largest in the world and stands opposite Lahore Fort.",Badshahi Mosque,badshahi-mosque
2,Greater Iqbal Park & Minar-e-Pakistan,31.5925,74.3095,heritage,13:15,14:15,"Quick lunch nearby, then the iconic Minar-e-Pakistan. Leave by 2:15 PM for Wagah",The tower was completed in 1968 on the ground where the Lahore Resolution was passed in 1940. The park around it is a good place to rest between stops.,Minar-e-Pakistan;Greater Iqbal Park,minar-e-pakistan
2,Wagah Border ceremony,31.6047,74.5727,event,15:15,17:30,Flag-lowering parade at sunset. Reach by about 3:15 PM to get seats,"The daily flag-lowering ceremony at the Pakistan–India border, about 30 km east of the city. In late December it usually starts around 4:00–4:15 PM, ahead of a sunset near 5:10 PM; confirm the day's time locally. Everyone needs their CNIC or student ID. Leave bags in the bus, since they are usually not allowed in, and seating fills up early.",Wagah border ceremony;Wagah border Pakistan,wagah-border
2,Packages Mall,31.4713,74.3556,shopping,18:30,21:30,"One of Lahore's biggest malls: shopping, food court dinner and a cinema","A large mall on Walton Road, on the way back from Wagah. Brand stores, a big food court for dinner, a hypermarket and a cinema under one roof. Most shops stay open until about 10 PM.",Packages Mall Lahore,packages-mall
3,Wazir Khan Mosque,31.5826,74.3230,heritage,09:30,10:30,Famous for its colourful tilework in the Walled City,"Built in 1634–35 under Shah Jahan, the mosque is known for its detailed tilework and painted frescoes.",Wazir Khan Mosque,wazir-khan-mosque
3,Lahore Museum,31.5686,74.3080,museum,11:00,12:30,"Collections covering the region's history, art and archaeology","Dating from the 1860s, it is one of Pakistan's oldest museums and is known for its Gandhara sculpture, including the Fasting Buddha. The Zamzama gun stands outside on Mall Road.",Lahore Museum;Fasting Buddha Lahore Museum;Zamzama gun,lahore-museum
3,Army Museum Lahore,31.5168,74.3847,museum,13:15,15:30,"Military history, aircraft and the Jinnah Gallery. Book the group visit in advance; lunch at the museum cafeteria","Exhibits on Pakistan's military history, plus an MI-17 helicopter, a Cessna VIP aircraft, the Maj Aziz Bhatti command post and the free Jinnah Gallery. University groups must book ahead on the museum's website. Click the stop for full visit info: hours, booking and tickets.",Army Museum Lahore;Lahore Cantonment,army-museum
3,Liberty Market,31.5100,74.3436,shopping,16:30,20:00,"Fashion, shoes, jewellery and accessories. Back to the hotel early on New Year's Eve","A busy Gulberg market for fashion, shoes, jewellery and accessories. It is New Year's Eve: Gulberg and Mall Road get crowded and some roads may close late at night, so aim to be back at the hotel by about 10 PM.",Liberty Market Lahore;Gulberg Lahore,liberty-market
`;

// Day titles. Days missing here still work and show as "Day N".
// base = what the hotel row says on that day; leave = when the group leaves the hotel (drives the first arrival estimate)
window.DAYS={
  1:{date:'Tue 29 Dec',title:'Arrival & Lakshmi Chowk',summary:'Half day: arrive from Peshawar around 5:00 PM, check in, then an easy evening of food and a bazaar stroll',base:'Arrive ~5:00 PM from Peshawar · check in',leave:'17:45'},
  2:{date:'Wed 30 Dec',title:'Nashta, Mughal Lahore & Wagah',summary:'6:00 AM Lahori nashta in Androon Lahore and a rest at the hotel, then Lahore Fort, Badshahi Mosque and Minar-e-Pakistan, the Wagah Border ceremony in the afternoon, and dinner at Packages Mall',base:'Leave 6:00 AM for nashta',leave:'06:00'},
  3:{date:'Thu 31 Dec',title:'Museums & Liberty',summary:'Wazir Khan Mosque, Lahore Museum, the Army Museum and Liberty Market on New Year\'s Eve',base:'Leave 9:00 AM',leave:'09:00'},
  4:{date:'Fri 1 Jan',title:'Back to Peshawar',summary:'Breakfast at the hotel, check out, and leave for Peshawar around 8:00 AM. About 5–6 hours by the M-2 and M-1 motorways; leave room for winter fog.',base:'Breakfast · check out · leave ~8:00 AM for Peshawar'}
};
