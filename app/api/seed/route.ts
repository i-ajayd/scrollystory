import { NextResponse } from "next/server"
import { getDb } from "@/lib/mongodb"
import type { DbTrek, DbTrekRoute, DbTrekInfoPage } from "@/lib/db-types"

// ─── Seed Data: EBC ───────────────────────────────────────────────

const ebcTrek: DbTrek = {
  slug: "everest-base-camp",
  name: "Everest Base Camp",
  tagline: "A Journey Through the Heart of the Khumbu",
  region: "Khumbu",
  country: "Nepal",
  description:
    "A 12-day journey through the heart of the Khumbu region, from the lush forests of Lukla to the frozen majesty of Base Camp.",
  heroImage: "/images/treks/ebc/hero.jpg",
  duration: "12 Days",
  totalDistance: "130 km",
  maxAltitude: 5364,
  startAltitude: 2860,
  difficulty: "Challenging",
  bestSeasons: "March-May & September-November",
  highlights: [
    "Khumbu Icefall",
    "Tengboche Monastery",
    "Sherpa culture",
    "Himalayan panoramas",
  ],
  defaultRouteSlug: "lukla-classic",
  seo: {
    title: "Everest Base Camp Trek | A Journey Through the Himalayas",
    description:
      "An immersive scrollytelling experience following the legendary Everest Base Camp trek through Nepal's Khumbu region.",
    ogImage: "/images/treks/ebc/hero.jpg",
  },
}

const ebcClassicRoute: DbTrekRoute = {
  trekSlug: "everest-base-camp",
  routeSlug: "lukla-classic",
  name: "Classic Lukla Route",
  startLocation: "Lukla",
  overview: {
    duration: "12 Days",
    totalDistance: "130 km",
    maxAltitude: 5364,
    startAltitude: 2860,
    difficulty: "Challenging",
  },
  mapPolyline: [
    [27.687, 86.731],
    [27.647, 86.741],
    [27.806, 86.714],
    [27.836, 86.764],
    [27.89, 86.828],
    [27.948, 86.813],
    [27.953, 86.812],
    [27.986, 86.852],
  ],
  waypoints: [
    {
      id: "lukla",
      day: 1,
      name: "Lukla",
      altitude: 2860,
      distance_km: 0,
      description:
        "Your adventure begins at the famous Tenzing-Hillary Airport, one of the most thrilling landings in the world. The small Sherpa town of Lukla buzzes with trekkers preparing for the journey ahead.",
      terrain: "forest",
      highlights: [
        "Tenzing-Hillary Airport",
        "Sherpa culture",
        "First glimpse of mountains",
      ],
      walkingTime: "\u2014",
      image: "/images/treks/ebc/lukla.jpg",
    },
    {
      id: "phakding",
      day: 2,
      name: "Phakding",
      altitude: 2610,
      distance_km: 8,
      description:
        "A gentle descent through lush rhododendron forests and across suspension bridges. The trail follows the Dudh Kosi river, with prayer wheels spinning along the path.",
      terrain: "forest",
      highlights: [
        "Dudh Kosi River",
        "Suspension bridges",
        "Rhododendron forests",
      ],
      walkingTime: "3-4 hours",
      image: "/images/treks/ebc/phakding.jpg",
    },
    {
      id: "namche",
      day: 3,
      name: "Namche Bazaar",
      altitude: 3440,
      distance_km: 19,
      description:
        "The legendary Sherpa capital sits in a horseshoe-shaped valley. This vibrant trading hub offers your first commanding views of Everest, Lhotse, and Ama Dablam.",
      terrain: "alpine",
      highlights: [
        "Everest viewpoint",
        "Sherpa Museum",
        "Market day (Saturday)",
        "Acclimatization",
      ],
      walkingTime: "5-6 hours",
      image: "/images/treks/ebc/namche.jpg",
    },
    {
      id: "tengboche",
      day: 5,
      name: "Tengboche",
      altitude: 3870,
      distance_km: 29,
      description:
        "Home to the largest monastery in the Khumbu region. The spiritual heart of the Sherpa community, with jaw-dropping panoramas of Everest, Nuptse, and Ama Dablam.",
      terrain: "alpine",
      highlights: [
        "Tengboche Monastery",
        "Buddhist ceremonies",
        "Ama Dablam views",
      ],
      walkingTime: "5-6 hours",
      image: "/images/treks/ebc/tengboche.jpg",
    },
    {
      id: "dingboche",
      day: 7,
      name: "Dingboche",
      altitude: 4410,
      distance_km: 40,
      description:
        "The landscape transforms dramatically into high-altitude desert. Stone walls divide yak pastures, and the air grows thin. Chhukung Ri offers stunning views for acclimatization.",
      terrain: "rocky",
      highlights: [
        "High-altitude farming",
        "Chhukung Ri hike",
        "Island Peak views",
      ],
      walkingTime: "5-6 hours",
      image: "/images/treks/ebc/dingboche.jpg",
    },
    {
      id: "lobuche",
      day: 9,
      name: "Lobuche",
      altitude: 4940,
      distance_km: 48,
      description:
        "A small settlement at the edge of the Khumbu Glacier. Memorial stones honor fallen climbers, a sobering reminder of the mountain's power.",
      terrain: "rocky",
      highlights: ["Khumbu Glacier edge", "Memorial stupas", "Pumori views"],
      walkingTime: "4-5 hours",
      image: "/images/treks/ebc/lobuche.jpg",
    },
    {
      id: "gorakshep",
      day: 10,
      name: "Gorak Shep",
      altitude: 5164,
      distance_km: 53,
      description:
        "The last settlement before base camp. A frozen lake bed surrounded by giants: Pumori, Lingtren, and the massive Khumbu Icefall.",
      terrain: "ice",
      highlights: [
        "Frozen lake bed",
        "Kala Patthar trek",
        "Final push preparation",
      ],
      walkingTime: "3-4 hours",
      image: "/images/treks/ebc/gorakshep.jpg",
    },
    {
      id: "ebc",
      day: 11,
      name: "Everest Base Camp",
      altitude: 5364,
      distance_km: 57,
      description:
        "You made it. Standing on the Khumbu Glacier at the foot of the world's highest peak. Prayer flags flutter, and the Khumbu Icefall groans and shifts\u2014a living, breathing glacier.",
      terrain: "ice",
      highlights: [
        "Khumbu Icefall",
        "Prayer flags",
        "Summit views",
        "Achievement of a lifetime",
      ],
      walkingTime: "2-3 hours",
      image: "/images/treks/ebc/ebc.jpg",
    },
  ],
}

