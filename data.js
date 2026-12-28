/* ==========================================================================
   WORLD IS CLASSROOM — Curated Educational & Cultural Family Itineraries
   Quality scores (Fun, Education, Immersion, Wonder): 1–5 scale, higher = richer.
   Practical logistics (Cost & Difficulty) are rated and filtered separately:
   - Cost: 1–4 ($ to $$$$), estimated land total for a family of 4 excl. flights.
   - Difficulty: 1 = Easy, 2 = Moderate, 3 = Adventurous.
   ========================================================================== */

const ITINERARIES = [
  {
    id: "kyoto-naoshima",
    title: "Kyoto & Naoshima: Craft, Shrines & Art",
    destination: "Japan",
    gygQuery: "Kyoto, Japan",
    region: "East Asia",
    duration: "9 Days",
    daysCount: 9,
    ages: "Ages 8–16",
    bestSeason: "Oct–Nov · Mar–May",
    themes: ["Art & Craft", "History & Classics"],
    costLevel: 3,
    costDisplay: "$$$",
    costRange: "$5,400–$7,900",
    costNote: "Est. for a family of 4 (land, boutique stays & private workshops, excl. flights).",
    difficultyLevel: 2,
    difficultyLabel: "Moderate",
    difficultyShort: "Mod",
    difficultyNote: "Long-haul jet lag, daily train transfers with luggage forwarding, and 4–6 miles of pleasant walking per day.",
    image: "images/kyoto.jpg",
    imageAlt: "Early-morning lanterns along Yasaka-dori leading toward Yasaka Pagoda in Kyoto, Japan",
    summary: "Trace 1,200 years of living craftsmanship—from dawn shrine walks and woodblock printing to contemporary museum islands on the Seto Inland Sea.",
    scores: {
      fun: 4.5,
      funNote: "Bullet trains, ninja-era castle floors that chirp like nightingales, island cycling, and hands-on ukiyo-e carving.",
      education: 5.0,
      educationNote: "Deep immersion in Edo-period history, woodblock physics, Shinto-Buddhist architecture, tea aesthetics, and sustainable island art.",
      immersion: 5.0,
      immersionNote: "Working printmaker and tea-master studios, quiet machiya backstreets, island ferry rhythms, and local dining counters.",
      wonder: 4.5,
      wonderNote: "Dawn torii gates in soft Kyoto mist, contemplative stone gardens, and Tadao Ando's sunlit subterranean museums."
    },
    curriculum: ["East Asian History", "Traditional Printmaking", "Architecture & Engineering", "Ecology & Tea Ceremony", "Contemporary Art"],
    featuredStay: "Ace Hotel Kyoto & Benesse House",
    featuredHighlight: "Private woodblock print studio & Uji tea master lesson",
    hotels: [
      {
        name: "Ace Hotel Kyoto",
        location: "Nakagyo Ward, Kyoto",
        cost: "$$$",
        image: "images/hotel-ace-kyoto.jpg",
        imageAlt: "Kengo Kuma timber-lattice ceiling inside Ace Hotel Kyoto",
        setup: "Connecting King + Double Queen Tatami Suites",
        why: "Designed by Kengo Kuma inside a restored 1926 telephone exchange—central for transit, vibrant courtyard lobby, and easy for older kids to love.",
        perks: "Daily breakfast for up to 2–4 (room category), $100 F&B credit, priority connecting-room requests, early check-in when available."
      },
      {
        name: "The Shinmonzen",
        location: "Gion, Kyoto",
        cost: "$$$$",
        image: "images/hotel-shinmonzen.jpg",
        imageAlt: "Balcony overlooking lush trees and the Shirakawa canal at The Shinmonzen in Gion, Kyoto",
        setup: "Adjacent River-View Suites (upgrade option)",
        why: "Quiet 9-suite sanctuary along the Shirakawa Canal with curated contemporary art and cypress soaking tubs for restful evenings.",
        perks: "Complimentary daily breakfast, $100 hotel credit, welcome artisan amenity, late check-out on availability."
      },
      {
        name: "Benesse House Park",
        location: "Naoshima Island",
        cost: "$$$",
        image: "images/hotel-benesse.jpg",
        imageAlt: "Twilight view of Benesse House Park glowing along the shore of Naoshima Island",
        setup: "Tadao Ando-designed Twin Park Suites",
        why: "Waking up inside an architectural sculpture park gives families private evening access to museum galleries after day-trippers depart.",
        perks: "After-hours Benesse House Museum entry, complimentary island shuttle, breakfast overlooking the Seto Inland Sea."
      }
    ],
    days: [
      {
        day: "Day 1",
        title: "Arrival & Machiya Orientation",
        stay: "Ace Hotel Kyoto",
        activities: [
          "Private airport transfer from Kansai (KIX) or smooth Haruka Express train introduction.",
          "Gentle jet-lag walk through Nishiki Market to sample seasonal pickles, yuba, and taiyaki.",
          "Early ramen dinner and sketchbook setup with custom Japanese stamp passport."
        ],
        prompt: "What architectural clue tells you a building in Kyoto is designed to survive both summer humidity and earthquakes?"
      },
      {
        day: "Day 2",
        title: "Dawn Shrines & Woodblock Print Lab",
        stay: "Ace Hotel Kyoto",
        activities: [
          "6:45 AM Fushimi Inari lower-trail hike before crowds arrive—count and map torii gate inscriptions.",
          "Private two-hour ukiyo-e woodblock carving and printing workshop with a third-generation Kyoto studio.",
          "Afternoon free time along the Kamo River stepping stones."
        ],
        prompt: "Compare how a carved woodblock spreads ink versus modern digital printing. Why do multiple colors need registration marks?"
      },
      {
        day: "Day 3",
        title: "Castles, Gardens & Zen Engineering",
        stay: "Ace Hotel Kyoto",
        activities: [
          "Nijo Castle visit to test the famous 'nightingale floors' built to warn samurai of intruders.",
          "Afternoon at Ryoan-ji's dry rock garden—sketching perspective from different angles to count the hidden 15th stone.",
          "Evening hands-on bento or wagashi sweet-shaping class."
        ],
        prompt: "Why can you never see all 15 stones of Ryoan-ji at the same time from the wooden veranda?"
      },
      {
        day: "Day 4",
        title: "Uji Tea Chemistry & Nara's Great Buddha",
        stay: "Ace Hotel Kyoto",
        activities: [
          "Morning family tea ceremony in Uji: compare shade-grown matcha cultivation with standard green tea.",
          "Short JR ride to Nara's Todai-ji Temple to examine ancient bronze-casting scale and meet sacred deer.",
          "Evening luggage-forwarding briefing so days 6–7 stay carry-on light."
        ],
        prompt: "How did shading tea leaves from sunlight change both their color and their taste?"
      },
      {
        day: "Days 5–6",
        title: "Shinkansen Physics & Naoshima Art Island",
        stay: "Benesse House Park",
        activities: [
          "High-speed Shinkansen bullet train to Okayama plus coastal ferry to Naoshima Island.",
          "Guided rental e-bike loop past Yayoi Kusama's pumpkins and the subterranean Chichu Art Museum.",
          "Evening gallery walk under twilight skies once the day ferries leave."
        ],
        prompt: "Why did architect Tadao Ando bury the Chichu Art Museum beneath the hillside rather than build upward?"
      },
      {
        day: "Day 7",
        title: "Teshima Island & Civic Renewal",
        stay: "Benesse House Park",
        activities: [
          "Boat hop to neighboring Teshima for the quiet raindrop architecture of Teshima Art Museum.",
          "Terraced rice-paddy picnic and conversation on how art revitalized aging fishing islands.",
          "Return ferry to Uno Port for a relaxed coastal dinner."
        ],
        prompt: "How can public art change the economy and future of a small rural town?"
      },
      {
        day: "Days 8–9",
        title: "Bamboo Groves, Pottery & Departure",
        stay: "Ace Hotel Kyoto",
        activities: [
          "Return to Kyoto via bullet train; afternoon Kiyomizu-yaki ceramic glazing workshop.",
          "Final twilight stroll through Higashiyama and reflection journaling over okonomiyaki.",
          "Departure transfer to KIX with your fired artwork shipped home."
        ],
        prompt: "Pick one craft tradition from Japan you saw this week—what value does slowing down add to the finished object?"
      }
    ],
    prep: {
      younger: [
        "Wabi Sabi by Mark Reibstein — gentle picture-book introduction to Japanese aesthetics.",
        "Hokusai: The Man Who Painted a Picture of a Mountain by Deborah Kogan Ray.",
        "Studio Ghibli's Kiki's Delivery Service or My Neighbor Totoro for cultural texture."
      ],
      older: [
        "Klara and the Sun (optional teen read) or Japanese Tales by Royall Tyler.",
        "NHK World's Japanology Plus episodes on Woodblock Prints, Matcha, and Joinery.",
        "Pre-trip mini-challenge: learn 10 polite phrases plus katakana for train station signs."
      ],
      packing: [
        "Slip-on shoes with nice socks for frequent temple & workshop entries.",
        "Hard-backed watercolor sketchbook and compact travel brush pen.",
        "Daypacks only for Naoshima (main bags forward seamlessly via Yamato takkyubin)."
      ]
    }
  },
  {
    id: "rome-pompeii-amalfi",
    title: "Rome, Pompeii & Amalfi: Empire to Volcano",
    destination: "Italy",
    gygQuery: "Rome, Italy",
    region: "Europe",
    duration: "10 Days",
    daysCount: 10,
    ages: "Ages 6–17",
    bestSeason: "Apr–May · Sep–Oct",
    themes: ["History & Classics", "Science & Nature"],
    costLevel: 3,
    costDisplay: "$$$",
    costRange: "$5,800–$8,400",
    costNote: "Est. for a family of 4 (hotel rooms, private guides & hands-on labs, excl. flights).",
    difficultyLevel: 2,
    difficultyLabel: "Moderate",
    difficultyShort: "Mod",
    difficultyNote: "Walkable cobblestone cities, one smooth high-speed train south, and a short uphill volcanic trail with great rest stops.",
    image: "images/rome.jpg",
    imageAlt: "Golden-hour sunlight illuminating the ancient travertine arches of the Colosseum against a clear blue sky in Rome, Italy",
    summary: "Walk through 2,000 years of Roman engineering and volcanic geology—with archaeologist-led ruins, gladiator school, and coastal farm labs.",
    scores: {
      fun: 5.0,
      funNote: "Gladiator training on the Appian Way, Vesuvius crater hikes, fresh mozzarella pulling, and gelato science walks.",
      education: 5.0,
      educationNote: "Unrivaled synthesis of Classical Latin history, Roman concrete engineering, volcanology, archaeology, and Renaissance art.",
      immersion: 4.0,
      immersionNote: "Home-kitchen pasta making, organic lemon terraces, and practicing archaeologists—balanced with iconic landmark stops.",
      wonder: 5.0,
      wonderNote: "Standing inside the Pantheon's beam of light, peering into Vesuvius's crater rim, and walking streets frozen in AD 79."
    },
    curriculum: ["Ancient Roman History", "Volcanology & Geology", "Classical Engineering", "Art History", "Food Science"],
    featuredStay: "Hotel de la Ville & Santa Caterina",
    featuredHighlight: "Archaeologist-led Pompeii walk & Appian Way gladiator lab",
    hotels: [
      {
        name: "Hotel de la Ville",
        location: "Top of Spanish Steps, Rome",
        cost: "$$$$",
        image: "images/hotel-de-la-ville.jpg",
        imageAlt: "Striped umbrellas and terracotta courtyard dining at Hotel de la Ville in Rome",
        setup: "Connecting Deluxe & Family Courtyard Suites",
        why: "Steps from Villa Borghese gardens (essential kid running space) with sweeping rooftop views that bring Rome's seven hills to life.",
        perks: "Daily buffet breakfast, $100 hotel credit, Rocco Forte Kids VIP welcome amenities, priority connecting suites."
      },
      {
        name: "Palazzo Montemartini",
        location: "Central Rome (near Aurelian Walls)",
        cost: "$$$",
        image: "images/hotel-montemartini.jpg",
        imageAlt: "Illuminated Palazzo Montemartini rising beside the ancient Servian Wall in Rome",
        setup: "Junior Suites & Interconnecting Family Rooms",
        why: "The hotel's lobby literally encloses a section of the 4th-century BC Servian Wall—an immediate history lesson at breakfast.",
        perks: "Daily breakfast, $100 spa/dining credit, room upgrade on availability, close to Termini for the Naples train."
      },
      {
        name: "Hotel Santa Caterina",
        location: "Amalfi Coast",
        cost: "$$$$",
        image: "images/hotel-santa-caterina.jpg",
        imageAlt: "Evening lights glowing over the cliffside beach club and pool at Hotel Santa Caterina on the Amalfi Coast",
        setup: "Sea-View Suites with lemon-grove elevator access",
        why: "Cliffside calm after Rome's bustle, with saltwater pool access and effortless private boat excursions to Capri or Positano.",
        perks: "Complimentary daily breakfast, $100 resort credit, flexible check-in/out when available."
      }
    ],
    days: [
      {
        day: "Day 1",
        title: "Rome's Seven Hills & Gelato Physics",
        stay: "Palazzo Montemartini",
        activities: [
          "Private transfer from FCO and relaxed stroll past the Servian Wall directly behind your hotel.",
          "Orientation walk through the Pantheon (measure the oculus light beam!) and Piazza Navona's ancient stadium footprint.",
          "Artisan gelato tasting contrasting dense Italian gelato with churned ice cream air content."
        ],
        prompt: "Look straight up at the Pantheon's open ceiling: why doesn't the giant concrete dome collapse under its own weight?"
      },
      {
        day: "Day 2",
        title: "Underground Colosseum & Forum Detective Walk",
        stay: "Palazzo Montemartini",
        activities: [
          "Kid-specialist historian guide through the Colosseum, Palatine Hill, and Roman Forum using layered overlay reconstructions.",
          "Afternoon hands-on Roman mosaic workshop where each child sets genuine marble tesserae.",
          "Sunset overlook from Capitoline Hill."
        ],
        prompt: "What engineered features allowed 50,000 Roman spectators to exit the Colosseum in under 15 minutes?"
      },
      {
        day: "Day 3",
        title: "Gladiator School & Aqueduct Biking",
        stay: "Palazzo Montemartini",
        activities: [
          "Two-hour historic gladiator school on the Appian Way (authentic wooden swords, tunics, and myth-busting about Roman arena life).",
          "E-bike or family bike ride past soaring stone aqueduct arches in Parco degli Acquedotti.",
          "Trastevere evening dinner."
        ],
        prompt: "How did gravity alone keep fresh mountain water flowing into Roman fountains and bathhouses across 50 miles?"
      },
      {
        day: "Day 4",
        title: "Vatican Masterpieces & Renaissance Perspective",
        stay: "Palazzo Montemartini",
        activities: [
          "Early-entry family scavenger tour of the Vatican Museums, Raphael Rooms (spot the ancient philosophers!), and Sistine Chapel.",
          "Hands-on street sketching outside Castel Sant'Angelo.",
          "Evening pasta-making class in a warm residential kitchen."
        ],
        prompt: "In Raphael's 'School of Athens,' how does linear perspective pull your eye toward Plato and Aristotle?"
      },
      {
        day: "Day 5",
        title: "High-Speed South & Pompeii Excavations",
        stay: "Hotel Santa Caterina",
        activities: [
          "Frecciarossa high-speed train to Naples; private driver with luggage straight to Pompeii.",
          "Three-hour tour with a practicing archaeologist exploring bakeries, thermopolia snack bars, and stepping stones.",
          "Late-afternoon cliffside drive to the Amalfi Coast."
        ],
        prompt: "Look at the deep wagon ruts and raised crossing stones in Pompeii's streets—what everyday problems did they solve?"
      },
      {
        day: "Day 6",
        title: "Mount Vesuvius Crater & Pyroclastic Science",
        stay: "Hotel Santa Caterina",
        activities: [
          "Guided hike to the rim of Mount Vesuvius crater to inspect fumaroles and volcanic tephra layers.",
          "Afternoon Herculaneum visit (smaller, better-preserved wooden beams and carbonized artifacts than Pompeii).",
          "Evening swim and coastal rest."
        ],
        prompt: "Compare the preservation of Pompeii and Herculaneum: how did ash fall versus pyroclastic surges leave different clues?"
      },
      {
        day: "Days 7–8",
        title: "Lemon Groves, Mozzarella Lab & Maritime History",
        stay: "Hotel Santa Caterina",
        activities: [
          "Family visit to an organic Amalfi lemon terrace and paper mill (Amalfi was medieval Europe's paper hub!).",
          "Farmhouse mozzarella-stretching and pizza wood-oven science workshop.",
          "Private boat day exploring sea caves and medieval watchtowers along the coast."
        ],
        prompt: "Why did sailors build coastal watchtowers in sightlines of one another along the Amalfi cliffs?"
      },
      {
        day: "Days 9–10",
        title: "Naples Underground & Departure",
        stay: "Naples boutique overnight / Departure",
        activities: [
          "National Archaeological Museum of Naples to view the actual frescoes and mosaics rescued from Pompeii.",
          "Farewell sfogliatella tasting and reflection journal binding.",
          "Morning flight home from NAP (or train back to Rome FCO)."
        ],
        prompt: "If future archaeologists excavated your bedroom in 2,000 years, which three objects would tell them the most about you?"
      }
    ],
    prep: {
      younger: [
        "Vacation Under the Volcano by Mary Pope Osborne (accessible Pompeii story).",
        "Rome Antics by David Macaulay for visual engineering humor.",
        "Build a baking-soda & vinegar stratovolcano cutaway to compare magma viscosity."
      ],
      older: [
        "City: A Story of Roman Planning and Construction by David Macaulay.",
        "Read Pliny the Younger's firsthand letters describing the AD 79 eruption.",
        "Watch NOVA's 'Roman Engineering' or Mary Beard's BBC clips on Pompeii daily life."
      ],
      packing: [
        "Grippy sneakers with thick soles for uneven basalt cobblestones and Vesuvius gravel.",
        "Lightweight wind layer for the summit rim even in warm shoulder seasons.",
        "Modest shoulders/knees scarves or tees ready for Vatican and Pantheon entries."
      ]
    }
  },
  {
    id: "oaxaca-living-culture",
    title: "Oaxaca: Zapotec Ruins, Textiles & Flavors",
    destination: "Mexico",
    gygQuery: "Oaxaca, Mexico",
    region: "North America",
    duration: "7 Days",
    daysCount: 7,
    ages: "Ages 5–16",
    bestSeason: "Oct–Mar",
    themes: ["Living Culture", "Art & Craft"],
    costLevel: 2,
    costDisplay: "$$",
    costRange: "$2,900–$4,400",
    costNote: "Est. for a family of 4 (courtyard boutique hotels, artisan workshops & private driver, excl. flights).",
    difficultyLevel: 1,
    difficultyLabel: "Easy",
    difficultyShort: "Easy",
    difficultyNote: "Minimal time-zone shift from the US, compact walkable colonial center, warm sunny days, and unhurried pacing.",
    image: "images/oaxaca.jpg",
    imageAlt: "Traditional hand-carved wooden pedal looms inside a sunlit adobe weaving studio in Oaxaca, Mexico",
    summary: "A joyful, high-color cultural classroom—where ancient mountaintop astronomy meets cochineal dye chemistry, woodcarving, and heirloom corn.",
    scores: {
      fun: 4.5,
      funNote: "Painting mythical alebrijes, market scavenger hunts, grinding cacao into hot chocolate, and spotting cactus gardens.",
      education: 5.0,
      educationNote: "Rich hands-on connections across Mesoamerican Zapotec history, botany, natural-dye chemistry, Spanish immersion, and food heritage.",
      immersion: 5.0,
      immersionNote: "Family weaving cooperatives, backyard carving studios, Spanish-speaking mercados, and heirloom-corn kitchens.",
      wonder: 4.0,
      wonderNote: "Cloud-ringed mountaintop plazas at Monte Albán, petrified mineral cliff cascades, and lantern-lit stone convents."
    },
    curriculum: ["Mesoamerican History", "Natural Dye Chemistry", "Ethnobotany", "Spanish Language", "Culinary Heritage"],
    featuredStay: "Quinta Real Oaxaca & Casa Oaxaca",
    featuredHighlight: "Teotitlán cochineal weaving & Monte Albán astronomy",
    hotels: [
      {
        name: "Quinta Real Oaxaca",
        location: "Centro Histórico, Oaxaca",
        cost: "$$",
        image: "images/hotel-quinta-real.jpg",
        imageAlt: "Restored 16th-century stone convent arches and courtyard at Quinta Real Oaxaca",
        setup: "Adjacent Cloister Suites around stone gardens",
        why: "A lovingly restored 16th-century convent with thick stone corridors, bright courtyard fountains, and a small swimming pool for afternoon breaks.",
        perks: "Complimentary daily breakfast, $100 dining credit, room upgrade on availability, early check-in."
      },
      {
        name: "Hotel Escondido Oaxaca",
        location: "Centro Histórico, Oaxaca",
        cost: "$$$",
        image: "images/hotel-escondido-oaxaca.jpg",
        imageAlt: "Warm sculptural plaster doorway and wooden dining area at Hotel Escondido Oaxaca",
        setup: "Minimalist Courtyard & Terrace Suites",
        why: "Contemporary Mexican architecture blending concrete, timber, and curated ceramics—great for design-loving families with older kids.",
        perks: "Daily breakfast included, $50–$100 property credit, welcome artisanal chocolate treat."
      },
      {
        name: "Hotel Casa Oaxaca",
        location: "Near Santo Domingo, Oaxaca",
        cost: "$$",
        image: "images/hotel-casa-oaxaca.jpg",
        imageAlt: "Terracotta and woven-art dining terrace at Casa Oaxaca",
        setup: "Warm Family Courtyard Rooms",
        why: "Intimate 7-room hideaway steps from the Ethnobotanical Garden with a celebrated kitchen and welcoming staff.",
        perks: "Full Oaxacan breakfast each morning, private courtyard hospitality, curated local market map."
      }
    ],
    days: [
      {
        day: "Day 1",
        title: "Courtyards, Cacao & Mercado Scavenger Hunt",
        stay: "Quinta Real Oaxaca",
        activities: [
          "Easy arrival into Oaxaca (OAX) and afternoon settle-in around the convent courtyard pool.",
          "Guided Spanish-language market scavenger hunt at Mercado Benito Juárez (spot chapulines, Oaxacan string cheese, and tropical fruits).",
          "Stone-ground hot chocolate tasting using roasted cacao, cinnamon, and almonds."
        ],
        prompt: "Which ingredients in Oaxacan hot chocolate originated in Mesoamerica, and which arrived later through global trade?"
      },
      {
        day: "Day 2",
        title: "Monte Albán & Ancient Sky Observatories",
        stay: "Quinta Real Oaxaca",
        activities: [
          "Morning visit to Monte Albán with a Zapotec heritage guide before midday heat.",
          "Examine the arrowhead-shaped observatory (Building J) and carved calendar glyphs.",
          "Relaxed afternoon sketching at the Ethnobotanical Garden (home to hundreds of endemic cactus and agave species)."
        ],
        prompt: "How did the Zapotecs level an entire mountaintop to build a city without modern bulldozers or steel tools?"
      },
      {
        day: "Day 3",
        title: "Natural-Dye Chemistry in Teotitlán del Valle",
        stay: "Quinta Real Oaxaca",
        activities: [
          "Full morning with a family weaving cooperative in Teotitlán del Valle.",
          "Crush dried cochineal insects with lime juice, baking soda, and copper—watch the red pigment shift color instantly (pH science!).",
          "Try pedal-loom weaving and share a home-cooked mole lunch."
        ],
        prompt: "What happens chemically when an acid (lime juice) versus a base (baking soda) mixes with cochineal dye?"
      },
      {
        day: "Day 4",
        title: "Alebrije Carving & Black Clay Traditions",
        stay: "Quinta Real Oaxaca",
        activities: [
          "Visit San Martín Tilcajete to carve and paint your own wooden alebrije creature using natural brushes and copal wood.",
          "Stop in San Bartolo Coyotepec to see how oxygen-free kiln firing turns clay gleaming jet-black (barro negro).",
          "Quiet evening read-aloud and taco crawl."
        ],
        prompt: "Why does starving a clay kiln of oxygen change the color of the clay from warm terracotta to metallic black?"
      },
      {
        day: "Day 5",
        title: "Heirloom Corn & Traditional Masa Lab",
        stay: "Quinta Real Oaxaca",
        activities: [
          "Hands-on nixtamalization workshop with a local cook: soak dried heirloom blue, red, and yellow corn in calcium-hydroxide water.",
          "Grind masa on a volcanic metate stone and press fresh tortillas and tlayudas over a clay comal.",
          "Afternoon visit to Santo Domingo Cultural Museum (goldwork of Tomb 7)."
        ],
        prompt: "How did ancient Mesoamerican peoples accidentally invent a chemistry step (nixtamalization) that unlocks hidden vitamins in corn?"
      },
      {
        day: "Day 6",
        title: "Hierve el Agua & Petrified Waterfalls",
        stay: "Quinta Real Oaxaca",
        activities: [
          "Scenic drive to Hierve el Agua's mineral-spring cliff pools—observe calcium carbonate deposits forming stone 'waterfalls' over millennia.",
          "Optional stop at Mitla to study intricate geometric stone mosaics built without mortar.",
          "Celebration rooftop dinner overlooking Santo Domingo church."
        ],
        prompt: "How are the mineral formations at Hierve el Agua similar to stalactites inside limestone caves?"
      },
      {
        day: "Day 7",
        title: "Printmaking & Farewell Journal",
        stay: "Departure",
        activities: [
          "Optional morning drop-in at a local linocut printmaking collective in Barrio de Xochimilco.",
          "Pack woven wool samples, painted alebrijes, and dye swatch cards into your travel field binder.",
          "Direct transfer to OAX for your flight home."
        ],
        prompt: "Which living tradition you witnessed this week surprised you most—and how are young artists keeping it alive?"
      }
    ],
    prep: {
      younger: [
        "Dreamers by Yuyi Morales — vivid celebration of storytelling and Mexican artistry.",
        "Funny Bones: Posada and His Day of the Dead Calaveras by Duncan Tonatiuh.",
        "Kitchen experiment: red cabbage pH color-changing test to preview cochineal dye!"
      ],
      older: [
        "Feathered Serpent and the Five Suns: A Mesoamerican Creation Myth by Duncan Tonatiuh.",
        "Netflix's 'Taco Chronicles' (Oaxaca episodes) or PBS 'Craft in America: Neighbors'.",
        "Map the altitude of Oaxaca Valley (5,100 ft) and compare plant adaptations to your hometown."
      ],
      packing: [
        "Refillable water bottles with wide-brim sun hats for Monte Albán and Hierve el Agua.",
        "Old apron or dark play shirts for cochineal dye and alebrije painting days.",
        "Soft bubble sleeve in your suitcase to carry home painted woodcarvings safely."
      ]
    }
  },
  {
    id: "costa-rica-cloud-forest",
    title: "Costa Rica: Cloud Forests & Citizen Science",
    destination: "Costa Rica",
    gygQuery: "La Fortuna, Costa Rica",
    region: "Central America",
    duration: "8 Days",
    daysCount: 8,
    ages: "Ages 6–17",
    bestSeason: "Dec–Apr · Jul (green)",
    themes: ["Science & Nature", "Living Culture"],
    costLevel: 2,
    costDisplay: "$$",
    costRange: "$3,400–$4,900",
    costNote: "Est. for a family of 4 (eco-lodges, private naturalist guides & conservation fees, excl. flights).",
    difficultyLevel: 2,
    difficultyLabel: "Moderate",
    difficultyShort: "Mod",
    difficultyNote: "Winding mountain drives between ecosystems, warm humidity, early wildlife wakeups, and unpaved forest trails.",
    image: "images/costarica.jpg",
    imageAlt: "Traveler crossing a rust-red suspension bridge above a misty tropical cloud forest canopy in Costa Rica",
    summary: "Step inside a living biology textbook—pairing volcano hot springs, night frog surveys with real biologists, and cacao fermentation science.",
    scores: {
      fun: 5.0,
      funNote: "Hanging canopy bridges, volcanic mud pools, zip-lines, night flashlight hikes, and spotting sloths from your porch.",
      education: 4.5,
      educationNote: "Hands-on tropical ecology, biodiversity transects, renewable energy (98%+ clean grid), and agroforestry cacao labs.",
      immersion: 4.0,
      immersionNote: "Working with field biologists, family cacao growers, and reforestation corridor teams inside nature lodges.",
      wonder: 5.0,
      wonderNote: "Silver mist pouring across canopy bridges, translucent glass frogs at night, volcano views, and wild sloths overhead."
    },
    curriculum: ["Biodiversity & Ecology", "Herpetology", "Climate & Conservation", "Botany & Fermentation", "Geography"],
    featuredStay: "Nayara Tented Camp & Monteverde Lodge",
    featuredHighlight: "Night biologist survey & canopy bridge biodiversity study",
    hotels: [
      {
        name: "Nayara Tented Camp",
        location: "Arenal Volcano, La Fortuna",
        cost: "$$$$",
        image: "images/hotel-nayara-tents.jpg",
        imageAlt: "Rainforest luxury tents below Arenal Volcano at Nayara Tented Camp",
        setup: "Twin-Connected Luxury Safari Tents with plunge pool",
        why: "Unobstructed volcano views, thermal mineral pools fed naturally by Arenal, and an onsite sloth sanctuary trail.",
        perks: "Complimentary daily breakfast, $100 resort credit, guided wildlife nature walk, early check-in when available."
      },
      {
        name: "Monteverde Lodge & Gardens",
        location: "Monteverde Cloud Forest",
        cost: "$$",
        image: "images/hotel-monteverde-lodge.jpg",
        imageAlt: "Aerial view of Monteverde Lodge & Gardens nestled inside lush cloud forest",
        setup: "Forest-View Family Rooms & Suites",
        why: "Solar-heated pool inside a butterfly conservatory, direct trail access, and knowledgeable onsite naturalists who adore curious kids.",
        perks: "Full breakfast daily, priority butterfly garden briefing, complimentary binoculars for youth explorers."
      },
      {
        name: "Arenal Observatory Lodge",
        location: "Arenal National Park edge",
        cost: "$$",
        image: "images/hotel-arenal-observatory.jpg",
        imageAlt: "Arenal Volcano rising directly behind the deck and pond of Arenal Observatory Lodge",
        setup: "Smithsonian-rooted Family Rooms & Casitas",
        why: "Originally built for volcanologists monitoring Arenal—offers genuine field-station energy at an approachable price point.",
        perks: "Daily breakfast, guided morning birding walk, direct lava-flow trails."
      }
    ],
    days: [
      {
        day: "Day 1",
        title: "Touchdown & Coffee Altitude Transition",
        stay: "Nayara Tented Camp",
        activities: [
          "Private transfer from SJO or LIR watching vegetation shift from dry pasture to lush lowland rainforest.",
          "Evening dip in naturally heated volcanic mineral springs while listening to howler monkeys.",
          "Field notebook setup: create your family species tally (birds, reptiles, mammals, insects)."
        ],
        prompt: "What subterranean energy source heats the water in Arenal's hot springs without any electricity or gas?"
      },
      {
        day: "Day 2",
        title: "Canopy Bridges & Sloth Ecology",
        stay: "Nayara Tented Camp",
        activities: [
          "Guided dawn hike along suspension bridges at Arenal's rainforest canopy level—compare forest floor vs. emergent sunlight.",
          "Check in on cecropia trees to spot three-toed and two-toed sloths using spotting scopes.",
          "Optional whitewater float on the gentle Balsa River (Class II–III, family-friendly)."
        ],
        prompt: "Why do sloths descend to the forest floor only once a week despite the huge risk from predators?"
      },
      {
        day: "Day 3",
        title: "Bean-to-Bar Cacao Fermentation Lab",
        stay: "Nayara Tented Camp",
        activities: [
          "Hands-on organic cacao farm lab: crack open fresh cacao pods, taste the sweet white pulp, and track fermentation temperature boxes.",
          "Roast, winnow, grind, and temper chocolate bars to pack for your journey.",
          "Evening lantern-lit frog pond survey counting red-eyed tree frogs and glass frogs."
        ],
        prompt: "Why does raw cacao taste bitter and fruity while roasted chocolate tastes nutty and sweet? Hint: microbes do the first step!"
      },
      {
        day: "Day 4",
        title: "Lake Arenal Renewable Energy Crossing",
        stay: "Monteverde Lodge & Gardens",
        activities: [
          "Scenic boat-and-van crossing over Lake Arenal—spot giant wind turbines feeding Costa Rica's renewable electricity grid.",
          "Ascend into cool misty Monteverde cloud forest; notice how air temperature drops with every 1,000 ft.",
          "Settle into the lodge's enclosed butterfly and orchid gardens."
        ],
        prompt: "How does a country with zero oil drilling generate nearly all of its electricity from water, wind, sun, and volcanoes?"
      },
      {
        day: "Day 5",
        title: "Cloud Forest Reserve & Night Herpetology",
        stay: "Monteverde Lodge & Gardens",
        activities: [
          "Morning biologist walk through Monteverde Cloud Forest Reserve searching for resplendent quetzals and epiphytes.",
          "Afternoon visit to the Monteverde Bat Jungle or hummingbird gallery (track wing-beat speeds).",
          "Guided dusk flashlight walk studying nocturnal insects, sleeping birds, and glowing fungi."
        ],
        prompt: "Why are plants like bromeliads and orchids able to survive high in tree branches without ever touching soil?"
      },
      {
        day: "Day 6",
        title: "Citizen-Science Reforestation & Canopy Thrill",
        stay: "Monteverde Lodge & Gardens",
        activities: [
          "Morning tree-planting and seed-bank session supporting the Bellbird Biological Corridor.",
          "Afternoon optional canopy zip-line adventure flying between cloud-forest platforms (age 6+).",
          "Local farm-to-table dinner with Costa Rican casado traditions."
        ],
        prompt: "Why do conservationists plant narrow 'corridors' of trees connecting separate forest patches instead of just protecting isolated parks?"
      },
      {
        day: "Days 7–8",
        title: "Pacific Mangrove Finale & Departure",
        stay: "Coastal eco-hotel / Departure",
        activities: [
          "Descend toward the coast for a quiet kayak tour through estuarine mangrove roots (spotted crabs, herons, nurseries for reef fish).",
          "Final species count tally and watercolor map recap in your nature journals.",
          "Afternoon or Day 8 departure from SJO or LIR."
        ],
        prompt: "How do twisted mangrove roots protect both baby sea creatures AND coastal towns during big ocean storms?"
      }
    ],
    prep: {
      younger: [
        "Over and Under the Rainforest by Kate Messner.",
        "The Great Kapok Tree by Lynne Cherry for ecosystem interdependence.",
        "Practice using compact kid binoculars in your backyard before departure."
      ],
      older: [
        "Tropical Nature: Vital Insights into the Life of the Rainforest by Adrian Forsyth.",
        "BBC Planet Earth II: 'Jungles' episode + Cornell Lab of Ornithology Merlin Bird ID app.",
        "Download iNaturalist ahead of time to log verified sightings for global biodiversity databases."
      ],
      packing: [
        "Lightweight breathable long-sleeve shirts, quick-dry pants, and packable rain shell.",
        "Closed-toe trail shoes with good grip (plus spare dry pair for muddy cloud forests).",
        "Two pairs of binoculars, headlamp with red-light mode, and reef-safe sunscreen."
      ]
    }
  },
  {
    id: "us-southwest-dark-skies",
    title: "American Southwest: Canyons, Dinos & Stars",
    destination: "Utah & Arizona",
    gygQuery: "Moab, Utah",
    region: "North America",
    duration: "6 Days",
    daysCount: 6,
    ages: "Ages 5–15",
    bestSeason: "Mar–May · Sep–Nov",
    themes: ["Science & Nature", "History & Classics"],
    costLevel: 1,
    costDisplay: "$",
    costRange: "$1,400–$2,400",
    costNote: "Est. for a family of 4 (value boutique lodges, park passes & stargazing, excl. flights/home drive).",
    difficultyLevel: 1,
    difficultyLabel: "Easy",
    difficultyShort: "Easy",
    difficultyNote: "Easy domestic travel with 1.5–3 hour scenic drives between parks; watch midday desert sun and pack extra water.",
    image: "images/southwest.jpg",
    imageAlt: "Delicate Arch glowing in golden-hour light above red-rock canyons and distant mesas in Arches National Park, Utah",
    summary: "A budget-smart deep-time road trip through 250 million years of rock layers, real dinosaur footprints, ancestral Pueblo cliff dwellings, and Bortle Class 1 night skies.",
    scores: {
      fun: 4.5,
      funNote: "Scrambling slot canyons, Junior Ranger badges, wading cold river narrows, and telescope stargazing over s'mores.",
      education: 4.5,
      educationNote: "Hands-on stratigraphy, paleontology, erosion mechanics, Indigenous cultural stewardship, and dark-sky astronomy.",
      immersion: 3.0,
      immersionNote: "Primarily wilderness and deep-time park immersion, anchored by respectful ancestral Puebloan cultural stops.",
      wonder: 5.0,
      wonderNote: "Jaw-dropping scale: glowing sandstone arches, Bryce's sunrise hoodoos, and crystalline Milky Way night skies."
    },
    curriculum: ["Earth Science & Geology", "Paleontology", "Astronomy & Dark Skies", "Indigenous History", "Map Reading"],
    featuredStay: "Under Canvas Moab & Lodge at Bryce",
    featuredHighlight: "Real dinosaur trackways & certified dark-sky telescope night",
    hotels: [
      {
        name: "Under Canvas Moab",
        location: "Moab, Utah",
        cost: "$$",
        image: "images/hotel-under-canvas-moab.jpg",
        imageAlt: "Safari-inspired canvas lobby tents beneath Utah red rocks at Under Canvas Moab",
        setup: "Safari Family Tents with adjacent kids' tent",
        why: "Glamping right beneath soaring red rock cliffs with nightly campfires, astronomy chats, and zero urban light pollution.",
        perks: "Complimentary nightly campfire kits, morning coffee/tea bar, curated stargazing programming."
      },
      {
        name: "Hoodoo Moab (Curio Collection)",
        location: "Downtown Moab, Utah",
        cost: "$–$$",
        image: "images/hotel-hoodoo-moab.jpg",
        imageAlt: "Outdoor pool framed by Moab sandstone mesas at Hoodoo Moab",
        setup: "Double Queen Connecting Rooms + heated pool",
        why: "Walkable basecamp with reliable family comfort, bike storage, and quick access to both Arches and Canyonlands.",
        perks: "Fora advisor amenity where eligible, flexible breakfast packages, easy family parking."
      },
      {
        name: "Boulder Mountain Guest Ranch / Bryce View",
        location: "Escalante & Bryce Corridor",
        cost: "$",
        image: "images/hotel-boulder-ranch.jpg",
        imageAlt: "Timber mountain lodge and wildflowers at Boulder Mountain Guest Ranch",
        setup: "Quiet Timber Cabins & Double Rooms",
        why: "Authentic small-town western hospitality along Scenic Byway 12—one of America's finest geology classrooms.",
        perks: "Tailored roadside geology stop map, picnic prep recommendations, Junior Ranger checklist."
      }
    ],
    days: [
      {
        day: "Day 1",
        title: "Canyon Entry & Real Dinosaur Trackways",
        stay: "Hoodoo Moab or Under Canvas",
        activities: [
          "Arrive via Grand Junction (GJT) or Salt Lake City (SLC) road trip.",
          "Stop at Mill Canyon Dinosaur Tracksite to walk a raised boardwalk above 112-million-year-old sauropod and theropod footprints.",
          "Pick up official Junior Ranger booklets at the Moab visitor center."
        ],
        prompt: "How can scientists tell how fast a dinosaur was walking—and whether it traveled in a herd—just by measuring its footprints?"
      },
      {
        day: "Day 2",
        title: "Arches Erosion Mechanics & Golden Hour",
        stay: "Hoodoo Moab or Under Canvas",
        activities: [
          "Early timed-entry hike to Delicate Arch or family-friendly Windows Loop to see how water + freeze-thaw sculpt sandstone fins.",
          "Shaded afternoon pool break and rock-layer drawing session (draw the Entrada vs. Navajo sandstone bands).",
          "Evening ranger dark-sky program."
        ],
        prompt: "Sandstone arches don't last forever—what natural forces create an arch, and what eventually causes one to collapse?"
      },
      {
        day: "Day 3",
        title: "Canyonlands & Ancestral Pueblo Stewardship",
        stay: "Hoodoo Moab or Under Canvas",
        activities: [
          "Drive to Island in the Sky mesa overlook—spot the Colorado & Green River canyon carving 2,000 feet below.",
          "Guided afternoon cultural stop learning respectfully about ancestral Puebloan granaries and rock art (leave no trace!).",
          "Telescope Milky Way session away from town lights."
        ],
        prompt: "How did Indigenous families farm, store corn, and thrive in a high desert that receives under 10 inches of rain per year?"
      },
      {
        day: "Day 4",
        title: "Scenic Byway 12 & Deep Time Road Trip",
        stay: "Escalante / Bryce Corridor",
        activities: [
          "One of North America's most dramatic geologic drives along Utah's Highway 12 past Capitol Reef's Waterpocket Fold.",
          "Stop at Goblin Valley or Little Wild Horse slot canyon (weather-checked!) to explore carved rock mazes.",
          "Nighttime constellation sketching—locate Polaris using the Big Dipper."
        ],
        prompt: "What happens to a flat ocean floor when tectonic forces slowly buckle and lift it a mile above sea level?"
      },
      {
        day: "Day 5",
        title: "Bryce Amphitheater & Hoodoo Frost Wedging",
        stay: "Escalante / Bryce Corridor",
        activities: [
          "Sunrise rim overlook above Bryce Canyon's glowing limestone spires (hoodoos).",
          "Walk down the gentle Queens Garden trail to see cross-bedding and orange iron-oxide coloration up close.",
          "Junior Ranger swearing-in ceremony and evening campfire reflections."
        ],
        prompt: "How does water expanding by 9% when it freezes act like a tiny chisel across Bryce Canyon every winter night?"
      },
      {
        day: "Day 6",
        title: "Final Overlook & Homeward Sketchbook",
        stay: "Departure",
        activities: [
          "Morning rock-journal wrap-up comparing Utah's Mesozoic layers to your hometown bedrock.",
          "Drive back to Salt Lake City (SLC) or Las Vegas (LAS) with an audio history playlist.",
          "Send your Junior Ranger badges to be added to your family travel shadowbox."
        ],
        prompt: "Put our whole trip on a 10-foot timeline from dinosaurs to today—where do human beings appear?"
      }
    ],
    prep: {
      younger: [
        "Grand Canyon by Jason Chin — astonishing layered-illustration deep-time journey.",
        "Everybody Needs a Rock by Byrd Baylor.",
        "Freeze a sealed water-filled plastic bottle overnight (carefully) to observe ice expansion!"
      ],
      older: [
        "Roadside Geology of Utah by Halka Chronic (pick 3 chapter stops to present to the family).",
        "National Park Service Dark Sky Atlas & SkyView Lite stargazing app.",
        "Track current weather/flash-flood forecasts together as a real field-safety lesson."
      ],
      packing: [
        "Refillable hydration bladders (1 gallon per person inside the trunk at all times).",
        "Sun hoodies, wide-brim hats, lip balm, and warm fleece layers for chilly desert nights.",
        "Red-lens flashlights to preserve night vision during stargazing."
      ]
    }
  },
  {
    id: "egypt-nile-dahabiya",
    title: "Egypt: Nile Dahabiya, Temples & Stars",
    destination: "Egypt",
    gygQuery: "Cairo, Egypt",
    region: "North Africa",
    duration: "10 Days",
    daysCount: 10,
    ages: "Ages 8–17",
    bestSeason: "Nov–Mar",
    themes: ["History & Classics", "Living Culture"],
    costLevel: 4,
    costDisplay: "$$$$",
    costRange: "$9,600–$14,500",
    costNote: "Est. for a family of 4 (private Egyptologist, luxury stays & Nile dahabiya sailing, excl. flights).",
    difficultyLevel: 3,
    difficultyLabel: "Adventurous",
    difficultyShort: "Adv",
    difficultyNote: "Long-haul international flights, early temple starts, busy Cairo sensory energy, and strict hydration/sun planning.",
    image: "images/egypt.jpg",
    imageAlt: "Traditional white-sailed boats gliding across the Nile River toward palm groves and limestone cliffs in Egypt",
    summary: "A once-in-a-lifetime living ancient-history expedition—private Egyptologist guides, Giza before the crowds, and slow wooden sailboat nights on the Nile.",
    scores: {
      fun: 5.0,
      funNote: "Sleeping aboard a wind-powered wooden sailboat, felucca sunset sails, Nubian village hospitality, and decoding hieroglyphs like a spy.",
      education: 5.0,
      educationNote: "Unparalleled depth across 3,000+ years of Egyptian civilization, astronomy, engineering, mummification science, and archaeology.",
      immersion: 4.5,
      immersionNote: "Dedicated local Egyptologist, Nubian family lunch on Elephantine Island, and slow-sailing visits to riverbank villages.",
      wonder: 5.0,
      wonderNote: "Waking directly beneath the Great Pyramid, painted royal tombs, and silent wind-powered nights under desert stars."
    },
    curriculum: ["Ancient Civilizations", "Hieroglyphic Literacy", "Archaeoastronomy", "River Geography", "Engineering"],
    featuredStay: "Old Cataract Aswan & Private Dahabiya",
    featuredHighlight: "Dedicated family Egyptologist & slow Nile sailing",
    hotels: [
      {
        name: "Marriott Mena House (Giza)",
        location: "Shadow of the Great Pyramid",
        cost: "$$$$",
        image: "images/hotel-mena-house.jpg",
        imageAlt: "Guest room balcony framing the Great Pyramid at Marriott Mena House",
        setup: "Adjacent Pyramid-View Rooms",
        why: "Drawing the Great Pyramid directly from your breakfast terrace makes ancient history feel impossibly immediate.",
        perks: "Daily breakfast for two/room, $100 hotel credit, early check-in/late check-out when available, pyramid-view upgrade priority."
      },
      {
        name: "Sofitel Legend Old Cataract",
        location: "Aswan, Upper Egypt",
        cost: "$$$$",
        image: "images/hotel-old-cataract.jpg",
        imageAlt: "Historic palace hotel perched above Aswan granite boulders on the Nile",
        setup: "Nile-Wing Family Connecting Suites",
        why: "Storied Victorian-Moorish palace perched above granite river boulders where Agatha Christie penned 'Death on the Nile.'",
        perks: "Daily breakfast, $100 credit, welcome Nile amenity, private sunset terrace access."
      },
      {
        name: "Luxury Nile Dahabiya",
        location: "Luxor ↔ Aswan",
        cost: "$$$$",
        image: "images/hotel-nile-dahabiya.jpg",
        imageAlt: "Traditional wooden dahabiya sailboat gliding past palm groves on the Nile",
        setup: "Private or small-vessel twin timber cabins (no engine roar)",
        why: "Unlike towering cruise ships, shallow-draft wooden dahabiyas moor quietly beside palm islands and small lesser-visited temples.",
        perks: "All chef-prepared meals onboard, dedicated captain & Egyptologist guide, flexible stop times matched to your children's energy."
      }
    ],
    days: [
      {
        day: "Day 1",
        title: "Arrival Beneath the Great Pyramid",
        stay: "Marriott Mena House",
        activities: [
          "VIP fast-track airport meet-and-assist in Cairo (zero paperwork stress with tired kids).",
          "Private transfer to Mena House; settle in overlooking the Giza Plateau bathed in golden dusk light.",
          "Gentle orientation dinner & introduction to your dedicated family Egyptologist."
        ],
        prompt: "What single geographic feature made 3,000 years of civilization possible along a ribbon of desert?"
      },
      {
        day: "Day 2",
        title: "Giza Plateau, Sphinx & Pyramid Engineering",
        stay: "Marriott Mena House",
        activities: [
          "Early morning visit to the Great Pyramid, Khafre, and the Sphinx with scale-model diagrams of ramps, levers, and limestone quarries.",
          "Afternoon visit to the Grand Egyptian Museum conservation galleries & King Tutankhamun artifacts.",
          "Evening pool break and family hieroglyph decoder game."
        ],
        prompt: "Why did pyramid builders choose Giza's limestone bedrock foundation—and how close are the base sides to true north, south, east, and west?"
      },
      {
        day: "Day 3",
        title: "Saqqara Step Pyramid & Old Kingdom Clues",
        stay: "Marriott Mena House",
        activities: [
          "Explore Djoser's Step Pyramid at Saqqara—observe how stone architecture evolved straight out of mud-brick mastabas.",
          "Hands-on papyrus-making demonstration tracing reed slicing, soaking, and cross-weaving.",
          "Write each child's name in a cartouche using phonetic hieroglyphic symbols."
        ],
        prompt: "How is a hieroglyph sometimes a picture, sometimes a sound, and sometimes a silent clue?"
      },
      {
        day: "Day 4",
        title: "Fly South to Luxor & Karnak's Stone Forest",
        stay: "Luxor boutique stay / Embark Dahabiya",
        activities: [
          "Short morning flight to Luxor (ancient Thebes).",
          "Walk the towering hypostyle hall of Karnak Temple—sketch lotus vs. papyrus column capitals.",
          "Evening light-filled walk through Luxor Temple's Avenue of Sphinxes."
        ],
        prompt: "How did ancient engineers lift 134 massive stone columns high into the air without steel cranes?"
      },
      {
        day: "Day 5",
        title: "Valley of the Kings & Ancient Pigments",
        stay: "Nile Dahabiya",
        activities: [
          "Early dawn crossing to Luxor's West Bank: descend into vibrantly painted royal tombs (including optional Tutankhamun chamber).",
          "Explore the terraced architecture of Queen Hatshepsut's temple at Deir el-Bahari.",
          "Board your wooden dahabiya; hoist the sails south along the Nile."
        ],
        prompt: "How did painted colors inside dark tombs stay vivid for over 3,000 years—what natural minerals created 'Egyptian Blue'?"
      },
      {
        day: "Days 6–7",
        title: "Slow Sailing, Esna, Edfu & Island Villages",
        stay: "Nile Dahabiya",
        activities: [
          "Quiet mornings on deck reading aloud while watching kingfishers, water buffalo, and date palms drift past.",
          "Guided stops at the stone-quarry shrines of Gebel el-Silsila (spot chisel marks!) and dual crocodile/falcon temple of Kom Ombo.",
          "Afternoon walk through a riverbank village to see Nile irrigation shadufs in action and bake flatbread."
        ],
        prompt: "Look at the ancient 'Nilometer' stone steps cut into the temple wall—why did priests measure the river's exact height each summer?"
      },
      {
        day: "Day 8",
        title: "Aswan, Philae Island & Nubian Hospitality",
        stay: "Sofitel Legend Old Cataract",
        activities: [
          "Disembark in Aswan; motorboat to Philae Temple (rescued block-by-block during the Aswan Dam relocation!).",
          "Colorful lunch and language exchange with a local Nubian family on Elephantine Island.",
          "Sunset high tea on the Old Cataract terrace watching white feluccas criss-cross granite boulders."
        ],
        prompt: "If a giant lake threatened to submerge a historic temple in your country, how would you decide whether to move it stone by stone?"
      },
      {
        day: "Days 9–10",
        title: "Abu Simbel Wonder & Return Home",
        stay: "Cairo Airport Luxury Stay / Departure",
        activities: [
          "Optional sunrise private excursion to Abu Simbel's colossal rock-cut temple aligned to the solar equinox.",
          "Afternoon flight back to Cairo, farewell Egyptian dinner, and final scrapbook assembly.",
          "Day 10 VIP airport escort home."
        ],
        prompt: "How did Ramses II's astronomers align Abu Simbel's narrow corridor so sunlight hits the inner sanctuary only twice a year?"
      }
    ],
    prep: {
      younger: [
        "Pyramid by David Macaulay — crisp line drawings explaining real construction steps.",
        "The Shipwrecked Sailor (retold ancient Egyptian adventure).",
        "Try making a salt-dough cartouche pressed with each child's phonetic hieroglyphs."
      ],
      older: [
        "The Rise and Fall of Ancient Egypt by Toby Wilkinson (selected chapters).",
        "PBS NOVA: 'Decoding the Great Pyramid' and 'Saving Egypt's Treasures' (Abu Simbel move).",
        "Map how monsoon rain in Ethiopia powered the annual Nile flood 2,000 miles downstream."
      ],
      packing: [
        "Breezy linen long sleeves, cotton scarves, and wide-brim sun hats for reflected stone glare.",
        "Electrolyte packets, modest temple-ready trousers, and soft deck sandals for the dahabiya.",
        "Dedicated hardbound field journal—Egypt produces unforgettable sketches and ticket stubs."
      ]
    }
  },
  {
    id: "hong-kong",
    title: "Hong Kong: Harbors, Heritage & Geoparks",
    destination: "Hong Kong",
    gygQuery: "Hong Kong",
    region: "East Asia",
    duration: "7 Days",
    daysCount: 7,
    ages: "Ages 6–16",
    bestSeason: "Oct–Dec · Mar–Apr",
    themes: ["Living Culture", "Science & Nature"],
    costLevel: 3,
    costDisplay: "$$$",
    costRange: "$5,500–$8,200",
    costNote: "Est. for a family of 4 (Fora Preferred stays, boat charters & workshops, excl. flights).",
    difficultyLevel: 2,
    difficultyLabel: "Moderate",
    difficultyShort: "Mod",
    difficultyNote: "Long-haul jet lag and lively street energy offset by effortless English signage, spotless MTR trains, and Octopus-card ferries.",
    image: "images/hongkong.jpg",
    imageAlt: "Blush sunset sky over Victoria Peak, Central skyscrapers, and a Star Ferry crossing Victoria Harbour in Hong Kong",
    summary: "Pair soaring vertical urbanism with wild volcanic coastlines—exploring Star Ferries, dim sum studios, stilt-house villages, and UNESCO hexagonal rock columns.",
    scores: {
      fun: 4.5,
      funNote: "Double-decker Ding Ding trams, the steep Peak Tram, Star Ferry harbour hops, dim sum pleating, and Sai Kung island boat days.",
      education: 4.5,
      educationNote: "Hands-on geology at the UNESCO Global Geopark, maritime trade history, bamboo scaffolding engineering, and wetland bird ecology.",
      immersion: 5.0,
      immersionNote: "Morning tai chi in Kowloon Park, Sheung Wan herbalist and wet-market lanes, cha chaan teng breakfasts, and Tai O fishing heritage.",
      wonder: 4.5,
      wonderNote: "Twilight skylines from Victoria Harbour, mist-wrapped mountain trails 20 minutes from downtown, and towering hexagonal tuff cliffs."
    },
    curriculum: ["Volcanic Geology", "Maritime & Trade History", "Urban Engineering", "Cantonese Food & Culture", "Subtropical Ecology"],
    featuredStay: "Rosewood Hong Kong & The Upper House",
    featuredHighlight: "UNESCO Geopark sea-cave boat & private dim sum studio",
    hotels: [
      {
        name: "Rosewood Hong Kong",
        location: "Tsim Sha Tsui, Kowloon",
        cost: "$$$$",
        image: "images/hotel-rosewood-hk.jpg",
        imageAlt: "Harbour-facing infinity pool deck overlooking misty Victoria Harbour and Hong Kong Island peaks at Rosewood Hong Kong",
        setup: "Connecting Harbour-View Rooms or Manor Club Suite",
        why: "Right on the Victoria Dockside waterfront promenade next to the Hong Kong Museum of Art and Star Ferry—effortless views and an outdoor infinity pool for afternoon resets.",
        perks: "Daily breakfast for 2 per room, $100 dining/spa credit, priority connecting rooms, early check-in when available."
      },
      {
        name: "The Upper House",
        location: "Admiralty, Hong Kong Island",
        cost: "$$$",
        image: "images/hotel-upper-house-hk.jpg",
        imageAlt: "Warm timber-slatted sculptural escalator atrium inside The Upper House Hong Kong",
        setup: "Studio 70 / Studio 80 Island- or Harbour-View Rooms",
        why: "Quiet André Fu architectural retreat rising above Pacific Place and leafy Hong Kong Park, with the largest entry-level rooms in the city and complimentary non-alcoholic Maxi Bar snacks.",
        perks: "Daily breakfast at Salisterra, $100 hotel credit, room upgrade on availability, complimentary in-room popcorn & family movies."
      },
      {
        name: "The Peninsula Hong Kong",
        location: "Tsim Sha Tsui, Kowloon",
        cost: "$$$$",
        image: "images/hotel-peninsula-hk.jpg",
        imageAlt: "The historic 1928 neoclassical facade of The Peninsula Hong Kong lined with its fleet of Brewster-green Rolls-Royces",
        setup: "Connecting Grand Deluxe Courtyard or Harbour Rooms",
        why: "Hong Kong's 1928 'Grand Dame' sits steps from the Star Ferry pier and Clock Tower—complete with a fleet of classic Brewster-green Rolls-Royces and a serene Roman-style indoor pool.",
        perks: "Daily breakfast for 2 per room, $100 dining credit, Pen Time flexible check-in/out (subject to availability), welcome family amenity."
      }
    ],
    days: [
      {
        day: "Day 1",
        title: "Harbour Arrival & Star Ferry Crossing",
        stay: "Rosewood Hong Kong",
        activities: [
          "Private transfer from HKG over the dramatic Tsing Ma suspension bridge straight to Kowloon.",
          "Gentle jet-lag walk along the Tsim Sha Tsui waterfront past the 1915 Clock Tower.",
          "Sunset Star Ferry crossing to Central and back—compare cargo barges, junk boats, and skyscrapers."
        ],
        prompt: "Why has Victoria Harbour stayed one of the world's busiest deep-water ports for nearly two centuries?"
      },
      {
        day: "Day 2",
        title: "Peak Tram Physics & Bamboo Engineering",
        stay: "Rosewood Hong Kong",
        activities: [
          "Ride the funicular Peak Tram up Victoria Peak and hike the shaded, flat Lugard Road loop for panoramic basin views.",
          "Architect-led Central walk comparing historic granite buildings, cantilevered towers, and flexible bamboo scaffolding.",
          "Double-decker Ding Ding tram ride across Hong Kong Island and quiet break in Hong Kong Park's walk-in aviary."
        ],
        prompt: "Why do builders in Hong Kong still trust tied bamboo poles over steel scaffolding during typhoon season?"
      },
      {
        day: "Day 3",
        title: "Wet Markets, Man Mo Temple & Dim Sum Lab",
        stay: "The Upper House",
        activities: [
          "Morning cultural walk through Sheung Wan's dried-seafood lanes, herbal apothecaries, and incense-coiled Man Mo Temple.",
          "Private family dim sum workshop: learn har gow starch chemistry and hand-pleat dumplings with a Cantonese chef.",
          "Afternoon Cantonese calligraphy mini-lesson or sketchbook stop at PMQ's historic former-quarters design studios."
        ],
        prompt: "How does using wheat starch instead of wheat flour change the look and texture of a steamed dumpling wrapper?"
      },
      {
        day: "Day 4",
        title: "UNESCO Global Geopark & Volcanic Columns",
        stay: "The Upper House",
        activities: [
          "Private early drive out to Sai Kung and High Island Reservoir East Dam to stand beneath 140-million-year-old hexagonal volcanic rock columns.",
          "Guided sampan/boat cruise past sea arches, collapsed caves, and emerald bays (weather permitting).",
          "Harbourfront seafood lunch in Sai Kung Village before returning downtown for an easy evening."
        ],
        prompt: "Why does cooling volcanic lava crack into six-sided hexagons rather than random triangles or squares?"
      },
      {
        day: "Day 5",
        title: "Lantau Island & Tai O Stilt-House Village",
        stay: "The Upper House",
        activities: [
          "Glass-bottom cable car ride over Lantau's coastal forest slopes and brief visit to Po Lin Monastery.",
          "Explore Tai O's centuries-old Tanka stilt-house waterways on a small boat looking out for coastal wildlife.",
          "Taste house-made shrimp paste, egg waffles, and sesame tofu pudding while sketching tidal mangrove roots."
        ],
        prompt: "How did building homes on wooden stilts help Tai O's fishing families adapt to daily tides and monsoons?"
      },
      {
        day: "Day 6",
        title: "Tai Chi, Kowloon Markets & Museum Afternoon",
        stay: "The Peninsula Hong Kong",
        activities: [
          "Join locals for a relaxed morning tai chi session under banyan trees in Kowloon Park.",
          "Explore Sham Shui Po's bustling fabric and electronics alleys—a living workshop in maker culture and supply chains.",
          "Afternoon at the Hong Kong Palace Museum or Space Museum, followed by a celebratory afternoon tea or rooftop dim sum."
        ],
        prompt: "How do Hong Kong's dense vertical neighborhoods keep daily life walkable and connected without relying on cars?"
      },
      {
        day: "Day 7",
        title: "Coastal Trail or Wetland Park & Departure",
        stay: "Evening Departure",
        activities: [
          "Final morning ferry to car-free Lamma Island for a gentle coastal walk to a family beach and seafood café (or Hong Kong Wetland Park boardwalk).",
          "Pick up Cantonese tea tins and handwritten notebook stamps before transferring to HKG.",
          "Wrap up your trip journal on the flight home."
        ],
        prompt: "What surprised you most about finding wild mountains, reefs, and fishing villages right next to a skyline of skyscrapers?"
      }
    ],
    prep: {
      younger: [
        "Dim Sum for Everyone! by Grace Lin — warm picture-book introduction to shared tea-house dining.",
        "I Live in Hong Kong by Lonely Planet Kids — neighborhood snapshots, ferries, and festivals.",
        "Practice using chopsticks and ordering numbers 1–5 in Cantonese before landing."
      ],
      older: [
        "Hong Kong: A Cultural History (selected chapters) or graphic histories on maritime trade.",
        "Watch a short explainer on columnar jointing (how hexagonal basalt and tuff rock formations form).",
        "Download the MTR & Star Ferry map and trace how Hong Kong reclaimed shoreline over the last 150 years."
      ],
      packing: [
        "Breathable layers, lightweight rain jackets, and grippy sneakers for humid hills and ferry decks.",
        "Refillable water bottles (plenty of filtered stations) and an Octopus transit card loaded on day one.",
        "Small daypack, binoculars for coastal birds, and a sketchbook for neon signs, temples, and sea cliffs."
      ]
    }
  },
  {
    id: "united-kingdom",
    title: "London, Oxford & Edinburgh: Ideas, Castles & Rail",
    destination: "United Kingdom",
    gygQuery: "London, United Kingdom",
    region: "Europe",
    duration: "10 Days",
    daysCount: 10,
    ages: "Ages 6–17",
    bestSeason: "May–Jun · Sep–Oct",
    themes: ["History & Classics", "Science & Nature"],
    costLevel: 3,
    costDisplay: "$$$",
    costRange: "$5,600–$8,400",
    costNote: "Est. for a family of 4 (boutique stays, rail passes & private historians, excl. flights).",
    difficultyLevel: 1,
    difficultyLabel: "Easy",
    difficultyShort: "Easy",
    difficultyNote: "Zero language barrier, smooth direct trains between cities, free world-class museums for bite-sized visits, and abundant parks.",
    image: "images/uk.jpg",
    imageAlt: "Curving cobblestone street lined with colorful historic shopfronts and sandstone tenements along Victoria Street in Edinburgh, Scotland",
    summary: "Travel by rail from Roman London and Oxford's dreaming spires to volcanic Edinburgh—pairing free flagship museums, castle lore, and Enlightenment thinkers.",
    scores: {
      fun: 4.5,
      funNote: "West End matinees, Borough Market tastings, Oxford river punting, castle battlements, underground vaults, and Arthur's Seat climbs.",
      education: 5.0,
      educationNote: "Magna Carta, Royal Observatory longitude, Darwin's specimens, university history, and Scottish Enlightenment geology & philosophy.",
      immersion: 4.0,
      immersionNote: "Independent bookshops, local rail rhythm, afternoon tea etiquette, traditional Scottish folk music, and neighborhood park culture.",
      wonder: 4.5,
      wonderNote: "Tower of London vaults, candlelit Gothic fan ceilings in Oxford, coastal rail cliffs, and Edinburgh Castle crowning an extinct volcano."
    },
    curriculum: ["World & British History", "Literature & Theatre", "Astronomy & Navigation", "Geology & Paleontology", "Civic Democracy"],
    featuredStay: "Ham Yard Hotel, The Randolph & The Balmoral",
    featuredHighlight: "Prime Meridian longitude lab & scenic coast rail to Edinburgh",
    hotels: [
      {
        name: "Ham Yard Hotel",
        location: "Soho, London",
        cost: "$$$",
        image: "images/hotel-ham-yard-london.jpg",
        imageAlt: "Sunlit leafy cobblestone courtyard and stone facade with Union Jack flag at Ham Yard Hotel in Soho, London",
        setup: "Interconnecting Deluxe Rooms or Junior Suites",
        why: "Tucked inside a peaceful pedestrian courtyard right in Soho—walkable to West End theatres, the British Museum, and Trafalgar Square, plus a playful vintage bowling alley downstairs.",
        perks: "Daily full English breakfast, $100 hotel/dining credit, room upgrade on availability, early check-in when available."
      },
      {
        name: "The Randolph Hotel Oxford",
        location: "Beaumont Street, Oxford",
        cost: "$$$",
        image: "images/hotel-randolph-oxford.jpg",
        imageAlt: "Historic Victorian Gothic stone facade with hanging Union Jack flags at The Randolph Hotel opposite the Ashmolean Museum in Oxford",
        setup: "Interconnecting Heritage Family Rooms",
        why: "Iconic Victorian Gothic landmark directly across from the Ashmolean Museum and steps from Oxford's Bodleian Library and medieval colleges—steeped in literary charm.",
        perks: "Daily breakfast for up to 2–4 (room category), flexible check-in/out when available, welcome academic-theme family note."
      },
      {
        name: "The Balmoral",
        location: "Princes Street, Edinburgh",
        cost: "$$$$",
        image: "images/hotel-balmoral-edinburgh.jpg",
        imageAlt: "Illuminated sandstone clock tower and grand facade of The Balmoral Hotel rising against a twilight blue sky in Edinburgh",
        setup: "Connecting Family Rooms or Castle-View Suites",
        why: "Edinburgh's landmark railway hotel sits literally above Waverley Station—step off the train from London and straight into tartan hospitality, castle views, and an indoor 15m lap pool.",
        perks: "Daily breakfast for the family (selected categories), $100 dining credit, priority castle-view upgrades, Rocco Forte Kids welcome kit."
      }
    ],
    days: [
      {
        day: "Day 1",
        title: "Thames Arrival & Borough Market",
        stay: "Ham Yard Hotel",
        activities: [
          "Settle into Soho after arrival and take an easy Thames South Bank walk past the Globe Theatre and Tate Modern.",
          "Taste historic British staples—sausage rolls, farmhouse cheeses, and warm scones—at Borough Market.",
          "Spot Roman London clues along the London Wall and end with an early cozy dinner."
        ],
        prompt: "Why do major capitals like London and Rome almost always start beside a shallow river crossing?"
      },
      {
        day: "Day 2",
        title: "Tower of London, Bridges & Civic Power",
        stay: "Ham Yard Hotel",
        activities: [
          "Arrive at opening for the Tower of London with a storyteller guide covering Norman engineering, Ravens, and the Crown Jewels.",
          "Cross Tower Bridge and inspect the Victorian hydraulic bascule mechanism exhibition.",
          "Late-afternoon stroll past Westminster Abbey and Parliament Square—sketch how monarchs and parliaments shared power."
        ],
        prompt: "What makes a Norman keep harder to invade than a wooden fort, and why did London later stop needing city walls?"
      },
      {
        day: "Day 3",
        title: "South Kensington Museums & Hyde Park",
        stay: "Ham Yard Hotel",
        activities: [
          "90-minute focused hunt inside the Natural History Museum (Darwin, Mary Anning fossils, and blue whale acoustics).",
          "Next-door stop at the Science Museum's Steam & Space galleries—free entry lets you leave while kids are still eager.",
          "Afternoon rowboat or playground break in Hyde Park and Diana Memorial Playground."
        ],
        prompt: "How did fossil hunter Mary Anning's discoveries on England's coast challenge what scientists believed about Earth's age?"
      },
      {
        day: "Day 4",
        title: "Greenwich Prime Meridian & West End Stage",
        stay: "Ham Yard Hotel",
        activities: [
          "Thames Clipper river boat east to Greenwich to straddle longitude 0° at the Royal Observatory.",
          "Hands-on Harrison marine-chronometer story: learn why measuring time solved deadly shipwrecks at sea.",
          "Evening West End musical or Shakespeare's Globe matinee back in Soho."
        ],
        prompt: "Why did sailors need an accurate clock—not just a compass or telescope—to know how far east or west they were?"
      },
      {
        day: "Day 5",
        title: "Rail to Oxford, Bodleian & Storytelling",
        stay: "The Randolph Hotel Oxford",
        activities: [
          "Easy 1-hour GWR train from Paddington to Oxford; check in across from the Ashmolean Museum.",
          "Guided peek inside the medieval Bodleian Divinity School vaults and Radcliffe Camera courtyard.",
          "Afternoon interactive visit to The Story Museum—tracing Alice in Wonderland, Narnia, and Middle-earth."
        ],
        prompt: "How did a city of college libraries and quiet gardens inspire so many famous fantasy worlds?"
      },
      {
        day: "Day 6",
        title: "Punting on the Cherwell & Natural History",
        stay: "The Randolph Hotel Oxford",
        activities: [
          "Morning visit to the Oxford University Museum of Natural History (famous 1860 evolution debate hall) and Pitt Rivers curiosity cabinets.",
          "Rent a flat-bottomed punt (or hire a student chauffeur) along the willow-shaded River Cherwell.",
          "Browse Blackwell's subterranean Norrington Room bookshop and Christ Church Meadow."
        ],
        prompt: "Why did Victorian scientists group objects by function—like every drum or compass together—instead of by country?"
      },
      {
        day: "Day 7",
        title: "Coastal Rail North to Edinburgh",
        stay: "The Balmoral",
        activities: [
          "Board the LNER East Coast train north past York Minster, Durham Cathedral, and sweeping Northumberland sea cliffs.",
          "Track geography, castle silhouettes, and accent shifts across England into Scotland on your rail map.",
          "Step out of Waverley Station straight into The Balmoral; sunset swim and views of Edinburgh Castle."
        ],
        prompt: "Look out the train window—where does flat farmland shift into dramatic cliffs and rocky hills, and how did that shape borders?"
      },
      {
        day: "Day 8",
        title: "Edinburgh Castle & The Scottish Enlightenment",
        stay: "The Balmoral",
        activities: [
          "Morning climb up Castle Rock to Edinburgh Castle for Mons Meg cannon physics and the Scottish Honours.",
          "Walk the cobblestone Royal Mile and Victoria Street with a historian telling Enlightenment stories (Adam Smith, James Hutton, Mary Somerville).",
          "Afternoon exploration beneath the South Bridge arches at Real Mary King's Close."
        ],
        prompt: "How could a compact city like 18th-century Edinburgh produce breakthrough ideas in economics, medicine, and geology all at once?"
      },
      {
        day: "Day 9",
        title: "Arthur's Seat Volcano & National Museum",
        stay: "The Balmoral",
        activities: [
          "Guided family hike up Arthur's Seat—an ancient 350-million-year-old volcano plug—plus Hutton's unconformity rock lesson at Salisbury Crags.",
          "Warm lunch in Stockbridge followed by the hands-on galleries of the National Museum of Scotland (Dolly the sheep, Victorian engines & rooftop skyline).",
          "Evening Scottish folk storytelling or family ceilidh music session."
        ],
        prompt: "What rock clues proved to Scottish geologist James Hutton that Earth was millions of years older than people imagined?"
      },
      {
        day: "Day 10",
        title: "New Town Geometry & Departure",
        stay: "Departure from EDI",
        activities: [
          "Morning stroll through Edinburgh's Georgian New Town squares and Dean Village stone river mill path.",
          "Last browse at a local independent bookshop for travel-journal souvenirs and shortbread.",
          "Easy 25-minute tram or private transfer to Edinburgh Airport (EDI)."
        ],
        prompt: "Compare Edinburgh's winding medieval Old Town with its orderly Georgian New Town—what changed in how cities were planned?"
      }
    ],
    prep: {
      younger: [
        "This Is London by Miroslav Sasek — joyful vintage architectural illustrations.",
        "The Great Fire of London (or Katie in London by James Mayhew) & Paddington stories.",
        "Trace the Prime Meridian on a globe and count how many hours separate home from Greenwich Mean Time."
      ],
      older: [
        "Longitude by Dava Sobel (selected chapters or young-readers' edition on John Harrison's clocks).",
        "BBC Horrible Histories episodes on Normans, Victorians, or Scotland—great family movie nights.",
        "Keep a 'Thinker's Map' pinning Darwin, Mary Anning, Newton, Tolkien, and James Hutton before you go."
      ],
      packing: [
        "Compact packable rain shells, waterproof walking shoes, and light wool layers for breezy Scottish hills.",
        "Soft-sided weekender bags or medium rollers—easy to lift onto UK train luggage racks.",
        "Sketchbook, fountain/gel pen, and a coin pouch for museum donation boxes & market treats."
      ]
    }
  }
];

