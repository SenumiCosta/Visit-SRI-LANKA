export type LatLng = { lat: number; lng: number };

export type Place = {
  id: string;
  name: string;
  areaId: AreaId;
  location: LatLng;
  shortDescription: string;
  tags: string[];
  typicalVisitHours: number;
  rating: number;
  entryFeeUSD?: number;
  difficulty: "easy" | "moderate" | "challenging";
  bestSeason: string[];
  accessibility: "wheelchair-accessible" | "partially-accessible" | "not-accessible";
  category: "cultural" | "nature" | "adventure" | "food" | "beach" | "scenic";
};

export type Area = {
  id: AreaId;
  name: string;
  tagline: string;
  center: LatLng;
  recommendedDays: number;
  bestFor: string[];
  bestSeason: string[];
  averageDailyBudgetUSD: number;
  transportation: string;
};

export type AreaId =
  | "colombo"
  | "kandy"
  | "galle_south"
  | "ella_hill_country"
  | "sigiriya_dambulla"
  | "nuwara_eliya"
  | "jaffna"
  | "trincomalee"
  | "yala_tissa"
  | "arugam_bay";

export const AREAS: Area[] = [
  {
    id: "colombo",
    name: "Colombo",
    tagline: "City vibes, food, culture, and ocean sunsets.",
    center: { lat: 6.9271, lng: 79.8612 },
    recommendedDays: 2,
    bestFor: ["Food", "Shopping", "Museums", "Nightlife", "Seaside walks"],
    bestSeason: ["December", "January", "February", "March"],
    averageDailyBudgetUSD: 65,
    transportation: "Buses, Taxis, Tuk-tuks, Railways",
  },
  {
    id: "kandy",
    name: "Kandy",
    tagline: "Sacred lakeside city in the central highlands.",
    center: { lat: 7.2906, lng: 80.6337 },
    recommendedDays: 2,
    bestFor: ["Culture", "Temples", "Scenic viewpoints", "Day trips"],
    bestSeason: ["December", "January", "February", "March"],
    averageDailyBudgetUSD: 50,
    transportation: "Buses, Tuk-tuks, Taxis, Local trains",
  },
  {
    id: "galle_south",
    name: "Galle & Southern Coast",
    tagline: "Fort streets, beaches, and iconic lighthouses.",
    center: { lat: 6.0535, lng: 80.221 },
    recommendedDays: 3,
    bestFor: ["Beaches", "History", "Cafés", "Sunsets"],
    bestSeason: ["December", "January", "February", "March"],
    averageDailyBudgetUSD: 45,
    transportation: "Buses, Tuk-tuks, Motorcycles, Bicycles",
  },
  {
    id: "ella_hill_country",
    name: "Ella & Hill Country",
    tagline: "Tea hills, waterfalls, and classic train views.",
    center: { lat: 6.8667, lng: 81.0466 },
    recommendedDays: 3,
    bestFor: ["Hikes", "Waterfalls", "Tea estates", "Scenery"],
    bestSeason: ["December", "January", "February", "March"],
    averageDailyBudgetUSD: 42,
    transportation: "Buses, Trains, Jeeps, Taxis",
  },
  {
    id: "sigiriya_dambulla",
    name: "Sigiriya & Dambulla",
    tagline: "Ancient rock fortress and cave temples.",
    center: { lat: 7.957, lng: 80.7603 },
    recommendedDays: 2,
    bestFor: ["UNESCO sites", "Ancient history", "Sunrise climbs"],
    bestSeason: ["February", "March", "April"],
    averageDailyBudgetUSD: 52,
    transportation: "Buses, Jeeps, Tuk-tuks, Taxis",
  },
  {
    id: "nuwara_eliya",
    name: "Nuwara Eliya",
    tagline: "Cool-climate tea country with colonial charm.",
    center: { lat: 6.9497, lng: 80.7891 },
    recommendedDays: 2,
    bestFor: ["Tea", "Gardens", "Cool weather", "Lake walks"],
    bestSeason: ["January", "February", "March"],
    averageDailyBudgetUSD: 48,
    transportation: "Jeeps, Buses, Motorcycles, Taxis",
  },
  {
    id: "jaffna",
    name: "Jaffna",
    tagline: "Northern culture, islands, and unique food.",
    center: { lat: 9.6615, lng: 80.0255 },
    recommendedDays: 3,
    bestFor: ["Culture", "Islands", "Temples", "Local cuisine"],
    bestSeason: ["May", "June", "July", "August", "September"],
    averageDailyBudgetUSD: 38,
    transportation: "Buses, Ferries, Motorcycles, Tuk-tuks",
  },
  {
    id: "trincomalee",
    name: "Trincomalee",
    tagline: "Turquoise beaches and natural harbors.",
    center: { lat: 8.5874, lng: 81.2152 },
    recommendedDays: 3,
    bestFor: ["Beaches", "Snorkeling", "Whale watching (seasonal)"],
    bestSeason: ["May", "June", "July", "August", "September"],
    averageDailyBudgetUSD: 45,
    transportation: "Buses, Tuk-tuks, Motorcycles, Boats",
  },
  {
    id: "yala_tissa",
    name: "Yala & Tissamaharama",
    tagline: "Safari gateway for leopards, elephants, and birds.",
    center: { lat: 6.2792, lng: 81.2861 },
    recommendedDays: 2,
    bestFor: ["Safaris", "Wildlife", "Sunrise drives"],
    bestSeason: ["June", "July", "August", "September"],
    averageDailyBudgetUSD: 80,
    transportation: "Jeeps, Buses, Taxis",
  },
  {
    id: "arugam_bay",
    name: "Arugam Bay",
    tagline: "Surf town with lagoons and laid-back beach life.",
    center: { lat: 6.8423, lng: 81.836 },
    recommendedDays: 3,
    bestFor: ["Surfing", "Beach cafés", "Lagoons", "Sunsets"],
    bestSeason: ["April", "May", "June", "July", "August", "September"],
    averageDailyBudgetUSD: 32,
    transportation: "Motorcycles, Buses, Jeeps, Local boats",
  },
];

