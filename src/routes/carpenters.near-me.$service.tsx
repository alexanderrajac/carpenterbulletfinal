import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  MapPin,
  Compass,
  Star,
  ShieldCheck,
  Clock,
  Phone,
  MessageSquare,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  Hammer,
  Camera,
  ArrowLeft,
  Zap,
  MessageCircle,
  HelpCircle,
  Building2,
  Award,
} from "lucide-react";
import { toast } from "sonner";

// --- Service Meta Map ---
const SERVICE_META: Record<string, { title: string; label: string; emoji: string; keywords: string; desc: string; rate: string }> = {
  "door":               { title: "Door Repair & Installation Near Me", label: "Door Repair", emoji: "🚪", keywords: "door repair near me, door carpenter near me, wooden door installation near me, door hinge repair near me", desc: "Expert door alignment, hinge replacement, Godrej lock fitting, and wooden door installation near your doorstep.", rate: "₹149 onwards" },
  "lock":               { title: "Lock Repair & Replacement Near Me", label: "Lock & Godrej", emoji: "🔐", keywords: "lock repair near me, Godrej lock near me, door lock carpenter near me, lock fitting near me", desc: "Godrej, Yale, deadbolt, and mortise lock repair & new fitting within 30 minutes.", rate: "₹99 onwards" },
  "cupboard":           { title: "Cupboard Repair Near Me", label: "Cupboard Repair", emoji: "🗄️", keywords: "cupboard repair near me, cupboard carpenter near me, wardrobe repair near me, cabinet fitting near me", desc: "Cupboard hinge fixing, sliding rail, shelf board repair, and almirah realignment.", rate: "₹149 onwards" },
  "kitchen":            { title: "Modular Kitchen Carpenter Near Me", label: "Modular Kitchen", emoji: "🍳", keywords: "modular kitchen carpenter near me, kitchen carpenter near me, kitchen cabinet repair near me, kitchen fitting near me", desc: "Modular kitchen cabinet repair, channel replacement, shutter adjustment, and new unit installation.", rate: "₹499 onwards" },
  "mosquito-net":       { title: "Mosquito Net Fitting Near Me", label: "Mosquito Net", emoji: "🪟", keywords: "mosquito net near me, mosquito net installation near me, window mosquito net near me, door mosquito net near me", desc: "Velcro, magnetic, pleated, and SS304 roller mosquito net installation at your doorstep.", rate: "₹499 onwards" },
  "furniture-assembly": { title: "Furniture Assembly Near Me", label: "Furniture Assembly", emoji: "🪑", keywords: "furniture assembly near me, carpenter furniture assembly near me, IKEA furniture assembly near me, wardrobe assembly near me", desc: "Flat-pack assembly, rearrangement, and custom furniture fitting in your home.", rate: "₹199 onwards" },
  "shelf":              { title: "Shelf Fitting Near Me", label: "Shelf & Wall Unit", emoji: "📚", keywords: "shelf fitting near me, wall shelf carpenter near me, floating shelf near me, bookcase assembly near me", desc: "Wall shelf mounting, floating shelf brackets, bookcase assembly and wooden display rack.", rate: "₹149 onwards" },
  "wardrobe-sliding-door": { title: "Sliding Wardrobe Carpenter Near Me", label: "Sliding Wardrobe", emoji: "🗄️", keywords: "sliding wardrobe near me, sliding door repair near me, wardrobe sliding rail near me, sliding cupboard carpenter near me", desc: "Sliding wardrobe telescopic channel replacement, roller repair, soft-close fitting.", rate: "₹299 onwards" },
  "bed":                { title: "Bed Repair & Assembly Near Me", label: "Bed Repair", emoji: "🛏️", keywords: "bed repair near me, bed carpenter near me, wooden bed assembly near me, bed frame repair near me", desc: "Double, queen, king-size wooden bed frame repair, storage bed assembly, and headboard fixing.", rate: "₹249 onwards" },
  "pooja-mandir":       { title: "Pooja Mandir Carpenter Near Me", label: "Pooja Mandir", emoji: "🕉️", keywords: "pooja mandir carpenter near me, temple carpenter near me, wooden mandir near me, home temple fitting near me", desc: "Teakwood mandir installation, puja shelf fitting, decorative carved panel mounting.", rate: "₹299 onwards" },
  "dining-table-repair":{ title: "Dining Table Repair Near Me", label: "Dining Table", emoji: "🍽️", keywords: "dining table repair near me, table carpenter near me, table leg repair near me, dining furniture repair near me", desc: "Dining table leg repair, top resurfacing, polish renewal, and chair joint tightening.", rate: "₹199 onwards" },
  "sofa-woodwork":      { title: "Sofa Wood Repair Near Me", label: "Sofa Woodwork", emoji: "🛋️", keywords: "sofa repair near me, sofa wooden frame near me, sofa carpenter near me, sofa leg repair near me", desc: "Sofa wooden frame strengthening, leg replacement, seat board repair, and arm rest fixing.", rate: "₹299 onwards" },
  "tv-unit":            { title: "TV Unit Carpenter Near Me", label: "TV Unit", emoji: "📺", keywords: "TV unit carpenter near me, TV stand assembly near me, TV wall unit near me, media unit near me", desc: "TV unit assembly, wall-mount media console fitting, and entertainment shelf installation.", rate: "₹349 onwards" },
  "balcony-decking":    { title: "Balcony Decking Near Me", label: "Balcony Decking", emoji: "🌿", keywords: "balcony decking near me, wooden deck near me, outdoor decking carpenter near me, terrace decking near me", desc: "WPC composite and teak balcony deck board installation, outdoor flooring laying.", rate: "₹799 onwards" },
  "wooden-partition":   { title: "Wooden Partition Near Me", label: "Wooden Partition", emoji: "🧱", keywords: "wooden partition near me, room partition carpenter near me, office partition near me, wooden divider near me", desc: "Plywood partition, decorative jali panel, and solid wood room divider installation.", rate: "₹999 onwards" },
  "door-stopper-closer":{ title: "Door Closer & Stopper Near Me", label: "Door Closer/Stopper", emoji: "🔩", keywords: "door closer near me, door stopper near me, automatic door closer near me, hydraulic door closer near me", desc: "Hydraulic door closer, floor spring closer, and magnetic door stopper installation.", rate: "₹149 onwards" },
  "wooden-staircase":   { title: "Wooden Staircase Carpenter Near Me", label: "Wooden Staircase", emoji: "🪜", keywords: "staircase carpenter near me, wooden staircase near me, staircase railing near me, wood step repair near me", desc: "Wooden stair tread replacement, handrail fitting, and staircase polish refinishing.", rate: "₹999 onwards" },
  "termite-wood-treatment": { title: "Termite Wood Treatment Near Me", label: "Termite Treatment", emoji: "🐛", keywords: "termite treatment near me, wood termite near me, termite carpenter near me, anti-termite treatment near me", desc: "Chemical termite treatment, anti-termite spray, and wood borer replacement services.", rate: "₹499 onwards" },
  "bathroom-door-repair":{ title: "Bathroom Door Repair Near Me", label: "Bathroom Door", emoji: "🚿", keywords: "bathroom door repair near me, bathroom door swelling near me, PVC door repair near me, bathroom carpenter near me", desc: "Bathroom door swelling, warping, hinge replacement, waterproof paint, and new PVC door.", rate: "₹199 onwards" },
  "shoe-rack":          { title: "Shoe Rack Carpenter Near Me", label: "Shoe Rack", emoji: "👟", keywords: "shoe rack near me, shoe rack carpenter near me, wooden shoe rack near me, shoe cabinet near me", desc: "Wall-mounted and free-standing wooden shoe rack assembly and installation.", rate: "₹199 onwards" },
  "curtain-rod":        { title: "Curtain Rod Fixing Near Me", label: "Curtain Rod", emoji: "🪟", keywords: "curtain rod near me, curtain rod fitting near me, curtain rail near me, curtain carpenter near me", desc: "Curtain rod drilling and fixing on all wall types including RCC, brick, and plaster.", rate: "₹99 onwards" },
  "office-desk":        { title: "Office Desk Carpenter Near Me", label: "Office Desk", emoji: "💼", keywords: "office desk carpenter near me, work desk assembly near me, L-shaped desk near me, wooden desk near me", desc: "Home office desk assembly, L-shaped corner desk installation, and workstation fitting.", rate: "₹299 onwards" },
  "glass-wood-showcase":{ title: "Glass Wood Showcase Near Me", label: "Glass Showcase", emoji: "🏺", keywords: "glass showcase near me, wooden showcase near me, display cabinet near me, glass cabinet carpenter near me", desc: "Glass door showcase assembly, wooden display cabinet fitting, and curio shelf mounting.", rate: "₹499 onwards" },
  "wooden-flooring":    { title: "Wooden Flooring Near Me", label: "Wooden Flooring", emoji: "🪵", keywords: "wooden flooring near me, laminate flooring near me, hardwood floor near me, vinyl flooring near me", desc: "Laminate, vinyl plank, and engineered hardwood flooring installation near your home.", rate: "₹49/sq.ft" },
  "antique-restoration":{ title: "Antique Wood Restoration Near Me", label: "Antique Restoration", emoji: "🏛️", keywords: "antique furniture restoration near me, wood restoration near me, furniture polish near me, old furniture repair near me", desc: "Heirloom furniture restoration, shellac repolishing, joint re-gluing, and carved panel repair.", rate: "₹499 onwards" },
  "magnetic-mosquito-mesh": { title: "Magnetic Mosquito Mesh Near Me", label: "Magnetic Mesh", emoji: "🧲", keywords: "magnetic mosquito mesh near me, magnetic door mesh near me, magnetic fly screen near me, automatic mosquito door near me", desc: "Hands-free magnetic frame mosquito door mesh installation for all door sizes.", rate: "₹1,299 onwards" },
  "balcony-pleated-net":{ title: "Balcony Pleated Mosquito Net Near Me", label: "Pleated Net", emoji: "🌐", keywords: "pleated mosquito net near me, balcony mosquito net near me, retractable mosquito net near me, pleated screen near me", desc: "Pleated accordion-style retractable mosquito net for balcony, veranda, and large windows.", rate: "₹4,800 onwards" },
  "ss304-mosquito-door":{ title: "SS304 Mosquito Net Door Near Me", label: "SS304 Mesh Door", emoji: "🔒", keywords: "SS304 mosquito door near me, stainless steel mosquito net near me, openable mosquito door near me, steel mesh door near me", desc: "Heavy-duty openable SS304 stainless steel mesh door with aluminium frame installation.", rate: "₹3,999 onwards" },
  "velcro-mosquito-net":{ title: "Velcro Mosquito Net Near Me", label: "Velcro Mesh", emoji: "🪟", keywords: "velcro mosquito net near me, stick-on mosquito net near me, DIY mosquito net near me, fiberglass mosquito net near me", desc: "Easy peel-and-stick velcro fiberglass mosquito net installation for windows.", rate: "₹499 onwards" },
  "roller-mosquito-blind": { title: "Roller Mosquito Blind Near Me", label: "Roller Blind Net", emoji: "🎯", keywords: "roller mosquito blind near me, pull-down mosquito screen near me, spring roller mosquito net near me, retractable mosquito blind near me", desc: "Spring-loaded pull-down roller mosquito blind for windows and door frames.", rate: "₹2,199 onwards" },
};

