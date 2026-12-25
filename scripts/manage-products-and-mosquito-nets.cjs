const { createClient } = require("@supabase/supabase-js");
const fs = require("fs");
const path = require("path");

const envContent = fs.readFileSync(path.resolve(__dirname, "../.env"), "utf-8");
const env = {};
envContent.split("\n").forEach((line) => {
  const m = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
  if (m) env[m[1]] = (m[2] || "").replace(/^["\x27]|["\x27]$/g, "");
});

const sb = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);

async function main() {
  console.log("Starting product cleanup and Mosquito Nets category setup...");

  // 1. Slugs to remove (improper images, 404s, mobile screenshots, or Rs 0 placeholders)
  const slugsToRemove = [
    "vasakal-room-door-9171",
    "wooden-ventilator-2025",
    "jannal-window-4x3-feet-7734",
    "jannal-window-frame-3356",
    "garden-vasakal-0331",
    "handyman-callout-6095",
    "teak-dining-table-1800",
    "vasakal-main-door-4266",
    "chettinad-teak-rocking-chair",
    "heritage-chettinad-solid-wood-diwan-bed"
  ];

  console.log("\n--- STEP 1: Removing / Unapproving Improper Products ---");
  const { data: prodsToRemove } = await sb
    .from("products")
    .select("id, slug, name")
    .in("slug", slugsToRemove);

  for (const p of prodsToRemove || []) {
    // Check if referenced by order_items
    const { data: orderItems } = await sb
      .from("order_items")
      .select("id")
      .eq("product_id", p.id);

    if (orderItems && orderItems.length > 0) {
      console.log(`Setting is_approved=false and stock=0 for [${p.slug}] (retained for historical orders)`);
      await sb
        .from("products")
        .update({ is_approved: false, stock: 0 })
        .eq("id", p.id);
      await sb
        .from("vendor_offers")
        .update({ is_active: false, stock: 0 })
        .eq("product_id", p.id);
    } else {
      console.log(`Deleting [${p.slug}] "${p.name}"`);
      await sb.from("vendor_offers").delete().eq("product_id", p.id);
      const { error: delErr } = await sb.from("products").delete().eq("id", p.id);
      if (delErr) {
        console.warn(`Could not delete [${p.slug}], setting unapproved instead:`, delErr.message);
        await sb.from("products").update({ is_approved: false, stock: 0 }).eq("id", p.id);
      } else {
        console.log(`Successfully deleted [${p.slug}]`);
      }
    }
  }

  // 2. Create or verify "Mosquito Nets" category
  console.log("\n--- STEP 2: Creating 'Mosquito Nets' Category ---");
  const { data: existingCat } = await sb
    .from("categories")
    .select("id, slug, name")
    .eq("slug", "mosquito-nets")
    .maybeSingle();

  let categoryId = existingCat?.id;
  if (!categoryId) {
    const { data: newCat, error: catErr } = await sb
      .from("categories")
      .insert({
        slug: "mosquito-nets",
        name: "Mosquito Nets",
        description: "Custom fiberglass, magnetic, pleated sliding and SS 304 anti-mosquito mesh for windows and doors. Doorstep measurement & installation.",
        image_url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
      })
      .select()
      .single();

    if (catErr) {
      console.error("Failed to insert category:", catErr);
      process.exit(1);
    }
    categoryId = newCat.id;
    console.log("Created category 'Mosquito Nets' with ID:", categoryId);
  } else {
    console.log("Category 'Mosquito Nets' already exists with ID:", categoryId);
  }

  // Get vendor ID for Raja Wood Works
  const { data: vendor } = await sb
    .from("vendor_profiles")
    .select("id")
    .ilike("business_name", "%raja%")
    .limit(1)
    .maybeSingle();
  const vendorId = vendor?.id || "8e1ec1ef-3ec5-4d9f-bc9f-94dd85d9a1ab";

  // 3. Insert Mosquito Net Products
  console.log("\n--- STEP 3: Adding Mosquito Net Products ---");
  const mosquitoProducts = [
    {
      name: "Velcro Fiberglass Window Mosquito Net (Washable & Removable)",
      slug: "velcro-fiberglass-window-mosquito-net",
      description: "Durable high-density fiberglass mesh screen with heavy-duty self-adhesive Velcro tape border. High tear resistance, easily removable and washable, allows maximum fresh airflow and daylight while blocking 100% of mosquitoes and insects. Includes custom sizing and doorstep installation.",
      price_cents: 49900, // ₹499
      stock: 100,
      featured: true,
      category_id: categoryId,
      vendor_id: vendorId,
      is_approved: true,
      image_url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80, https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1200&q=80",
      seo_keywords: ["Velcro mosquito net Chennai", "window insect mesh", "fiberglass mosquito net", "Mannivakkam mosquito net"]
    },
    {
      name: "Magnetic Window Mosquito Net (Snap-On Custom Frame)",
      slug: "magnetic-window-mosquito-net-custom-frame",
      description: "Flexible magnetic frame mosquito screen that clicks securely to wooden, aluminium, or UPVC window frames. Magnetic peel-and-snap closure allows effortless window handle operation and cleaning. High-density charcoal fiberglass mesh with UV protection and wind-resistant seal.",
      price_cents: 129900, // ₹1,299
      stock: 50,
      featured: true,
      category_id: categoryId,
      vendor_id: vendorId,
      is_approved: true,
      image_url: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=1200&q=80, https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80",
      seo_keywords: ["Magnetic mosquito net Chennai", "magnetic window screen", "doorstep magnetic net fitting", "custom mosquito mesh"]
    },
    {
      name: "Pleated Sliding Retractable Mosquito Net for Balcony & French Doors",
      slug: "pleated-sliding-retractable-mosquito-net-door",
      description: "Luxury accordion-style pleated zigzag mesh system designed for large balcony sliding doors, French doors, and main entrances. Powder-coated extruded aluminium frame with barrier-free low threshold bottom track. Smooth sliding with zero floor obstruction.",
      price_cents: 480000, // ₹4,800
      stock: 25,
      featured: true,
      category_id: categoryId,
      vendor_id: vendorId,
      is_approved: true,
      image_url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80, https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      seo_keywords: ["Pleated mosquito net door Chennai", "sliding balcony mosquito net", "zigzag mesh door", "retractable insect screen"]
    },
    {
      name: "Openable Aluminium Frame Mosquito Net Door (SS 304 Heavy-Duty Wire Mesh)",
      slug: "openable-aluminium-frame-mosquito-net-door-ss304",
      description: "Heavy-gauge powder-coated aluminium hinged door frame fitted with Grade 304 rust-proof stainless steel wire mesh. Rat-proof, pet-resistant, and high tensile strength. Equipped with magnetic latch, heavy-duty hinges, and ergonomic handle.",
      price_cents: 399900, // ₹3,999
      stock: 30,
      featured: true,
      category_id: categoryId,
      vendor_id: vendorId,
      is_approved: true,
      image_url: "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=1200&q=80, https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&w=1200&q=80",
      seo_keywords: ["SS 304 mosquito door Chennai", "aluminium mosquito net door", "rat proof mesh door", "main door mosquito shutter"]
    },
    {
      name: "Roller Pull-Down Spring Loaded Window Mosquito Net",
      slug: "roller-pull-down-spring-loaded-window-mosquito-net",
      description: "Sleek cassette-housed pull-down roller mosquito blind. Operates smoothly with recoil spring damping and side brush seals for 100% insect protection. Retracts out of sight into top cassette when not in use.",
      price_cents: 219900, // ₹2,199
      stock: 40,
      featured: false,
      category_id: categoryId,
      vendor_id: vendorId,
      is_approved: true,
      image_url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80, https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
      seo_keywords: ["Roller mosquito net for windows", "pull down mosquito net", "roll up window mesh", "modern mosquito blind"]
    },
    {
      name: "Solid Wood Framed Mosquito Mesh Jannal Shutter (Teak / Hardwood Joinery)",
      slug: "solid-wood-framed-mosquito-mesh-jannal-shutter",
      description: "Heirloom solid wood framed mosquito shutter crafted by Master Craftsman Alexander Raja to match your home's traditional wooden window (ஜன்னல்) frames. Built in seasoned hardwood with concealed SS wire mesh.",
      price_cents: 275000, // ₹2,750
      stock: 20,
      featured: true,
      category_id: categoryId,
      vendor_id: vendorId,
      is_approved: true,
      image_url: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80, https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80",
      seo_keywords: ["Wooden mosquito window shutter", "teak wood jannal net", "carpenter mosquito mesh frame", "Alexander Raja woodcraft"]
    }
  ];

  for (const item of mosquitoProducts) {
    // Check if product already exists
    const { data: existing } = await sb
      .from("products")
      .select("id")
      .eq("slug", item.slug)
      .maybeSingle();

    let pId = existing?.id;
    if (!pId) {
      const { data: inserted, error: insErr } = await sb
        .from("products")
        .insert(item)
        .select("id")
        .single();
      if (insErr) {
        console.error(`Error inserting ${item.slug}:`, insErr.message);
        continue;
      }
      pId = inserted.id;
      console.log(`Inserted product [${item.slug}] with ID:`, pId);
    } else {
      await sb.from("products").update(item).eq("id", pId);
      console.log(`Updated product [${item.slug}]`);
    }

    // Ensure vendor offer
    const { data: off } = await sb
      .from("vendor_offers")
      .select("id")
      .eq("product_id", pId)
      .maybeSingle();

    if (!off) {
      await sb.from("vendor_offers").insert({
        product_id: pId,
        vendor_id: vendorId,
        price_cents: item.price_cents,
        stock: item.stock,
        is_active: true
      });
      console.log(`Added vendor offer for [${item.slug}]`);
    } else {
      await sb.from("vendor_offers").update({
        price_cents: item.price_cents,
        stock: item.stock,
        is_active: true
      }).eq("id", off.id);
    }
  }

  console.log("\nFinished successfully! All improper products cleaned up and Mosquito Nets category and products are active.");
}

main().catch(console.error);
