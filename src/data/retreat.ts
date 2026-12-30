export interface Pavilion {
  id: string;
  code: string;
  name: string;
  category: string;
  areaSqm: number;
  capacity: string;
  bedConfig: string;
  elevation: string;
  nightlyRateNote: string;
  summary: string;
  architecturalNote: string;
  amenities: string[];
  image: string;
  imageAlt: string;
}

export interface ExperienceItem {
  id: string;
  number: string;
  title: string;
  timing: string;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface MaterialSpec {
  id: string;
  index: string;
  name: string;
  origin: string;
  description: string;
}

export interface FacilityItem {
  id: string;
  index: string;
  name: string;
  hours: string;
  summary: string;
  detail: string;
  image: string;
}

export interface MetricItem {
  id: string;
  badge: string;
  value: string;
  label: string;
  provenance: "Geographical Fact" | "Concept Specification";
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  aspect: "tall" | "wide" | "square";
  speed: number;
  image: string;
  caption: string;
}

export const BRAND = {
  name: "Kataka Sumba",
  shortName: "KATAKA",
  tagline: "Limestone headland sanctuary on the southern rim of West Sumba.",
  coordinates: "9°45'18\" S, 119°23'42\" E",
  region: "Wanokaka, West Sumba, East Nusa Tenggara, Indonesia",
  email: "concierge@katakasumba.example",
  phone: "+62 387 000 0411",
  fictionalDisclosure:
    "Kataka Sumba is an original fictional boutique hospitality concept set within the real geography, climate, and living cultural heritage of West Sumba, East Nusa Tenggara, Indonesia.",
} as const;

export const NAV_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Sumba", href: "#destination" },
  { label: "Pavilions", href: "#stay" },
  { label: "Experiences", href: "#experiences" },
  { label: "Architecture", href: "#architecture" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
] as const;

export const DESTINATION_FACTS = {
  headline: "Limestone, monsoon forest, and living stone.",
  lead: "Unlike the volcanic peaks of Bali or Lombok, Sumba rises from ancient coral limestone hills across 10,909 square kilometres of East Nusa Tenggara.",
  paragraphs: [
    "West Sumba holds the island's most fertile south-facing slopes, where evergreen coastal forest stays cool even through the May-to-November dry season. Below the headland, unbroken Indian Ocean swells meet reef passes known to surfers across the archipelago.",
    "This is one of the last places on Earth where megalithic dolmen traditions remain part of daily life, alongside indigenous Marapu ancestral practice, Sandalwood horse herds, and West Sumba's geometric hand-dyed ikat textiles.",
  ],
  highlights: [
    { label: "Island Area", value: "10,909 km²", note: "East Nusa Tenggara, Indonesia" },
    { label: "Dry Season", value: "May to Nov", note: "Clear trade winds & reef swells" },
    { label: "Endemic Birdlife", value: "~200 Species", note: "Including 7 island-endemic birds" },
    { label: "Flight from Bali", value: "55 Min", note: "Ngurah Rai (DPS) to Tambolaka (TMC)" },
  ],
} as const;

export const PAVILIONS: Pavilion[] = [
  {
    id: "headland-pavilion",
    code: "01 / 04",
    name: "Headland Cliff Pavilion",
    category: "Oceanfront One-Bedroom Sanctuary",
    areaSqm: 210,
    capacity: "2 Guests",
    bedConfig: "1 Custom Teak King Canopy",
    elevation: "38m above Indian Ocean",
    nightlyRateNote: "Private inquiry only (fictional concept)",
    summary:
      "Cantilevered over raw coastal limestone with an unobstructed western horizon. Retractable timber louvers open the sleeping chamber directly to salt air and evening surf.",
    architecturalNote:
      "Hand-stacked Wanokaka limestone plinth supporting a soaring alang-alang roof pitch.",
    amenities: [
      "11m heated saltwater infinity pool",
      "Open-air monolithic limestone soaking tub",
      "Private cliffside sunset bale",
      "Dedicated island host & daily breakfast",
      "Outdoor rain shower & shaded teak deck",
    ],
    image: "/images/villa-cliff.jpg",
    imageAlt: "Open-air cliffside bedroom with pale limestone walls, teak beams, and Indian Ocean horizon",
  },
  {
    id: "savanna-ridge",
    code: "02 / 04",
    name: "Savanna Ridge Uma",
    category: "Hillside One-Bedroom Pavilion",
    areaSqm: 185,
    capacity: "2 Guests + 1 Child",
    bedConfig: "1 King Canopy + Timber Daybed",
    elevation: "62m Coastal Ridge",
    nightlyRateNote: "Private inquiry only (fictional concept)",
    summary:
      "Set back in the rolling golden-green limestone hills where morning mist drifts over tall grass. Designed for quiet reading, long afternoons, and cool highland breezes.",
    architecturalNote:
      "Inspired by traditional Sumbanese Uma Mbatan roof geometry with cross-ventilated timber screens.",
    amenities: [
      "Sunken natural stone plunge pool",
      "Wrap-around shaded teak verandah",
      "Hand-woven West Sumba ikat textiles",
      "Private study desk overlooking the valley",
      "Botanical bath ritual kit",
    ],
    image: "/images/villa-savanna.jpg",
    imageAlt: "Peaked thatched-roof ridge pavilion surrounded by rolling green-gold limestone hills",
  },
  {
    id: "reef-sanctuary",
    code: "03 / 04",
    name: "Reef House Residence",
    category: "Two-Bedroom Coastal Villa",
    areaSqm: 340,
    capacity: "4 Guests",
    bedConfig: "2 King Bedrooms (Dual Pavilions)",
    elevation: "24m Above Tidal Cove",
    nightlyRateNote: "Private inquiry only (fictional concept)",
    summary:
      "Two independent sleeping pavilions linked by a limestone courtyard and a shaded dining loggia. Built for close friends or families seeking privacy without separation.",
    architecturalNote:
      "Dual-pavilion courtyard plan that frames the surf break while sheltering against southeast trade winds.",
    amenities: [
      "15m volcanic-stone saltwater lap pool",
      "Private outdoor wood-fire dining terrace",
      "Direct stone stair path toward the cove",
      "In-villa surf quiver & rinsing bench",
      "Wine & herbal infusion cellar",
    ],
    image: "/images/hero-cliff.jpg",
    imageAlt: "Cliffside architectural pavilion perched above turquoise Indian Ocean swells at dusk",
  },
  {
    id: "kataka-estate",
    code: "04 / 04",
    name: "The Kataka Headland Estate",
    category: "Three-Bedroom Flagship Compound",
    areaSqm: 560,
    capacity: "6 Guests",
    bedConfig: "3 King Pavilions + Media Study",
    elevation: "44m Private Promontory",
    nightlyRateNote: "Private inquiry only (fictional concept)",
    summary:
      "Our flagship private promontory compound encompassing three peaked-roof pavilions, a 22-metre black basalt pool, a private hearth kitchen, and 270-degree ocean views.",
    architecturalNote:
      "Arranged around a central limestone threshold inspired by Sumba's ancient stone terraces.",
    amenities: [
      "22m dark basalt infinity pool",
      "Private hearth chef on request",
      "Dedicated Land Rover Defender for island excursions",
      "Private open-air wellness & massage bale",
      "Stargazing deck with brass telescope",
    ],
    image: "/images/villa-estate.jpg",
    imageAlt: "Multi-pavilion cliffside Sumba residence with soaring thatched roofs and infinity pool at twilight",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "hearth-dining",
    number: "01",
    title: "Cliffside Hearth Dining",
    timing: "Dusk • 19:00",
    location: "South Limestone Terrace",
    description:
      "Line-caught Indian Ocean snapper, charred heirloom cassava, wild kemangi, and smoked coconut cooked over tamarind wood embers at a single carved teak table.",
    image: "/images/experience-dining.jpg",
    imageAlt: "Candlelit monolithic teak dining table on a limestone cliff terrace overlooking twilight ocean",
  },
  {
    id: "bathhouse-ritual",
    number: "02",
    title: "Limestone Bathhouse & Botanicals",
    timing: "Morning or Late Afternoon • 90 Min",
    location: "Fern Gully Pavilion",
    description:
      "Warm stone-tub immersion steeped with Sumbanese sandalwood bark, crushed lemongrass, and wild ginger, followed by slow deep-tissue bodywork in open air.",
    image: "/images/experience-spa.jpg",
    imageAlt: "Open-air limestone bathhouse with hand-hewn stone soaking tub surrounded by tropical ferns",
  },
  {
    id: "lagoon-expedition",
    number: "03",
    title: "Weekuri Lagoon & Megalithic Villages",
    timing: "Half Day • Private Guide",
    location: "Southwest Sumba Coast",
    description:
      "Travel by open-top vehicle across limestone savanna to the brackish crystal waters of Weekuri Lagoon and the tall-roofed coastal kampungs of Ratenggaro.",
    image: "/images/destination-sumba.jpg",
    imageAlt: "West Sumba limestone coastline and turquoise saltwater lagoon under tropical sky",
  },
  {
    id: "sunrise-surf-horses",
    number: "04",
    title: "First-Light Reef & Savanna Ride",
    timing: "Dawn • 06:00",
    location: "Wanokaka Coastline",
    description:
      "Paddle out onto clean morning Indian Ocean lines or ride native Sandalwood horses along low-tide sandbars before the midday heat rises.",
    image: "/images/numbers-ocean.jpg",
    imageAlt: "Indian Ocean swells breaking against a wild limestone reef and golden sand cove at twilight",
  },
  {
    id: "ikat-atelier",
    number: "05",
    title: "Natural Indigo & Ikat Loom Session",
    timing: "Afternoon • 2 Hours",
    location: "Wanokaka Weaving Cooperative",
    description:
      "Sit beside master West Sumba weavers to learn the months-long tie-resist dyeing process using indigo leaves, morinda root, and mud mordants.",
    image: "/images/architecture-detail.jpg",
    imageAlt: "Hand-stacked limestone blocks meeting weathered teak louvers and natural indigo ikat textile",
  },
];

export const ARCHITECTURE_MATERIALS: MaterialSpec[] = [
  {
    id: "limestone",
    index: "01",
    name: "Hand-Quarried Sumba Limestone",
    origin: "West Sumba Inland Quarries",
    description:
      "Dry-stacked pale coral limestone absorbs midday heat and releases cool thermal mass after sundown, rooting every pavilion directly into the headland geology.",
  },
  {
    id: "alang-alang",
    index: "02",
    name: "Peaked Alang-Alang Thatch",
    origin: "Local Roof Guilds",
    description:
      "Steep Sumbanese roof pitches draw warm air upward and vent it naturally through ridge openings, eliminating the visual weight of heavy mechanical cooling.",
  },
  {
    id: "teak",
    index: "03",
    name: "Reclaimed Ironwood & Teak",
    origin: "Salvaged Indonesian Timber",
    description:
      "Joinery is pegged and mortised rather than concealed behind drywall, allowing salt air to weather the columns into a silvered driftwood patina.",
  },
  {
    id: "water",
    index: "04",
    name: "Rainwater Cisterns & Water Stewardship",
    origin: "Dry-Season Resilience",
    description:
      "Because seasonal water scarcity is one of Sumba's defining realities, deep subterranean limestone cisterns capture monsoon rainfall from December to April and support local village well initiatives.",
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: "hearth",
    index: "01",
    name: "The Hearth & Coastal Kitchen",
    hours: "07:00 – 22:30",
    summary: "Open-fire wood hearth and zero-menu seasonal kitchen.",
    detail:
      "Menus shift daily with morning fishermen's landings from Wanokaka Bay and organic produce grown in our terraced ridge garden.",
    image: "/images/experience-dining.jpg",
  },
  {
    id: "bathhouse",
    index: "02",
    name: "Limestone Bathhouse & Spa",
    hours: "09:00 – 20:00",
    summary: "Three open-air stone treatment pavilions and herbal soaking tubs.",
    detail:
      "Set inside a shaded coastal fern gully with natural cold-plunge stone basins and locally distilled sandalwood and vetiver oils.",
    image: "/images/experience-spa.jpg",
  },
  {
    id: "pool",
    index: "03",
    name: "Cliffside Saltwater Lap Pool",
    hours: "Sunrise – 21:00",
    summary: "28-metre cantilevered saltwater pool facing the reef pass.",
    detail:
      "Carved flush with the limestone shelf so the water edge visually merges into the Indian Ocean horizon.",
    image: "/images/hero-cliff.jpg",
  },
  {
    id: "atelier",
    index: "04",
    name: "Library & Ikat Study Room",
    hours: "24 Hours",
    summary: "Curated archive of Eastern Indonesian ethnography, textiles, and architecture.",
    detail:
      "Houses antique West Sumba geometric ikat pieces, natural dye specimens, and listening records for quiet monsoon afternoons.",
    image: "/images/architecture-detail.jpg",
  },
  {
    id: "ocean-deck",
    index: "05",
    name: "Surf Deck & Marine Outpost",
    hours: "05:30 – 18:00",
    summary: "Direct reef access, board quiver, and guided coastal boat charters.",
    detail:
      "Equipped with tide charts, custom single-fins and step-ups, reef boots, and experienced local watermen.",
    image: "/images/numbers-ocean.jpg",
  },
];

export const NUMBERS_METRICS: MetricItem[] = [
  {
    id: "area",
    badge: "1",
    value: "10,909",
    label: "square kilometres of limestone hills, savanna, and coastline across Sumba Island",
    provenance: "Geographical Fact",
  },
  {
    id: "pavilions",
    badge: "2",
    value: "11",
    label: "private architectural pavilions across 14 hectares of coastal headland",
    provenance: "Concept Specification",
  },
  {
    id: "birds",
    badge: "3",
    value: "200",
    label: "documented bird species on Sumba, including 7 endemic to the island",
    provenance: "Geographical Fact",
  },
  {
    id: "flight",
    badge: "4",
    value: "55m",
    label: "direct flight from Bali (DPS) to Tambolaka Airport (TMC) in Southwest Sumba",
    provenance: "Geographical Fact",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Dusk Over the Headland",
    category: "Architecture",
    aspect: "wide",
    speed: -30,
    image: "/images/hero-cliff.jpg",
    caption: "Cantilevered limestone terrace above the Indian Ocean reef.",
  },
  {
    id: "g2",
    title: "Limestone & Indigo",
    category: "Materiality",
    aspect: "tall",
    speed: 45,
    image: "/images/architecture-detail.jpg",
    caption: "Hand-stacked pale stone meeting weathered teak and natural indigo ikat.",
  },
  {
    id: "g3",
    title: "Open-Air Sleeping Chamber",
    category: "Interiors",
    aspect: "square",
    speed: -20,
    image: "/images/villa-cliff.jpg",
    caption: "Headland Cliff Pavilion framed toward the western horizon.",
  },
  {
    id: "g4",
    title: "Fern Gully Bathhouse",
    category: "Wellness",
    aspect: "square",
    speed: 35,
    image: "/images/experience-spa.jpg",
    caption: "Monolithic stone soaking basin in afternoon sun shafts.",
  },
  {
    id: "g5",
    title: "Tamarind Wood Hearth",
    category: "Dining",
    aspect: "wide",
    speed: -35,
    image: "/images/experience-dining.jpg",
    caption: "Twilight table set for line-caught coastal dining.",
  },
  {
    id: "g6",
    title: "West Sumba Coast",
    category: "Landscape",
    aspect: "tall",
    speed: 40,
    image: "/images/destination-sumba.jpg",
    caption: "Rugged limestone headland and coastal palms.",
  },
  {
    id: "g7",
    title: "Savanna Morning Mist",
    category: "Pavilions",
    aspect: "wide",
    speed: -25,
    image: "/images/villa-savanna.jpg",
    caption: "Savanna Ridge Uma overlooking rolling hills.",
  },
  {
    id: "g8",
    title: "The Promontory Compound",
    category: "Estate",
    aspect: "square",
    speed: 30,
    image: "/images/villa-estate.jpg",
    caption: "Lantern glow across volcanic stone water at dusk.",
  },
];

export const LOCATION_LANDMARKS = [
  { name: "Tambolaka Airport (TMC)", distance: "65 min scenic drive", note: "Daily flights from Bali (DPS)" },
  { name: "Waikabubak Market & Megaliths", distance: "35 min inland", note: "West Sumba capital & ancient dolmens" },
  { name: "Lapopu Waterfall", distance: "55 min northeast", note: "Manupeu Tanah Daru National Park" },
  { name: "Weekuri Saltwater Lagoon", distance: "90 min northwest", note: "Tidal karst lagoon on the Kodi coast" },
  { name: "Ratenggaro Coastal Village", distance: "105 min west", note: "Traditional tall-peaked thatched houses & stone tombs" },
] as const;
