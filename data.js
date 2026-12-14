// Photos are hotlinked from Wikimedia Commons and credited on each picture and in the credits list.
const LICENSES = {
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  "Public domain": "https://creativecommons.org/publicdomain/mark/1.0/"
};

const P = (file, by, license) => ({ file, by, license });

const PHOTOS = {
  maroon:   P("Maroon Bells (11553)a.jpg", "Rhododendrites", "CC BY-SA 4.0"),
  beach:    P("Kaanapalibeach.jpg", "Rockpocket", "Public domain"),
  montreal: P("Montreal, Quebec skyline.jpg", "Quintin Soloviev", "CC BY 4.0"),
  barharbor:P("Bar Harbor, ME.jpg", "Quintin Soloviev", "CC BY 4.0"),
  museum:   P("PhiladelphiaMuseumOfArt2017.jpg", "Meihe Chen", "CC BY-SA 4.0"),
  hammock:  P("Hammock11.jpg", "Wikipediuh", "CC BY-SA 4.0"),
  hike:     P("Hiking to the Ice Lakes. San Juan National Forest, Colorado.jpg", "Paxson Woelber", "CC BY-SA 4.0"),
  scenic:   P("Going-to-the-Sun Road - Glacier National Park.jpg", "MPSharwood", "CC BY-SA 4.0"),
  fancy:    P("Tournedos Rossini with Truffle Madeira Sauce.jpg", "kennejima", "CC BY 2.0"),
  truck:    P("Falafel truck in NYC blizzard.jpg", "Sashimi-b", "CC BY-SA 4.0"),
  cottage:  P("Country cottage, Inch Island - geograph.org.uk - 3951065 (cropped).jpg", "Kenneth Allen", "CC BY-SA 2.0"),
  resort:   P("USA Colorado Broadmoor Back(2).JPG", "Keith Knapp", "CC BY-SA 3.0"),

  chicago:  P("Chicago River ferry b.jpg", "John Picken; derivative by Georgfotoart", "CC BY 2.0"),
  philly:   P("Philadelphia skyline 20240528 (cropped 2-1).jpg", "颐园居", "CC BY-SA 4.0"),
  boston:   P("Boston -Massachusetts State House (48718911666).jpg", "Ajay Suresh", "CC BY 2.0"),
  sandiego: P("La Jolla Shores view (cropped).jpg", "Dirk Hansen", "CC BY-SA 3.0"),
  seattle:  P("Seattle Center as night falls.jpg", "Jeffery Hayes", "CC BY-SA 3.0"),
  vancouver:P("Skyline of Vancouver, Canada.jpg", "Quintin Soloviev", "CC BY 4.0"),
  quebec:   P("Quebec City in September 2026.jpg", "Hayden Soloviev", "CC BY 4.0"),
  acadia:   P("Acadia National Park 02.JPG", "Plh1234us", "CC BY-SA 3.0"),
  rockies:  P("Rocky Mountain National Park in September 2011 - Glacier Gorge from Bear Lake.JPG", "Daniel Mayer (Mav)", "CC BY-SA 3.0"),
  smokies:  P("View atop Cliff Tops on Mount LeConte, GSMNP, TN.jpg", "AppalachianCentrist", "CC BY-SA 4.0"),
  charleston:P("East Battery Street Charleston Aug2010.jpg", "Chris Pruitt", "CC BY-SA 3.0"),
  destin:   P("View of Destin, Florida from the Destin Harbor.jpg", "Destin Vacation Boat Rentals", "CC BY 2.0"),
  tahoe:    P("Tahoe North Shore from the East Shore.jpg", "Lara Farhadi", "CC BY 2.0"),
  mackinac: P("Grand Hotel, Mackinac Island, Michigan - 53793790630.jpg", "rboed", "CC BY 2.0"),
  tetons:   P("Barns grand tetons.jpg", "Jon Sullivan", "Public domain"),
  maui:     P("Haleakala National Park 02.jpg", "Niagara66", "CC BY-SA 4.0"),
  hillcountry:P("Downtown Fredericksburg, TX IMG 0406.JPG", "Hot Furnace", "CC BY-SA 4.0")
};