const ebcJiriRoute: DbTrekRoute = {
  trekSlug: "everest-base-camp",
  routeSlug: "jiri-classic",
  name: "Classic Jiri Route",
  startLocation: "Jiri",
  overview: {
    duration: "18-20 Days",
    totalDistance: "190 km",
    maxAltitude: 5364,
    startAltitude: 1905,
    difficulty: "Challenging",
  },
  mapPolyline: [
    [27.63, 86.23],
    [27.66, 86.35],
    [27.69, 86.48],
    [27.72, 86.56],
    [27.74, 86.63],
    [27.687, 86.731],
    [27.806, 86.714],
    [27.986, 86.852],
  ],
  waypoints: [
    {
      id: "jiri",
      day: 1,
      name: "Jiri",
      altitude: 1905,
      distance_km: 0,
      description:
        "The original starting point used by Sir Edmund Hillary. A scenic 8-hour bus ride from Kathmandu brings you to this quiet hill town surrounded by terraced farmland.",
      terrain: "forest",
      highlights: [
        "Hillary's original trailhead",
        "Terraced farmland",
        "Local Tamang culture",
      ],
      walkingTime: "\u2014",
      image: "/images/treks/ebc/lukla.jpg",
    },
    {
      id: "bhandar",
      day: 2,
      name: "Bhandar",
      altitude: 2190,
      distance_km: 14,
      description:
        "A steady climb through pine forests and Sherpa villages. Bhandar sits on a sunny ridge with views of the Likhu Khola valley below.",
      terrain: "forest",
      highlights: [
        "Pine forests",
        "Sherpa villages",
        "Likhu Khola valley views",
      ],
      walkingTime: "5-6 hours",
      image: "/images/treks/ebc/phakding.jpg",
    },
    {
      id: "sete",
      day: 3,
      name: "Sete",
      altitude: 2575,
      distance_km: 27,
      description:
        "A steep ascent through dense forest to the Lamjura Pass area. The trail winds through rhododendron and magnolia forests that bloom spectacularly in spring.",
      terrain: "forest",
      highlights: [
        "Rhododendron forests",
        "Lamjura La approach",
        "Mountain panoramas",
      ],
      walkingTime: "6-7 hours",
      image: "/images/treks/ebc/namche.jpg",
    },
    {
      id: "junbesi",
      day: 5,
      name: "Junbesi",
      altitude: 2675,
      distance_km: 48,
      description:
        "A charming Sherpa village nestled in a picturesque valley, with apple orchards, a monastery, and outstanding views of Everest and Numbur peaks.",
      terrain: "alpine",
      highlights: [
        "Sherpa monastery",
        "Apple orchards",
        "Everest first views",
      ],
      walkingTime: "5-6 hours",
      image: "/images/treks/ebc/tengboche.jpg",
    },
    {
      id: "nunthala",
      day: 6,
      name: "Nunthala",
      altitude: 2330,
      distance_km: 62,
      description:
        "The trail traverses the Taksindu La pass before descending to this quiet settlement. Fewer trekkers pass through here, preserving its authentic village atmosphere.",
      terrain: "forest",
      highlights: [
        "Taksindu La pass",
        "Authentic village life",
        "Quiet trails",
      ],
      walkingTime: "6-7 hours",
      image: "/images/treks/ebc/dingboche.jpg",
    },
    {
      id: "lukla-jiri",
      day: 7,
      name: "Lukla",
      altitude: 2860,
      distance_km: 78,
      description:
        "The Jiri route merges with the classic Lukla trail here. From this point, you join the standard Everest Base Camp route heading north into the Khumbu.",
      terrain: "forest",
      highlights: [
        "Junction with classic route",
        "Tenzing-Hillary Airport",
        "Khumbu gateway",
      ],
      walkingTime: "5-6 hours",
      image: "/images/treks/ebc/lukla.jpg",
    },
    {
      id: "namche-jiri",
      day: 9,
      name: "Namche Bazaar",
      altitude: 3440,
      distance_km: 97,
      description:
        "Arriving in Namche via the Jiri route feels like a true accomplishment. The legendary Sherpa capital rewards you with markets, culture, and your first commanding Everest views.",
      terrain: "alpine",
      highlights: [
        "Sherpa capital",
        "Everest viewpoint",
        "Well-earned rest",
      ],
      walkingTime: "5-6 hours",
      image: "/images/treks/ebc/namche.jpg",
    },
    {
      id: "ebc-jiri",
      day: 17,
      name: "Everest Base Camp",
      altitude: 5364,
      distance_km: 135,
      description:
        "You made it. Standing on the Khumbu Glacier at the foot of the world's highest peak. Having walked the original Hillary route makes this achievement even more profound.",
      terrain: "ice",
      highlights: [
        "Khumbu Icefall",
        "Prayer flags",
        "Complete Hillary route",
        "Ultimate achievement",
      ],
      walkingTime: "2-3 hours",
      image: "/images/treks/ebc/ebc.jpg",
    },
  ],
}

