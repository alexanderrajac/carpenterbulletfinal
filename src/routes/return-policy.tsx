import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  RotateCcw,
  ShieldCheck,
  CheckCircle2,
  Clock,
  AlertCircle,
  Truck,
  MessageCircle,
  Phone,
  Mail,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/return-policy")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.carpenterbullet.com/return-policy" }],
    meta: [
      { title: "Return, Refund & Cancellation Policy — CarpenterBullet WoodVerse" },
      {
        name: "description",
        content:
          "Read CarpenterBullet's official Return, Refund, and Service Warranty Policy. 7-day replacement for products, 30-day carpentry workmanship warranty, and transparent UPI/bank refunds.",
      },
      { property: "og:title", content: "Return & Refund Policy — CarpenterBullet" },
      {
        property: "og:description",
        content:
          "7-day replacement on hardware & tools, 30-day workmanship warranty on door-step carpentry services, and transparent refund timelines.",
      },
      {
        name: "keywords",
        content:
          "CarpenterBullet return policy, refund policy, cancellation terms, carpentry service warranty, furniture return India",
      },
    ],
  }),
  component: ReturnPolicyPage,
});

function ReturnPolicyPage() {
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
      <div className="rounded-3xl border border-border/80 bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-transparent p-6 sm:p-10 mb-10 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-700 dark:text-amber-300 mb-3">
              <ShieldCheck className="h-3.5 w-3.5" /> 100% Customer Protection Guarantee
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              Return, Refund & Cancellation Policy
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Last updated: {lastUpdated} • Compliant with Consumer Protection (E-Commerce) Rules, India
            </p>
          </div>
          <div className="shrink-0 flex sm:flex-col gap-2">
            <a
              href="https://wa.me/918248651695?text=Hi%20CarpenterBullet%20Support,%20I%20have%20a%20question%20about%20returns%20or%20refunds"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs sm:text-sm shadow-sm transition-all"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Help (Alexander)
            </a>
          </div>
        </div>

        {/* 3 Value Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 pt-6 border-t border-border/60">
          <div className="flex items-center gap-3 bg-background/60 backdrop-blur-sm p-3.5 rounded-2xl border border-border/50">
            <RotateCcw className="h-5 w-5 text-amber-600 shrink-0" />
            <div>
              <div className="text-xs font-semibold text-foreground">7-Day Replacement</div>
              <div className="text-[11px] text-muted-foreground">For hardware, mosquito nets & catalog items</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-background/60 backdrop-blur-sm p-3.5 rounded-2xl border border-border/50">
            <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
            <div>
              <div className="text-xs font-semibold text-foreground">30-Day Service Warranty</div>
              <div className="text-[11px] text-muted-foreground">Free re-visit if service issues recur</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-background/60 backdrop-blur-sm p-3.5 rounded-2xl border border-border/50">
            <Clock className="h-5 w-5 text-blue-600 shrink-0" />
            <div>
              <div className="text-xs font-semibold text-foreground">3–5 Days Refund</div>
              <div className="text-[11px] text-muted-foreground">Direct to original UPI or Bank Account</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Articles */}
      <article className="prose prose-zinc dark:prose-invert max-w-none space-y-8 text-foreground">
        {/* Intro */}
        <section className="space-y-3">
          <p className="leading-relaxed text-muted-foreground">
            At <strong>CarpenterBullet WoodVerse</strong> (operated by Master Artisan Alexander Raja & Team, Tamil Nadu),
            we build heirloom solid wood furniture and deliver high-precision doorstep carpentry services.
            We take pride in our honest craft, and our return and refund policy is built to be fair, simple, and transparent.
          </p>
        </section>

        {/* Section 1 */}
        <section className="space-y-4 pt-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">
              1
            </div>
            <h2 className="font-display text-2xl font-semibold m-0 text-foreground">
              Physical Products: Hardware, Mosquito Nets & Standard Catalog Items
            </h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            For all standard ready-to-ship products listed in our store (including window mosquito net frames, door fittings,
            hinges, drawer slides, raw timber billets, and small home décor):
          </p>
          <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-2">
            <li>
              <strong>7-Day Replacement Window:</strong> You may request a free replacement or return within <strong>7 calendar days</strong> from the date of confirmed delivery.
            </li>
            <li>
              <strong>Eligible Conditions:</strong>
              <ul className="list-circle pl-5 mt-1 space-y-1">
                <li>Item arrived damaged, defective, or with missing transit components.</li>
                <li>Dimensions or specifications do not match the product page order description.</li>
                <li>Incorrect product model or color was delivered.</li>
              </ul>
            </li>
            <li>
              <strong>Condition for Return:</strong> Products must be in their original condition, unused, with brand tags and original packing materials intact.
            </li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="space-y-4 pt-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">
              2
            </div>
            <h2 className="font-display text-2xl font-semibold m-0 text-foreground">
              Custom & Made-to-Order Solid Wood Furniture
            </h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Our heirloom dining tables, solid teak door frames, custom pooja mandirs, and bespoke sliding wardrobes are handcrafted
            specifically to your custom room measurements:
          </p>
          <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-2">
            <li>
              <strong>24-Hour Cancellation Grace Period:</strong> You can cancel or alter your custom furniture order with a <strong>100% full refund</strong> within <strong>24 hours</strong> of placing the order, before hardwood seasoning and saw cutting starts.
            </li>
            <li>
              <strong>Transit Damage Protection:</strong> All heavy wooden goods are packed in multi-layered protective wooden crates. If your custom furniture sustains any physical damage during freight transit, our master carpenters will visit your location to repair, refinish, or replace the defective unit completely free of charge.
            </li>
            <li>
              <strong>Natural Hardwood Characteristics:</strong> Genuine solid teak, mahogany, and rosewood feature natural grain variations, knots, and slight color nuances. These are natural organic hallmarks of authentic wood and are not deemed defects.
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
              Doorstep Carpentry Services: Cancellation & 30-Day Workmanship Warranty
            </h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We provide Urban Company-style doorstep carpenter bookings across South Chennai, Greater Chennai, and Tamil Nadu:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-3">
            <div className="rounded-2xl border border-border p-4 bg-muted/30">
              <div className="flex items-center gap-2 text-foreground font-semibold text-sm mb-1">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Free Slot Cancellation
              </div>
              <p className="text-xs text-muted-foreground">
                You can reschedule or cancel a booked carpentry visit at zero charge up to <strong>2 hours before</strong> the carpenter arrives at your doorstep.
              </p>
            </div>
            <div className="rounded-2xl border border-border p-4 bg-muted/30">
              <div className="flex items-center gap-2 text-foreground font-semibold text-sm mb-1">
                <ShieldCheck className="h-4 w-4 text-blue-600" /> 30-Day Service Warranty
              </div>
              <p className="text-xs text-muted-foreground">
                Every repair, door alignment, hinge installation, and lock replacement comes with our <strong>30-Day Service Guarantee</strong>. If the exact same issue reoccurs, we send a technician for a free fix.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4 */}
        <section className="space-y-4 pt-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">
              4
            </div>
            <h2 className="font-display text-2xl font-semibold m-0 text-foreground">
              Refund Method & Processing Timeline
            </h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Once a return inspection or cancellation is verified by our team:
          </p>
          <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-2">
            <li>
              <strong>UPI & Net Banking Payments:</strong> Refunds are credited directly back to the original source UPI account or bank account within <strong>3 to 5 business days</strong>.
            </li>
            <li>
              <strong>Debit/Credit Cards:</strong> Credited within <strong>5 to 7 business days</strong> depending on your card issuer bank's settlement cycle.
            </li>
            <li>
              <strong>Cash on Delivery (COD) / Direct Service Payments:</strong> Reimbursed immediately via verified UPI (Google Pay, PhonePe, Paytm) upon approval.
            </li>
          </ul>
        </section>

        {/* Section 5 */}
        <section className="space-y-4 pt-4 border-t border-border">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-sm">
              5
            </div>
            <h2 className="font-display text-2xl font-semibold m-0 text-foreground">
              How to Raise a Return, Replacement, or Warranty Claim
            </h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We don't make you talk to endless automated bots. You can reach our workshop directly:
          </p>

          <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5 space-y-3">
            <div className="flex items-center gap-3 text-sm font-semibold text-foreground">
              <Phone className="h-4 w-4 text-amber-600" /> Direct Founder & Support Helpline:
              <a href="tel:+918248651695" className="text-primary hover:underline font-bold">
                +91 82486 51695
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm font-semibold text-foreground">
              <MessageCircle className="h-4 w-4 text-emerald-600" /> WhatsApp Quick Resolution:
              <a
                href="https://wa.me/918248651695?text=Hi%20CarpenterBullet,%20I%20need%20assistance%20with%20my%20order%20return/refund"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-700 dark:text-emerald-400 hover:underline font-bold"
              >
                Chat on WhatsApp (+91 82486 51695)
              </a>
            </div>
            <div className="flex items-center gap-3 text-sm font-semibold text-foreground">
              <Mail className="h-4 w-4 text-blue-600" /> Official Email:
              <a href="mailto:support@carpenterbullet.com" className="text-primary hover:underline">
                support@carpenterbullet.com
              </a>
            </div>
            <p className="text-xs text-muted-foreground pt-1">
              Please include your <strong>Order ID</strong> or registered phone number along with short photos/video of the issue for immediate same-day processing.
            </p>
          </div>
        </section>

        {/* Section 6 - Grievance */}
        <section className="space-y-3 pt-4 border-t border-border">
          <h3 className="font-display text-lg font-semibold text-foreground">
            Grievance Officer & Workshop Headquarters
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            In accordance with the Information Technology Act 2000 and consumer rules made thereunder:
            <br />
            <strong>Grievance Officer:</strong> Alexander Raja, Founder & Master Artisan
            <br />
            <strong>Workshop & Service Hub:</strong> CarpenterBullet WoodVerse, Villupuram & Chennai Metro Hub, Tamil Nadu 605602, India.
            <br />
            <strong>Working Hours:</strong> Monday – Saturday, 8:00 AM – 8:00 PM IST
          </p>
        </section>
      </article>

      {/* Back to shop footer CTA */}
      <div className="mt-12 pt-8 border-t border-border flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/shop"
          search={{ category: "all" }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          Explore All Furniture & Products →
        </Link>
        <Link
          to="/services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
        >
          Book Doorstep Carpentry Services →
        </Link>
      </div>
    </div>
  );
}