export const PLACES: Place[] = [
  // Colombo
  {
    id: "colombo_galle_face",
    name: "Galle Face Green",
    areaId: "colombo",
    location: { lat: 6.9279, lng: 79.8428 },
    shortDescription: "Seaside promenade for sunsets and street food.",
    tags: ["Sunset", "Street food", "Seaside"],
    typicalVisitHours: 1.5,
    rating: 4.3,
    difficulty: "easy",
    bestSeason: ["December", "January", "February"],
    accessibility: "wheelchair-accessible",
    category: "scenic",
  },
  {
    id: "colombo_gangaramaya",
    name: "Gangaramaya Temple",
    areaId: "colombo",
    location: { lat: 6.9166, lng: 79.8562 },
    shortDescription: "A unique temple blending architecture and a small museum.",
    tags: ["Temple", "Culture", "Photography"],
    typicalVisitHours: 1.5,
    rating: 4.2,
    difficulty: "easy",
    bestSeason: ["December", "January", "February", "March"],
    accessibility: "partially-accessible",
    category: "cultural",
  },
  {
    id: "colombo_nmh",
    name: "National Museum of Colombo",
    areaId: "colombo",
    location: { lat: 6.9117, lng: 79.8612 },
    shortDescription: "Sri Lanka’s largest museum, great for a quick history overview.",
    tags: ["Museum", "History", "Indoors"],
    typicalVisitHours: 2,    rating: 4.1,
    difficulty: "easy",
    bestSeason: ["December", "January", "February"],
    accessibility: "wheelchair-accessible",
    category: "cultural",
    entryFeeUSD: 5,  },
  {
    id: "colombo_pettah",
    name: "Pettah Market Streets",
    areaId: "colombo",
    location: { lat: 6.9356, lng: 79.8501 },
    shortDescription: "Bustling markets for textiles, spices, and local life.",
    tags: ["Markets", "Local life", "Shopping"],
    typicalVisitHours: 2,
    rating: 4.0,
    difficulty: "easy",
    bestSeason: ["December", "January", "February"],
    accessibility: "partially-accessible",
    category: "cultural",
  },
  {
    id: "colombo_lotus_tower",
    name: "Colombo Lotus Tower (viewpoint)",
    areaId: "colombo",
    location: { lat: 6.9271, lng: 79.8572 },
    shortDescription: "Skyline views over the city and ocean.",
    tags: ["Viewpoint", "City"],
    typicalVisitHours: 1.5,
    rating: 4.3,
    difficulty: "easy",
    bestSeason: ["December", "January", "February"],
    accessibility: "wheelchair-accessible",
    category: "scenic",
    entryFeeUSD: 10,
  },

  // Kandy
  {
    id: "kandy_temple_tooth",
    name: "Temple of the Sacred Tooth Relic",
    areaId: "kandy",
    location: { lat: 7.2936, lng: 80.6413 },
    shortDescription: "One of Sri Lanka’s most important Buddhist sites.",
    tags: ["Temple", "Culture", "UNESCO"],
    typicalVisitHours: 2,    rating: 4.6,
    difficulty: "easy",
    bestSeason: ["December", "January", "February", "March"],
    accessibility: "partially-accessible",
    category: "cultural",
    entryFeeUSD: 5,  },
  {
    id: "kandy_lake",
    name: "Kandy Lake Walk",
    areaId: "kandy",
    location: { lat: 7.2901, lng: 80.6415 },
    shortDescription: "Relaxing loop walk with views and shade.",
    tags: ["Walk", "Scenic", "Easy"],
    typicalVisitHours: 1.5,
    rating: 4.2,
    difficulty: "easy",
    bestSeason: ["December", "January", "February"],
    accessibility: "wheelchair-accessible",
    category: "nature",
  },
  {
    id: "kandy_peradeniya",
    name: "Royal Botanic Gardens, Peradeniya",
    areaId: "kandy",
    location: { lat: 7.2707, lng: 80.595 },
    shortDescription: "Famous orchid house and sprawling tropical gardens.",
    tags: ["Gardens", "Nature", "Family"],
    typicalVisitHours: 3,
    rating: 4.5,
    difficulty: "easy",
    bestSeason: ["November", "December", "January", "February"],
    accessibility: "wheelchair-accessible",
    category: "nature",
    entryFeeUSD: 5,
  },
  {
    id: "kandy_bahirawakanda",
    name: "Bahirawakanda Vihara Buddha Statue",
    areaId: "kandy",
    location: { lat: 7.3013, lng: 80.6298 },
    shortDescription: "Panoramic viewpoint over Kandy.",
    tags: ["Viewpoint", "Sunset", "Temple"],
    typicalVisitHours: 1.5,
    rating: 4.4,
    difficulty: "easy",
    bestSeason: ["December", "January", "February"],
    accessibility: "not-accessible",
    category: "cultural",
  },
  {
    id: "kandy_udawatta",
    name: "Udawattakele Forest Reserve",
    areaId: "kandy",
    location: { lat: 7.301, lng: 80.6494 },
    shortDescription: "Short forest trails close to the city.",
    tags: ["Nature", "Walk", "Birding"],
    typicalVisitHours: 2,
    rating: 4.3,
    difficulty: "moderate",
    bestSeason: ["December", "January", "February"],
    accessibility: "not-accessible",
    category: "nature",
  },

  // Galle & Southern Coast
  {
    id: "galle_fort",
    name: "Galle Fort",
    areaId: "galle_south",
    location: { lat: 6.0269, lng: 80.217 },
    shortDescription: "Walled old town with boutique streets and ocean ramparts.",
    tags: ["UNESCO", "History", "Cafés"],
    typicalVisitHours: 3,
    rating: 4.7,
    difficulty: "easy",
    bestSeason: ["December", "January", "February"],
    accessibility: "partially-accessible",
    category: "cultural",
    entryFeeUSD: 5,
  },
  {
    id: "galle_lighthouse",
    name: "Galle Lighthouse",
    areaId: "galle_south",
    location: { lat: 6.0213, lng: 80.2199 },
    shortDescription: "Iconic lighthouse by the fort walls (great photos).",
    tags: ["Photography", "Seaside"],
    typicalVisitHours: 1,
    rating: 4.5,
    difficulty: "easy",
    bestSeason: ["December", "January", "February"],
    accessibility: "wheelchair-accessible",
    category: "scenic",
  },
  {
    id: "galle_jungle_beach",
    name: "Jungle Beach (Unawatuna)",
    areaId: "galle_south",
    location: { lat: 6.0002, lng: 80.2486 },
    shortDescription: "Hidden cove-style beach with calm water on good days.",
    tags: ["Beach", "Swimming", "Hidden gem"],
    typicalVisitHours: 3,
    rating: 4.6,
    difficulty: "easy",
    bestSeason: ["December", "January", "February", "March"],
    accessibility: "not-accessible",
    category: "beach",
  },
  {
    id: "galle_koggala_lake",
    name: "Koggala Lake (boat ride)",
    areaId: "galle_south",
    location: { lat: 5.9886, lng: 80.3287 },
    shortDescription: "Mangroves and islands for a relaxed boat trip.",
    tags: ["Boat", "Nature"],
    typicalVisitHours: 2.5,
    rating: 4.3,
    difficulty: "easy",
    bestSeason: ["December", "January", "February"],
    accessibility: "partially-accessible",
    category: "nature",
    entryFeeUSD: 8,
  },
  {
    id: "galle_hikkaduwa",
    name: "Hikkaduwa Beach (snorkeling area)",
    areaId: "galle_south",
    location: { lat: 6.1395, lng: 80.0992 },
    shortDescription: "Popular beach with reef snorkeling (conditions vary).",
    tags: ["Beach", "Snorkeling"],
    typicalVisitHours: 4,
    rating: 4.4,
    difficulty: "moderate",
    bestSeason: ["December", "January", "February"],
    accessibility: "wheelchair-accessible",
    category: "beach",
  },

  // Ella & Hill Country
  {
    id: "ella_nine_arch",
    name: "Nine Arch Bridge",
    areaId: "ella_hill_country",
    location: { lat: 6.8767, lng: 81.0598 },
    shortDescription: "Classic bridge viewpoint with trains and jungle scenery.",
    tags: ["Photography", "Walk", "Iconic"],
    typicalVisitHours: 2,
    rating: 4.6,
    difficulty: "easy",
    bestSeason: ["December", "January", "February"],
    accessibility: "partially-accessible",
    category: "scenic",
  },
  {
    id: "ella_little_adams",
    name: "Little Adam’s Peak",
    areaId: "ella_hill_country",
    location: { lat: 6.8658, lng: 81.0486 },
    shortDescription: "Easy-to-moderate hike with panoramic hill views.",
    tags: ["Hike", "Viewpoint"],
    typicalVisitHours: 2.5,    rating: 4.5,
    difficulty: "moderate",
    bestSeason: ["December", "January", "February", "March"],
    accessibility: "not-accessible",
    category: "adventure",  },
  {
    id: "ella_ravana_falls",
    name: "Ravana Falls",
    areaId: "ella_hill_country",
    location: { lat: 6.845, lng: 81.0551 },
    shortDescription: "Roadside waterfall that’s powerful in rainy seasons.",
    tags: ["Waterfall", "Scenic"],
    typicalVisitHours: 1,    rating: 4.2,
    difficulty: "easy",
    bestSeason: ["May", "June", "July", "August"],
    accessibility: "wheelchair-accessible",
    category: "nature",  },
  {
    id: "ella_tea_factory",
    name: "Tea Factory / Estate Visit (Ella region)",
    areaId: "ella_hill_country",
    location: { lat: 6.8618, lng: 81.0481 },
    shortDescription: "Learn tea making and sample fresh Ceylon tea.",
    tags: ["Tea", "Tour"],
    typicalVisitHours: 2,
    rating: 4.4,
    difficulty: "easy",
    bestSeason: ["December", "January", "February", "March"],
    accessibility: "partially-accessible",
    category: "cultural",
  },
  {
    id: "ella_demodara_loop",
    name: "Demodara Railway Loop Viewpoint",
    areaId: "ella_hill_country",
    location: { lat: 6.8747, lng: 81.0554 },
    shortDescription: "See the iconic loop where tracks curve under the station.",
    tags: ["Viewpoint", "Photography"],
    typicalVisitHours: 1.5,
    rating: 4.5,
    difficulty: "easy",
    bestSeason: ["December", "January", "February"],
    accessibility: "wheelchair-accessible",
    category: "scenic",
  },

  // Sigiriya & Dambulla
  {
    id: "sigiriya_rock",
    name: "Sigiriya Rock Fortress",
    areaId: "sigiriya_dambulla",
    location: { lat: 7.957, lng: 80.7603 },
    shortDescription: "Legendary rock climb with frescoes and summit ruins.",
    tags: ["UNESCO", "Hike", "History"],
    typicalVisitHours: 3.5,
    rating: 4.9,
    difficulty: "challenging",
    bestSeason: ["February", "March", "April"],
    accessibility: "not-accessible",
    category: "adventure",
    entryFeeUSD: 15,
  },
  {
    id: "pidurangala",
    name: "Pidurangala Rock (view of Sigiriya)",
    areaId: "sigiriya_dambulla",
    location: { lat: 7.9686, lng: 80.7466 },
    shortDescription: "Best sunrise/sunset views facing Sigiriya.",
    tags: ["Hike", "Sunrise", "Viewpoint"],
    typicalVisitHours: 3,
    rating: 4.8,
    difficulty: "moderate",
    bestSeason: ["February", "March", "April"],
    accessibility: "not-accessible",
    category: "adventure",
  },
  {
    id: "dambulla_cave_temple",
    name: "Dambulla Cave Temple",
    areaId: "sigiriya_dambulla",
    location: { lat: 7.8567, lng: 80.6492 },
    shortDescription: "Cave shrines filled with murals and Buddha statues.",
    tags: ["Temple", "UNESCO", "Culture"],
    typicalVisitHours: 2.5,
    rating: 4.7,
    difficulty: "easy",
    bestSeason: ["February", "March", "April"],
    accessibility: "partially-accessible",
    category: "cultural",
    entryFeeUSD: 5,
  },
  {
    id: "minneriya_safari",
    name: "Minneriya National Park (elephant gathering)",
    areaId: "sigiriya_dambulla",
    location: { lat: 8.033, lng: 80.88 },
    shortDescription: "Seasonal wildlife safaris, famous for elephants.",
    tags: ["Safari", "Wildlife"],
    typicalVisitHours: 4,
    rating: 4.6,
    difficulty: "moderate",
    bestSeason: ["August", "September"],
    accessibility: "partially-accessible",
    category: "adventure",
    entryFeeUSD: 40,
  },
  {
    id: "polonnaruwa_daytrip",
    name: "Polonnaruwa Ancient City (day trip)",
    areaId: "sigiriya_dambulla",
    location: { lat: 7.9403, lng: 81.0188 },
    shortDescription: "Vast ruins best explored by bicycle or tuk-tuk.",
    tags: ["History", "Ruins", "UNESCO"],
    typicalVisitHours: 4,
    rating: 4.6,
    difficulty: "moderate",
    bestSeason: ["February", "March", "April"],
    accessibility: "not-accessible",
    category: "cultural",
    entryFeeUSD: 8,
  },

  // Nuwara Eliya
  {
    id: "nuwara_lake_gregory",
    name: "Lake Gregory",
    areaId: "nuwara_eliya",
    location: { lat: 6.9643, lng: 80.7855 },
    shortDescription: "Cool-climate lake walk with boat rides and picnics.",
    tags: ["Lake", "Walk", "Family"],
    typicalVisitHours: 2.5,
    rating: 4.2,
    difficulty: "easy",
    bestSeason: ["January", "February", "March"],
    accessibility: "wheelchair-accessible",
    category: "nature",
  },
  {
    id: "nuwara_hakgala",
    name: "Hakgala Botanical Garden",
    areaId: "nuwara_eliya",
    location: { lat: 6.927, lng: 80.8177 },
    shortDescription: "High-elevation garden with seasonal blooms.",
    tags: ["Gardens", "Nature"],
    typicalVisitHours: 3,
    rating: 4.3,
    difficulty: "easy",
    bestSeason: ["January", "February", "March"],
    accessibility: "partially-accessible",
    category: "nature",
    entryFeeUSD: 3,
  },
  {
    id: "nuwara_tea_estate",
    name: "Tea Estate & Factory (Nuwara Eliya)",
    areaId: "nuwara_eliya",
    location: { lat: 6.9721, lng: 80.7627 },
    shortDescription: "Tea tours with panoramic plantations.",
    tags: ["Tea", "Tour"],
    typicalVisitHours: 2,
    rating: 4.4,
    difficulty: "easy",
    bestSeason: ["January", "February", "March"],
    accessibility: "partially-accessible",
    category: "cultural",
  },
  {
    id: "nuwara_post_office",
    name: "Nuwara Eliya Post Office",
    areaId: "nuwara_eliya",
    location: { lat: 6.9697, lng: 80.7671 },
    shortDescription: "Historic red-brick building with colonial-era character.",
    tags: ["Architecture", "Photography"],
    typicalVisitHours: 0.75,
    rating: 4.0,
    difficulty: "easy",
    bestSeason: ["January", "February", "March"],
    accessibility: "wheelchair-accessible",
    category: "scenic",
  },
  {
    id: "nuwara_lover_leap",
    name: "Lover’s Leap Waterfall",
    areaId: "nuwara_eliya",
    location: { lat: 6.9766, lng: 80.7767 },
    shortDescription: "Waterfall viewpoint close to town (best after rain).",
    tags: ["Waterfall", "Scenic"],
    typicalVisitHours: 1.25,    rating: 4.1,
    difficulty: "easy",
    bestSeason: ["May", "June", "July"],
    accessibility: "not-accessible",
    category: "nature",  },

  // Jaffna
  {
    id: "jaffna_nallur",
    name: "Nallur Kandaswamy Temple",
    areaId: "jaffna",
    location: { lat: 9.6747, lng: 80.0399 },
    shortDescription: "A major Hindu temple with striking gopuram architecture.",
    tags: ["Temple", "Culture"],
    typicalVisitHours: 2,
    rating: 4.7,
    difficulty: "easy",
    bestSeason: ["May", "June", "July"],
    accessibility: "partially-accessible",
    category: "cultural",
  },
  {
    id: "jaffna_fort",
    name: "Jaffna Fort",
    areaId: "jaffna",
    location: { lat: 9.6596, lng: 80.0142 },
    shortDescription: "Historic fort walls with sea views and quiet walks.",
    tags: ["History", "Walk"],
    typicalVisitHours: 2,
    rating: 4.3,
    difficulty: "easy",
    bestSeason: ["May", "June", "July"],
    accessibility: "not-accessible",
    category: "cultural",
  },
  {
    id: "jaffna_library",
    name: "Jaffna Public Library",
    areaId: "jaffna",
    location: { lat: 9.664, lng: 80.011 },
    shortDescription: "Iconic building and symbol of northern heritage.",
    tags: ["Culture", "Architecture"],
    typicalVisitHours: 1,
    rating: 4.5,
    difficulty: "easy",
    bestSeason: ["May", "June", "July"],
    accessibility: "wheelchair-accessible",
    category: "cultural",
  },
  {
    id: "jaffna_nagadeepa",
    name: "Nagadipa Purana Vihara (island trip)",
    areaId: "jaffna",
    location: { lat: 9.6042, lng: 79.7714 },
    shortDescription: "Sacred Buddhist site reached via island boat routes.",
    tags: ["Temple", "Boat", "Island"],
    typicalVisitHours: 4,
    rating: 4.6,
    difficulty: "moderate",
    bestSeason: ["May", "June", "July"],
    accessibility: "partially-accessible",
    category: "cultural",
    entryFeeUSD: 5,
  },
  {
    id: "jaffna_delft",
    name: "Delft Island (day trip)",
    areaId: "jaffna",
    location: { lat: 9.516, lng: 79.6766 },
    shortDescription: "Wild ponies, coral walls, and quiet coastal landscapes.",
    tags: ["Island", "Nature", "Unique"],
    typicalVisitHours: 6,
    rating: 4.4,
    difficulty: "moderate",
    bestSeason: ["May", "June", "July"],
    accessibility: "not-accessible",
    category: "adventure",
    entryFeeUSD: 15,
  },

  // Trincomalee
  {
    id: "trinco_nilaveli",
    name: "Nilaveli Beach",
    areaId: "trincomalee",
    location: { lat: 8.6916, lng: 81.1987 },
    shortDescription: "Soft-sand beach with clear water in season.",
    tags: ["Beach", "Swimming"],
    typicalVisitHours: 4,
    rating: 4.7,
    difficulty: "easy",
    bestSeason: ["May", "June", "July"],
    accessibility: "wheelchair-accessible",
    category: "beach",
  },
  {
    id: "trinco_pigeon_island",
    name: "Pigeon Island National Park",
    areaId: "trincomalee",
    location: { lat: 8.7252, lng: 81.2408 },
    shortDescription: "Snorkeling spot with reefs and marine life (in season).",
    tags: ["Snorkeling", "Nature", "Island"],
    typicalVisitHours: 4,
    rating: 4.8,
    difficulty: "easy",
    bestSeason: ["May", "June", "July"],
    accessibility: "not-accessible",
    category: "adventure",
    entryFeeUSD: 15,
  },
  {
    id: "trinco_koneswaram",
    name: "Koneswaram Temple (Swami Rock)",
    areaId: "trincomalee",
    location: { lat: 8.5685, lng: 81.2345 },
    shortDescription: "Clifftop temple with dramatic ocean views.",
    tags: ["Template", "Viewpoint", "Culture"],
    typicalVisitHours: 2,
    rating: 4.6,
    difficulty: "moderate",
    bestSeason: ["May", "June", "July"],
    accessibility: "not-accessible",
    category: "cultural",
  },
  {
    id: "trinco_marble_beach",
    name: "Marble Beach",
    areaId: "trincomalee",
    location: { lat: 8.5134, lng: 81.1792 },
    shortDescription: "Calm bay with clear water on good days.",
    tags: ["Beach", "Swimming"],
    typicalVisitHours: 3,
    rating: 4.5,
    difficulty: "easy",
    bestSeason: ["May", "June", "July"],
    accessibility: "wheelchair-accessible",
    category: "beach",
  },
  {
    id: "trinco_hot_springs",
    name: "Kanniya Hot Water Springs",
    areaId: "trincomalee",
    location: { lat: 8.6079, lng: 81.1386 },
    shortDescription: "Natural warm springs with cultural significance.",
    tags: ["Unique", "Local"],
    typicalVisitHours: 1.25,
    rating: 4.1,
    difficulty: "easy",
    bestSeason: ["May", "June", "July"],
    accessibility: "partially-accessible",
    category: "nature",
  },

  // Yala & Tissa
  {
    id: "yala_np",
    name: "Yala National Park Safari",
    areaId: "yala_tissa",
    location: { lat: 6.372, lng: 81.5187 },
    shortDescription: "Sri Lanka’s famous safari park (wildlife sightings vary).",
    tags: ["Safari", "Wildlife", "Early morning"],
    typicalVisitHours: 5,    rating: 4.7,
    difficulty: "moderate",
    bestSeason: ["June", "July", "August", "September"],
    accessibility: "partially-accessible",
    category: "adventure",
    entryFeeUSD: 50,  },
  {
    id: "tissa_lake",
    name: "Tissamaharama Lake (Tissa Wewa)",
    areaId: "yala_tissa",
    location: { lat: 6.2799, lng: 81.2874 },
    shortDescription: "Peaceful lakeside for sunsets and birdlife.",
    tags: ["Sunset", "Birding", "Walk"],
    typicalVisitHours: 1.5,
    rating: 4.2,
    difficulty: "easy",
    bestSeason: ["June", "July", "August", "September"],
    accessibility: "wheelchair-accessible",
    category: "nature",
  },
  {
    id: "kataragama",
    name: "Kataragama Sacred City",
    areaId: "yala_tissa",
    location: { lat: 6.4126, lng: 81.3326 },
    shortDescription: "Multi-faith pilgrimage town with evening rituals.",
    tags: ["Culture", "Temple"],
    typicalVisitHours: 2.5,
    rating: 4.4,
    difficulty: "easy",
    bestSeason: ["June", "July", "August"],
    accessibility: "partially-accessible",
    category: "cultural",
  },
  {
    id: "bundala_np",
    name: "Bundala National Park (birding safari)",
    areaId: "yala_tissa",
    location: { lat: 6.1995, lng: 81.2524 },
    shortDescription: "Lagoon landscapes and migratory birds (seasonal).",
    tags: ["Birding", "Safari", "Nature"],
    typicalVisitHours: 4,
    rating: 4.5,
    difficulty: "moderate",
    bestSeason: ["June", "July", "August", "September"],
    accessibility: "partially-accessible",
    category: "adventure",
    entryFeeUSD: 30,
  },
  {
    id: "sithulpawwa",
    name: "Sithulpawwa Rock Temple",
    areaId: "yala_tissa",
    location: { lat: 6.3909, lng: 81.4367 },
    shortDescription: "Remote temple with big views and ancient cave heritage.",
    tags: ["Temple", "Unique", "Viewpoint"],
    typicalVisitHours: 2.5,
    rating: 4.3,
    difficulty: "moderate",
    bestSeason: ["June", "July", "August"],
    accessibility: "not-accessible",
    category: "cultural",
  },

  // Arugam Bay
  {
    id: "aru_main_point",
    name: "Arugam Bay Main Point (surf spot)",
    areaId: "arugam_bay",
    location: { lat: 6.8407, lng: 81.8359 },
    shortDescription: "The iconic surf break and lively beachfront.",
    tags: ["Surf", "Beach"],
    typicalVisitHours: 3,
    rating: 4.6,
    difficulty: "moderate",
    bestSeason: ["April", "May", "July", "August"],
    accessibility: "partially-accessible",
    category: "adventure",
  },
  {
    id: "aru_peanut_farm",
    name: "Peanut Farm Beach",
    areaId: "arugam_bay",
    location: { lat: 6.7866, lng: 81.8219 },
    shortDescription: "Quieter beach stretch with beautiful sunsets.",
    tags: ["Beach", "Sunset", "Relax"],
    typicalVisitHours: 3.5,
    rating: 4.5,
    difficulty: "easy",
    bestSeason: ["April", "May", "June", "July"],
    accessibility: "wheelchair-accessible",
    category: "beach",
  },
  {
    id: "aru_pottuvil_lagoon",
    name: "Pottuvil Lagoon (boat safari)",
    areaId: "arugam_bay",
    location: { lat: 6.8782, lng: 81.8263 },
    shortDescription: "Mangrove lagoon with birds and crocs (guided boats).",
    tags: ["Boat", "Nature", "Birding"],
    typicalVisitHours: 2.5,
    rating: 4.4,
    difficulty: "easy",
    bestSeason: ["April", "May", "June", "July"],
    accessibility: "partially-accessible",
    category: "adventure",
    entryFeeUSD: 10,
  },
  {
    id: "aru_kumana",
    name: "Kumana National Park (seasonal birding)",
    areaId: "arugam_bay",
    location: { lat: 6.52, lng: 81.67 },
    shortDescription: "Wetland park famous for birdlife (timing matters).",
    tags: ["Safari", "Birding"],
    typicalVisitHours: 5,
    rating: 4.5,
    difficulty: "moderate",
    bestSeason: ["April", "May", "June"],
    accessibility: "not-accessible",
    category: "adventure",
    entryFeeUSD: 25,
  },
  {
    id: "aru_whiskey_point",
    name: "Whiskey Point",
    areaId: "arugam_bay",
    location: { lat: 6.8952, lng: 81.8317 },
    shortDescription: "Scenic surf spot with calmer morning vibes.",
    tags: ["Surf", "Photography"],
    typicalVisitHours: 2.5,
    rating: 4.4,
    difficulty: "moderate",
    bestSeason: ["April", "May", "July", "August"],
    accessibility: "not-accessible",
    category: "adventure",
  },
];

