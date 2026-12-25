const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");
const path = require("path");

// Load .env variables
const envPath = path.resolve(__dirname, "../.env");
if (!fs.existsSync(envPath)) {
  console.error("❌ No .env file found. Skipping sitemap generation.");
  process.exit(0);
}

const envContent = fs.readFileSync(envPath, "utf-8");
const env = {};
envContent.split("\n").forEach((line) => {
  const parts = line.split("=");
  if (parts.length >= 2) {
    const key = parts[0].trim();
    const val = parts.slice(1).join("=").trim().replace(/^"(.*)"$/, "$1");
    env[key] = val;
  }
});

const supabaseUrl = env.SUPABASE_URL || env.VITE_SUPABASE_URL;
const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY || env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("❌ Supabase URL or Key missing. Skipping sitemap generation.");
  process.exit(0);
}

const supabase = createClient(supabaseUrl, supabaseKey);
const domain = "https://www.carpenterbullet.com";

// Comprehensive 7,500-Page Locality Matrix for South Chennai, Greater Chennai & Growth Hubs
const CITIES_AND_AREAS = {
  chennai: [
    // South Chennai / GST Corridor
    "mannivakkam",
    "vandalur",
    "perungalathur",
    "peerkankaranai",
    "tambaram",
    "tambaram-east",
    "tambaram-west",
    "tambaram-sanatorium",
    "irumbuliyur",
    "mudichur",
    "varadharajapuram",
    "selaiyur",
    "camp-road",
    "rajakilpakkam",
    "sembakkam",
    "gowrivakkam",
    "madambakkam",
    "madambakkam-south",
    "kovilancheri",
    "agaramthen",
    "chitlapakkam",
    "hasthinapuram",
    "chromepet",
    "radhanagar",
    "nemilichery",
    "pallavaram",
    "zamin-pallavaram",
    "old-pallavaram",
    "pammal",
    "pozhichalur",
    "anakaputhur",
    "cowl-bazaar",
    "tirusulam",
    "meenambakkam",

    // OMR IT Corridor
    "velachery",
    "vijayanagar-velachery",
    "dhandeeswaram",
    "taramani",
    "perungudi",
    "kandhanchavadi",
    "thoraipakkam",
    "mettukuppam",
    "okkiyam-thoraipakkam",
    "karapakkam",
    "sholinganallur",
    "semmancheri",
    "navalur",
    "thalambur",
    "siruseri",
    "sipcot-siruseri",
    "padur",
    "kazhipattur",
    "kelambakkam",
    "thaiyur",
    "thiruporur",
    "mambakkam",
    "kayar-mambakkam",
    "ponmar",
    "polachery",
    "sithalapakkam",
    "ottiambakkam",
    "karanai",
    "perumbakkam",
    "medavakkam",
    "vengaivasal",
    "madipakkam",
    "puzhuthivakkam",
    "ullagaram",
    "keelkattalai",
    "moovarasampettai",
    "kovilambakkam",
    "nanmangalam",
    "sunnambu-kolathur",

    // ECR Coastal Corridor
    "thiruvanmiyur",
    "valmiki-nagar",
    "kottivakkam",
    "palavakkam",
    "neelankarai",
    "injambakkam",
    "akkarai",
    "uthandi",
    "panaiyur",
    "kanathur",
    "kanathur-reddikuppam",
    "muttukadu",
    "kovalam-ecr",
    "mahabalipuram-town",
    "kalpakkam",
    "thirukazhukundram",

    // West Chennai & Porur Hub
    "guindy",
    "ekkatuthangal",
    "alandur",
    "st-thomas-mount",
    "ramapuram",
    "manapakkam",
    "kolapakkam",
    "mugalivakkam",
    "porur",
    "porur-gardens",
    "sakthi-nagar-porur",
    "iyyappanthangal",
    "kumananchavadi",
    "mangadu",
    "baraniputhur",
    "kovur",
    "kundrathur",
    "moulivakkam",
    "gerugambakkam",
    "maduravoyal",
    "vanagaram",
    "nolambur",
    "ayanambakkam",
    "thiruverkadu",
    "poonamallee",
    "karayanchavadi",
    "kattupakkam",
    "valasaravakkam",
    "alwarthirunagar",
    "virugambakkam",
    "saligramam",
    "vadapalani",
    "ashok-nagar",
    "kk-nagar",
    "mgr-nagar",
    "jafferkhanpet",

    // Central & Heritage Chennai
    "adyar",
    "gandhi-nagar-adyar",
    "shastri-nagar",
    "besant-nagar",
    "indira-nagar-adyar",
    "mylapore",
    "mandaveli",
    "santhome",
    "ra-puram",
    "alwarpet",
    "ttk-road",
    "gopalapuram",
    "royapettah",
    "t-nagar",
    "pondy-bazaar",
    "panagal-park",
    "west-mambalam",
    "cit-nagar",
    "nungambakkam",
    "sterling-road",
    "chetpet",
    "kilpauk",
    "purasawalkam",
    "egmore",
    "triplicane",

    // North & Industrial Metro Chennai
    "anna-nagar",
    "anna-nagar-east",
    "anna-nagar-west",
    "shenoy-nagar",
    "aminjikarai",
    "mogappair",
    "mogappair-east",
    "mogappair-west",
    "ambattur",
    "ambattur-ot",
    "ambattur-estate",
    "padi",
    "korattur",
    "kolathur",
    "retteri",
    "villivakkam",
    "perambur",
    "sembium",
    "madhavaram",
    "red-hills",
    "puzhal",
    "manali",
    "thirumullaivoyal",
    "avadi",
    "pattabiram",
    "poonamallee-high-road"
  ],

  chengalpattu: [
    "urapakkam",
    "karanai-puducherry",
    "revathipuram",
    "guduvanchery",
    "nandivaram",
    "kayarambedu",
    "vallancherry",
    "potheri",
    "kattankulathur",
    "thailavaram",
    "maraimalai-nagar",
    "singaperumal-koil",
    "mahindra-world-city",
    "paranur",
    "chengalpattu-town",
    "alapakkam-chengalpattu",
    "melrosapuram",
    "thirukachur",
    "padappai",
    "manimangalam",
    "somangalam",
    "karasangal"
  ],

  kanchipuram: [
    "sriperumbudur",
    "oragadam",
    "sunguvarchatram",
    "irungattukottai",
    "vallam",
    "thandalam",
    "walajabad",
    "kanchipuram-town",
    "pillayarpalayam",
    "enathur"
  ],

  thiruvallur: [
    "thiruvallur-town",
    "tiruninravur",
    "veppampattu",
    "nemam",
    "vellanur",
    "morai",
    "karanodai",
    "sholavaram",
    "minjur",
    "ponneri"
  ],

  villupuram: [
    "villupuram-town",
    "tindivanam",
    "gingee",
    "marakkanam",
    "vikravandi",
    "mailam",
    "vanur",
    "kandamangalam",
    "kanai",
    "koliyanur",
    "olakkur",
    "valavanur",
    "kottakuppam",
    "ananthapuram",
    "mugaiyur",
    "tv-nallur",
    "thirunavalur",
    "rettanai",
    "brammadesam",
    "vadamarudur",
    "pondicherry-white-town",
    "pondicherry-lawspet",
    "pondicherry-muthialpet",
    "pondicherry-villianur"
  ]
};