const RUBRIC_DATA = [
  {
    id: "fun",
    name: "Fun",
    color: "#A46E24",
    desc: "Measures sensory delight, hands-on play, and how joyfully kids stay engaged—without museum fatigue.",
    scale: [
      { level: "1–2", text: "Primarily quiet observation with minimal interactive play." },
      { level: "3", text: "Balanced sightseeing with a few standout kid favorites." },
      { level: "4–5", text: "High joy—crafts, trains, boats, wildlife, cooking & pool breaks." }
    ]
  },
  {
    id: "education",
    name: "Education",
    color: "#355743",
    desc: "Evaluates depth of real-world learning, primary-source access, and natural curriculum tie-ins.",
    scale: [
      { level: "1–2", text: "Light cultural context alongside classic leisure travel." },
      { level: "3", text: "Thoughtful local museums, guided walks, and regional stories." },
      { level: "4–5", text: "Deep interdisciplinary learning with experts, labs & prompts." }
    ]
  },
  {
    id: "immersion",
    name: "Immersion",
    color: "#964B34",
    desc: "Captures how deeply a family steps inside local life versus skimming major landmarks.",
    scale: [
      { level: "1–2", text: "Mainly wilderness, parks, or classic headline sights." },
      { level: "3–4", text: "Local guides, historic stays, neighborhood markets & food labs." },
      { level: "5", text: "Intimate artisan co-ops, family kitchens & living traditions." }
    ]
  },
  {
    id: "wonder",
    name: "Wonder",
    color: "#3B4F6B",
    desc: "Rates pure awe factor—those breathless moments kids still sketch and retell years later.",
    scale: [
      { level: "1–2", text: "Pleasant, grounded scenery with familiar rhythms." },
      { level: "3–4", text: "Memorable landscapes, architecture, and seasonal magic." },
      { level: "5", text: "Once-in-a-lifetime scale: pyramids, dark skies, misted canopies." }
    ]
  }
];

const COST_TIERS = [
  { symbol: "$", name: "Smart Explorer", range: "$1,400–$2,600 / trip", note: "Domestic road trips, boutique inns & parks" },
  { symbol: "$$", name: "Curated Comfort", range: "$2,800–$5,000 / trip", note: "Regional international, character stays & workshops" },
  { symbol: "$$$", name: "Signature Luxury", range: "$5,200–$8,800 / trip", note: "Fora Preferred hotels, connecting suites & specialists" },
  { symbol: "$$$$", name: "Bespoke Splurge", range: "$9,000+ / trip", note: "Private boats, flagship icons & full-time historians" }
];

const DIFFICULTY_TIERS = [
  { level: 1, dots: "●○○", name: "Easy", note: "Short flights or drives, compact bases, gentle walking & relaxed mornings." },
  { level: 2, dots: "●●○", name: "Moderate", note: "Multi-stop transit, jet lag adjustment, or active full-day field outings." },
  { level: 3, dots: "●●●", name: "Adventurous", note: "Long-haul travel, early starts, heat or high sensory energy—best for seasoned travelers." }
];