// ─── Seed Data: Annapurna ─────────────────────────────────────────

const annapurnaTrek: DbTrek = {
  slug: "annapurna-circuit",
  name: "Annapurna Circuit",
  tagline: "The Classic Himalayan Adventure",
  region: "Annapurna",
  country: "Nepal",
  description:
    "One of the world's greatest treks, circumnavigating the Annapurna massif through diverse landscapes from subtropical forests to the high-altitude Thorong La Pass.",
  heroImage: "/images/treks/annapurna/hero.jpg",
  duration: "14-18 Days",
  totalDistance: "160-230 km",
  maxAltitude: 5416,
  startAltitude: 820,
  difficulty: "Challenging",
  bestSeasons: "March-May & October-November",
  highlights: [
    "Thorong La Pass",
    "Muktinath Temple",
    "Diverse ecosystems",
    "Tibetan culture",
  ],
  defaultRouteSlug: "besisahar-classic",
  seo: {
    title: "Annapurna Circuit Trek | The Classic Himalayan Adventure",
    description:
      "An immersive scrollytelling experience of the legendary Annapurna Circuit trek through Nepal's diverse landscapes.",
    ogImage: "/images/treks/annapurna/hero.jpg",
  },
}

const annapurnaClassicRoute: DbTrekRoute = {
  trekSlug: "annapurna-circuit",
  routeSlug: "besisahar-classic",
  name: "Classic Besisahar Route",
  startLocation: "Besisahar",
  overview: {
    duration: "14-18 Days",
    totalDistance: "160-230 km",
    maxAltitude: 5416,
    startAltitude: 820,
    difficulty: "Challenging",
  },
  mapPolyline: [
    [28.235, 84.387],
    [28.313, 84.373],
    [28.434, 84.371],
    [28.55, 84.236],
    [28.631, 84.158],
    [28.666, 84.087],
    [28.733, 84.016],
    [28.794, 83.923],
    [28.81, 83.87],
    [28.832, 83.87],
  ],
  waypoints: [
    {
      id: "besisahar",
      day: 1,
      name: "Besisahar",
      altitude: 820,
      distance_km: 0,
      description:
        "The gateway to the Annapurna Circuit. This bustling market town sits in the lush lowlands, where the Marsyangdi River begins its journey from the high mountains.",
      terrain: "jungle",
      highlights: ["Marsyangdi River", "Lowland markets", "Trek registration"],
      walkingTime: "\u2014",
      image: "/images/treks/annapurna/besisahar.jpg",
    },
    {
      id: "bahundanda",
      day: 2,
      name: "Bahundanda",
      altitude: 1310,
      distance_km: 17,
      description:
        "Perched on a ridge above the river, this Brahmin village offers the first taste of trail life. Rice paddies give way to terraced hillsides as the subtropical landscape unfolds.",
      terrain: "jungle",
      highlights: ["Terraced fields", "Brahmin village", "River valley views"],
      walkingTime: "6-7 hours",
      image: "/images/treks/annapurna/bahundanda.jpg",
    },
    {
      id: "chamje",
      day: 3,
      name: "Chamje",
      altitude: 1430,
      distance_km: 30,
      description:
        "The trail crosses dramatic suspension bridges and passes thundering waterfalls. The gorge narrows as you venture deeper into the mountains.",
      terrain: "forest",
      highlights: ["Suspension bridges", "Waterfalls", "Narrow gorges"],
      walkingTime: "5-6 hours",
      image: "/images/treks/annapurna/chamje.jpg",
    },
    {
      id: "chame",
      day: 5,
      name: "Chame",
      altitude: 2710,
      distance_km: 58,
      description:
        "The capital of Manang District, where Tibetan culture becomes dominant. Apple orchards line the streets, and the first views of snow-capped Annapurna II emerge.",
      terrain: "forest",
      highlights: [
        "Annapurna II views",
        "Apple orchards",
        "Hot springs nearby",
      ],
      walkingTime: "6-7 hours",
      image: "/images/treks/annapurna/chame.jpg",
    },
    {
      id: "pisang",
      day: 6,
      name: "Upper Pisang",
      altitude: 3310,
      distance_km: 73,
      description:
        "A traditional Tibetan village with stone houses and a 500-year-old monastery. The Annapurna range dominates the horizon in a spectacular panorama.",
      terrain: "alpine",
      highlights: [
        "Ancient monastery",
        "Annapurna panorama",
        "Traditional architecture",
      ],
      walkingTime: "5-6 hours",
      image: "/images/treks/annapurna/pisang.jpg",
    },
    {
      id: "manang",
      day: 7,
      name: "Manang",
      altitude: 3540,
      distance_km: 84,
      description:
        "The heart of the Manang Valley, a high-altitude oasis surrounded by glaciers and peaks. The perfect place for acclimatization with day hikes to Ice Lake or Gangapurna.",
      terrain: "alpine",
      highlights: [
        "Gangapurna Glacier",
        "Ice Lake hike",
        "Acclimatization",
        "Mountain museum",
      ],
      walkingTime: "4-5 hours",
      image: "/images/treks/annapurna/manang.jpg",
    },
    {
      id: "yak-kharka",
      day: 9,
      name: "Yak Kharka",
      altitude: 4110,
      distance_km: 93,
      description:
        "Named after the yak herders' pastures, this sparse settlement marks the transition to extreme altitude. The air thins noticeably as vegetation becomes scarce.",
      terrain: "rocky",
      highlights: ["Yak pastures", "Thinning air", "Thorong Peak views"],
      walkingTime: "3-4 hours",
      image: "/images/treks/annapurna/yak-kharka.jpg",
    },
    {
      id: "thorong-phedi",
      day: 10,
      name: "Thorong Phedi",
      altitude: 4540,
      distance_km: 98,
      description:
        "Base camp for the Thorong La crossing. Trekkers gather here for an early morning assault on the pass. The landscape is stark, windswept, and utterly dramatic.",
      terrain: "rocky",
      highlights: ["Pass base camp", "High camp option", "Final preparations"],
      walkingTime: "3-4 hours",
      image: "/images/treks/annapurna/thorong-phedi.jpg",
    },
    {
      id: "thorong-la",
      day: 11,
      name: "Thorong La Pass",
      altitude: 5416,
      distance_km: 102,
      description:
        "The highest point of the circuit. Prayer flags snap in the wind at the top of the world. On a clear day, you can see forever\u2014Annapurna, Dhaulagiri, and peaks beyond counting.",
      terrain: "ice",
      highlights: [
        "Highest point",
        "Prayer flags",
        "360\u00b0 Himalayan views",
        "Achievement",
      ],
      walkingTime: "4-5 hours ascent",
      image: "/images/treks/annapurna/thorong-la.jpg",
    },
    {
      id: "muktinath",
      day: 11,
      name: "Muktinath",
      altitude: 3800,
      distance_km: 117,
      description:
        "A sacred pilgrimage site for both Hindus and Buddhists. The 108 water spouts and eternal flame represent liberation. The steep descent from Thorong La brings you to this spiritual haven.",
      terrain: "desert",
      highlights: [
        "Sacred temple",
        "108 water spouts",
        "Eternal flame",
        "Hindu-Buddhist pilgrimage",
      ],
      walkingTime: "4-5 hours descent",
      image: "/images/treks/annapurna/muktinath.jpg",
    },
  ],
}

