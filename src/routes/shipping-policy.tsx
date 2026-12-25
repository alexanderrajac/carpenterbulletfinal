import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Truck,
  ShieldCheck,
  Clock,
  Package,
  MapPin,
  MessageCircle,
  Phone,
  Mail,
  Box,
} from "lucide-react";

export const Route = createFileRoute("/shipping-policy")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.carpenterbullet.com/shipping-policy" }],
    meta: [
      { title: "Shipping & Delivery Policy — CarpenterBullet WoodVerse" },
      {
        name: "description",
        content:
          "Read CarpenterBullet's official Shipping & Delivery Policy. Pan-India wooden crate shipping, 30-min doorstep arrival in Chennai, live freight tracking, and transparent dispatch timelines.",
      },
      { property: "og:title", content: "Shipping & Delivery Policy — CarpenterBullet" },
      {
        property: "og:description",
        content:
          "Learn how CarpenterBullet delivers handcrafted solid wood furniture, hardware, mosquito nets, and doorstep carpentry services safely across India.",
      },
      {
        name: "keywords",
        content:
          "CarpenterBullet shipping policy, furniture delivery Chennai, pan India wood shipping, delivery charges, freight tracking",
      },
    ],
  }),
  component: ShippingPolicyPage,
});

function ShippingPolicyPage() {
  const lastUpdated = "November 18, 2026";

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="h-4 w-4" /> Back to workshop
      </Link>

      {/* Header Banner */}
      <div className="rounded-3xl border border-border/80 bg-gradient-to-br from-emerald-500/10 via-emerald-500/5 to-transparent p-6 sm:p-10 mb-10 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 mb-3">
              <Truck className="h-3.5 w-3.5" /> Safe Wooden Crate & Doorstep Delivery
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Shipping & Delivery Policy
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Last updated: {lastUpdated} • Clear transit timelines across Tamil Nadu & India
            </p>
          </div>
          <div className="shrink-0 flex sm:flex-col gap-2">
            <a
              href="https://wa.me/918248651695?text=Hi%20CarpenterBullet%20Support,%20I%20have%20a%20question%20about%20order%20delivery%20and%20shipping"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs sm:text-sm shadow-sm transition-all"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Tracking Help
            </a>
          </div>
        </div>

        {/* 3 Value Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 pt-6 border-t border-border/60">
          <div className="flex items-center gap-3 bg-background/60 backdrop-blur-sm p-3.5 rounded-2xl border border-border/50">
            <Clock className="h-5 w-5 text-emerald-600 shrink-0" />
            <div>
              <div className="text-xs font-semibold text-foreground">Fast Dispatch</div>
              <div className="text-[11px] text-muted-foreground">24–48 hrs for hardware & nets</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-background/60 backdrop-blur-sm p-3.5 rounded-2xl border border-border/50">
            <Box className="h-5 w-5 text-amber-600 shrink-0" />
            <div>
              <div className="text-xs font-semibold text-foreground">Wooden Crate Packing</div>
              <div className="text-[11px] text-muted-foreground">Zero scratch transit protection</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-background/60 backdrop-blur-sm p-3.5 rounded-2xl border border-border/50">
            <MapPin className="h-5 w-5 text-blue-600 shrink-0" />
            <div>
              <div className="text-xs font-semibold text-foreground">Pan-India Freight</div>
              <div className="text-[11px] text-muted-foreground">Coverage across 19,000+ pincodes</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Articles */}
      <article className="prose prose-zinc dark:prose-invert max-w-none space-y-8 text-foreground">
        {/* Section 1 */}
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">
              1
            </div>
            <h2 className="font-display text-2xl font-semibold m-0 text-foreground">
              Order Dispatch & Delivery Timelines
            </h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            CarpenterBullet supplies both off-the-shelf woodworking accessories and made-to-order artisanal furniture.
            Timelines depend on the nature of the product:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse border border-border">
              <thead>
                <tr className="bg-muted/50 border-b border-border">
                  <th className="p-3 font-semibold text-foreground">Category</th>
                  <th className="p-3 font-semibold text-foreground">Processing / Crafting Time</th>
                  <th className="p-3 font-semibold text-foreground">Estimated Delivery</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-muted-foreground">
                <tr>
                  <td className="p-3 font-medium text-foreground">Doorstep Carpentry Services</td>
                  <td className="p-3">Immediate automated assignment</td>
                  <td className="p-3 text-emerald-600 font-semibold">20–60 mins in Chennai (or chosen time slot)</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-foreground">Hardware, Tools & Mosquito Net Kits</td>
                  <td className="p-3">24 to 48 hours dispatch</td>
                  <td className="p-3">2 to 4 business days</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-foreground">Raw Timber Billets & Slabs</td>
                  <td className="p-3">48 hours cutting & planed prep</td>
                  <td className="p-3">3 to 6 business days (Regional freight)</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-foreground">Custom Handcrafted Furniture (Teak/Rosewood)</td>
                  <td className="p-3">7 to 14 days hand-carving & seasoning</td>
                  <td className="p-3">White-glove doorstep delivery on completion</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 2 */}
        <section className="space-y-4 pt-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">
              2
            </div>
            <h2 className="font-display text-2xl font-semibold m-0 text-foreground">
              Shipping Rates & Delivery Charges
            </h2>
          </div>
          <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-2">
            <li>
              <strong>Free Standard Delivery:</strong> Applicable on all hardware, tools, and accessories orders above <strong>₹999</strong> across South India.
            </li>
            <li>
              <strong>Standard Orders (Below ₹999):</strong> Flat nominal packing and courier charge of <strong>₹79 to ₹149</strong> depending on pincode distance.
            </li>
            <li>
              <strong>Heavy Hardwood Furniture & Timber Slabs:</strong> Delivered via specialized regional freight logistics. Shipping costs are computed transparently during checkout based on weight and destination distance.
            </li>
          </ul>
        </section>

        {/* Section 3 */}
        <section className="space-y-4 pt-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">
              3
            </div>
            <h2 className="font-display text-2xl font-semibold m-0 text-foreground">
              Heavy Freight Packaging & Transit Insurance
            </h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We understand how important heirloom wood is to your home. Every large wooden furniture piece undergoes a 4-tier packaging standard:
          </p>
          <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1">
            <li><strong>Layer 1:</strong> Anti-moisture bubble & foam wrap to preserve hand-rubbed oil and lacquer finishes.</li>
            <li><strong>Layer 2:</strong> Heavy-duty corner edge-protectors preventing pressure dents.</li>
            <li><strong>Layer 3:</strong> 7-ply corrugated outer carton sleeve.</li>
            <li><strong>Layer 4:</strong> Reinforced external solid wood crate skeleton for interstate freight.</li>
          </ul>
          <p className="text-xs text-muted-foreground pt-1">
            All furniture consignments include <strong>100% Comprehensive Transit Insurance</strong> against loss or vehicular damage.
          </p>
        </section>

        {/* Section 4 */}
        <section className="space-y-4 pt-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">
              4
            </div>
            <h2 className="font-display text-2xl font-semibold m-0 text-foreground">
              Delivery Tracking & Support Contact
            </h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Upon order dispatch, you will receive an automated tracking link via SMS/WhatsApp with live courier tracking.
          </p>
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5 space-y-2 text-sm text-foreground">
            <div className="font-semibold">Need urgent delivery tracking updates?</div>
            <div>
              WhatsApp Master Artisan Alexander Raja:{" "}
              <a
                href="https://wa.me/918248651695?text=Hi%20CarpenterBullet,%20I%20would%20like%20to%20track%20my%20delivery"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 dark:text-emerald-400 font-bold hover:underline"
              >
                +91 82486 51695
              </a>
            </div>
            <div>
              Support Email:{" "}
              <a href="mailto:support@carpenterbullet.com" className="text-primary hover:underline">
                support@carpenterbullet.com
              </a>
            </div>
          </div>
        </section>
      </article>

      {/* Back to shop footer CTA */}
      <div className="mt-12 pt-8 border-t border-border flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/return-policy"
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          View Return & Refund Policy →
        </Link>
        <Link
          to="/shop"
          search={{ category: "all" }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:underline"
        >
          Browse Wood Store →
        </Link>
      </div>
    </div>
  );
}
