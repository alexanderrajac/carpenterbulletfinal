const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");
const path = require("path");

const envContent = fs.readFileSync(path.resolve(__dirname, "../.env"), "utf-8");
const env = {};
envContent.split("\n").forEach((line) => {
  const idx = line.indexOf("=");
  if (idx > 0) {
    env[line.slice(0, idx).trim()] = line.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
  }
});

const sb = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);

const CAT_CONSTRUCTION = "90d3a9e5-8e50-46f1-ab62-e417f153e1e1"; // Construction Furniture
const CAT_FURNITURES = "12c3ae1f-b8cb-499a-8adc-d2189f47465c"; // Furnitures
const CAT_MOSQUITO = "0dfe6bfa-7318-4d46-a8da-8c24c3f717e0"; // Mosquito Nets
const VENDOR_RAJA = "8e1ec1ef-3ec5-4d9f-bc9f-94dd85d9a1ab"; // Alexander Raja

const TEN_REAL_PRODUCTS = [
  {
    name: "Solid Burma Teak 4x3 ft Window Frame (Double-Shutter Jannal)",
    slug: "solid-burma-teak-window-frame-jannal-4x3",
    description:
      "[Subcategory: Window Frames] [Wood: true] [Sizes: 4x3 Feet,3x3 Feet,5x4 Feet] [Sakkai: true] Traditional South Indian double-shutter solid teak wood window frame (Jannal) with heavy vertical safety grill bars, brass tower bolts, and weather-sealed satin polish. Built with mortise-and-tenon joinery for 50+ years durability.",
    price_cents: 1450000, // ₹14,500
    stock: 15,
    featured: true,
    category_id: CAT_CONSTRUCTION,
    image_url: "teak-window-frame-jannal.jpg",
    seo_keywords: "teak wood window frame, jannal window 4x3, wooden window frame Chennai, solid teak jannal",
  },
  {
    name: "Tata-Style Galvanized Steel & Teak Finish Security Door Frame",
    slug: "tata-style-steel-wood-teak-door-window-frame",
    description:
      "[Subcategory: Steel-Wood Frames] [Sizes: 7x3.5 Feet,7x4 Feet,8x4 Feet] Heavy-duty galvanized steel door and side window frame finished in authentic Burma teak woodgrain coating (Tata Pravesh style). 100% termite-proof, warp-free, rust-resistant construction frame complete with SS304 hinges and security lockset.",
    price_cents: 2490000, // ₹24,900
    stock: 12,
    featured: true,
    category_id: CAT_CONSTRUCTION,
    image_url: "tata-steel-wood-door-frame.jpg",
    seo_keywords: "tata style steel wood door frame, galvanized teak finish door frame, termite proof main door Chennai",
  },
  {
    name: "Royal Carved Solid Burma Teak Main Entrance Door & Vasakal",
    slug: "royal-carved-burma-teak-main-door-vasakal",
    description:
      "[Subcategory: Main Doors] [Wood: true] [Sizes: 7x3.5 Feet,7x4 Feet] [Sakkai: true] Grand South Indian main entrance door and thick Vasakal frame hand-carved in seasoned Burma teakwood. Features lotus motif crown carving, heavy brass handle hardware, and traditional Sakkai wedge joinery.",
    price_cents: 3850000, // ₹38,500
    stock: 8,
    featured: true,
    category_id: CAT_CONSTRUCTION,
    image_url: "teak-main-door-vasakal.jpg",
    seo_keywords: "teak main door vasakal, carved wooden door Chennai, Burma teak entrance door, vasakal frame",
  },
  {
    name: "Solid Teak Wood Louvered Ventilator Frame (2x1.5 ft)",
    slug: "solid-teak-wood-louvered-ventilator-2x15",
    description:
      "[Subcategory: Ventilators] [Wood: true] [Sizes: 2x1.5 Feet,2.5x1.5 Feet] Compact seasoned teak wood ventilator window frame with alternating hardwood slats and frosted privacy glass louvers. Ideal for bathrooms, kitchens, and utility walls with zero moisture warping.",
    price_cents: 420000, // ₹4,200
    stock: 25,
    featured: false,
    category_id: CAT_CONSTRUCTION,
    image_url: "teak-wooden-ventilator.jpg",
    seo_keywords: "wooden ventilator frame, teak bathroom ventilator, glass louver window Chennai",
  },
  {
    name: "Hand-Carved Burma Teak Gopuram Pooja Mandir (Home Temple)",
    slug: "hand-carved-teak-gopuram-pooja-mandir",
    description:
      "[Subcategory: Pooja Mandirs] [Wood: true] [Sizes: 4x2.5 Feet,5x3 Feet] Authentic South Indian home temple cabinet crafted from kiln-dried teakwood featuring multi-tier carved Gopuram roof, hanging brass bells, pull-out diya tray, and spacious storage cabinet doors.",
    price_cents: 2290000, // ₹22,900
    stock: 10,
    featured: true,
    category_id: CAT_FURNITURES,
    image_url: "teak-pooja-mandir.jpg",
    seo_keywords: "teak pooja mandir Chennai, wooden home temple, carved pooja mandapam, Burma teak mandir",
  },
  {
    name: "Pleated Sliding Retractable Balcony Mosquito Net Door",
    slug: "pleated-sliding-retractable-balcony-mosquito-net",
    description:
      "[Subcategory: Sliding Mesh Doors] [Sizes: 7x3 Feet,7x5 Feet,7x6 Feet] Smooth accordion pleated zigzag mosquito screen built inside a slim anodized aluminium frame. Ideal for Chennai apartment balcony doors and French windows, with doorstep measurement & fitting available.",
    price_cents: 480000, // ₹4,800
    stock: 30,
    featured: true,
    category_id: CAT_MOSQUITO,
    image_url: "pleated-mosquito-net-door.jpg",
    seo_keywords: "pleated mosquito net Chennai, balcony sliding mosquito net door, retractable insect mesh",
  },
  {
    name: "Solid Burma Teak 6-Seater Dining Table (Heirloom Joinery)",
    slug: "solid-burma-teak-6-seater-dining-table",
    description:
      "[Subcategory: Dining Tables] [Wood: true] [Sizes: 6x3 Feet,5x3 Feet] Clean minimalist solid Burma teak 6-seater dining table featuring tapered solid hardwood legs, hand-rubbed satin matte finish, and heavy timber top built to last generations.",
    price_cents: 3250000, // ₹32,500
    stock: 6,
    featured: true,
    category_id: CAT_FURNITURES,
    image_url: "p2-dining-table.jpg",
    seo_keywords: "solid teak dining table, 6 seater wood dining table Chennai, custom dining table",
  },
  {
    name: "Artisan Solid Teak Lounge Armchair with Leather Cushion",
    slug: "artisan-solid-teak-lounge-armchair",
    description:
      "[Subcategory: Chairs] [Wood: true] [Sizes: Standard Lounge] Ergonomically sculpted solid teak frame lounge armchair with swept armrests and plush top-grain leather seat and backrest cushions. Built in our Tamil Nadu workshop.",
    price_cents: 1680000, // ₹16,800
    stock: 9,
    featured: true,
    category_id: CAT_FURNITURES,
    image_url: "p1-lounge-chair.jpg",
    seo_keywords: "teak wood lounge chair, living room wooden armchair, handcrafted teak chair",
  },
  {
    name: "Modular Solid Teak Cube Bookshelf & Floating Shelf Bundle",
    slug: "modular-solid-teak-cube-bookshelf-rack",
    description:
      "[Subcategory: Bookshelves] [Wood: true] [Sizes: 5x4 Feet,4x4 Feet] Spacious 16-compartment solid teakwood library bookshelf and display rack with fine natural grain texture and sturdy plinth legs.",
    price_cents: 1890000, // ₹18,900
    stock: 10,
    featured: false,
    category_id: CAT_FURNITURES,
    image_url: "p5-bookshelf.jpg, p4-floating-shelf.jpg",
    seo_keywords: "teak wooden bookshelf, library rack Chennai, solid wood display unit",
  },
  {
    name: "Handcrafted Brass-Latched Solid Wood Storage Trunk Chest",
    slug: "handcrafted-brass-latched-wood-storage-trunk",
    description:
      "[Subcategory: Storage Chests] [Wood: true] [Sizes: 3x1.5 Feet,4x2 Feet] Heritage solid hardwood blanket and keepsake trunk fitted with antique brass corner guards, leather buckle straps, and heavy lockable hasp clasp.",
    price_cents: 1290000, // ₹12,900
    stock: 11,
    featured: false,
    category_id: CAT_FURNITURES,
    image_url: "p6-storage-trunk.jpg",
    seo_keywords: "wooden storage trunk, brass wood chest box, handcrafted wooden trunk",
  },
];