const annapurnaChameRoute: DbTrekRoute = {
  trekSlug: "annapurna-circuit",
  routeSlug: "chame-shortcut",
  name: "Chame Shortcut Route",
  startLocation: "Chame",
  overview: {
    duration: "10-12 Days",
    totalDistance: "120 km",
    maxAltitude: 5416,
    startAltitude: 2710,
    difficulty: "Challenging",
  },
  mapPolyline: [
    [28.55, 84.236],
    [28.631, 84.158],
    [28.666, 84.087],
    [28.733, 84.016],
    [28.794, 83.923],
    [28.81, 83.87],
    [28.832, 83.87],
  ],
  waypoints: [
    {
      id: "chame-start",
      day: 1,
      name: "Chame",
      altitude: 2710,
      distance_km: 0,
      description:
        "Starting from Chame, the Manang district capital, skips the lowland sections. You are immediately immersed in Tibetan culture with Annapurna II towering overhead.",
      terrain: "forest",
      highlights: [
        "Annapurna II views",
        "Apple orchards",
        "Tibetan culture",
      ],
      walkingTime: "\u2014",
      image: "/images/treks/annapurna/chame.jpg",
    },
    {
      id: "pisang-short",
      day: 2,
      name: "Upper Pisang",
      altitude: 3310,
      distance_km: 15,
      description:
        "A traditional Tibetan village with stone houses and a 500-year-old monastery. The Annapurna range dominates the horizon.",
      terrain: "alpine",
      highlights: [
        "Ancient monastery",
        "Annapurna panorama",
        "Traditional stone houses",
      ],
      walkingTime: "5-6 hours",
      image: "/images/treks/annapurna/pisang.jpg",
    },
    {
      id: "manang-short",
      day: 3,
      name: "Manang",
      altitude: 3540,
      distance_km: 26,
      description:
        "The heart of the Manang Valley, a high-altitude oasis surrounded by glaciers and peaks. Essential acclimatization stop.",
      terrain: "alpine",
      highlights: [
        "Gangapurna Glacier",
        "Ice Lake hike",
        "Acclimatization",
      ],
      walkingTime: "4-5 hours",
      image: "/images/treks/annapurna/manang.jpg",
    },
    {
      id: "thorong-la-short",
      day: 6,
      name: "Thorong La Pass",
      altitude: 5416,
      distance_km: 44,
      description:
        "The highest point of the circuit. Prayer flags snap in the wind. On a clear day, the views stretch endlessly across the Himalayan chain.",
      terrain: "ice",
      highlights: [
        "Highest point",
        "Prayer flags",
        "360\u00b0 views",
      ],
      walkingTime: "4-5 hours ascent",
      image: "/images/treks/annapurna/thorong-la.jpg",
    },
    {
      id: "muktinath-short",
      day: 6,
      name: "Muktinath",
      altitude: 3800,
      distance_km: 59,
      description:
        "A sacred pilgrimage site for both Hindus and Buddhists. The 108 water spouts and eternal flame represent liberation.",
      terrain: "desert",
      highlights: [
        "Sacred temple",
        "108 water spouts",
        "Eternal flame",
      ],
      walkingTime: "4-5 hours descent",
      image: "/images/treks/annapurna/muktinath.jpg",
    },
  ],
}

