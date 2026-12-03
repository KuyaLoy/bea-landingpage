export type V2DirectoryCategory =
  | "All Venues"
  | "Fine Dining"
  | "Casual Dining"
  | "Lounge & Bar"
  | "Beach Club";

export interface V2MenuItem {
  name: string;
  description: string;
  price: string;
}

export interface V2Venue {
  id: string;
  name: string;
  cuisine: string;
  directoryCategory: Exclude<V2DirectoryCategory, "All Venues">;
  zone: string;
  hours: string;
  dressCode: string;
  shortDescription: string;
  editorialDescription: string;
  image: string;
  priceRange: string;
  seats: string;
  signatureDishes: V2MenuItem[];
  signatureDrinks: V2MenuItem[];
}

export const V2_DIRECTORY_CATEGORIES: V2DirectoryCategory[] = [
  "All Venues",
  "Fine Dining",
  "Casual Dining",
  "Lounge & Bar",
  "Beach Club",
];

export const V2_VENUES: V2Venue[] = [
  {
    id: "alba-mare",
    name: "Alba Mare",
    cuisine: "Mediterranean Coastal Italian",
    directoryCategory: "Casual Dining",
    zone: "Waterfront Promenade",
    hours: "12:30 – 23:30",
    dressCode: "Smart Casual",
    shortDescription:
      "Hand-rolled pasta, coastal crudo, and sunlit travertine terraces beside the marina.",
    editorialDescription:
      "Anchored by an open crudo counter and wood-fired hearth, Alba Mare celebrates the coastal kitchens of Amalfi and Liguria with line-caught Mediterranean seafood and handmade tagliolini.",
    image: "/assets/images/venues/alba-mare.webp",
    priceRange: "AED 320 – 480",
    seats: "110",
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
    cuisine: "Sophisticated Levantine Dining",
    directoryCategory: "Fine Dining",
    zone: "The Terrace",
    hours: "18:00 – 01:00",
    dressCode: "Resort Elegant",
    shortDescription:
      "Sandstone arches, olive-wood hearth, and refined Levantine sharing plates.",
    editorialDescription:
      "Framed by sculpted sandstone arches overlooking the water, Soraia reimagines Levantine hospitality through ember-roasted meats, warm saj breads, and twilight views across Dubai Marina.",
    image: "/assets/images/venues/soraia.webp",
    priceRange: "AED 290 – 450",
    seats: "130",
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
    cuisine: "Contemporary Japanese & Omakase",
    directoryCategory: "Fine Dining",
    zone: "Marina Pier",
    hours: "18:30 – 00:30",
    dressCode: "Smart Elegant",
    shortDescription:
      "Intimate hinoki counter omakase and binchotan robata over the water.",
    editorialDescription:
      "Set in charred cedar and quiet architectural shadow, Kurohana pairs a 14-seat Toyosu-sourced omakase counter with a binchotan robata grill overlooking the marina berths.",
    image: "/assets/images/venues/kurohana.webp",
    priceRange: "AED 450 – 780",
    seats: "64",
    signatureDishes: [
      {
        name: "12-Course Chef's Omakase",
        description: "Seasonal nigiri progression flown from Toyosu",
        price: "AED 680",
      },
      {
        name: "Miyazaki A5 Wagyu Robata",
        description: "Black truffle tare, smoked sea salt, pickled wasabi",
        price: "AED 490",
      },
      {
        name: "Hokkaido Scallop Carpaccio",
        description: "Yuzu kosho dashi, crispy lotus root, shiso",
        price: "AED 165",
      },
    ],
    signatureDrinks: [
      {
        name: "Hinoki Highball",
        description: "Japanese single malt, cedar-smoked soda, yuzu zest",
        price: "AED 88",
      },
      {
        name: "Matcha & White Sesame Martini",
        description: "Ceremonial Uji matcha, roasted sesame distillate",
        price: "AED 82",
      },
    ],
  },
  {
    id: "soleil-beach-club",
    name: "Soleil Beach Club",
    cuisine: "Beachfront & Poolside Dining",
    directoryCategory: "Beach Club",
    zone: "Private Beachfront",
    hours: "10:00 – 22:00",
    dressCode: "Chic Resortwear",
    shortDescription:
      "Private cabanas, infinity pool service, and chilled seafood by the Arabian Gulf.",
    editorialDescription:
      "From morning espresso under linen cabanas to golden-hour raw bar platters, Soleil Beach Club delivers relaxed Riviera rhythm along a private stretch of white sand.",
    image: "/assets/images/venues/soleil-beach-club.webp",
    priceRange: "AED 240 – 390",
    seats: "160",
    signatureDishes: [
      {
        name: "Soleil Seafood Tower",
        description: "Fine de Claire oysters, poached lobster, king crab",
        price: "AED 540",
      },
      {
        name: "Grilled Harissa Sea Bream",
        description: "Charred citrus, herb couscous, preserved lemon",
        price: "AED 210",
      },
      {
        name: "Truffle Lobster Brioche Roll",
        description: "Chive aioli, crisp potato gaufrettes",
        price: "AED 185",
      },
    ],
    signatureDrinks: [
      {
        name: "Azure Paloma",
        description: "Pink grapefruit, sea salt, agave, botanical fizz",
        price: "AED 70",
      },
      {
        name: "White Peach Sangria",
        description: "Chilled rosé, stone fruit, elderflower",
        price: "AED 74",
      },
    ],
  },
  {
    id: "brasserie-1928",
    name: "The Brasserie 1928",
    cuisine: "Timeless French-Inspired Dining",
    directoryCategory: "Fine Dining",
    zone: "Grand Lobby",
    hours: "12:00 – 23:30",
    dressCode: "Smart Casual",
    shortDescription:
      "Classic French dining inspired by the elegance of 1920s Paris at Dubai Marina.",
    editorialDescription:
      "Velvet banquettes, brass sconces, and tableside service define The Brasserie 1928 — a timeless waterfront room serving classic French cuisine with contemporary restraint.",
    image: "/assets/images/venues/brasserie-1928.webp",
    priceRange: "AED 310 – 490",
    seats: "120",
    signatureDishes: [
      {
        name: "Dover Sole Meunière",
        description: "Brown butter, capers, lemon, parsley",
        price: "AED 365",
      },
      {
        name: "Beef Rossini",
        description: "Seared tenderloin, pan-roasted foie gras, Périgueux jus",
        price: "AED 325",
      },
      {
        name: "Caramelised Onion Tartlet",
        description: "Aged Comté, thyme oil, crisp puff pastry",
        price: "AED 95",
      },
    ],
    signatureDrinks: [
      {
        name: "Champagne 75",
        description: "Vintage blanc de blancs, botanical gin, lemon",
        price: "AED 92",
      },
      {
        name: "St-Germain & Pear",
        description: "Elderflower liqueur, Williams pear, dry tonic",
        price: "AED 72",
      },
    ],
  },
  {
    id: "zafran",
    name: "Zafran",
    cuisine: "Royal Indian & Culinary Craft",
    directoryCategory: "Fine Dining",
    zone: "Courtyard",
    hours: "18:00 – 00:00",
    dressCode: "Smart Elegant",
    shortDescription:
      "Slow-cooked heritage curries, tandoor craft, and single-origin spice blends.",
    editorialDescription:
      "Blending palace-kitchen techniques with contemporary plating, Zafran pairs aromatic saffron dum dishes and charcoal-fired tandoor plates with a serene courtyard setting.",
    image: "/assets/images/venues/zafran.webp",
    priceRange: "AED 280 – 440",
    seats: "96",
    signatureDishes: [
      {
        name: "Kashmiri Rogan Josh",
        description: "Slow-braised lamb shank, saffron marrow jus",
        price: "AED 225",
      },
      {
        name: "Tandoori Lobster",
        description: "Ajwain butter, charred lime, curry leaf oil",
        price: "AED 310",
      },
      {
        name: "24-Hour Black Dal",
        description: "Smoked butter, fenugreek, blistered garlic naan",
        price: "AED 88",
      },
    ],
    signatureDrinks: [
      {
        name: "Saffron & Tamarind Sour",
        description: "Aged bourbon, tamarind reduction, saffron mist",
        price: "AED 78",
      },
      {
        name: "Cardamom Chai Espresso",
        description: "Cold-brewed espresso, spiced cream, jaggery",
        price: "AED 65",
      },
    ],
  },
  {
    id: "solstice-rooftop",
    name: "Solstice Rooftop",
    cuisine: "Rooftop Lounge & Skyline Dining",
    directoryCategory: "Lounge & Bar",
    zone: "Level 34 Rooftop",
    hours: "17:00 – 02:00",
    dressCode: "Evening Chic",
    shortDescription:
      "Skyline mixology, shared tapas, and panoramic Dubai Marina sunsets.",
    editorialDescription:
      "Suspended thirty-four floors above the waterfront, Solstice Rooftop transitions from golden-hour aperitifs to late-evening dining with uninterrupted views of the Dubai skyline.",
    image: "/assets/images/venues/solstice-rooftop.webp",
    priceRange: "AED 260 – 420",
    seats: "140",
    signatureDishes: [
      {
        name: "Wagyu Tataki & Ponzu",
        description: "Crispy shallots, sesame, pickled radish",
        price: "AED 165",
      },
      {
        name: "Grilled Octopus Skewers",
        description: "Smoked paprika aioli, charred lemon",
        price: "AED 140",
      },
      {
        name: "Truffle Brioche Soldiers",
        description: "Aged parmesan custard, shaved black truffle",
        price: "AED 115",
      },
    ],
    signatureDrinks: [
      {
        name: "Marina Twilight",
        description: "Hibiscus-infused gin, dry vermouth, pink peppercorn",
        price: "AED 84",
      },
      {
        name: "Smoked Yuzu Negroni",
        description: "Artisanal bitter, yuzu sake, charred rosemary",
        price: "AED 86",
      },
    ],
  },
  {
    id: "verbena",
    name: "Verbena",
    cuisine: "Botanical Café & Pâtisserie",
    directoryCategory: "Casual Dining",
    zone: "Garden Pavilion",
    hours: "08:00 – 22:00",
    dressCode: "Daytime Casual",
    shortDescription:
      "Sunlit conservatory dining, artisanal pastries, and rare single-estate teas.",
    editorialDescription:
      "Surrounded by living olive trees and glasshouse light, Verbena offers morning viennoiserie, botanical afternoon tea, and light Mediterranean plates throughout the day.",
    image: "/assets/images/venues/verbena.webp",
    priceRange: "AED 140 – 260",
    seats: "72",
    signatureDishes: [
      {
        name: "Botanical Afternoon Tea",
        description: "Three-tier savoury & patisserie stand for two",
        price: "AED 295",
      },
      {
        name: "Pistachio & Orange Blossom Tart",
        description: "Bronte pistachio praline, crisp almond sablé",
        price: "AED 64",
      },
      {
        name: "Poached Egg & Avocado Brioche",
        description: "Whipped ricotta, dukkah, micro herbs",
        price: "AED 82",
      },
    ],
    signatureDrinks: [
      {
        name: "Verbena Iced Infusion",
        description: "Fresh lemon verbena, white tea, wildflower honey",
        price: "AED 48",
      },
      {
        name: "Single-Origin Pour Over",
        description: "Ethiopian Yirgacheffe, jasmine & bergamot notes",
        price: "AED 42",
      },
    ],
  },
];
