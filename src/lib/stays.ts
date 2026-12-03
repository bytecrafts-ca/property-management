import { withBasePath } from "@/lib/base-path";

export const hospitableSiteUuid = "a3214232-0765-4ea0-86fb-2d53ab1de8d4";

export type StayPhoto = {
  thumb: string;
  large: string;
};

export type StayVideo = {
  src: string;
  poster: string;
};

const stayVideo = (name: string): StayVideo => ({
  src: withBasePath(`/stays/videos/${name}.mp4`),
  poster: withBasePath(`/stays/videos/${name}.jpg`),
});

export type ShortTermStay = {
  video?: StayVideo;
  slug: string;
  tabLabel: string;
  name: string;
  details: string;
  intro: string;
  facts: string[];
  space: string[];
  goodToKnow: string[];
  propertyId: string;
};

export const shortTermStays: ShortTermStay[] = [
  {
    slug: "3-bedroom-main",
    tabLabel: "3 Bedroom Home",
    name: "3 Bedroom Whitby Home",
    details: "3 bed · 1.5 bath · sleeps 6",
    intro:
      "Bright 3-bedroom residence in downtown Whitby with a private front entrance, chef's kitchen, deck, and backyard.",
    facts: ["Sleeps 6", "3 queen bedrooms", "1.5 baths", "Private deck", "Free parking"],
    space: [
      "3 bedrooms, queen bed in each",
      "Full bath with soaker tub, plus a powder room",
      "Chef's kitchen with a quartz island that seats 3",
      "Full-size stainless appliances and dishwasher",
      "Pans, knives, dishes, coffee maker, kettle, toaster",
      "Private washer and dryer",
      "Open living and dining with a 55\" smart TV",
      "Primary bedroom opens to a large private deck",
      "Private backyard",
      "White oak floors, pot lights, slat feature wall",
      "Fast Wi-Fi, central air and heat",
    ],
    goodToKnow: [
      "Private front door with a smart lock",
      "Lower suites have a separate side entrance with no shared hallway, kitchen, or laundry",
      "3 steps up to the porch, then no stairs inside",
      "Quiet hours 10 pm to 8 am",
      "Garage and backyard shed are not for guest use",
    ],
    propertyId: "2541373",
    video: stayVideo("main-floor"),
  },
  {
    slug: "2-bedroom",
    tabLabel: "2 Bedroom Suite",
    name: "2 Bedroom Whitby Suite",
    details: "2 bed · 1 bath · sleeps 4",
    intro:
      "Private 2-bedroom suite in downtown Whitby with a full kitchen, living area, walk-in glass shower, and keypad entry.",
    facts: ["Sleeps 4", "2 queen bedrooms", "1 bath", "Full kitchen", "Free parking"],
    space: [
      "2 bedrooms, queen bed in each",
      "Full kitchen: fridge, stove, oven, microwave",
      "Pans, knives, dishes, coffee maker, kettle, toaster",
      "New bathroom with glass walk-in shower and LED mirror",
      "Open living area with sofa, armchair, and smart TV",
      "Pot lights, wide-plank floors",
      "Fast Wi-Fi, central air and heat",
    ],
    goodToKnow: [
      "Private keypad door via the side entrance",
      "Washer and dryer available in the shared laundry area",
      "Lower-level suite, one flight down, well lit with pot lights",
      "Normal household sounds from upstairs may be heard during the day",
      "No backyard or deck access",
      "Quiet hours 10 pm to 8 am",
    ],
    propertyId: "2541372",
    video: stayVideo("2-bedroom"),
  },
  {
    slug: "studio",
    tabLabel: "Private Studio",
    name: "Private Whitby Studio",
    details: "Queen bed · 1 bath · sleeps 2",
    intro:
      "Modern queen studio in downtown Whitby with a private bathroom, kitchenette, smart TV, and keypad entry.",
    facts: ["Sleeps 2", "Queen bed", "1 bath", "Kitchenette", "Free parking"],
    space: [
      "Queen bed",
      "Kitchenette: full-size fridge, microwave, toaster oven, coffee maker, kettle. No stove",
      "Sink, dishes, cutlery, knives",
      "New bathroom with glass walk-in shower",
      "Sofa, armchair, smart TV",
      "Pot lights, wide-plank floors",
      "Fast Wi-Fi, central air and heat",
    ],
    goodToKnow: [
      "Private keypad door via the side entrance",
      "Washer and dryer available in the shared laundry area",
      "Lower-level suite, one flight down, well lit with pot lights",
      "Normal household sounds from upstairs may be heard during the day",
      "No backyard or deck access",
      "Quiet hours 9 pm to 8 am",
    ],
    propertyId: "2541374",
    video: stayVideo("studio"),
  },
  {
    slug: "whole-home",
    tabLabel: "6 Bedroom Whole Home",
    name: "6 Bedroom Whitby Home · Sleeps 12",
    details: "6 bed · 3.5 bath · sleeps 12",
    intro:
      "Spacious 6-bedroom home in downtown Whitby for families and groups, with 3.5 baths, 2 full kitchens, a kitchenette, private deck, and backyard.",
    facts: ["Sleeps 12", "6 queen bedrooms", "3.5 baths", "2 kitchens + kitchenette", "Deck & backyard"],
    space: [
      "6 bedrooms, queen bed in each",
      "3.5 bathrooms",
      "2 full kitchens plus a kitchenette",
      "2 laundry sets",
      "Smart lock entry on every entrance",
      "Upper level (sleeps 6): 3 bedrooms, full bath and powder room, chef's kitchen, private deck",
      "Lower 2-bedroom suite (sleeps 4): full kitchen, glass shower bath, living area with smart TV",
      "Lower studio (sleeps 2): queen bed, kitchenette with no stove, glass shower bath",
      "Large deck and private backyard",
      "Driveway parking plus free street parking",
    ],
    goodToKnow: [
      "Upper level uses the front entrance; lower levels use the side entrance with keypad doors",
      "Upper level is 3 steps up to the porch with no stairs inside; lower levels are one flight down",
      "Quiet hours 9 pm to 8 am",
      "Garage and backyard shed are not for guest use",
    ],
    propertyId: "2541375",
    video: stayVideo("whole-home"),
  },
];