// ─── Info Pages ───────────────────────────────────────────────────

const ebcInfoPage: DbTrekInfoPage = {
  trekSlug: "everest-base-camp",
  title: "Everest Base Camp Trek Guide",
  intro:
    "Everything you need to know to plan your Everest Base Camp trek, from permits and weather to packing lists and safety tips.",
  sections: [
    {
      heading: "Permits & Entry Fees",
      body: "You need two permits: the Sagarmatha National Park Entry Permit (NPR 3,000 for SAARC nationals, NPR 5,000 for others) and the Khumbu Pasang Lhamu Rural Municipality Entry Permit. Both can be obtained in Kathmandu at the Tourism Board office or in Lukla/Monjo. Carry passport-size photos.",
    },
    {
      heading: "Best Time to Trek",
      body: "The ideal seasons are pre-monsoon (March-May) and post-monsoon (September-November). March-May offers warming temperatures and blooming rhododendrons but hazier skies. September-November delivers the clearest views and most stable weather. December-February treks are possible but extremely cold at altitude. June-August monsoon season makes trails slippery and views scarce.",
    },
    {
      heading: "Difficulty & Fitness",
      body: "Rated as Challenging. No technical climbing is required, but you need good cardiovascular fitness. The trek involves 6-8 hours of walking daily on mountain trails with significant elevation gains. Start a training program at least 8 weeks before departure: focus on uphill hiking, stair climbing, and aerobic endurance. Altitude is the biggest challenge, not the terrain.",
    },
    {
      heading: "Altitude Sickness & Safety",
      body: "Acute Mountain Sickness (AMS) is a serious risk above 3,000m. Follow the golden rule: climb high, sleep low. Acclimatization days in Namche Bazaar and Dingboche are essential. Symptoms include headache, nausea, dizziness, and fatigue. Carry Diamox (acetazolamide) as a preventive measure. If symptoms worsen, descend immediately. Helicopter evacuations are available but costly.",
    },
    {
      heading: "Packing Essentials",
      body: "Layer system is key: moisture-wicking base layers, insulating mid layers, and waterproof outer shells. Key items include a -15C sleeping bag, trekking poles, broken-in hiking boots, sun protection (SPF 50+, UV sunglasses), a 3L water purification system, headlamp, and a quality down jacket for evenings. Total pack weight should be under 12kg if using porters.",
    },
    {
      heading: "Accommodation & Food",
      body: "Teahouse lodges are available at every stop. Basic rooms have twin beds with mattresses; bring your own sleeping bag for warmth. Food menus include dal bhat (rice and lentils), noodles, pancakes, and basic Western options. Prices increase with altitude. Carry water purification tablets or a Steripen as bottled water is expensive and creates plastic waste.",
    },
    {
      heading: "Transport & Getting There",
      body: "Most trekkers fly from Kathmandu to Lukla (Tenzing-Hillary Airport) on a 35-minute flight. Flights are weather-dependent and cancellations are common, so build buffer days into your itinerary. Alternative: take a jeep to Phaplu (9 hours) and trek 2 days to Lukla. The Jiri route adds 6 extra days but follows Hillary's original path.",
    },
  ],
  faqs: [
    {
      question: "Do I need a guide for EBC trek?",
      answer:
        "While not legally required, a licensed guide is highly recommended. They handle permits, navigation, altitude sickness assessment, and emergency situations. Solo trekking is possible but riskier.",
    },
    {
      question: "Is there internet/phone signal on the trail?",
      answer:
        "Ncell and NTC have coverage up to Namche Bazaar (spotty). WiFi is available at most teahouses for a fee (NPR 300-500). Beyond Namche, coverage becomes unreliable. Consider a satellite communicator for emergencies.",
    },
    {
      question: "How much does the EBC trek cost?",
      answer:
        "Budget $1,500-$3,000 per person depending on style. This includes flights ($180-350 round trip to Lukla), permits ($50-100), guide ($25-35/day), porter ($15-20/day), accommodation ($5-15/night), and food ($15-30/day).",
    },
    {
      question: "Can beginners do the EBC trek?",
      answer:
        "Yes, with proper preparation. You don't need mountaineering experience, but you should be comfortable hiking 6-8 hours daily on uneven terrain. Start training 2-3 months before your trek. Many first-time trekkers complete EBC successfully.",
    },
    {
      question: "What's the emergency evacuation procedure?",
      answer:
        "Helicopter evacuation is available and typically arranged through your guide or trekking agency. Ensure you have travel insurance that covers helicopter rescue up to 6,000m. In emergencies, the nearest health posts are in Pheriche (HRA clinic) and Namche Bazaar.",
    },
  ],
  seo: {
    title: "Everest Base Camp Trek Guide | Permits, Weather, Packing & Tips",
    description:
      "Complete guide to trekking Everest Base Camp: permits, best time to go, packing list, altitude sickness prevention, costs, and FAQs.",
  },
}

