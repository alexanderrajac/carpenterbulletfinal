import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { serverCache } from "@/lib/server-cache";

async function assertVendor(supabase: ReturnType<typeof Object>, userId: string) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data } = await supabaseAdmin
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .eq("role", "vendor")
    .maybeSingle();
  if (!data) throw new Error("Forbidden: vendor only");
}

const VendorProductInput = z.object({
  id: z.string().uuid().optional(),
  slug: z
    .string()
    .min(1)
    .max(120)
    .regex(/^[a-z0-9-]+$/, "lowercase, numbers, dashes"),
  name: z.string().min(1).max(160),
  description: z.string().max(4000).default(""),
  price_cents: z.number().int().min(0).max(100_000_000),
  image_url: z.string().max(5000).nullable().optional(),
  category_id: z.string().uuid().nullable().optional(),
  stock: z.number().int().min(0).max(100000),
  featured: z.boolean().default(false),
  seo_keywords: z.string().nullable().optional(),
  customizations: z.any().nullable().optional(),
});

export const vendorUpsertProduct = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: z.infer<typeof VendorProductInput>) => VendorProductInput.parse(input))
  .handler(async ({ data, context }) => {
    await assertVendor(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    
    let productId = data.id;
    const catalogData = {
      slug: data.slug,
      name: data.name,
      description: data.description,
      category_id: data.category_id || null,
      image_url: data.image_url || null,
      featured: data.featured,
      seo_keywords: data.seo_keywords || null,
      customizations: data.customizations || null,
    };

    if (productId) {
      // Check if they own the catalog product
      const { data: existing } = await supabaseAdmin
        .from("products")
        .select("vendor_id")
        .eq("id", productId)
        .maybeSingle();
      
      if (existing && existing.vendor_id === context.userId) {
        // They suggested/created the product, so they can edit catalog metadata
        const { error } = await supabaseAdmin
          .from("products")
          .update({ ...catalogData, is_approved: false }) // reset approval on edits
          .eq("id", productId);
        if (error) throw new Error(error.message);
      }

      // Upsert vendor offer details
      const { error: offerErr } = await supabaseAdmin
        .from("vendor_offers")
        .upsert({
          product_id: productId,
          vendor_id: context.userId,
          price_cents: data.price_cents,
          stock: data.stock,
          is_active: true
        }, { onConflict: "product_id,vendor_id" });
      if (offerErr) throw new Error(offerErr.message);

      serverCache.invalidate("products:");
      serverCache.invalidate("product:");
      return { id: productId };
    }

    // Creating new product - check if slug exists in global catalog
    const { data: existingBySlug } = await supabaseAdmin
      .from("products")
      .select("id")
      .eq("slug", data.slug)
      .maybeSingle();

    if (existingBySlug) {
      productId = existingBySlug.id;
    } else {
      // Create new catalog product suggestion
      const { data: newProd, error } = await supabaseAdmin
        .from("products")
        .insert({
          ...catalogData,
          vendor_id: context.userId,
          is_approved: false
        })
        .select("id")
        .single();
      if (error || !newProd) throw new Error(error?.message ?? "Insert catalog product failed");
      productId = newProd.id;
    }

    // Create the vendor offer
    const { error: offerErr } = await supabaseAdmin
      .from("vendor_offers")
      .insert({
        product_id: productId,
        vendor_id: context.userId,
        price_cents: data.price_cents,
        stock: data.stock,
        is_active: true
      });
    if (offerErr) throw new Error(offerErr.message);

    serverCache.invalidate("products:");
    serverCache.invalidate("product:");
    return { id: productId };
  });

export const vendorDeleteProduct = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { id: string }) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    await assertVendor(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // Delete offer
    const { error: offerErr } = await supabaseAdmin
      .from("vendor_offers")
      .delete()
      .eq("product_id", data.id)
      .eq("vendor_id", context.userId);
    if (offerErr) throw new Error(offerErr.message);

    // If they own the catalog product, check if anyone else has an offer. If not, delete catalog product.
    const { data: existing } = await supabaseAdmin
      .from("products")
      .select("vendor_id")
      .eq("id", data.id)
      .maybeSingle();
    
    if (existing && existing.vendor_id === context.userId) {
      const { count } = await supabaseAdmin
        .from("vendor_offers")
        .select("id", { count: "exact", head: true })
        .eq("product_id", data.id);
      
      if ((count ?? 0) === 0) {
        await supabaseAdmin.from("products").delete().eq("id", data.id);
      }
    }

    serverCache.invalidate("products:");
    serverCache.invalidate("product:");
    return { ok: true };
  });