async function main() {
  console.log(`Seeding ${TEN_REAL_PRODUCTS.length} verified real wooden products...`);

  for (const item of TEN_REAL_PRODUCTS) {
    const productRow = {
      name: item.name,
      slug: item.slug,
      description: item.description,
      price_cents: item.price_cents,
      stock: item.stock,
      featured: item.featured,
      category_id: item.category_id,
      vendor_id: VENDOR_RAJA,
      image_url: item.image_url,
      seo_keywords: item.seo_keywords,
      is_approved: true,
    };

    const { data: existing } = await sb
      .from("products")
      .select("id")
      .eq("slug", item.slug)
      .maybeSingle();

    let productId = existing?.id;
    if (productId) {
      const { error } = await sb.from("products").update(productRow).eq("id", productId);
      if (error) {
        console.error(`Failed updating ${item.slug}:`, error.message);
        continue;
      }
      console.log(`Updated product: ${item.slug}`);
    } else {
      const { data: inserted, error } = await sb
        .from("products")
        .insert(productRow)
        .select("id")
        .single();
      if (error || !inserted) {
        console.error(`Failed inserting ${item.slug}:`, error?.message);
        continue;
      }
      productId = inserted.id;
      console.log(`Inserted product: ${item.slug} (${productId})`);
    }

    // Ensure clean active vendor_offer for Raja Wood Works
    const { data: existingOffer } = await sb
      .from("vendor_offers")
      .select("id")
      .eq("product_id", productId)
      .eq("vendor_id", VENDOR_RAJA)
      .maybeSingle();

    if (existingOffer) {
      await sb
        .from("vendor_offers")
        .update({ price_cents: item.price_cents, stock: item.stock, is_active: true })
        .eq("id", existingOffer.id);
    } else {
      await sb.from("vendor_offers").insert({
        product_id: productId,
        vendor_id: VENDOR_RAJA,
        price_cents: item.price_cents,
        stock: item.stock,
        is_active: true,
      });
    }
  }

  const { data: countRows } = await sb
    .from("products")
    .select("id, name, image_url, is_approved");
  console.log(`\nTotal live products in Supabase: ${countRows?.length}`);
}

main().catch(console.error);