const annapurnaInfoPage: DbTrekInfoPage = {
  trekSlug: "annapurna-circuit",
  title: "Annapurna Circuit Trek Guide",
  intro:
    "Your comprehensive guide to the Annapurna Circuit trek, covering permits, weather windows, fitness requirements, and everything in between.",
  sections: [
    {
      heading: "Permits & Entry Fees",
      body: "You need the Annapurna Conservation Area Permit (ACAP, NPR 3,000 for SAARC/NPR 5,000 for others) and the TIMS card (Trekkers Information Management System). Both can be obtained at the Nepal Tourism Board office in Kathmandu or Pokhara. The Thorong La pass area may require additional local permits. Always carry originals; checkpoints are frequent.",
    },
    {
      heading: "Best Time to Trek",
      body: "October-November is considered the best window with clear skies, stable weather, and stunning mountain views. March-May is the second best season with wildflowers blooming at lower elevations. The Thorong La pass can be snow-blocked in December-February. Monsoon (June-September) brings heavy rain and leeches at lower altitudes.",
    },
    {
      heading: "Difficulty & Fitness",
      body: "Rated as Challenging primarily due to the Thorong La Pass (5,416m) crossing. The circuit involves diverse terrain from subtropical lowlands to high-altitude desert. Daily walking ranges from 4-8 hours. The pass day requires 8-10 hours of effort starting at 3-4 AM. Begin training 10-12 weeks ahead with a focus on long-distance walking, uphill training, and aerobic fitness.",
    },
    {
      heading: "Altitude Sickness & Safety",
      body: "The gradual altitude gain on the Annapurna Circuit provides natural acclimatization. Key acclimatization stops include Manang (Day 7, 3,540m) where you should spend two nights. The Thorong La crossing is the highest risk point. Carry Diamox and know the symptoms of AMS, HACE, and HAPE. Manang has an HRA (Himalayan Rescue Association) clinic with daily altitude lectures.",
    },
    {
      heading: "Packing Essentials",
      body: "The circuit's altitude range (820m to 5,416m) demands versatile clothing. Pack lightweight layers for the hot lowlands, insulating layers for altitude, and a serious down jacket for the Thorong La crossing. Trekking poles are essential for the steep descent from the pass to Muktinath. A -20C sleeping bag is recommended for the pass night. Gaiters help with snow near Thorong La.",
    },
    {
      heading: "Accommodation & Food",
      body: "Teahouses are available throughout the circuit. Quality and menu variety decrease with altitude. In the Manang Valley and beyond, expect basic rooms and limited menus. Dal bhat is the best value meal everywhere. Apple pie in Manang and Chame is a must-try local specialty. Carry energy bars and snacks for the pass day. Hot drinks help with altitude.",
    },
    {
      heading: "Transport & Getting There",
      body: "The traditional start is Besisahar, reached by tourist bus from Kathmandu (7-8 hours) or Pokhara (4-5 hours). Many trekkers now take jeeps from Besisahar to Chame or Dharapani to shorten the lowland section. The circuit ends at Jomsom or Pokhara. Flights from Jomsom to Pokhara are available but weather-dependent. The scenic bus from Tatopani to Pokhara is another option.",
    },
  ],
  faqs: [
    {
      question: "Which direction should I trek the circuit?",
      answer:
        "Counter-clockwise (Besisahar to Muktinath) is the standard and recommended direction. It provides better acclimatization with gradual altitude gain and the Thorong La crossing is easier from east to west. Clockwise is possible but the steep ascent to the pass from Muktinath side is more demanding.",
    },
    {
      question: "Can I trek the Annapurna Circuit solo?",
      answer:
        "As of recent regulations, solo trekking in the Annapurna region requires a guide or organized trek. Check the latest Nepal government requirements before planning. Even if regulations change, a guide is recommended for the Thorong La crossing where weather conditions can change rapidly.",
    },
    {
      question: "How much does the Annapurna Circuit cost?",
      answer:
        "Budget $1,200-$2,500 per person for 14-18 days. This includes bus to Besisahar ($10-20), permits ($60-100), guide ($25-35/day), accommodation ($5-10/night), food ($15-25/day), and return transport from Jomsom/Tatopani. The circuit is generally cheaper than EBC as teahouse prices are lower.",
    },
    {
      question: "What if Thorong La is closed due to snow?",
      answer:
        "If the pass is blocked (most common December-February), alternatives include waiting for conditions to improve, retracing to Manang and taking a side trek to Tilicho Lake, or arranging helicopter transport. Your guide will assess conditions daily. Having flexible dates is crucial during shoulder seasons.",
    },
  ],
  seo: {
    title:
      "Annapurna Circuit Trek Guide | Permits, Weather, Packing & Tips",
    description:
      "Complete guide to trekking the Annapurna Circuit: permits, best time to go, Thorong La pass tips, packing list, costs, and FAQs.",
  },
}