export const listVendorProducts = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertVendor(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("vendor_offers")
      .select("*, products(*, categories(slug, name))")
      .eq("vendor_id", context.userId)
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    
    return (data ?? []).map((o: any) => ({
      ...o.products,
      price_cents: o.price_cents,
      stock: o.stock,
      is_approved: o.products?.is_approved,
      offer_id: o.id,
    }));
  });

export const getVendorDashboardStats = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertVendor(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // 1. Fetch vendor offers count
    const { data: offers } = await supabaseAdmin
      .from("vendor_offers")
      .select("product_id")
      .eq("vendor_id", context.userId);
    const productCount = offers?.length ?? 0;

    // 2. Fetch order items for this vendor
    const { data: items, error: iErr } = await supabaseAdmin
      .from("order_items")
      .select("*, orders(*)")
      .eq("vendor_id", context.userId);
    if (iErr) throw new Error(iErr.message);

    const orderItems = items ?? [];
    const revenue = orderItems.reduce((s, o) => s + (o.unit_price_cents * o.quantity), 0);
    const uniqueOrderIds = Array.from(new Set(orderItems.map((o) => o.order_id).filter(Boolean)));

    // Group items by date for sales trend chart (last 30 days)
    const last30 = new Date();
    last30.setDate(last30.getDate() - 30);
    const dailyOrders: Record<string, { count: number; revenue: number }> = {};
    
    orderItems.forEach((item) => {
      const order = item.orders;
      if (!order) return;
      const date = new Date(order.created_at).toISOString().slice(0, 10);
      if (new Date(order.created_at) >= last30) {
        if (!dailyOrders[date]) dailyOrders[date] = { count: 0, revenue: 0 };
        dailyOrders[date].count += 1;
        dailyOrders[date].revenue += item.unit_price_cents * item.quantity;
      }
    });

    const orderTrend = Object.entries(dailyOrders)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, data]) => ({ date, orders: data.count, revenue: data.revenue }));

    // Status breakdown
    const statusBreakdown: Record<string, number> = {};
    orderItems.forEach((item) => {
      statusBreakdown[item.fulfillment_status] = (statusBreakdown[item.fulfillment_status] || 0) + 1;
    });

    return {
      productCount,
      orderCount: uniqueOrderIds.length,
      revenueCents: revenue,
      orderTrend,
      statusBreakdown,
    };
  });

const VendorProfileInput = z.object({
  business_name: z.string().min(2).max(100),
  owner_name: z.string().min(2).max(100),
  phone_number: z.string().min(10).max(20),
  workshop_address: z.string().min(5).max(300),
  city: z.string().min(2).max(100),
  state: z.string().min(2).max(100),
  upi_payout_id: z.string().min(5).max(100),
  bio: z.string().max(1000).nullable().optional(),
  avatar_url: z.string().max(500).nullable().optional(),
  portfolio_images: z.array(z.string()).optional(),
});

