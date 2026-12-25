import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Building2,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Phone,
  MessageCircle,
  Copy,
  Check,
  Sparkles,
  MapPin,
  Wrench,
  Star,
  ArrowLeft,
  Users,
} from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/apartments")({
  head: () => {
    const canonicalUrl = "https://www.carpenterbullet.com/apartments";
    const title = "Apartment & Gated Community Carpentry Partner | 20-Min Priority | CarpenterBullet";
    const description =
      "Official doorstep carpentry, mosquito net fitting & hardware repair partner for Chennai gated apartments (Casagrand, Akshaya, Appaswamy, Hiranandani, Puravankara). 15% Resident Discount & 20-min arrival.";
    return {
      links: [{ rel: "canonical", href: canonicalUrl }],
      meta: [
        { title },
        { name: "description", content: description },
        {
          name: "keywords",
          content:
            "apartment carpenter Chennai, gated community carpentry service Tamil Nadu, society mosquito net fitting Tambaram Vandalur OMR, RWA carpenter AMC Chennai",
        },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: canonicalUrl },
      ],
    };
  },
  component: ApartmentsPartnerPage,
});

const SAMPLE_COMMUNITIES = [
  "Casagrand Communities (Perungalathur / OMR / Pallavaram)",
  "Akshaya Homes & Apartments (GST / Guduvanchery / OMR)",
  "Appaswamy Real Estates Flats (Tambaram / Velachery / Adyar)",
  "Hiranandani / Olympia / DLF Communities (OMR & Guindy)",
  "Puravankara / Mahindra World City Townships",
  "Independent RWAs & Apartment Associations across Chennai",
];

const WHATSAPP_RESIDENT_TEMPLATE = `Hi neighbors! Sharing a reliable 20-min doorstep carpenter & hardware repair contact for our apartment:

*CarpenterBullet — Master Carpenter Alexander Raja*
✅ Door jamming, Godrej lock repair, bathroom door swelling
✅ Sliding wardrobe channel & hinge replacement
✅ Window & balcony pleated/magnetic mosquito nets
✅ IKEA/Amazon furniture assembly & custom woodwork

💰 Transparent rate card from ₹89 • 15% Community Priority Discount • 30-Day Warranty
📸 Snap a photo & WhatsApp for 2-min price estimate: https://wa.me/918248651695
🌐 View rates: https://www.carpenterbullet.com/apartments`;