export function getPlacesForArea(areaId: AreaId): Place[] {
  return PLACES.filter((p) => p.areaId === areaId);
}

export function getArea(areaId: AreaId): Area {
  const area = AREAS.find((a) => a.id === areaId);
  if (!area) throw new Error(`Unknown area: ${areaId}`);
  return area;
}

// Professional utility functions for trip planning

export function filterPlacesByDifficulty(
  places: Place[],
  difficulty: Place["difficulty"]
): Place[] {
  return places.filter((p) => p.difficulty === difficulty);
}

export function filterPlacesByAccessibility(
  places: Place[],
  accessibility: Place["accessibility"]
): Place[] {
  return places.filter((p) => p.accessibility === accessibility);
}

export function filterPlacesByCategory(
  places: Place[],
  category: Place["category"]
): Place[] {
  return places.filter((p) => p.category === category);
}

export function filterPlacesByEasyAccess(places: Place[]): Place[] {
  return places.filter(
    (p) =>
      p.accessibility === "wheelchair-accessible" ||
      p.accessibility === "partially-accessible"
  );
}

export function calculateTotalHours(places: Place[]): number {
  return places.reduce((sum, p) => sum + p.typicalVisitHours, 0);
}

export function calculateTotalBudget(
  places: Place[],
  areaId?: AreaId
): number {
  let total = 0;

  // Add place entry fees
  total += places.reduce((sum, p) => sum + (p.entryFeeUSD ?? 0), 0);

  // Add area daily budget if provided
  if (areaId) {
    const area = getArea(areaId);
    const days = Math.ceil(calculateTotalHours(places) / 8); // Assume 8 hours per day
    total += area.averageDailyBudgetUSD * Math.max(1, days);
  }

  return Math.round(total * 100) / 100;
}

export function calculateAverageRating(places: Place[]): number {
  if (places.length === 0) return 0;
  const sum = places.reduce((acc, p) => acc + p.rating, 0);
  return Math.round((sum / places.length) * 10) / 10;
}

export function getPlacesForSeason(
  places: Place[],
  month: number
): Place[] {
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const currentMonth = monthNames[month];
  return places.filter((p) => p.bestSeason.includes(currentMonth));
}

export function getSortedByRating(places: Place[], descending = true): Place[] {
  return [...places].sort((a, b) =>
    descending ? b.rating - a.rating : a.rating - b.rating
  );
}

export function getSortedByDuration(
  places: Place[],
  ascending = true
): Place[] {
  return [...places].sort((a, b) =>
    ascending
      ? a.typicalVisitHours - b.typicalVisitHours
      : b.typicalVisitHours - a.typicalVisitHours
  );
}