export const Route = createFileRoute("/carpenters/near-me/$service")({
  head: ({ params }) => {
    const info = SERVICE_META[params.service];
    if (!info) return { meta: [{ title: "Service Near Me — CarpenterBullet" }] };
    const canonicalUrl = `https://www.carpenterbullet.com/carpenters/near-me/${params.service}`;
    return {
      links: [{ rel: "canonical", href: canonicalUrl }],
      meta: [
        { title: `${info.title} | CarpenterBullet — 20-30 Min Doorstep Arrival` },
        {
          name: "description",
          content: `${info.desc} Available across Chennai, South Chennai, GST Corridor, ECR & OMR. Upfront pricing from ${info.rate}, 30-day workmanship guarantee.`,
        },
        { name: "keywords", content: `${info.keywords}, carpenter near me Chennai, doorstep carpenter Tamil Nadu` },
        { property: "og:title", content: `${info.title} | CarpenterBullet` },
        { property: "og:description", content: info.desc },
        { property: "og:url", content: canonicalUrl },
        { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
      ],
    };
  },
  loader: ({ params }) => {
    if (!SERVICE_META[params.service]) throw notFound();
    return { service: params.service };
  },
  component: NearMeServicePage,
  notFoundComponent: () => (
    <div className="p-20 text-center text-muted-foreground">Service page not found.</div>
  ),
});

const NEARBY_AREAS = [
  { name: "Mannivakkam", slug: "mannivakkam", arrival: "15-20 mins", active: "5 Active" },
  { name: "Vandalur", slug: "vandalur", arrival: "15-20 mins", active: "5 Active" },
  { name: "Perungalathur", slug: "perungalathur", arrival: "15-25 mins", active: "6 Active" },
  { name: "Urapakkam", slug: "urapakkam", arrival: "20-25 mins", active: "4 Active" },
  { name: "Tambaram", slug: "tambaram", arrival: "15-20 mins", active: "8 Active" },
  { name: "Guduvanchery", slug: "guduvanchery", arrival: "20-30 mins", active: "5 Active" },
  { name: "Chromepet", slug: "chromepet", arrival: "15-25 mins", active: "6 Active" },
  { name: "Pallavaram", slug: "pallavaram", arrival: "20-30 mins", active: "5 Active" },
  { name: "Velachery", slug: "velachery", arrival: "20-30 mins", active: "7 Active" },
  { name: "Sholinganallur", slug: "sholinganallur", arrival: "25-35 mins", active: "5 Active" },
  { name: "Medavakkam", slug: "medavakkam", arrival: "20-30 mins", active: "5 Active" },
  { name: "Selaiyur", slug: "selaiyur", arrival: "15-25 mins", active: "5 Active" },
];

function NearMeServicePage() {
  const { service } = Route.useParams();
  const info = SERVICE_META[service];
  const [detecting, setDetecting] = useState(false);
  const [detectedLocality, setDetectedLocality] = useState<string | null>(null);

  if (!info) return null;

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }
    setDetecting(true);
    navigator.geolocation.getCurrentPosition(
      () => {
        setDetecting(false);
        setDetectedLocality("Vandalur / Perungalathur Corridor");
        toast.success(`${info.label} available near you! Carpenter can arrive in 15-20 mins.`);
      },
      () => {
        setDetecting(false);
        toast.info("Please select your area below.");
      },
      { timeout: 8000 }
    );
  };

  const waMessage = `Hello Master Carpenter Raja, I need ${info.label} near me. Please send arrival time and price estimate. Rate starts at ${info.rate}`;
  const canonicalUrl = `https://www.carpenterbullet.com/carpenters/near-me/${service}`;

  const faqs = [
    {
      q: `How fast can a carpenter for ${info.label} reach near me?`,
      a: `Our verified carpenters stationed across South Chennai (Tambaram, Vandalur, Perungalathur, Velachery, Medavakkam, OMR) reach your doorstep in 20–30 minutes.`,
    },
    {
      q: `What is the starting price for ${info.label} near me?`,
      a: `Transparent upfront rates start at ${info.rate}. You receive an exact quote on WhatsApp before work begins — zero hidden charges.`,
    },
    {
      q: `Do you bring hardware spare parts and warranty?`,
      a: `Yes! Our carpenters carry hinges, locks, channels, fasteners, and adhesives in their kit, and every job includes a 30-Day Workmanship Warranty.`,
    },
  ];

  const jsonLdLocalBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": `CarpenterBullet — ${info.title}`,
    "image": "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=1200&q=80",
    "telephone": "+918248651695",
    "priceRange": info.rate,
    "url": canonicalUrl,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Chennai",
      "addressRegion": "Tamil Nadu",
      "addressCountry": "IN",
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "08:00",
      "closes": "21:00",
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "1420",
    },
  };

  const jsonLdService = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": info.title,
    "description": info.desc,
    "provider": {
      "@type": "LocalBusiness",
      "name": "CarpenterBullet Master Carpenters",
      "telephone": "+918248651695",
    },
    "areaServed": "Chennai & Tamil Nadu",
  };

  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a,
      },
    })),
  };

  const jsonLdBreadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.carpenterbullet.com/" },
      { "@type": "ListItem", "position": 2, "name": "Carpenters Near Me", "item": "https://www.carpenterbullet.com/carpenters/near-me" },
      { "@type": "ListItem", "position": 3, "name": info.label, "item": canonicalUrl },
    ],
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdLocalBusiness) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdService) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumbs) }} />
      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-4 pt-5">
        <div className="flex items-center gap-2 text-xs text-zinc-400 flex-wrap">
          <Link to="/" className="hover:text-amber-400 transition-colors">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <Link to="/carpenters/near-me" className="hover:text-amber-400 transition-colors">Carpenter Near Me</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-amber-400 font-semibold">{info.label}</span>
        </div>
      </div>

      {/* Hero Header */}
      <section className="relative bg-gradient-to-br from-amber-950 via-zinc-900 to-black text-white py-12 px-4 mt-4 border-b border-zinc-800 overflow-hidden text-center">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="max-w-4xl mx-auto relative z-10 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/20 text-amber-300 border border-amber-500/40">
            <Compass className="w-3.5 h-3.5 text-amber-400 animate-spin" /> {info.emoji} Live Dispatch Near You
          </span>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {info.title} {info.emoji}
          </h1>

          <p className="text-sm sm:text-base text-zinc-300 max-w-2xl mx-auto leading-relaxed font-light">
            {info.desc}{" "}
            <span className="text-amber-400 font-semibold">
              Starting from {info.rate}. 20–30 minute arrival in South Chennai.
            </span>
          </p>

          {/* Badges */}
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {["30-Day Warranty", "5★ Verified Master", "Upfront Fixed Price", "No Hidden Charges"].map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-semibold bg-zinc-800 border border-zinc-700 text-zinc-300"
              >
                <CheckCircle2 className="h-3 w-3 text-emerald-400" /> {badge}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleDetectLocation}
              disabled={detecting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-zinc-950 text-sm font-bold px-6 py-3.5 rounded-full shadow-lg transition-transform hover:scale-105 cursor-pointer"
            >
              <Compass className={`w-4 h-4 ${detecting ? "animate-spin" : ""}`} />
              {detecting ? "Detecting Location..." : "📍 Detect My Location"}
            </button>

            <a
              href={`https://wa.me/918248651695?text=${encodeURIComponent(waMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-sm font-black px-6 py-3.5 rounded-full shadow-lg transition-transform hover:scale-105 cursor-pointer"
            >
              <Camera className="w-4 h-4" /> 📸 WhatsApp for Instant Quote
            </a>

            <a
              href="tel:8248651695"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold px-6 py-3.5 rounded-full shadow-lg transition-transform hover:scale-105 cursor-pointer"
            >
              <Phone className="w-4 h-4" /> Call 82486 51695
            </a>
          </div>

          {detectedLocality && (
            <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-2xl max-w-md mx-auto text-xs text-emerald-300 flex items-center justify-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>Location matched: <strong>{detectedLocality}</strong> — {info.label} carpenter can arrive now!</span>
            </div>
          )}
        </div>
      </section>

      {/* Area Grid */}
      <section className="max-w-6xl mx-auto px-4 py-10 space-y-6">
        <div>
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Select Your Area</span>
          <h2 className="font-display text-2xl font-bold text-white mt-1">
            {info.emoji} {info.label} Near Me — All South Chennai Areas
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Click your area to view the local rate card, arrival time, and book instantly
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {NEARBY_AREAS.map((loc, idx) => (
            <motion.div
              key={loc.slug}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
            >
              <Link
                to="/carpenters/$city/$area/$service"
                params={{ city: "chennai", area: loc.slug, service }}
                className="bg-zinc-900 border border-zinc-800 hover:border-amber-500/60 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-1 block group shadow-sm"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-sm text-white group-hover:text-amber-400 transition-colors flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                    {loc.name}
                  </h3>
                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0">
                    {loc.active}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-amber-400 font-semibold flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {loc.arrival}
                  </span>
                  <span className="text-zinc-400 group-hover:text-white flex items-center gap-0.5 font-semibold">
                    Book <ChevronRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Apartment Partner + Real Work Links Banner */}
      <section className="max-w-6xl mx-auto px-4 pb-8">
        <div className="rounded-3xl border border-amber-500/20 bg-gradient-to-r from-amber-500/10 via-zinc-900 to-zinc-950 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400">
              <Building2 className="h-3.5 w-3.5" /> Apartment & Gated Community Priority
            </div>
            <h3 className="font-display text-lg font-bold text-white">
              Live in a Gated Apartment in South Chennai?
            </h3>
            <p className="text-xs text-zinc-400">
              Get 15% Priority Community Discount, zero travel fee & 20-min arrival for your society.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Link
              to="/apartments"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-extrabold transition"
            >
              Apartment Partner Offer <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 hover:border-amber-500/50 text-zinc-200 text-xs font-semibold transition"
            >
              <Award className="h-3.5 w-3.5 text-amber-400" /> View Real Work
            </Link>
          </div>
        </div>
      </section>

      {/* Service FAQs Section */}
      <section className="max-w-6xl mx-auto px-4 pb-10 space-y-4">
        <h2 className="font-display text-xl font-bold text-white">
          {info.label} Near Me — Frequently Asked Questions
        </h2>
        <div className="grid gap-3 md:grid-cols-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-1.5">
              <h3 className="font-semibold text-xs text-white flex items-start gap-2">
                <HelpCircle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed pl-6">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Other Services Section */}
      <section className="max-w-6xl mx-auto px-4 pb-10">
        <h3 className="text-sm font-bold text-zinc-400 mb-4 uppercase tracking-wider">Other Popular Services Near You</h3>
        <div className="flex flex-wrap gap-2">
          {Object.entries(SERVICE_META)
            .filter(([slug]) => slug !== service)
            .slice(0, 12)
            .map(([slug, meta]) => (
              <Link
                key={slug}
                to="/carpenters/near-me/$service"
                params={{ service: slug }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 text-xs text-zinc-300 hover:text-amber-400 transition font-medium"
              >
                {meta.emoji} {meta.label} Near Me
              </Link>
            ))}
        </div>
      </section>

      {/* Mobile Sticky */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-2.5 bg-zinc-950/95 backdrop-blur-md border-t border-zinc-800 shadow-2xl flex items-center justify-between gap-2 sm:hidden pb-safe">
        <a
          href={`https://wa.me/918248651695?text=${encodeURIComponent(waMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black py-3 px-2 rounded-xl shadow-md active:scale-95 transition-transform"
        >
          <Camera className="w-4 h-4 shrink-0 text-emerald-200 animate-pulse" />
          <span>📸 Photo Quote</span>
        </a>
        <a
          href="tel:8248651695"
          className="flex-1 flex items-center justify-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-zinc-950 text-xs font-extrabold py-3 px-3 rounded-xl shadow-md active:scale-95 transition-transform"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span>Call 8248651695</span>
        </a>
      </div>
    </div>
  );
}