// This-or-that questions. Each side is a photo or an emoji card.
const PAIRS = [
  { id: "mountains_vs_beach", q: "Mountains or beach?",
    a: { label: "Mountains", photo: "maroon" }, b: { label: "Beach", photo: "beach" } },
  { id: "city_vs_smalltown", q: "Big city or small town?",
    a: { label: "Big city buzz", photo: "montreal" }, b: { label: "Small-town charm", photo: "barharbor" } },
  { id: "culture_vs_chill", q: "Culture or chill?",
    a: { label: "Museums & history", photo: "museum" }, b: { label: "Do absolutely nothing", photo: "hammock" } },
  { id: "hike_vs_scenic", q: "Get out on the trail, or see it from the car?",
    a: { label: "Hike it", photo: "hike" }, b: { label: "Scenic drive", photo: "scenic" } },
  { id: "fancy_vs_casual", q: "How do we eat?",
    a: { label: "Nice sit-down dinners", photo: "fancy" }, b: { label: "Casual & cheap eats", photo: "truck" } },
  { id: "house_vs_resort", q: "Where do we stay?",
    a: { label: "One big rental house, all together", photo: "cottage" }, b: { label: "A hotel or resort", photo: "resort" } },
  { id: "planned_vs_winging", q: "How planned should the days be?",
    a: { label: "Plan it out", emoji: "📋", tint: "#2f6f8f" }, b: { label: "Wing it", emoji: "🎲", tint: "#b4532a" } },
  { id: "warm_vs_cool", q: "What weather sounds best?",
    a: { label: "Warm & sunny", emoji: "☀️", tint: "#d9902b" }, b: { label: "Cool & crisp", emoji: "🍂", tint: "#6b5b95" } }
];

const PLACES = [
  { id: "chicago", name: "Chicago", photo: "chicago", blurb: "Lakefront, architecture boat tours, big museums and deep-dish." },
  { id: "philly", name: "Philadelphia", photo: "philly", blurb: "Liberty Bell, Independence Hall, great food, very walkable." },
  { id: "boston", name: "Boston", photo: "boston", blurb: "Freedom Trail history, harbor, seafood and old neighborhoods." },
  { id: "sandiego", name: "San Diego", photo: "sandiego", blurb: "Beaches, the zoo, mild weather all year." },
  { id: "seattle", name: "Seattle & the San Juan Islands", photo: "seattle", blurb: "City sights plus ferry rides out to quiet islands." },
  { id: "vancouver", name: "Vancouver & Victoria, Canada", photo: "vancouver", blurb: "Mountains meet the ocean, then a ferry to Victoria's gardens." },
  { id: "quebec", name: "Quebec City & Montreal, Canada", photo: "quebec", blurb: "Old-world stone streets and French food, no ocean flight needed." },
  { id: "maine", name: "Maine coast & Acadia", photo: "acadia", blurb: "Lighthouses, lobster rolls, rocky shore and easy park drives." },
  { id: "rockies", name: "Colorado Rockies", photo: "rockies", blurb: "Alpine lakes, mountain towns, cool summer air." },
  { id: "smokies", name: "Great Smoky Mountains", photo: "smokies", blurb: "Misty ridges, cabins, scenic drives and waterfalls." },
  { id: "charleston", name: "Charleston & Savannah", photo: "charleston", blurb: "Southern charm, historic homes, Lowcountry cooking." },
  { id: "gulf", name: "Florida Gulf Coast (Destin / 30A)", photo: "destin", blurb: "White sand, calm water, beach-house week." },
  { id: "tahoe", name: "Lake Tahoe", photo: "tahoe", blurb: "Clear blue lake, mountains all around, boating and hiking." },
  { id: "mackinac", name: "Mackinac Island & Northern Michigan", photo: "mackinac", blurb: "No cars, horse carriages, fudge, the Grand Hotel porch." },
  { id: "tetons", name: "Grand Teton & Yellowstone", photo: "tetons", blurb: "Big peaks, geysers, bison and moose." },
  { id: "maui", name: "Maui, Hawaii", photo: "maui", blurb: "Beaches, snorkeling, sunrise at Haleakalā. A long flight." },
  { id: "hillcountry", name: "Texas Hill Country", photo: "hillcountry", blurb: "Fredericksburg, wineries, rivers, and we can drive there." }
];

const SEASONS = ["Spring", "Summer", "Fall", "Winter", "Around the holidays", "Anytime works"];

const TRAVEL = [
  { id: "drive", label: "🚗 Driving distance only" },
  { id: "short", label: "✈️ A short flight (about 3 hours or less)" },
  { id: "any_us", label: "🌎 Any flight within the US" },
  { id: "passport", label: "🛂 Passport trip is fine (Canada, etc.)" }
];

const BUDGET = [
  { id: "cheap", label: "💵 Keep it cheap" },
  { id: "mid", label: "💵💵 Middle of the road" },
  { id: "splurge", label: "💵💵💵 Let's splurge a little" },
  { id: "any", label: "🤷 No strong feelings" }
];

const MUST_HAVES = [
  "🏊 Pool", "🚶 Walkable", "👶 Baby-friendly", "🪑 Easy on the feet", "🍽️ Great food",
  "🌲 Nature", "🏛️ History", "🛍️ Shopping", "🎭 Shows & music", "⛳ Golf", "🎣 Fishing",
  "🧘 Quiet downtime", "🛏️ My own bedroom & bathroom", "🚆 No car needed"
];