// ─── Seed Handler ─────────────────────────────────────────────────

export async function POST() {
  try {
    const db = await getDb()

    // Drop existing collections to avoid duplicates
    const collections = await db.listCollections().toArray()
    const collectionNames = collections.map((c) => c.name)

    if (collectionNames.includes("treks")) await db.dropCollection("treks")
    if (collectionNames.includes("trek_routes"))
      await db.dropCollection("trek_routes")
    if (collectionNames.includes("trek_info_pages"))
      await db.dropCollection("trek_info_pages")

    // Insert treks
    await db.collection("treks").insertMany([ebcTrek, annapurnaTrek])

    // Insert routes
    await db
      .collection("trek_routes")
      .insertMany([
        ebcClassicRoute,
        ebcJiriRoute,
        annapurnaClassicRoute,
        annapurnaChameRoute,
      ])

    // Insert info pages
    await db
      .collection("trek_info_pages")
      .insertMany([ebcInfoPage, annapurnaInfoPage])

    // Create indexes
    await db.collection("treks").createIndex({ slug: 1 }, { unique: true })
    await db
      .collection("trek_routes")
      .createIndex({ trekSlug: 1, routeSlug: 1 }, { unique: true })
    await db
      .collection("trek_routes")
      .createIndex({ trekSlug: 1 })
    await db
      .collection("trek_info_pages")
      .createIndex({ trekSlug: 1 }, { unique: true })

    return NextResponse.json({
      success: true,
      message: "Database seeded successfully",
      counts: {
        treks: 2,
        routes: 4,
        infoPages: 2,
      },
    })
  } catch (error) {
    console.error("Seed failed:", error)
    return NextResponse.json(
      { error: "Seed failed", details: String(error) },
      { status: 500 }
    )
  }
}