export const updateVendorProfile = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: z.infer<typeof VendorProfileInput>) => VendorProfileInput.parse(input))
  .handler(async ({ data, context }) => {
    await assertVendor(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("vendor_profiles")
      .update({
        business_name: data.business_name,
        owner_name: data.owner_name,
        phone_number: data.phone_number,
        workshop_address: data.workshop_address,
        city: data.city,
        state: data.state,
        upi_payout_id: data.upi_payout_id,
        bio: data.bio || null,
        avatar_url: data.avatar_url || null,
        portfolio_images: data.portfolio_images || null,
      })
      .eq("id", context.userId);
    if (error) throw new Error(error.message);
    return { success: true };
  });

export const getPublicVendorStorefront = createServerFn({ method: "GET" })
  .inputValidator((input: { id: string }) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // 1. Fetch vendor profile
    const { data: profile, error: pErr } = await supabaseAdmin
      .from("vendor_profiles")
      .select("*")
      .eq("id", data.id)
      .maybeSingle();
    if (pErr) throw new Error(pErr.message);
    if (!profile) return null;

    // 2. Fetch products sold by this vendor via vendor_offers (only approved catalog items)
    const { data: offers, error: prErr } = await supabaseAdmin
      .from("vendor_offers")
      .select("price_cents, stock, products(*, categories(slug, name), vendor_profiles(id, business_name))")
      .eq("vendor_id", data.id)
      .eq("is_active", true)
      .eq("products.is_approved", true);
    if (prErr) throw new Error(prErr.message);

    const activeOffers = (offers ?? []).filter((o: any) => o.products !== null);
    const mappedProducts = activeOffers.map((o: any) => ({
      ...o.products,
      price_cents: o.price_cents,
      stock: o.stock,
    }));

    return {
      profile,
      products: mappedProducts,
    };
  });

// --- LinkedIn-Style Work Feed & WoodReels Functions ---

export const INITIAL_SAMPLE_POSTS = [
  {
    id: "post-1",
    vendor_id: "77777777-7777-7777-7777-777777777777",
    business_name: "Sri Woodcrafts & Doors",
    owner_name: "Ramesh Kumar",
    city: "Madurai",
    state: "Tamil Nadu",
    phone_number: "+91 98421 88210",
    title: "Hand-Carved Solid Teakwood Dining Table Set",
    content: "Just finished this 8-seater solid teakwood dining set for a family home in Madurai. Hand-buffed natural wax finish with traditional mortise & tenon joinery. Zero nails used for the top frame!",
    image_urls: [
      "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80"
    ],
    tags: ["SolidTeak", "DiningTable", "HandCarved"],
    applauds_count: 42,
    created_at: new Date(Date.now() - 3600000 * 4).toISOString(),
  },
  {
    id: "post-2",
    vendor_id: "88888888-8888-8888-8888-888888888888",
    business_name: "Royal Timber & Door Works",
    owner_name: "Senthil Nathan",
    city: "Coimbatore",
    state: "Tamil Nadu",
    phone_number: "+91 94432 11090",
    title: "9ft Double-Panel CNC Carved Entrance Main Door",
    content: "Installed this majestic 9-foot Burma Teak main entrance door with brass lion knockers & heavy-duty multi-lock system. Built to withstand 50+ years of weather.",
    image_urls: [
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80"
    ],
    tags: ["CustomDoors", "TeakWood", "EntranceDoor"],
    applauds_count: 89,
    created_at: new Date(Date.now() - 3600000 * 18).toISOString(),
  },
  {
    id: "post-3",
    vendor_id: "99999999-9999-9999-9999-999999999999",
    business_name: "Kaveri Artisan Woodworks",
    owner_name: "Karthik Subramanian",
    city: "Chennai",
    state: "Tamil Nadu",
    phone_number: "+91 98840 55320",
    title: "Heritage Rosewood Rocking Chair Restoration",
    content: "Complete restoration job of a 75-year-old heirloom rosewood rocking chair. Refurbished original woven cane seat and reapplied handmade shellac polish.",
    image_urls: [
      "https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?auto=format&fit=crop&w=1200&q=80"
    ],
    tags: ["Restoration", "Rosewood", "VintageWoodcraft"],
    applauds_count: 124,
    created_at: new Date(Date.now() - 3600000 * 36).toISOString(),
  }
];