function ApartmentsPartnerPage() {
  const [copied, setCopied] = useState(false);
  const [societyName, setSocietyName] = useState("");
  const [areaName, setAreaName] = useState("Tambaram / Vandalur / Perungalathur");
  const [flatsCount, setFlatsCount] = useState("100 - 300 Flats");
  const [contactPhone, setContactPhone] = useState("");

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(WHATSAPP_RESIDENT_TEMPLATE);
    setCopied(true);
    toast.success("Copied! Paste directly into your Apartment WhatsApp Group.");
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSocietyInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!societyName.trim()) {
      toast.error("Please enter your Apartment / Society name");
      return;
    }
    const msg = `Hello Master Carpenter Raja! I would like to register our Apartment Community for Priority 20-Min Carpentry & Mosquito Net Partner Rates:\n\n🏢 Apartment Name: ${societyName}\n📍 Locality: ${areaName}\n🏠 Flats Count: ${flatsCount}\n📞 Contact Phone: ${contactPhone || "Not provided"}\n\nPlease share the Resident Priority Rate Card & Association poster.`;
    window.open(`https://wa.me/918248651695?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Gated Community & Apartment Priority Carpentry Partner Program",
    "provider": {
      "@type": "LocalBusiness",
      "name": "CarpenterBullet WoodVerse",
      "telephone": "+918248651695",
      "priceRange": "₹89 - ₹4800",
    },
    "areaServed": "Chennai Metro, GST Corridor, OMR, ECR & South Chennai",
    "description":
      "20-minute doorstep emergency carpentry, sliding wardrobe repairs, and bulk mosquito net installation for gated apartment communities.",
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-amber-950 via-zinc-900 to-black py-14 px-4 border-b border-zinc-800">
        <div className="max-w-5xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-amber-400 transition-colors mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
          </Link>

          <div className="space-y-4 max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
              <Building2 className="h-3.5 w-3.5" /> South Chennai & OMR Gated Communities
            </span>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Apartment & RWA Priority Carpentry Partner
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-light">
              No more waiting days for local carpenters or paying Urban Company high visit charges. Register your apartment community for{" "}
              <strong className="text-amber-400 font-semibold">20-minute doorstep arrival</strong>,{" "}
              <strong className="text-emerald-400 font-semibold">15% resident priority discount</strong>, and verified master craftsmen.
            </p>

            <div className="flex flex-wrap gap-3 pt-3">
              <a
                href="https://wa.me/918248651695?text=Hello%20Master%20Carpenter%20Raja!%20I%20want%20to%20book%20a%20priority%20apartment%20carpenter%20visit."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black text-sm px-6 py-3.5 rounded-full shadow-lg transition active:scale-95"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp Society Dispatch
              </a>
              <a
                href="tel:8248651695"
                className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm px-6 py-3.5 rounded-full shadow-lg transition active:scale-95"
              >
                <Phone className="h-4 w-4" /> Call +91 82486 51695
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 py-12 space-y-12">
        {/* 3 Community Benefits */}
        <section className="grid gap-4 sm:grid-cols-3">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-2">
            <Clock className="h-7 w-7 text-amber-400" />
            <h2 className="font-display text-lg font-bold text-white">20-Min Priority Arrival</h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Dedicated mobile carpenter crew stationed along GST Road, Tambaram, Vandalur & OMR with common spare hinges and locks on hand.
            </p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-2">
            <Sparkles className="h-7 w-7 text-emerald-400" />
            <h2 className="font-display text-lg font-bold text-white">15% Group & RWA Savings</h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Zero travel fees and special bulk resident rates when multiple flats book mosquito nets, sliding channels, or modular repairs.
            </p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 space-y-2">
            <ShieldCheck className="h-7 w-7 text-blue-400" />
            <h2 className="font-display text-lg font-bold text-white">Security-Verified Crew</h2>
            <p className="text-xs text-zinc-400 leading-relaxed">
              ID-verified master artisans compliant with MyGate & NoBrokerHood apartment visitor check-in protocols + 30-day warranty.
            </p>
          </div>
        </section>

        {/* Viral WhatsApp Group Share Box + RWA Registration Form */}
        <section className="grid gap-8 lg:grid-cols-2">
          {/* 1-Click Share for Resident WhatsApp Groups */}
          <div className="bg-zinc-900 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400">
              <Users className="h-3.5 w-3.5" /> Share in Your Apartment WhatsApp Group
            </div>
            <h2 className="font-display text-xl font-bold text-white">
              Help Your Neighbors Find a Trusted Carpenter in 1 Click
            </h2>
            <p className="text-xs text-zinc-400">
              Copy this ready-to-share resident message and post it in your building MyGate / WhatsApp community group:
            </p>
            <pre className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 text-[11px] text-zinc-300 whitespace-pre-wrap font-sans leading-relaxed max-h-60 overflow-y-auto">
              {WHATSAPP_RESIDENT_TEMPLATE}
            </pre>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleCopyMessage}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer transition active:scale-95"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? "Copied to Clipboard!" : "Copy Group Message"}
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(WHATSAPP_RESIDENT_TEMPLATE)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold transition"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" /> Forward via WhatsApp
              </a>
            </div>
          </div>

          {/* Register Apartment / Society */}
          <form
            onSubmit={handleSocietyInquiry}
            className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-4"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-400">
              <Building2 className="h-3.5 w-3.5" /> RWA & Facility Manager Form
            </div>
            <h2 className="font-display text-xl font-bold text-white">
              Register Your Apartment Community
            </h2>
            <p className="text-xs text-zinc-400">
              Get priority society noticeboard flyers, MyGate pre-approval IDs & discounted resident rate cards.
            </p>

            <div className="space-y-3 pt-1">
              <div>
                <label className="text-xs text-zinc-300 font-semibold block mb-1">Apartment / Society Name *</label>
                <input
                  required
                  value={societyName}
                  onChange={(e) => setSocietyName(e.target.value)}
                  placeholder="e.g. Casagrand Crescendo / Akshaya Today"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs text-zinc-300 font-semibold block mb-1">Area / Corridor</label>
                <input
                  value={areaName}
                  onChange={(e) => setAreaName(e.target.value)}
                  placeholder="e.g. Perungalathur, Tambaram, Velachery, OMR"
                  className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-zinc-300 font-semibold block mb-1">Number of Flats</label>
                  <select
                    value={flatsCount}
                    onChange={(e) => setFlatsCount(e.target.value)}
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-xs text-white outline-none focus:border-amber-500"
                  >
                    <option>Under 50 Flats</option>
                    <option>50 - 100 Flats</option>
                    <option>100 - 300 Flats</option>
                    <option>300 - 1,000+ Flats</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-zinc-300 font-semibold block mb-1">Contact Number</label>
                  <input
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+91 98..."
                    className="w-full rounded-xl border border-zinc-700 bg-zinc-950 px-3 py-2.5 text-xs text-white outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-black text-sm py-3 shadow-lg transition cursor-pointer active:scale-95"
              >
                Request Priority Society Partner Kit on WhatsApp →
              </button>
            </div>
          </form>
        </section>

        {/* Covered Communities & Quick Links */}
        <section className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-6 sm:p-8 space-y-4">
          <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <MapPin className="h-4 w-4 text-amber-400" /> Communities We Actively Serve Across Chennai
          </h3>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {SAMPLE_COMMUNITIES.map((item) => (
              <div key={item} className="flex items-center gap-2 text-xs text-zinc-300">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="pt-4 border-t border-zinc-800 flex flex-wrap gap-3">
            <Link to="/carpenters/near-me" className="text-xs font-semibold text-amber-400 hover:underline">
              Explore Carpenters Near Me →
            </Link>
            <Link to="/projects" className="text-xs font-semibold text-emerald-400 hover:underline">
              View Real Completed Work →
            </Link>
            <Link to="/services" className="text-xs font-semibold text-zinc-300 hover:underline">
              Full Urban Carpentry Rate Card →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