export const stayBasics = [
  "Self check-in with a smart lock. Door codes are sent 3 days before check-in",
  "Check-in 4 pm, checkout 11 am. Early check-in or late checkout when the calendar allows, just ask",
  "Your host lives nearby and replies within minutes",
  "No visits during your stay unless you ask or there is an emergency",
  "Hotel-weight linens and blackout curtains in every suite",
  "Prices include all fees. No hidden fees",
];

export const stayRules = [
  "No parties or events",
  "No smoking or vaping inside",
  "No pets",
  "Exterior cameras on the front, side entrance, and backyard. None indoors",
];

export const stayArea = [
  {
    title: "Walkable",
    items: [
      "Brock Street pubs and restaurants: The Vault Gastropub, Tap and Tankard, 12welve Bistro, Thai Mountain, Sam's Kitchen",
      "Brock Street Brewing Co",
      "Tim Hortons, Sunset Grill, Makimono Sushi",
      "Shoppers Drug Mart, Antonio's Italian Deli, Caldenese Bakery, Navona Pizzeria",
      "Whitby GO Station and Durham Region Transit",
    ],
  },
  {
    title: "5 to 10 min by car",
    items: [
      "Downtown Whitby Four Corners, library, farmers' market",
      "Iroquois Park Sports Centre and the Abilities Centre",
      "Whitby Harbour, Port Whitby Marina, Waterfront Trail, Heydenshore beach",
      "Whitby Mall, Costco, Metro, Walmart, LCBO",
      "Durham College Whitby Campus, Lakeridge Health Whitby",
      "Lynde Shores Conservation Area, Oshawa Centre",
    ],
  },
  {
    title: "10 to 20 min",
    items: [
      "Thermëa Spa Village",
      "Lakeridge Health Oshawa and Durham Regional Cancer Centre",
      "Ontario Tech University, Durham College Oshawa, Trent University Durham",
      "Tribute Communities Centre (Oshawa Generals, concerts)",
      "OPG Darlington",
      "Casino Ajax, Pickering Casino Resort, Toronto Zoo",
    ],
  },
  {
    title: "Toronto and airports",
    items: [
      "Union Station: 58 min direct on the GO train",
      "Downtown Toronto: about an hour by car",
      "Scarborough Town Centre: 25 min",
      "Pearson Airport: about 45 min by car, or GO to Union then UP Express",
      "Oshawa Executive Airport: 15 min",
    ],
  },
];

