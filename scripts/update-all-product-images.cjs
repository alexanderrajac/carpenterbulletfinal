const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

const envPath = path.resolve(__dirname, '../.env');
const envContent = fs.readFileSync(envPath, 'utf-8');
const env = {};
envContent.split('\n').forEach(line => {
  const m = line.match(/^\s*([\w.-]+)\s*=\s*(.*)?\s*$/);
  if (m) env[m[1]] = (m[2] || '').replace(/^["']|["']$/g, '');
});

const sb = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);

const productImagesMapping = {
  "jannal-wood-window-frame-0208": [
    "https://res.cloudinary.com/dssi8rbh3/image/upload/v1781755082/woodverse/1000064308_aasmyh.png",
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=1200&q=80"
  ],
  "ventilateral-wood-window-frame-1170": [
    "https://res.cloudinary.com/dssi8rbh3/image/upload/v1781756548/woodverse/1000064310_nmfqc0.png",
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
  ],
  "cup": [
    "https://res.cloudinary.com/dssi8rbh3/image/upload/v1781629716/woodverse/1000050685_pwdyww.jpg",
    "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=1200&q=80"
  ],
  "cup-wooden": [
    "https://res.cloudinary.com/dssi8rbh3/image/upload/v1781662374/woodverse/1000051907_ug3ldk.jpg",
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80"
  ],
  "birthday-cup": [
    "https://res.cloudinary.com/dssi8rbh3/image/upload/v1781662580/woodverse/1000032111_gp8edk.jpg",
    "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80"
  ],
  "teak-wood-dining-table-6-seater-4051": [
    "https://res.cloudinary.com/dssi8rbh3/image/upload/v1781757344/woodverse/1000064323_s5usz1.avif",
    "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80"
  ],
  "vasakal-room-door-9171": [
    "https://res.cloudinary.com/dssi8rbh3/image/upload/v1787583794/woodverse/Screenshot_2026-08-24_at_8.32.51_PM_thdbfi.png",
    "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&w=1200&q=80"
  ],
  "wooden-ventilator-2025": [
    "https://res.cloudinary.com/dssi8rbh3/image/upload/v1787583859/woodverse/Screenshot_2026-08-24_at_8.34.04_PM_wyjvv5.png",
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
  ],
  "teak-wooden-door-frame-5088": [
    "https://res.cloudinary.com/dssi8rbh3/image/upload/v1781754433/woodverse/1000064304_rwkb9q.jpg",
    "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&w=1200&q=80"
  ],
  "sal-wood-door-frame-6693": [
    "https://res.cloudinary.com/dssi8rbh3/image/upload/v1781754454/woodverse/1000063614_yvpear.jpg",
    "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&w=1200&q=80"
  ],
  "love-keychain": [
    "https://res.cloudinary.com/dssi8rbh3/image/upload/v1781757981/woodverse/1000052172_svnttb.png",
    "https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=1200&q=80"
  ],
  "manakattai": [
    "https://res.cloudinary.com/dssi8rbh3/image/upload/v1782404670/woodverse/1e635b54-17d8-4342-b7e2-5cfb37726d58_hjbmen.png",
    "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80"
  ],
  "teak-dining-table-1800": [
    "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1200&q=80"
  ],
  "vasakal-main-door-4266": [
    "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
  ],
  "handyman-callout-6095": [
    "https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=1200&q=80"
  ],
  "jannal-window-4x3-feet-7734": [
    "https://res.cloudinary.com/dssi8rbh3/image/upload/v1787583683/woodverse/Screenshot_2026-08-24_at_8.31.05_PM_khlcho.png",
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=1200&q=80"
  ],
  "jannal-window-frame-3356": [
    "https://res.cloudinary.com/dssi8rbh3/image/upload/v1787584004/woodverse/Screenshot_2026-08-24_at_8.35.55_PM_vpslrt.png",
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&w=1200&q=80"
  ],
  "garden-vasakal-0331": [
    "https://res.cloudinary.com/dssi8rbh3/image/upload/v1787584096/woodverse/Screenshot_2026-08-24_at_8.38.03_PM_kublkk.png",
    "https://images.unsplash.com/photo-1509644851169-2acc08aa25b5?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&w=1200&q=80"
  ],
  "solid-teak-king-storage-bed-hydraulic": [
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1540518614846-7ede433c4ef5?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80"
  ],
  "solid-teak-3-door-artisan-wardrobe": [
    "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1558997519-83ea9252def8?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80"
  ],
  "royal-6-seater-teak-dining-table-set": [
    "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80"
  ],
  "ergonomic-teak-study-workstation-desk": [
    "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80"
  ],
  "chettinad-teak-rocking-chair": [
    "https://images.unsplash.com/photo-1580481077191-4d14210a47d2?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80"
  ],
  "hand-carved-teak-pooja-mandir-mandapam": [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80"
  ],
  "mid-century-modern-6ft-tv-console": [
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80"
  ],
  "solid-teak-coffee-table-tempered-glass": [
    "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80"
  ],
  "solid-wood-3-door-louvered-shoe-rack-bench": [
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80"
  ],
  "tall-5-tier-solid-wood-library-bookshelf": [
    "https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1507842229451-77b3b3a39e80?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80"
  ],
  "solid-teak-vanity-dressing-table-led-mirror": [
    "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?auto=format&fit=crop&w=1200&q=80"
  ],
  "scandinavian-solid-ash-lounge-armchair": [
    "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1580481077191-4d14210a47d2?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80"
  ],
  "solid-wood-fold-out-home-bar-cabinet": [
    "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80"
  ],
  "solid-teak-bedside-nightstand-set-of-2": [
    "https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80"
  ],
  "heritage-chettinad-solid-wood-diwan-bed": [
    "https://images.unsplash.com/photo-1540518614846-7ede433c4ef5?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1580481077191-4d14210a47d2?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80"
  ],
  "solid-hardwood-round-nesting-tables-set-of-3": [
    "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80"
  ]
};

async function run() {
  console.log("Starting product image update for all 34 products...");

  const { data: allProducts, error } = await sb.from('products').select('id, slug, name, image_url');
  if (error) {
    console.error("Fetch error:", error);
    process.exit(1);
  }

  console.log(`Found ${allProducts.length} products in DB.`);

  let updatedCount = 0;
  for (const prod of allProducts) {
    let newImages = productImagesMapping[prod.slug];

    if (!newImages) {
      // If product slug has slight variation, build high-quality multi-image from existing + fallbacks
      const currentImages = prod.image_url ? prod.image_url.split(',').map(s => s.trim()).filter(Boolean) : [];
      if (currentImages.length >= 2) {
        newImages = currentImages;
      } else {
        const base = currentImages[0] || "p1-lounge-chair.jpg";
        newImages = [
          base,
          "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=80"
        ];
      }
    }

    const commaString = newImages.join(", ");
    const { error: updateErr } = await sb
      .from('products')
      .update({ image_url: commaString })
      .eq('id', prod.id);

    if (updateErr) {
      console.error(`Failed to update ${prod.slug}:`, updateErr.message);
    } else {
      updatedCount++;
      console.log(`✓ [${updatedCount}/${allProducts.length}] Updated "${prod.name}" (${prod.slug}) -> ${newImages.length} images`);
    }
  }

  console.log(`\n🎉 Successfully updated ${updatedCount} products with 2+ high-resolution images!`);
}

run().catch(console.error);
