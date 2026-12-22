# Explore Lahore · University Trip Plan

An interactive map and day-by-day plan for our university trip from Peshawar to Lahore, **29 December – 1 January (3 nights)**.

**Live site:** https://ahmadkhanraj01.github.io/lahore-tour/

Pick a day to see its stops on the map with the driving route and arrival times. Click any stop to open a photo slider on the right.

**More places to visit:** https://ahmadkhanraj01.github.io/lahore-tour/explore.html lists places that are not in the plan (Neon Square, The Monal, Joyland and more), with approximate prices.

## The plan

| Day | Date | Plan |
|---|---|---|
| 1 | Tue 29 Dec | Arrive from Peshawar around 5:00 PM and check in near Lakshmi Chowk. Dinner at Lakshmi Chowk food street, then a stroll through Anarkali Bazaar and Mall Road. |
| 2 | Wed 30 Dec | 6:00 AM Lahori nashta in Androon Lahore, then back to the hotel to rest. Lahore Fort, Badshahi Mosque and Minar-e-Pakistan, the Wagah Border ceremony in the afternoon, and dinner at Packages Mall. |
| 3 | Thu 31 Dec | Wazir Khan Mosque, Lahore Museum, the Army Museum (lunch at the museum cafeteria) and Liberty Market. Back at the hotel by about 10 PM on New Year's Eve. |
| 4 | Fri 1 Jan | Breakfast, check out, and leave for Peshawar around 8:00 AM. |

### Before the trip

- **Army Museum:** the group visit must be booked in advance on [armymuseumlahore.pk](https://armymuseumlahore.pk/) and confirmed by the museum. The full visit info is on the site: hours, tickets, rules and contact numbers.
- **Wagah Border:** reach by about 3:15 PM for seats. Everyone needs a CNIC or student ID, and bags usually aren't allowed in.
- **Weather:** December mornings are cold and foggy, so bring jackets.

## Features

- Day tabs with a numbered list of stops, times and a short description of each
- Map with the route for each day, travel times between stops, and a warning when a stop would be reached late
- Drive and walk modes, plus a link to open each day's route in Google Maps
- Photo slider that slides in from the right, with the group's own photos for each place
- Visit info for places that need it (currently the Army Museum)
- A "More places to visit" page with prices, where anyone can add a place to a day on their own copy of the plan

## More places and "Add to plan"

`explore.html` shows extra places with opening hours, time needed, distance from the hotel and approximate prices (with the source and the month they were checked).

- The **map** shows every place as a numbered pin matching its card, plus the hotel. The type filters apply to the map too, and **Show on map** zooms to a place.
- **Add to plan** puts a place into a day and time slot. The form shows that day's plan and warns about clashes.
- Added places are saved **only in that person's browser**. They show up in the main plan marked "Added by you", and only that person can see them.
- **Copy list for Ahmad** and **Send on WhatsApp** share the list of picks. Places only become part of the official plan for everyone when they are added to `assets/plan.js`.

## Site structure

The site has two pages that share the same data, code and photos:

```
index.html  (Explore Lahore: the trip plan)
├── "More places to visit" button ──► explore.html
├── Day tabs: Day 1 · Day 2 · Day 3 · Day 4 · All places
├── Stop list: times, travel between stops, places you added
├── Map: numbered stops and the day's route (drive or walk)
└── Photo panel: slides in from the right with photos and visit info

explore.html  (More places to visit)
├── "Back to the plan" link ──► index.html
├── Filters: Entertainment · Food · Heritage · Park · Shopping
├── Place cards: photo, hours, prices, Add to plan, Directions
├── Map: numbered pins matching the cards, plus the hotel
├── Photo panel: same as on the plan page
└── Your picks bar: view in plan, copy the list, send on WhatsApp
```

Files in the repository:

```
lahore-tour/
├── index.html                the trip plan page
├── explore.html              the "More places to visit" page
├── assets/
│   ├── plan.js               the official itinerary (stops and day titles)
│   ├── extra-places.js       the extra places, with prices
│   ├── photo-credits.js      photographer and licence for downloaded photos
│   ├── shared.js             code for both pages: photo slider, visit info, saved picks
│   └── shared.css            styles for both pages
├── photos/
│   ├── README.txt            which folder belongs to which place
│   └── <place-name>/         1.jpg, 2.jpg, … for each place
├── .github/workflows/
│   └── static.yml            publishes the site to GitHub Pages on every push to main
├── README.md
├── rules.md                  rules for AI agents working in this repository
└── CLAUDE.md                 loads rules.md
```

## Editing the plan

All the stops are in a table in `assets/plan.js`, inside `PLAN_CSV`. Each line is one stop:

| Column | Meaning |
|---|---|
| `days` | Day number(s) the stop belongs to, separated by `\|` |
| `name` | Name shown in the list and on the map |
| `lat`, `lng` | Location in decimal degrees |
| `category` | `heritage`, `museum`, `shopping`, `fun`, `park`, `event`, `food`, `hotel` or `base` (the hotel start point) |
| `start`, `end` | Times in 24-hour `HH:MM` |
| `summary` | One line shown in the list |
| `about` | Longer description shown on hover and in the photo panel |
| `photos` | Wikimedia Commons searches used when the stop has no photos of its own |
| `folder` | Name of the stop's folder inside `photos/` |

Put any text that contains a comma in double quotes, otherwise the columns shift. Day titles, dates and leaving times are in the `DAYS` list in `assets/plan.js`, and visit info is in `DETAILS` in `assets/shared.js`.

The extra places and their prices are in `assets/extra-places.js`; the comment at the top of that file explains each field. Don't change a place's `id` once people have added it, because their saved picks use it.

## Adding photos

Put pictures in the stop's folder inside `photos/`, named with numbers starting from 1: `1.jpg`, `2.jpg`, `3.png` and so on. Don't skip numbers, because the slider stops at the first missing one. The allowed types are `.jpg`, `.jpeg`, `.png` and `.webp`. If a folder is empty, the slider shows photos from Wikimedia Commons instead. GitHub Pages treats `1.JPG` and `1.jpg` as different files, so match the name exactly. If you replace a downloaded photo with your own, delete its line in `assets/photo-credits.js` so the old photographer isn't credited for it. `photos/README.txt` lists which folder belongs to which stop.

## Running it locally

Open `index.html` in a browser. No install or build step is needed, but the map, routes and Wikimedia photos need an internet connection.

## Credits

Map tiles © [OpenFreeMap](https://openfreemap.org) · © OpenMapTiles · map data © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors. Maps are drawn with [MapLibre GL JS](https://maplibre.org) and routes come from OSRM. Some place photos are by Flickr photographers under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), resized; each is credited in the photo slider and in `assets/photo-credits.js`. Fallback photos come from [Wikimedia Commons](https://commons.wikimedia.org), credited under each picture.

Travel times are typical road estimates without live traffic. Check opening hours and group bookings before visiting.
