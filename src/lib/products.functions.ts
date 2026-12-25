import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { Resend } from "resend";
import { serverCache } from "@/lib/server-cache";

export const listCategories = createServerFn({ method: "GET" }).handler(async () => {
  const cached = serverCache.get<any[]>("categories");
  if (cached) return cached;

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.from("categories").select("*").order("name");
  if (error) throw new Error(error.message);
  return serverCache.set("categories", data ?? [], 3600);
});

export const listProducts = createServerFn({ method: "GET" })
  .inputValidator((input: { category?: string; search?: string; featured?: boolean; includeUnapproved?: boolean }) =>
    z
      .object({
        category: z.string().optional(),
        search: z.string().optional(),
        featured: z.boolean().optional(),
        includeUnapproved: z.boolean().optional(),
      })
      .parse(input),
  )
  .handler(async ({ data }) => {
    const cacheKey = `products:${JSON.stringify(data)}`;
    const cached = serverCache.get<any[]>(cacheKey);
    if (cached) return cached;

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    let q = supabaseAdmin
      .from("products")
      .select("*, categories(slug, name), vendor_profiles(id, business_name), vendor_offers(*, vendor_profiles(id, business_name))")
      .order("created_at", { ascending: false });
    
    if (!data.includeUnapproved) {
      q = q.eq("is_approved", true);
    }
    
    if (data.featured) q = q.eq("featured", true);
    if (data.search) q = q.ilike("name", `%${data.search}%`);
    if (data.category && data.category !== "all") {
      const { data: cat } = await supabaseAdmin
        .from("categories")
        .select("id")
        .eq("slug", data.category)
        .maybeSingle();
      if (cat) q = q.eq("category_id", cat.id);
    }
    const { data: rows, error } = await q;
    if (error) throw new Error(error.message);
    
    // Map virtual price_cents (lowest offer) and stock (total stock)
    const result = (rows ?? []).map((p: any) => {
      const offers = p.vendor_offers || [];
      const activeOffers = offers.filter((o: any) => o.is_active);
      const minPrice = activeOffers.length > 0 
        ? Math.min(...activeOffers.map((o: any) => o.price_cents)) 
        : (p.price_cents ?? 0);
      const totalStock = activeOffers.length > 0
        ? activeOffers.reduce((sum: number, o: any) => sum + o.stock, 0)
        : (p.stock ?? 0);
      return {
        ...p,
        price_cents: minPrice,
        stock: totalStock,
      };
    });

    return serverCache.set(cacheKey, result, 1800);
  });

export const getProduct = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) => z.object({ slug: z.string() }).parse(input))
  .handler(async ({ data }) => {
    const cacheKey = `product:${data.slug}`;
    const cached = serverCache.get<any>(cacheKey);
    if (cached) return cached;

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("products")
      .select("*, categories(slug, name), vendor_profiles(id, business_name, city, state), vendor_offers(*, vendor_profiles(id, business_name, city, state))")
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!row) return null;

    const offers = row.vendor_offers || [];
    const activeOffers = offers.filter((o: any) => o.is_active);
    const minPrice = activeOffers.length > 0 
      ? Math.min(...activeOffers.map((o: any) => o.price_cents)) 
      : (row.price_cents ?? 0);
    const totalStock = activeOffers.length > 0
      ? activeOffers.reduce((sum: number, o: any) => sum + o.stock, 0)
      : (row.stock ?? 0);

    const result = {
      ...row,
      price_cents: minPrice,
      stock: totalStock,
    };

    return serverCache.set(cacheKey, result, 120);
  });

const OrderInput = z.object({
  items: z
    .array(
      z.object({
        product_id: z.string().uuid(),
        quantity: z.number().int().min(1).max(100),
        customizations: z.any().optional(),
        vendor_id: z.string().uuid().nullable().optional(),
      }),
    )
    .min(1)
    .max(50),
  shipping: z.object({
    full_name: z.string().min(1).max(120),
    address: z.string().min(1).max(240),
    city: z.string().min(1).max(120),
    postal_code: z.string().min(1).max(20),
    country: z.string().min(1).max(80),
    phone_number: z.string().min(1).max(20),
    payment_method: z.string().optional(),
    upi_id: z.string().optional(),
    upi_utr: z.string().optional(),
  }),
});