export const stayGettingAround = [
  "Whitby GO is a walk from the house. Lakeshore East line, trains every 30 min, first train 5:07 am, last train home 12:20 am",
  "Highway 401, Exit 410 (Brock St) is 2 min from the driveway. Highways 412 and 407 are 10 min",
  "Durham Region Transit stops on Consumers Dr and Brock St S",
  "Uber and Lyft pick up in 5 to 10 min",
];

export type StayCopy = {
  h1: string;
  seoTitle: string;
  seoDescription: string;
  sleeps: string;
  bedrooms: string;
  bathrooms: string;
  best: string;
};

export const stayCopy: Record<string, StayCopy> = {
  "3-bedroom-main": {
    h1: "3 Bedroom Whitby Home",
    seoTitle: "3 Bedroom Stay in Whitby | 9th Star",
    seoDescription:
      "3 bedroom home in downtown Whitby, sleeps 6, with a private deck, backyard, and chef's kitchen. Near Whitby GO and the 401. Check dates and book online.",
    sleeps: "6",
    bedrooms: "3",
    bathrooms: "1.5",
    best: "Families and groups of up to 6 who want a private entrance, full kitchen, deck, and backyard.",
  },
  "2-bedroom": {
    h1: "2 Bedroom Whitby Suite",
    seoTitle: "2 Bedroom Suite in Whitby | 9th Star",
    seoDescription:
      "Private 2 bedroom suite in downtown Whitby, sleeps 4, with a full kitchen, living room, and keypad entry. Near Whitby GO and the 401. Book online.",
    sleeps: "4",
    bedrooms: "2",
    bathrooms: "1",
    best: "Couples, small families, and work trips for up to 4 with a full kitchen.",
  },
  studio: {
    h1: "Private Whitby Studio",
    seoTitle: "Studio Stay in Whitby | 9th Star",
    seoDescription:
      "Private queen studio in downtown Whitby, sleeps 2, with its own bathroom and kitchenette. Walk to Whitby GO. Check dates and book online.",
    sleeps: "2",
    bedrooms: "Studio",
    bathrooms: "1",
    best: "Solo travelers and couples near Whitby GO who want a private bathroom and kitchenette.",
  },
  "whole-home": {
    h1: "6 Bedroom Whitby Home for Groups",
    seoTitle: "6 Bedroom Home for 12 in Whitby | 9th Star",
    seoDescription:
      "Spacious 6 bedroom home in downtown Whitby for up to 12 guests. 3.5 baths, 2 full kitchens, kitchenette, deck, and backyard. Check dates and book online.",
    sleeps: "12",
    bedrooms: "6",
    bathrooms: "3.5",
    best: "Large families, wedding parties, and groups up to 12.",
  },
};

export const stayFaqs = [
  {
    question: "How do I book a stay?",
    answer:
      "Pick a stay on this page, choose your dates on the calendar, and reserve online. You will not be charged until you confirm.",
  },
  {
    question: "Are all fees included?",
    answer: "Yes. Prices include all fees, with no hidden fees.",
  },
  {
    question: "What time is check-in and checkout?",
    answer:
      "Check-in is at 4 pm and checkout is at 11 am. Early check-in or late checkout is possible when the calendar allows, so just ask.",
  },
  {
    question: "How does check-in work?",
    answer:
      "Self check-in with a smart lock or keypad door. Your door code is sent 3 days before check-in.",
  },
  {
    question: "Is parking included?",
    answer:
      "Yes. Free parking is included with every stay, with driveway and street parking available.",
  },
  {
    question: "How close is Whitby GO?",
    answer:
      "Whitby GO is a walk from the house. Lakeshore East trains run about every 30 minutes.",
  },
  {
    question: "Are pets allowed?",
    answer: "No pets.",
  },
  {
    question: "Do you also offer long-term rentals?",
    answer:
      "Yes. 9th Star Property Management also manages long-term rentals across Durham Region.",
  },
];