// 30 High-Intent Micro-Service Problem Slugs
const CORE_SERVICES = [
  "door",
  "lock",
  "cupboard",
  "kitchen",
  "mosquito-net",
  "furniture-assembly",
  "shelf",
  "wardrobe-sliding-door",
  "bed",
  "pooja-mandir",
  "dining-table-repair",
  "sofa-woodwork",
  "tv-unit",
  "balcony-decking",
  "wooden-partition",
  "door-stopper-closer",
  "wooden-staircase",
  "termite-wood-treatment",
  "bathroom-door-repair",
  "shoe-rack",
  "curtain-rod",
  "office-desk",
  "glass-wood-showcase",
  "wooden-flooring",
  "antique-restoration",
  "magnetic-mosquito-mesh",
  "balcony-pleated-net",
  "ss304-mosquito-door",
  "velcro-mosquito-net",
  "roller-mosquito-blind"
];

async function generateSitemap() {
  console.log("Generating comprehensive 7,500+ programmatic sitemap.xml...");

  try {
    // 1. Fetch all approved products
    const { data: products, error: pErr } = await supabase
      .from("products")
      .select("slug, updated_at")
      .eq("is_approved", true);

    if (pErr) console.warn("Notice fetching products:", pErr.message);

    // 2. Fetch all approved vendors
    const { data: vendors, error: vErr } = await supabase
      .from("vendor_profiles")
      .select("id, updated_at")
      .eq("is_approved", true);

    if (vErr) console.warn("Notice fetching vendors:", vErr.message);

    // 3. Fetch all active services
    const { data: services, error: sErr } = await supabase
      .from("services")
      .select("id, created_at")
      .eq("is_active", true);

    if (sErr) console.warn("Notice fetching services:", sErr.message);

    // 4. Base Static High-Priority Pages
    const staticPages = [
      { path: "", changefreq: "daily", priority: "1.0" },
      { path: "carpenters/near-me", changefreq: "daily", priority: "1.0" },
      { path: "services", changefreq: "daily", priority: "1.0" },
      { path: "shop", changefreq: "daily", priority: "0.95" },
      { path: "blog", changefreq: "daily", priority: "0.95" },
      { path: "blog/coming-soon-handcrafted-wooden-watercan-amma-mom-design", changefreq: "daily", priority: "1.0" },
      { path: "blog/best-carpenter-in-perungalathur-vandalur-chennai-doorstep-services", changefreq: "daily", priority: "0.98" },
      { path: "blog/custom-wardrobe-modular-kitchen-carpenter-vandalur-guduvanchery", changefreq: "daily", priority: "0.95" },
      { path: "projects", changefreq: "daily", priority: "0.85" },
      { path: "about", changefreq: "weekly", priority: "0.8" },
      { path: "apartments", changefreq: "weekly", priority: "0.95" },
      { path: "shops", changefreq: "daily", priority: "0.85" },
      { path: "join-carpenter", changefreq: "monthly", priority: "0.8" },
      { path: "privacy-policy", changefreq: "yearly", priority: "0.3" },
      { path: "terms-of-service", changefreq: "yearly", priority: "0.3" },
      { path: "return-policy", changefreq: "monthly", priority: "0.6" },
      { path: "shipping-policy", changefreq: "monthly", priority: "0.6" },
      { path: "reels", changefreq: "daily", priority: "0.9" },
    ];

    // 4b. Near-Me Micro-Service Landing Pages (/carpenters/near-me/$service)
    const nearMeServicePages = CORE_SERVICES.map((service) => ({
      path: `carpenters/near-me/${service}`,
      changefreq: "daily",
      priority: "1.0",
    }));

    // 5. Build Programmatic Area Landing Pages (/carpenters/$city/$area)
    const programmaticPages = [];
    let totalAreas = 0;

    for (const [city, areas] of Object.entries(CITIES_AND_AREAS)) {
      totalAreas += areas.length;
      for (const area of areas) {
        const isCoreSouthChennai = [
          "mannivakkam",
          "vandalur",
          "perungalathur",
          "tambaram",
          "tambaram-east",
          "tambaram-west",
          "urapakkam",
          "guduvanchery",
          "mudichur",
          "chromepet",
          "pallavaram",
          "selaiyur",
          "medavakkam",
          "velachery",
          "sholinganallur"
        ].includes(area);

        // High-Priority Local Hub Page
        programmaticPages.push({
          path: `carpenters/${city}/${area}`,
          changefreq: "daily",
          priority: isCoreSouthChennai ? "1.0" : "0.95",
        });

        // Deep Service Landing Pages (/carpenters/$city/$area/$service)
        for (const service of CORE_SERVICES) {
          programmaticPages.push({
            path: `carpenters/${city}/${area}/${service}`,
            changefreq: "daily",
            priority: isCoreSouthChennai ? "0.95" : "0.9",
          });
        }
      }
    }

    console.log(`Configured ${totalAreas} localities × 31 URLs = ${programmaticPages.length} programmatic pages.`);

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    // Add static pages
    staticPages.forEach((page) => {
      xml += `  <url>\n`;
      xml += `    <loc>${domain}/${page.path}</loc>\n`;
      xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
      xml += `    <priority>${page.priority}</priority>\n`;
      xml += `  </url>\n`;
    });

    // Add Near-Me service-specific landing pages
    nearMeServicePages.forEach((page) => {
      xml += `  <url>\n`;
      xml += `    <loc>${domain}/${page.path}</loc>\n`;
      xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
      xml += `    <priority>${page.priority}</priority>\n`;
      xml += `  </url>\n`;
    });

    // Add programmatic SEO local area and service pages
    programmaticPages.forEach((page) => {
      xml += `  <url>\n`;
      xml += `    <loc>${domain}/${page.path}</loc>\n`;
      xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
      xml += `    <priority>${page.priority}</priority>\n`;
      xml += `  </url>\n`;
    });

    // Add service booking pages
    (services || []).forEach((svc) => {
      xml += `  <url>\n`;
      xml += `    <loc>${domain}/book-service/${svc.id}</loc>\n`;
      xml += `    <changefreq>weekly</changefreq>\n`;
      xml += `    <priority>0.85</priority>\n`;
      xml += `  </url>\n`;
    });

    // Add dynamic product pages
    (products || []).forEach((prod) => {
      const lastMod = prod.updated_at ? new Date(prod.updated_at).toISOString().split("T")[0] : null;
      xml += `  <url>\n`;
      xml += `    <loc>${domain}/product/${prod.slug}</loc>\n`;
      if (lastMod) {
        xml += `    <lastmod>${lastMod}</lastmod>\n`;
      }
      xml += `    <changefreq>weekly</changefreq>\n`;
      xml += `    <priority>0.85</priority>\n`;
      xml += `  </url>\n`;
    });

    // Add dynamic carpenter profiles
    (vendors || []).forEach((vendor) => {
      const lastMod = vendor.updated_at ? new Date(vendor.updated_at).toISOString().split("T")[0] : null;
      xml += `  <url>\n`;
      xml += `    <loc>${domain}/carpenter/${vendor.id}</loc>\n`;
      if (lastMod) {
        xml += `    <lastmod>${lastMod}</lastmod>\n`;
      }
      xml += `    <changefreq>weekly</changefreq>\n`;
      xml += `    <priority>0.8</priority>\n`;
      xml += `  </url>\n`;
    });

    xml += `</urlset>`;

    const publicPath = path.resolve(__dirname, "../public/sitemap.xml");
    fs.writeFileSync(publicPath, xml, "utf-8");

    const totalCount =
      staticPages.length +
      nearMeServicePages.length +
      programmaticPages.length +
      (services ? services.length : 0) +
      (products ? products.length : 0) +
      (vendors ? vendors.length : 0);

    console.log(`✅ Success! Generated sitemap.xml with ${totalCount} total URLs:`);
    console.log(`   - ${staticPages.length} core static pages`);
    console.log(`   - ${nearMeServicePages.length} near-me micro-service pages`);
    console.log(`   - ${programmaticPages.length} programmatic local area & service landing pages`);
    console.log(`   - ${services ? services.length : 0} direct service booking pages`);
    console.log(`   - ${products ? products.length : 0} products`);
    console.log(`   - ${vendors ? vendors.length : 0} carpenter profiles`);
  } catch (error) {
    console.error("❌ Error generating sitemap:", error);
  }
}

generateSitemap();