export const createOrder = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: z.infer<typeof OrderInput>) => OrderInput.parse(input))
  .handler(async ({ data, context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const ids = data.items.map((i) => i.product_id);

    // Fetch vendor offers for these products
    const { data: offers, error: oErr } = await supabaseAdmin
      .from("vendor_offers")
      .select("price_cents, stock, vendor_id, products(id, name, image_url)")
      .in("product_id", ids);
    if (oErr || !offers) throw new Error(oErr?.message ?? "Offers not found");

    let total = 0;
    const lineItems = data.items.map((i) => {
      // Find the specific offer matching the item's product and selected vendor
      const offer = offers.find(
        (x) => x.products?.id === i.product_id && x.vendor_id === (i.vendor_id || null)
      );
      if (!offer || !offer.products) throw new Error(`Product offer unavailable for product ${i.product_id}`);

      const p = offer.products;
      let price = offer.price_cents;
      let name = p.name;

      let customNameString = "";

      if (i.customizations && Object.keys(i.customizations).length > 0) {
        Object.entries(i.customizations).forEach(([k, val]: [string, any]) => {
          if (val.price_modifier_cents) {
            price += val.price_modifier_cents;
          }
          customNameString += `${k}: ${val.label}, `;
        });
        customNameString = customNameString.slice(0, -2);
        name = `${p.name} (${customNameString})`;
      }

      if (offer.stock < i.quantity) {
        throw new Error(`Insufficient stock for ${p.name}`);
      }

      total += price * i.quantity;
      return {
        product_id: p.id,
        quantity: i.quantity,
        unit_price_cents: price,
        product_name: name,
        product_image_url: p.image_url,
        customizations: i.customizations || null,
        vendor_id: offer.vendor_id,
      };
    });

    const { data: order, error: orderErr } = await context.supabase
      .from("orders")
      .insert({
        user_id: context.userId,
        total_cents: total,
        status: "pending",
        shipping_address: data.shipping,
      })
      .select()
      .single();
    if (orderErr || !order) throw new Error(orderErr?.message ?? "Failed to create order");

    const { error: iErr } = await context.supabase
      .from("order_items")
      .insert(lineItems.map((li) => ({ ...li, order_id: order.id })));
    if (iErr) throw new Error(iErr.message);

    // Decrement stock in vendor_offers
    for (const item of data.items) {
      const offer = offers.find(
        (x) => x.products?.id === item.product_id && x.vendor_id === (item.vendor_id || null)
      );
      if (offer) {
        const { error: stockErr } = await supabaseAdmin
          .from("vendor_offers")
          .update({ stock: Math.max(0, offer.stock - item.quantity) })
          .eq("product_id", item.product_id)
          .eq("vendor_id", (item.vendor_id || null) as any);
        if (stockErr) {
          console.error(`Failed to update stock for product ${item.product_id}:`, stockErr.message);
        }
      }
    }

    let emailStatus = "sent";
    try {
        const RESEND_API_KEY = process.env.RESEND_API_KEY;
        const RESEND_FROM_EMAIL = process.env.RESEND_FROM_EMAIL || "no-reply@carpenterbullet.com";
        const ADMIN_EMAIL = process.env.ADMIN_EMAIL; // e.g. personal gmail for notifications

        // Claims contains the user's email since they are authenticated via Supabase
        const userEmail = context.claims?.email;
        const emailsTo = [];
        if (userEmail) emailsTo.push(userEmail);
        if (ADMIN_EMAIL) emailsTo.push(ADMIN_EMAIL);

        if (RESEND_API_KEY && emailsTo.length > 0) {
          const resend = new Resend(RESEND_API_KEY);
          const res = await resend.emails.send({
            from: `CarpenterBullet <${RESEND_FROM_EMAIL}>`,
            to: emailsTo,
            subject: `Order Confirmed: #${order.id.slice(0, 8)}`,
            html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
              <h2>Thank you for your order!</h2>
              <p>Your order has been received and is currently <strong>Pending Verification</strong>.</p>
              <p><strong>Order ID:</strong> ${order.id}</p>
              <p><strong>Total Payable:</strong> ₹${Math.round(total / 100)}</p>
              <hr style="border: 1px solid #eaeaea; my-4;" />
              <h3>Shipping Address:</h3>
              <p>
                ${data.shipping.full_name}<br/>
                ${data.shipping.address}<br/>
                ${data.shipping.city}, ${data.shipping.postal_code}<br/>
                ${data.shipping.country}<br/>
                Phone: ${data.shipping.phone_number}
              </p>
              <hr style="border: 1px solid #eaeaea; my-4;" />
              <h3>Items Ordered:</h3>
              <ul style="list-style: none; padding: 0;">
                ${lineItems.map(li => `
                  <li style="margin-bottom: 10px;">
                    <strong>${li.product_name}</strong> &times; ${li.quantity}<br/>
                    <span style="color: #666;">Price: ₹${Math.round(li.unit_price_cents / 100)}</span>
                  </li>
                `).join('')}
              </ul>
              <hr style="border: 1px solid #eaeaea; my-4;" />
              <p><strong>Payment Method:</strong> UPI QR Code</p>
              <p><strong>UPI UTR / Ref No:</strong> ${data.shipping.upi_utr || 'N/A'}</p>
              <br/>
              <p style="color: #666; font-size: 12px;">We will process your order as soon as the payment is verified.</p>
            </div>
            `,
          });
          if (res.error) {
            emailStatus = `failed: ${res.error.message}`;
          }
        } else {
          emailStatus = "failed: RESEND_API_KEY missing or no emails to send to";
        }
    } catch (e: any) {
      console.error("Failed to send order confirmation email:", e);
      emailStatus = `failed: ${e.message}`;
    }

    return { orderId: order.id, total, emailStatus };
  });

export const listMyOrders = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("orders")
      .select("*, order_items(*, vendor_profiles(id, business_name, city, state))")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return data ?? [];
  });

export const getMyRoles = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data } = await context.supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", context.userId);
    const roles: string[] = (data ?? []).map((r) => r.role);

    // Identify delegated subadmins (e.g. catalog managers)
    const subadminEmails = (process.env.SUBADMIN_EMAILS || "venkat63740@gmail.com")
      .split(",")
      .map((e) => e.trim().toLowerCase());

    const { data: userData } = await context.supabase.auth.getUser();
    const userEmail = userData?.user?.email?.toLowerCase();

    if (userEmail && subadminEmails.includes(userEmail)) {
      if (!roles.includes("subadmin")) {
        roles.push("subadmin");
      }
    }

    return roles;
  });

export const checkAdminExists = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { count } = await supabaseAdmin
    .from("user_roles")
    .select("id", { count: "exact", head: true })
    .eq("role", "admin");
  return { exists: (count ?? 0) > 0 };
});

const VendorRegisterInput = z.object({
  business_name: z.string().min(2).max(100),
  owner_name: z.string().min(2).max(100),
  phone_number: z.string().min(10).max(20),
  workshop_address: z.string().min(5).max(300),
  city: z.string().min(2).max(100),
  state: z.string().min(2).max(100),
  upi_payout_id: z.string().min(5).max(100),
  bio: z.string().max(1000).optional(),
});

export const registerVendor = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: z.infer<typeof VendorRegisterInput>) => VendorRegisterInput.parse(input))
  .handler(async ({ data, context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // 1. Insert into vendor_profiles
    const { error: profileErr } = await supabaseAdmin
      .from("vendor_profiles")
      .insert({
        id: context.userId,
        business_name: data.business_name,
        owner_name: data.owner_name,
        phone_number: data.phone_number,
        workshop_address: data.workshop_address,
        city: data.city,
        state: data.state,
        upi_payout_id: data.upi_payout_id,
        bio: data.bio || null,
        is_approved: false
      });
    if (profileErr) throw new Error(profileErr.message);

    // 2. Grant vendor role
    const { error: roleErr } = await supabaseAdmin
      .from("user_roles")
      .insert({
        user_id: context.userId,
        role: "vendor"
      });
    if (roleErr && roleErr.code !== "23505") {
      throw new Error(roleErr.message);
    }

    return { success: true };
  });

export const getVendorProfile = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("vendor_profiles")
      .select("*")
      .eq("id", context.userId)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data;
  });

export const listVendorOrders = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("order_items")
      .select("*, orders(*)")
      .eq("vendor_id", context.userId)
      .order("id", { ascending: false });
    if (error) throw new Error(error.message);
    return data ?? [];
  });

export const updateVendorOrderItemStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { itemId: string; status: string }) =>
    z.object({ itemId: z.string().uuid(), status: z.string() }).parse(input)
  )
  .handler(async ({ data, context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    
    // Check if user is an admin
    const { data: adminRole } = await supabaseAdmin
      .from("user_roles")
      .select("role")
      .eq("user_id", context.userId)
      .eq("role", "admin")
      .maybeSingle();
    const isAdmin = !!adminRole;

    let query = context.supabase
      .from("order_items")
      .update({ fulfillment_status: data.status })
      .eq("id", data.itemId);

    if (!isAdmin) {
      query = query.eq("vendor_id", context.userId);
    }

    const { error } = await query;
    if (error) throw new Error(error.message);
    return { success: true };
  });

export const listPublicVendors = createServerFn({ method: "GET" }).handler(async () => {
  const cached = serverCache.get<any[]>("public_vendors");
  if (cached) return cached;

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin
    .from("vendor_profiles")
    .select("id, business_name, owner_name, city, state, bio, avatar_url")
    .eq("is_approved", true)
    .order("business_name");
  if (error) throw new Error(error.message);
  return serverCache.set("public_vendors", data ?? [], 180);
});


