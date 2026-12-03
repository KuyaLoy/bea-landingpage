export type CuisineCategory =
  | "All"
  | "Coastal & Seafood"
  | "Grill & Spice"
  | "Asian & Nikkei"
  | "Lounge & Café";

export interface MenuItem {
  name: string;
  description: string;
  price: string;
}

export interface Venue {
  id: string;
  name: string;
  cuisine: string;
  category: Exclude<CuisineCategory, "All">;
  zone: string;
  hours: string;
  dressCode: string;
  hook: string;
  description: string;
  image: string;
  priceRange: string;
  signatureDishes: MenuItem[];
  signatureDrinks: MenuItem[];
}

export const CUISINE_CATEGORIES: CuisineCategory[] = [
  "All",
  "Coastal & Seafood",
  "Grill & Spice",
  "Asian & Nikkei",
  "Lounge & Café",
];

export const WATERFRONT_ZONES: string[] = [
  "All Zones",
  "Waterfront Promenade",
  "The Terrace",
  "Marina Pier",
  "Private Beachfront",
  "Grand Lobby",
  "Courtyard",
  "Level 34 Rooftop",
  "Garden Pavilion",
];

export const VENUES: Venue[] = [
  {
    id: "alba-mare",
    name: "Alba Mare",
    cuisine: "Coastal Italian & Raw Bar",
    category: "Coastal & Seafood",
    zone: "Waterfront Promenade",
    hours: "12:30 – 23:30",
    dressCode: "Smart Casual",
    hook: "Hand-rolled pasta and line-caught Mediterranean crudo beside the marina.",
    description:
      "Sunlit travertine terraces and olive trees frame Alba Mare's open crudo counter and wood-fired oven. Expect Amalfi-inspired seafood, handmade tagliolini, and a curated coastal cellar.",
    image: "/images/venues/alba-mare.jpg",
    priceRange: "AED 320 – 480",
    signatureDishes: [
      {
        name: "Mazara Red Prawn Crudo",
        description: "Amalfi lemon oil, sea fennel, pickled shallot",
        price: "AED 145",
      },
      {
        name: "Tagliolini al Tartufo & Scampi",
        description: "Hand-cut egg pasta, roasted langoustine bisque",
        price: "AED 195",
      },
      {
        name: "Salt-Crusted Wild Sea Bass",
        description: "Grilled fennel, caper berry salsa verde (for two)",
        price: "AED 420",
      },
    ],
    signatureDrinks: [
      {
        name: "Bergamot Spritz",
        description: "Calabrian bergamot, dry prosecco, rosemary mist",
        price: "AED 72",
      },
      {
        name: "Amalfi Negroni Bianco",
        description: "Artisanal dry gin, gentian, lemon peel",
        price: "AED 78",
      },
    ],
  },
  {
    id: "soraia",
    name: "Soraia",
    cuisine: "Modern Levantine & Wood-Fired Grill",
    category: "Grill & Spice",
    zone: "The Terrace",
    hours: "18:00 – 01:00",
    dressCode: "Resort Elegant",
    hook: "Sandstone arches, ember-roasted meats, and refined Levantine sharing plates.",
    description:
      "Anchored by a glowing olive-wood hearth, Soraia reimagines classic Levantine hospitality with smoky lamb neck, charred flatbreads, and panoramic twilight views across the Gulf.",
    image: "/images/venues/soraia.jpg",
    priceRange: "AED 290 – 450",
    signatureDishes: [
      {
        name: "Smoked Aubergine Mutabbal",
        description: "Pomegranate molasses, toasted pine nuts, blistered saj",
        price: "AED 68",
      },
      {
        name: "48-Hour Wood-Fired Lamb Shoulder",
        description: "Black garlic labneh, pickled sumac onions",
        price: "AED 285",
      },
      {
        name: "Charred Tiger Prawns",
        description: "Urfa chili butter, preserved lemon, coriander",
        price: "AED 175",
      },
    ],
    signatureDrinks: [
      {
        name: "Damascus Rose Sour",
        description: "Cardamom infusion, fresh citrus, rosewater foam",
        price: "AED 68",
      },
      {
        name: "Date & Smoked Fig Old Fashioned",
        description: "Single-barrel reserve, spiced date reduction",
        price: "AED 85",
      },
    ],
  },
  {
    id: "kurohana",
    name: "Kurohana",
    cuisine: "Contemporary Japanese Omakase & Robata",
    category: "Asian & Nikkei",
    zone: "Marina Pier",
    hours: "18:30 – 00:30",
    dressCode: "Smart Elegant",
    hook: "Intimate hinoki counter omakase and binchotan-kissed wagyu over the water.",
    description:
      "Framed in charred cedar and warm architectural shadow, Kurohana pairs a 14-seat Toyosu-sourced omakase bar with a dramatic binchotan robata grill overlooking the yachts.",
    image: "/images/venues/kurohana.jpg",
    priceRange: "AED 450 – 780",
    signatureDishes: [
      {
        name: "Otoro & Oscietra Tartare",
        description: "Crispy nori, aged white soy, fresh Shizuoka wasabi",
        price: "AED 210",
      },
      {
        name: "A5 Miyazaki Striploin Robata",
        description: "Black sesame tare, grilled maitake, yuzu kosho",
        price: "AED 460",
      },
      {
        name: "Chef's 10-Course Omakase",
        description: "Seasonal nigiri progression and dashi broth",
        price: "AED 690",
      },
    ],
    signatureDrinks: [
      {
        name: "Yuzu & Shiso Highball",
        description: "Japanese single malt, cold-pressed yuzu, crisp soda",
        price: "AED 82",
      },
      {
        name: "Junmai Daiginjo Flight",
        description: "Three curated artisanal sakes served chilled",
        price: "AED 165",
      },
    ],
  },
  {
    id: "soleil-beach-club",
    name: "Soleil Beach Club",
    cuisine: "Mediterranean Rosé & Sunset Lounge",
    category: "Lounge & Café",
    zone: "Private Beachfront",
    hours: "10:00 – 22:00",
    dressCode: "Beach Chic",
    hook: "Sun-bleached cabanas, chilled sea-breeze plates, and golden-hour acoustics.",
    description:
      "Set along 300 metres of private white sand, Soleil transitions effortlessly from tranquil morning pool lounging to Balearic-inspired sunset aperitifs and shared Riviera platters.",
    image: "/images/venues/soleil.jpg",
    priceRange: "AED 240 – 390",
    signatureDishes: [
      {
        name: "Riviera Seafood Plateau",
        description: "Fine de Claire oysters, poached lobster, citrus aioli",
        price: "AED 380",
      },
      {
        name: "Truffle & Burrata Pizzetta",
        description: "Heirloom tomato confit, wild rocket, aged balsamic",
        price: "AED 125",
      },
      {
        name: "Grilled Octopus & Chorizo",
        description: "Smoked paprika oil, crushed baby potatoes",
        price: "AED 155",
      },
    ],
    signatureDrinks: [
      {
        name: "Côte d'Azur Rosé Sangria",
        description: "White peach, wild strawberry, botanical mist",
        price: "AED 75",
      },
      {
        name: "Salted Watermelon Cooler",
        description: "Zero-proof hibiscus, mint, sparkling mineral water",
        price: "AED 48",
      },
    ],
  },
  {
    id: "brassery-1928",
    name: "The Brassery 1928",
    cuisine: "Classic French Bistro & Oyster Room",
    category: "Coastal & Seafood",
    zone: "Grand Lobby",
    hours: "12:00 – 23:30",
    dressCode: "Smart Casual",
    hook: "Marble oyster bar, tableside Dover sole, and timeless Parisian-Dubai craft.",
    description:
      "Warm oak paneling, brass sconces, and crisp white linens set the stage for classic French brasserie dining—anchored by an iced shellfish bar and old-world vintages.",
    image: "/images/venues/brassery-1928.jpg",
    priceRange: "AED 340 – 520",
    signatureDishes: [
      {
        name: "Dover Sole Meunière",
        description: "Filleted tableside, brown butter, capers, parsley",
        price: "AED 310",
      },
      {
        name: "Steak Frites au Poivre",
        description: "250g tenderloin, Sarawak peppercorn jus, crisp pommes",
        price: "AED 245",
      },
      {
        name: "Grand Marnier Soufflé",
        description: "Warm orange liqueur crème anglaise",
        price: "AED 85",
      },
    ],
    signatureDrinks: [
      {
        name: "French 75",
        description: "Small-batch gin, fresh lemon, vintage champagne",
        price: "AED 88",
      },
      {
        name: "Espresso Martini 1928",
        description: "Single-origin ristretto, Madagascar vanilla",
        price: "AED 74",
      },
    ],
  },
  {
    id: "zafraan",
    name: "Zafraan",
    cuisine: "Royal North Indian & Spice Tasting Room",
    category: "Grill & Spice",
    zone: "Courtyard",
    hours: "18:00 – 23:45",
    dressCode: "Smart Elegant",
    hook: "Tandoor-roasted delicacies and saffron-laced curries in a lantern courtyard.",
    description:
      "Carved sandstone screens and deep emerald velvet surround Zafraan's open tandoor kitchen, celebrating centuries-old royal Indian recipes with contemporary plating.",
    image: "/images/venues/zafraan.jpg",
    priceRange: "AED 280 – 440",
    signatureDishes: [
      {
        name: "24-Hour Dal Zafraan",
        description: "Slow-simmered black lentils, fenugreek, cultured butter",
        price: "AED 95",
      },
      {
        name: "Kashmiri Saffron Lamb Chops",
        description: "Charred in clay tandoor, mint-coriander chutney",
        price: "AED 190",
      },
      {
        name: "Malabar Lobster Moilee",
        description: "Coconut-turmeric emulsion, curry leaf, appam",
        price: "AED 240",
      },
    ],
    signatureDrinks: [
      {
        name: "Saffron & Tamarind Sour",
        description: "Spiced botanical spirit, roasted cumin, lime",
        price: "AED 70",
      },
      {
        name: "Mango & Cardamom Lassi",
        description: "Alphonso mango, artisanal yogurt, crushed pistachio",
        price: "AED 46",
      },
    ],
  },
  {
    id: "solstice-rooftop",
    name: "Solstice Rooftop",
    cuisine: "Nikkei Tapas & Mixology Deck",
    category: "Asian & Nikkei",
    zone: "Level 34 Rooftop",
    hours: "17:30 – 02:00",
    dressCode: "Evening Chic",
    hook: "Peruvian-Japanese small plates and sky-high mixology above Dubai Marina.",
    description:
      "Perched 34 floors above the water, Solstice pairs vibrant Nikkei tiraditos and anticuchos with theatrical botanical cocktails and uninterrupted skyline views.",
    image: "/images/venues/solstice-rooftop.jpg",
    priceRange: "AED 310 – 490",
    signatureDishes: [
      {
        name: "Hokkaido Scallop Tiradito",
        description: "Aji amarillo leche de tigre, crispy quinoa, finger lime",
        price: "AED 135",
      },
      {
        name: "Miso Black Cod Anticucho",
        description: "Charred skewers, pickled daikon, smoked yuzu glaze",
        price: "AED 165",
      },
      {
        name: "Crispy Rice & Spicy Tuna",
        description: "Avocado mousse, jalapeño, rocoto emulsion",
        price: "AED 115",
      },
    ],
    signatureDrinks: [
      {
        name: "Pisco & Passionfruit Cloud",
        description: "Peruvian pisco, passionfruit, ginger, lime mist",
        price: "AED 78",
      },
      {
        name: "Smoked Palo Santo Negroni",
        description: "Aged botanical spirit, sweet vermouth, bitter orange",
        price: "AED 84",
      },
    ],
  },
  {
    id: "verbena",
    name: "Verbena",
    cuisine: "Botanical All-Day Café & Patisserie",
    category: "Lounge & Café",
    zone: "Garden Pavilion",
    hours: "07:30 – 21:00",
    dressCode: "Casual",
    hook: "Glasshouse mornings, specialty single-origin coffee, and French-inspired pastries.",
    description:
      "Bathed in natural light beneath lush fig and olive trees, Verbena is the collection's daytime sanctuary for viennoiserie, wholesome Mediterranean bowls, and afternoon tea.",
    image: "/images/venues/verbena.jpg",
    priceRange: "AED 120 – 220",
    signatureDishes: [
      {
        name: "Pistachio & Orange Blossom Croissant",
        description: "Laminated French butter pastry, roasted Bronte cream",
        price: "AED 42",
      },
      {
        name: "Truffle Brioche Eggs Benedict",
        description: "Poached organic eggs, yuzu hollandaise, chives",
        price: "AED 92",
      },
      {
        name: "Garden Pavilion Afternoon Tea",
        description: "Tiered savouries, warm scones, seasonal tarts (for two)",
        price: "AED 295",
      },
    ],
    signatureDrinks: [
      {
        name: "Single-Origin Cold Brew Tonic",
        description: "Ethiopian heirloom roast, botanical tonic, orange twist",
        price: "AED 38",
      },
      {
        name: "Ceremonial Uji Matcha Latte",
        description: "First-harvest matcha whisked over oat milk",
        price: "AED 42",
      },
    ],
  },
];