export const INITIAL_SAMPLE_REELS = [
  {
    id: "reel-1",
    vendor_id: "77777777-7777-7777-7777-777777777777",
    business_name: "Sri Woodcrafts & Doors",
    owner_name: "Ramesh Kumar",
    city: "Madurai",
    state: "Tamil Nadu",
    phone_number: "+91 98421 88210",
    title: "Lathe Wood Turning Teak Table Leg in 45 Seconds 🪵⚡",
    caption: "Watch master craftsman Ramesh turning raw teak timber into a smooth tapered dining table leg on our workshop lathe!",
    video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnail_url: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80",
    tags: ["WoodTurning", "TeakCraft", "WorkshopMagic"],
    applauds_count: 230,
    created_at: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: "reel-2",
    vendor_id: "88888888-8888-8888-8888-888888888888",
    business_name: "Royal Timber & Door Works",
    owner_name: "Senthil Nathan",
    city: "Coimbatore",
    state: "Tamil Nadu",
    phone_number: "+91 94432 11090",
    title: "Hand Carving Lotus Petals on Temple Pooja Mandapam ✨🪷",
    caption: "Precision chisel carving work on a teakwood home temple mandapam. 100% handmade craftsmanship by our Coimbatore team.",
    video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoywatches.mp4",
    thumbnail_url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    tags: ["PoojaMandapam", "HandCarving", "WoodArtisan"],
    applauds_count: 412,
    created_at: new Date(Date.now() - 3600000 * 12).toISOString(),
  },
  {
    id: "reel-3",
    vendor_id: "99999999-9999-9999-9999-999999999999",
    business_name: "Kaveri Artisan Woodworks",
    owner_name: "Karthik Subramanian",
    city: "Chennai",
    state: "Tamil Nadu",
    phone_number: "+91 98840 55320",
    title: "Natural Oil Buffing Transformation on Oak Wood Countertop 🪓✨",
    caption: "Applying 3 coats of food-safe linseed oil to reveal the stunning natural grain patterns of European White Oak.",
    video_url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    thumbnail_url: "https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=800&q=80",
    tags: ["WoodFinish", "OilPolish", "OakWood"],
    applauds_count: 185,
    created_at: new Date(Date.now() - 3600000 * 24).toISOString(),
  }
];

export const listPublicVendorPosts = createServerFn({ method: "GET" })
  .handler(async () => {
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data, error } = await supabaseAdmin
        .from("vendor_posts")
        .select("*, vendor_profiles(id, business_name, owner_name, city, state, phone_number, avatar_url)")
        .order("created_at", { ascending: false });
      
      if (!error && data && data.length > 0) {
        return data.map((p: any) => ({
          ...p,
          business_name: p.vendor_profiles?.business_name || p.business_name || "Verified Workshop",
          owner_name: p.vendor_profiles?.owner_name || p.owner_name || "Master Artisan",
          city: p.vendor_profiles?.city || p.city || "India",
          state: p.vendor_profiles?.state || p.state || "",
          phone_number: p.vendor_profiles?.phone_number || p.phone_number || "",
          avatar_url: p.vendor_profiles?.avatar_url || null,
        }));
      }
    } catch {
      // Fallback
    }
    return INITIAL_SAMPLE_POSTS;
  });

export const listPublicVendorReels = createServerFn({ method: "GET" })
  .handler(async () => {
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { data, error } = await supabaseAdmin
        .from("vendor_reels")
        .select("*, vendor_profiles(id, business_name, owner_name, city, state, phone_number, avatar_url)")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return data.map((r: any) => ({
          ...r,
          business_name: r.vendor_profiles?.business_name || r.business_name || "Verified Workshop",
          owner_name: r.vendor_profiles?.owner_name || r.owner_name || "Master Artisan",
          city: r.vendor_profiles?.city || r.city || "India",
          state: r.vendor_profiles?.state || r.state || "",
          phone_number: r.vendor_profiles?.phone_number || r.phone_number || "",
          avatar_url: r.vendor_profiles?.avatar_url || null,
        }));
      }
    } catch {
      // Fallback
    }
    return INITIAL_SAMPLE_REELS;
  });

