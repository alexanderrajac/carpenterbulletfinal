import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Leaf,
  Search,
  Star,
  Truck,
  Award,
  Hammer,
  MapPin,
  Wrench,
  Clock,
  DoorOpen,
  Armchair,
  Frame,
  Lock,
  BookOpen,
  Blinds,
  BadgeCheck,
  Package,
  MessageCircle,
  CheckCircle2,
  ShoppingBag,
  Zap,
  Instagram,
} from "lucide-react";
import { InstagramReelEmbed } from "@/components/instagram-reel-embed";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { listProducts, listCategories, listPublicVendors } from "@/lib/products.functions";
import { listServices, SERVICE_PRESET_HD_IMAGES } from "@/lib/services.functions";
import { formatPrice } from "@/lib/format";
import { ProductCard } from "@/components/product-card";
import { heroImage, resolveImage, ceoImage } from "@/lib/product-images";
import { useState, useRef, useEffect, useCallback } from "react";

const featuredQO = queryOptions({
  queryKey: ["products", { featured: true }],
  queryFn: () => listProducts({ data: { featured: true } }),
});
const categoriesQO = queryOptions({ queryKey: ["categories"], queryFn: () => listCategories() });
const vendorsQO = queryOptions({ queryKey: ["public-vendors"], queryFn: () => listPublicVendors() });
const servicesQO = queryOptions({ queryKey: ["services-list"], queryFn: () => listServices() });

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.carpenterbullet.com/" }],
    meta: [
      { title: "CarpenterBullet WoodVerse — Buy Timber, Furniture & Carpentry Services in India" },
      {
        name: "description",
        content:
          "Shop raw timber, solid wood furniture, kitchenware, hardware tools and book expert carpentry services online. Teak, mahogany, veneer — handcrafted in South India.",
      },
      {
        property: "og:title",
        content: "CarpenterBullet WoodVerse — India's Premier Wood Industry Marketplace",
      },
      {
        property: "og:description",
        content:
          "Buy raw timber, custom furniture, hardware, and book expert carpentry services across India at WoodVerse by CarpenterBullet.",
      },
      { property: "og:image", content: "https://www.carpenterbullet.com/favicon.jpg" },
      {
        name: "keywords",
        content:
          "wood furniture India, teak furniture, carpentry services, custom furniture, solid wood, timber online, mahogany, carpenter, WoodVerse, CarpenterBullet",
      },
    ],
  }),
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(featuredQO),
      context.queryClient.ensureQueryData(categoriesQO),
      context.queryClient.ensureQueryData(vendorsQO),
      context.queryClient.ensureQueryData(servicesQO),
    ]);
  },
  component: Home,
  errorComponent: ({ error }) => {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600 flex items-center justify-center">
          <Wrench className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold font-display text-foreground">Content Refresh Required</h2>
        <p className="text-xs text-muted-foreground max-w-sm">
          A new version has been deployed. Please refresh to load the latest woodworking catalog and services.
        </p>
        <button
          onClick={() => {
            if (typeof window !== "undefined") window.location.reload();
          }}
          className="px-6 py-2.5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs shadow-lg transition active:scale-95 cursor-pointer"
        >
          Refresh Page
        </button>
      </div>
    );
  },
});

// Animated counter component
function AnimatedCounter({
  target,
  suffix = "",
  prefix = "",
}: {
  target: number;
  suffix?: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 1500;
          const startTime = performance.now();
          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(eased * target));
            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.2 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  const approxLength = target.toLocaleString("en-IN").length + suffix.length + prefix.length;

  return (
    <span
      ref={ref}
      className="tabular-nums inline-block text-center"
      style={{ minWidth: `${approxLength}ch` }}
    >
      {prefix}
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

function Home() {
  const { data: featured } = useSuspenseQuery(featuredQO);
  const { data: categories } = useSuspenseQuery(categoriesQO);
  const { data: vendors } = useSuspenseQuery(vendorsQO);
  const { data: services } = useSuspenseQuery(servicesQO);
  const navigate = useNavigate();
  const [heroSearch, setHeroSearch] = useState("");

  // Mouse parallax for hero image
  const heroRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4, 4]);

  const handleHeroMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
      mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    },
    [mouseX, mouseY],
  );

  const handleHeroMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (heroSearch.trim()) {
      navigate({ to: "/shop", search: { q: heroSearch.trim(), category: "all" } });
    }
  };

  return (
    <div className="bg-wood-pattern">
      {/* Hero */}
      <section
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
        className="relative overflow-hidden bg-gradient-to-b from-background via-muted/10 to-background border-b border-border/40"
      >
        {/* Animated gradient mesh background */}
        <div className="absolute inset-0 gradient-mesh pointer-events-none" />

        {/* Glowing Orbs */}
        <div className="absolute top-0 left-1/4 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-primary/10 blur-[130px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-10 right-1/4 h-[500px] w-[500px] translate-x-1/2 rounded-full bg-amber-500/10 blur-[150px] pointer-events-none" />

        {/* Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808007_1px,transparent_1px),linear-gradient(to_bottom,#80808007_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="relative mx-auto flex flex-col lg:grid lg:grid-cols-2 max-w-7xl gap-6 px-4 py-6 sm:gap-12 sm:px-6 sm:py-20 lg:gap-16 lg:px-8 lg:py-28 w-full min-w-0 overflow-hidden">
          <div className="flex flex-col justify-center slide-up-enter w-full min-w-0 max-w-full">
            {/* Top Pill Badge */}
            <div className="flex items-center min-w-0">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[10px] sm:text-xs font-bold text-primary tracking-wide max-w-full">
                <Sparkles className="h-3 w-3 shrink-0 animate-pulse text-amber-500" />
                <span className="truncate">South India's Premier Wood & Carpenter Marketplace</span>
              </span>
            </div>

            {/* Headline — cleanly stacked with bold luxury font */}
            <h1 className="mt-3.5 sm:mt-6 font-display text-[1.5rem] leading-[1.22] sm:text-5xl lg:text-6xl font-bold sm:leading-[1.15] tracking-tight text-foreground break-words">
              <span className="block">Solid Wood Furniture.</span>
              <span className="block">Raw Teak Timber.</span>
              <span className="block bg-gradient-to-r from-amber-600 via-primary to-amber-700 bg-clip-text text-transparent italic font-serif">
                Expert Local Carpenters.
              </span>
            </h1>

            {/* Value Proposition */}
            <p className="mt-2.5 sm:mt-6 text-xs sm:text-base text-muted-foreground leading-relaxed break-words">
              Handcrafted teak doors, tables, cots, wholesale timber & doorstep verified carpenters with transparent pricing and 5-year warranty.
            </p>
            
            {/* Primary Action Buttons - Mobile Optimized */}
            <div className="mt-4 sm:mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5 w-full min-w-0">
              {/* Row 1 for mobile: 2 equal-width action buttons side by side */}
              <div className="flex items-center gap-2 w-full sm:w-auto min-w-0">
                <Link
                  to="/shop"
                  search={{ category: "all" }}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl sm:rounded-full bg-primary hover:bg-primary/90 px-3 sm:px-7 py-3 sm:py-3.5 text-xs sm:text-sm font-extrabold text-primary-foreground shadow-md shadow-primary/20 transition-all duration-200 cursor-pointer active:scale-95 min-w-0"
                >
                  <ShoppingBag className="h-4 w-4 shrink-0" />
                  <span className="truncate">Shop Catalog</span>
                </Link>

                <Link
                  to="/services"
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 rounded-xl sm:rounded-full border border-border bg-card hover:bg-accent px-3 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-foreground transition-all duration-200 cursor-pointer active:scale-95 shadow-xs min-w-0"
                >
                  <Wrench className="h-4 w-4 text-amber-600 shrink-0" />
                  <span className="truncate">Book Carpenter</span>
                </Link>
              </div>

              {/* Row 2 for mobile: Full-width instant WhatsApp quote button */}
              <a
                href="https://wa.me/918248651695?text=Hi%20CarpenterBullet!%20I%20want%20to%20get%20a%20free%20quote%20for%20woodwork%20and%20furniture."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl sm:rounded-full bg-emerald-600 hover:bg-emerald-500 text-white px-4 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-bold shadow-md shadow-emerald-600/20 transition-all duration-200 cursor-pointer active:scale-95"
              >
                <MessageCircle className="h-4 w-4 fill-current shrink-0" />
                <span className="truncate">Get Instant WhatsApp Quote</span>
              </a>
            </div>

            {/* Google / Customer Verified Rating Pill */}
            <div className="mt-3.5 sm:mt-6 flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-muted-foreground flex-wrap min-w-0">
              <div className="flex items-center gap-0.5 text-amber-500 shrink-0">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="font-bold text-foreground shrink-0">4.9/5.0</span>
              <span className="opacity-40 shrink-0">·</span>
              <span className="truncate">1,200+ Commissions in Chennai & Tamil Nadu</span>
            </div>

            {/* Chennai & Tamil Nadu Area Selector Carousel */}
            <div className="mt-3.5 sm:mt-5 pt-3.5 border-t border-border/50 w-full min-w-0">
              <div className="flex items-center justify-between mb-2 min-w-0">
                <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1 shrink-0">
                  <MapPin className="h-3.5 w-3.5 text-amber-600" /> Doorstep Service Areas:
                </span>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold shrink-0">
                  ⚡ 60-Min Dispatch
                </span>
              </div>
              
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 text-xs w-full max-w-full touch-pan-x">
                {[
                  { name: "Perungalathur", path: "/carpenters/chennai/perungalathur/door" },
                  { name: "Vandalur", path: "/carpenters/chennai/vandalur/door" },
                  { name: "Tambaram", path: "/carpenters/chennai/tambaram/door" },
                  { name: "Guduvanchery", path: "/carpenters/chennai/guduvanchery/door" },
                  { name: "Chromepet", path: "/carpenters/chennai/chromepet/door" },
                  { name: "Velachery", path: "/carpenters/chennai/velachery/door" },
                  { name: "Anna Nagar", path: "/carpenters/chennai/anna-nagar/door" },
                  { name: "Ambattur", path: "/carpenters/chennai/ambattur/door" },
                  { name: "T. Nagar", path: "/carpenters/chennai/t-nagar/door" },
                  { name: "OMR", path: "/carpenters/chennai/omr/door" },
                  { name: "Coimbatore", path: "/services" },
                  { name: "Madurai", path: "/services" },
                  { name: "Salem", path: "/services" },
                  { name: "Trichy", path: "/services" },
                ].map((loc) => (
                  <Link
                    key={loc.name}
                    to={loc.path as any}
                    className="shrink-0 px-3 py-1.5 rounded-full border border-border/80 bg-card hover:bg-primary/10 hover:border-primary/40 hover:text-primary text-[11px] font-semibold text-foreground/85 transition-colors shadow-2xs active:scale-95"
                  >
                    📍 {loc.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Quality Trust Highlights */}
            <div className="mt-3.5 sm:mt-6 grid grid-cols-3 gap-1 sm:gap-2 border-t border-border/50 pt-3 sm:pt-4 text-[11px] sm:text-xs text-muted-foreground font-medium w-full min-w-0">
              {[
                { icon: ShieldCheck, label: "5-Yr Warranty" },
                { icon: Leaf, label: "Kiln-Dried Teak" },
                { icon: Truck, label: "Crated Shipping" },
              ].map((badge) => (
                <div key={badge.label} className="flex items-center gap-1 sm:gap-2 min-w-0">
                  <div className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                    <badge.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </div>
                  <span className="font-semibold text-foreground text-[10px] sm:text-xs truncate">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 3D Parallax Hero Image — visible on mobile below text */}
          <motion.div
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="relative w-full aspect-square max-h-[380px] sm:max-h-none sm:aspect-[4/5] lg:aspect-[5/6] overflow-hidden rounded-2xl sm:rounded-3xl bg-muted shadow-luxury border border-border/80 group perspective-container min-w-0 mx-auto"
          >
            <motion.img
              initial={false}
              src={heroImage}
              alt="Handcrafted Wooden Laptop Case - Our Latest Product"
              width={1024}
              height={1024}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-contain sm:object-cover transition-transform duration-700 group-hover:scale-102"
            />

            {/* Floating overlay card — compact on mobile */}
            <motion.div
              initial={false}
              className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-5 sm:left-5 sm:right-5 rounded-xl sm:rounded-2xl bg-black/80 backdrop-blur-md p-2.5 sm:p-4 text-white border border-white/10 flex items-center justify-between shadow-xl"
              style={{ transform: "translateZ(40px)" }}
            >
              <div className="min-w-0 pr-2">
                <p className="text-[9px] sm:text-[10px] uppercase tracking-widest text-amber-400 font-bold">
                  🚀 New Product Launch
                </p>
                <h4 className="font-display text-xs sm:text-lg font-medium mt-0.5 text-white truncate">Handcrafted Wooden Laptop Case</h4>
              </div>
              <span className="text-[10px] sm:text-xs font-semibold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono shrink-0">
                Floral Inlay
              </span>
            </motion.div>

            {/* Floating badge */}
            <motion.div
              className="absolute top-3 right-3 sm:top-5 sm:right-5 bg-amber-600/90 backdrop-blur-sm text-white px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider shadow-lg"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              🔥 New Launch
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust Stats Bar */}
      <section className="border-b border-border/40 bg-card/50 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-3 sm:gap-y-0 sm:divide-x divide-border/40 py-2 sm:py-0">
            {[
              { value: 2500, suffix: "+", label: "Products Available", icon: Award },
              { value: 15000, suffix: "+", label: "Happy Customers", icon: Star },
              { value: 50, suffix: "+", label: "Wood Species", icon: Leaf },
              { value: 500, suffix: "+", label: "Cities Delivered", icon: Truck },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="py-4 sm:py-8 text-center"
              >
                <p className="font-display text-lg sm:text-2xl md:text-3xl font-bold text-foreground">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-xs text-muted-foreground font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 1. PRODUCT SECTION: Featured Solid Wood & Department Categories */}
      {/* ========================================================================= */}
      <section id="products-section" className="mx-auto max-w-7xl px-4 py-12 sm:py-16 sm:px-6 lg:px-8 border-b border-border/40 scroll-mt-20">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-extrabold text-primary bg-primary/10 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 border border-primary/20">
              <Package className="h-3.5 w-3.5 text-primary" /> Solid Wood Catalog
            </span>
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl text-foreground"
            >
              Handcrafted Furniture & Raw Timber
            </motion.h2>
            <p className="mt-2 text-muted-foreground text-sm max-w-2xl">
              100% kiln-dried solid teak furniture, raw timber lumber, pooja doors, and artisan kitchenware.
            </p>
          </div>
          <Link
            to="/shop"
            search={{ category: "all" }}
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline group cursor-pointer"
          >
            Explore Full Catalog <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Featured Products Grid */}
        <div className="grid grid-cols-2 gap-x-2.5 gap-y-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-x-6 sm:gap-y-10 mb-16">
          {featured.map((p, i) => (
            <ProductCard key={p.id} p={p as any} index={i} />
          ))}
        </div>

        {/* Departments & Categories Sub-section */}
        <div className="border-t border-border/40 pt-14">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl text-foreground">
              Shop by Department
            </h3>
            <p className="mt-2 text-muted-foreground text-xs sm:text-sm">
              Discover solid teak furniture, wholesale timber lumber, hardware, and custom woodwork.
            </p>
          </div>

          <div className="grid gap-6 sm:gap-8 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 justify-items-center">
            {/* Mobile: horizontal scroll carousel */}
            <div className="col-span-full lg:hidden snap-carousel gap-4 sm:gap-5 w-full px-1 pb-4 no-scrollbar">
              {categories.map((c, i) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(i * 0.03, 0.15) }}
                  className="group w-[160px] sm:w-[200px] shrink-0 snap-start flex flex-col items-center cursor-pointer text-center"
                >
                  <Link to="/shop" search={{ category: c.slug }} className="flex flex-col items-center w-full">
                    <div className="relative w-28 h-28 sm:w-36 sm:h-36 mb-3 sm:mb-4 rounded-full p-0.5 bg-gradient-to-tr from-primary/40 via-amber-500/20 to-primary/10 shadow-md sm:shadow-lg transition-all duration-500 group-hover:shadow-xl active:scale-95">
                      <div className="w-full h-full rounded-full overflow-hidden border-4 border-background bg-card relative z-10">
                        <img
                          src={resolveImage(c.image_url, "f_auto,q_auto,w_300")}
                          alt={c.name}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-semibold text-foreground">{c.name}</h3>
                    <p className="mt-1 text-[11px] text-muted-foreground line-clamp-2 leading-relaxed px-1 sm:px-2">{c.description}</p>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Desktop: full grid */}
            {categories.map((c, i) => (
              <motion.div
                key={c.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  delay: Math.min(i * 0.04, 0.2),
                }}
                whileHover={{
                  y: -6,
                  transition: { type: "spring", stiffness: 300, damping: 20 },
                }}
                className="group relative flex flex-col items-center cursor-pointer text-center w-full max-w-[280px] hidden lg:flex"
              >
                <Link to="/shop" search={{ category: c.slug }} className="flex flex-col items-center w-full">
                  <div className="relative w-40 h-40 sm:w-48 sm:h-48 mb-6 rounded-full p-1 bg-gradient-to-tr from-primary/40 via-amber-500/20 to-primary/10 shadow-xl shadow-primary/10 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-primary/30 group-hover:scale-105">
                    <div className="w-full h-full rounded-full overflow-hidden border-[6px] border-background bg-card relative z-10">
                      <img
                        src={resolveImage(c.image_url, "f_auto,q_auto,w_500")}
                        alt={c.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
                    </div>
                  </div>
                  <div className="flex flex-col items-center px-2">
                    <h3 className="font-display text-xl font-semibold text-foreground transition-colors duration-300 group-hover:text-primary">
                      {c.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {c.description}
                    </p>
                    <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-primary opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      <span>Explore Catalog</span>
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center sm:hidden">
          <Link
            to="/shop"
            className="inline-flex items-center justify-center gap-2 w-full rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-md active:scale-95 transition-all"
          >
            View All Products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. SERVICES SECTION: Book Carpentry Services */}
      {/* ========================================================================= */}
      <section id="services-section" className="mx-auto max-w-7xl px-4 py-12 sm:py-16 sm:px-6 lg:px-8 border-b border-border/40 scroll-mt-20">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 border border-emerald-500/20">
              <Wrench className="h-3.5 w-3.5" /> Doorstep Services
            </span>
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl text-foreground"
            >
              Book Background-Verified Carpenters
            </motion.h2>
            <p className="mt-2 text-muted-foreground text-sm max-w-2xl">
              Door fitting, lock repair, custom cupboards, furniture assembly & polish. Fast arrival across Chennai & Tamil Nadu.
            </p>
          </div>
          <Link
            to="/services"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline group cursor-pointer"
          >
            View All Services <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(services ?? []).slice(0, 6).map((svc: any, idx: number) => {
            const imgUrl =
              svc.image_url && svc.image_url.trim() !== ""
                ? resolveImage(svc.image_url)
                : SERVICE_PRESET_HD_IMAGES[svc.category] ||
                  SERVICE_PRESET_HD_IMAGES["Wooden Door"] ||
                  "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80";

            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(idx * 0.03, 0.15) }}
                className="group relative rounded-3xl border border-border/60 bg-card overflow-hidden shadow-xs hover:shadow-xl hover:border-emerald-500/40 hover:-translate-y-1 transform transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Service Image Banner with Overlay */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-900 border-b border-border/50">
                    <img
                      src={imgUrl}
                      alt={svc.name}
                      loading="lazy"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Category & Warranty Tags */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="bg-zinc-950/80 backdrop-blur-md text-amber-400 border border-amber-500/30 text-[10px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> 4.9 ★
                      </span>
                    </div>

                    <div className="absolute top-3 right-3">
                      <span className="bg-emerald-950/80 backdrop-blur-md text-emerald-300 border border-emerald-500/40 text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> 30-Day Warranty
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 block mb-0.5">
                        {svc.category}
                      </span>
                      <h3 className="font-display text-base font-bold text-white line-clamp-1 group-hover:text-amber-400 transition-colors">
                        {svc.name}
                      </h3>
                    </div>
                  </div>

                  {/* Service Content */}
                  <div className="p-5 space-y-3">
                    {svc.description && (
                      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                        {svc.description}
                      </p>
                    )}

                    <div className="flex items-center gap-4 text-[11px] text-muted-foreground border-t border-border/40 pt-2.5">
                      <span className="flex items-center gap-1 font-medium text-foreground">
                        <Clock className="h-3.5 w-3.5 text-emerald-500" /> 60-Min Dispatch
                      </span>
                      <span className="flex items-center gap-1 font-medium text-foreground">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Verified Carpenter
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer & Price */}
                <div className="p-5 pt-3 border-t border-border/60 bg-muted/30 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider block">
                      {svc.starts_at_cents > 0 ? "Starts At" : "Custom Quote"}
                    </span>
                    <span className="text-base font-black font-mono text-foreground">
                      {svc.starts_at_cents === 0 ? "Free Visit" : formatPrice(svc.starts_at_cents)}
                    </span>
                  </div>

                  <Link
                    to="/book-service/$serviceId"
                    params={{ serviceId: svc.id }}
                    className="inline-flex items-center gap-1.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-4 py-2 text-xs shadow-md transition transform active:scale-95 cursor-pointer"
                  >
                    Book Now
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/services"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition duration-300 cursor-pointer active:scale-95"
          >
            Browse All Carpentry Services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. CEO SPOTLIGHT & TWO MASTER CARPENTERS (₹99 HOME VISIT) */}
      {/* ========================================================================= */}
      <section id="workshops-section" className="mx-auto max-w-7xl px-4 py-12 sm:py-16 sm:px-6 lg:px-8 border-b border-border/40 scroll-mt-20 space-y-10">
        {/* CEO Portrait & Direct ₹99 Visit Banner */}
        <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-amber-950/90 via-zinc-900 to-zinc-950 text-white p-6 sm:p-10 shadow-2xl overflow-hidden">
          <div className="grid gap-8 lg:grid-cols-[320px_1fr] items-center">
            <div className="relative mx-auto w-full max-w-[300px] aspect-[3/4] rounded-2xl overflow-hidden border-2 border-amber-500/50 shadow-2xl bg-zinc-900 group">
              <img
                src={ceoImage}
                alt="Alexander Raja — Founder & CEO of CarpenterBullet next to hand-carved temple mandir"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500 text-zinc-950 text-[10px] font-black uppercase tracking-wider">
                  👑 Founder & CEO
                </span>
                <p className="font-display text-base font-bold text-white mt-1">Alexander Raja C.</p>
                <p className="text-[11px] text-zinc-300">3rd-Gen Master Carpenter • Chennai & TN</p>
              </div>
            </div>

            <div className="space-y-4 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                <BadgeCheck className="h-3.5 w-3.5" /> Meet Our 2 Verified Master Carpenters
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Book Alexander Raja or Chidambaram for Just{" "}
                <span className="text-amber-400">₹99 Visiting Charge</span>
              </h2>
              <p className="text-sm text-zinc-300 leading-relaxed max-w-2xl">
                No middlemen, no broker commission. Directly book our two trusted master artisans —{" "}
                <strong className="text-white">Alexander Raja (Founder & CEO)</strong> or{" "}
                <strong className="text-white">Chidambaram (Senior Master Carpenter)</strong> — for an at-home inspection, measurement & exact quote anywhere in Chennai, South Chennai & Villupuram for just ₹99.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <Link
                  to="/book-service/$serviceId"
                  params={{ serviceId: "32b0836a-23ed-44e4-bd6e-22881e1c1e75" }}
                  search={{ vendor: "8e1ec1ef-3ec5-4d9f-bc9f-94dd85d9a1ab" } as any}
                  className="inline-flex items-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-zinc-950 px-6 py-3 text-xs sm:text-sm font-black shadow-lg transition active:scale-95"
                >
                  ⚡ Book Alexander Raja (₹99 Visit)
                </Link>
                <Link
                  to="/book-service/$serviceId"
                  params={{ serviceId: "32b0836a-23ed-44e4-bd6e-22881e1c1e75" }}
                  search={{ vendor: "c756dfc2-72f2-4ed9-a216-c92b30be7d0a" } as any}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-3 text-xs sm:text-sm font-bold transition active:scale-95"
                >
                  🛠️ Book Chidambaram (₹99 Visit)
                </Link>
                <a
                  href="https://wa.me/918248651695?text=Hello%20Alexander%20Raja%20(CEO),%20I%20want%20to%20book%20the%20%E2%82%B999%20carpenter%20home%20visit!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white px-5 py-3 text-xs sm:text-sm font-bold transition"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp CEO Direct
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-extrabold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 border border-amber-500/20">
              <Sparkles className="h-3.5 w-3.5" /> Verified Master Carpenters
            </span>
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl text-foreground"
            >
              Our Two Trusted Carpenters
            </motion.h2>
            <p className="mt-2 text-muted-foreground text-sm max-w-2xl">
              Book either master craftsman directly for ₹99 visiting charge or commission custom teak furniture & interiors.
            </p>
          </div>
          <Link
            to="/shops"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-amber-600 dark:text-amber-400 hover:underline group cursor-pointer"
          >
            View Carpenter Profiles <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Verified Workshops Grid — 2 Master Carpenters */}
        {vendors.length === 0 ? (
          <div className="text-center py-16 bg-muted/20 border border-border/60 rounded-3xl">
            <Hammer className="mx-auto h-10 w-10 text-muted-foreground animate-bounce" />
            <p className="mt-4 text-sm text-muted-foreground">No workshops registered yet.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {vendors.slice(0, 2).map((v: any, idx: number) => (
              <motion.div
                key={v.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(idx * 0.04, 0.15) }}
                className="group relative rounded-3xl border border-border/80 bg-card p-6 shadow-sm hover:shadow-xl hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3.5">
                      <div className="h-14 w-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-600 dark:text-amber-500 group-hover:scale-105 transition-transform duration-300 overflow-hidden shrink-0">
                        {v.avatar_url ? (
                          <img src={resolveImage(v.avatar_url)} alt={v.owner_name} className="h-full w-full object-cover object-top" />
                        ) : (
                          <Hammer className="h-6 w-6" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors line-clamp-1">
                          {v.business_name}
                        </h3>
                        <p className="text-xs font-medium text-muted-foreground">Master Artisan: {v.owner_name}</p>
                        <div className="flex items-center gap-2 mt-1 text-[11px]">
                          <span className="text-amber-500 font-bold flex items-center gap-0.5">
                            <Star className="h-3 w-3 fill-current" /> 4.9 Verified
                          </span>
                          <span className="text-muted-foreground">• {v.city}, {v.state}</span>
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-bold">
                      ₹99 Visit
                    </span>
                  </div>
                  {v.bio && (
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-5 min-h-[54px]">
                      {v.bio}
                    </p>
                  )}
                </div>

                <div className="border-t border-border/50 pt-4 mt-2 flex flex-wrap items-center gap-2.5">
                  <Link
                    to="/book-service/$serviceId"
                    params={{ serviceId: "32b0836a-23ed-44e4-bd6e-22881e1c1e75" }}
                    search={{ vendor: v.id } as any}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 px-4 py-2.5 text-xs font-black shadow-sm transition active:scale-95"
                  >
                    ⚡ Book {v.owner_name} — ₹99 Visit
                  </Link>
                  <Link
                    to="/carpenter/$id"
                    params={{ id: v.id }}
                    className="inline-flex items-center gap-1 rounded-xl border border-border bg-muted/40 hover:bg-accent px-4 py-2.5 text-xs font-semibold text-foreground transition cursor-pointer"
                  >
                    Profile <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
        <div className="mt-8 text-center sm:hidden">
          <Link
            to="/shops"
            className="inline-flex items-center justify-center gap-2 w-full rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-md active:scale-95 transition-all cursor-pointer"
          >
            View All Carpenter Profiles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Trust & Quality Features Section */}
      <section className="bg-muted/30 border-y border-border/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-primary bg-primary/10 px-3.5 py-1.5 rounded-full inline-block">
              Why Customers Choose Us
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-medium tracking-tight">
              Built on Craftsmanship, Guaranteed by Quality
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Direct master carpenter prices, 100% genuine solid timber, and damage-free Pan-India shipping.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: "100% Kiln-Dried Wood",
                desc: "Every piece uses seasoned, moisture-controlled teak & hardwoods that resist warping for decades.",
              },
              {
                icon: Wrench,
                title: "Direct Artisan Pricing",
                desc: "No middlemen fees. Save up to 40% by buying directly from South Indian master woodcraft workshops.",
              },
              {
                icon: Package,
                title: "Crated Damage-Free Shipping",
                desc: "Heavy-duty wooden crate packaging ensures safe arrival to over 500+ cities across India.",
              },
              {
                icon: BadgeCheck,
                title: "5-Year Structural Warranty",
                desc: "Full warranty coverage on joints, wood integrity, and structural craft. Buy with total peace of mind.",
              },
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="bg-card border border-border/60 p-6 rounded-2xl shadow-sm hover:shadow-md hover:border-primary/40 transition-all duration-300 flex flex-col items-start"
              >
                <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 border border-primary/20">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Comparison Matrix: CarpenterBullet vs Traditional Market */}
          <div className="mt-12 overflow-hidden rounded-3xl border border-border/80 bg-card shadow-lg">
            <div className="bg-muted/40 p-4 sm:p-6 border-b border-border/60 text-center">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                Why Buy Solid Wood from CarpenterBullet?
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                See how we compare to mass-market particle board furniture and unverified local workers.
              </p>
            </div>
            <div className="text-center sm:hidden text-[10px] text-muted-foreground font-medium py-1.5 bg-muted/20 border-b border-border/40">
              ← Swipe table horizontally to compare →
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-border/60 bg-muted/20 text-muted-foreground font-bold uppercase text-[10px] tracking-wider">
                    <th className="py-3.5 px-4 sm:px-6">Quality Factor</th>
                    <th className="py-3.5 px-4 sm:px-6 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 font-extrabold">CarpenterBullet WoodVerse</th>
                    <th className="py-3.5 px-4 sm:px-6">Mass Retailers (IKEA / Online)</th>
                    <th className="py-3.5 px-4 sm:px-6">Unverified Local Workers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60 text-xs">
                  {[
                    {
                      factor: "Wood Material",
                      us: "100% Solid Kiln-Dried Teak & Hardwood",
                      mass: "Engineered Particle Board / MDF",
                      local: "Green / Unseasoned Wet Timber",
                    },
                    {
                      factor: "Lifespan & Durability",
                      us: "50+ Years (Generational Heirloom)",
                      mass: "2–4 Years (Sags with humidity)",
                      local: "Cracks & Warps within months",
                    },
                    {
                      factor: "Pricing & Transparency",
                      us: "Direct Workshop Rates + Live Quotes",
                      mass: "High Retail Markups + Brand Tax",
                      local: "Unpredictable Hidden Extra Costs",
                    },
                    {
                      factor: "Artisan Verification",
                      us: "500+ Background-Checked Masters",
                      mass: "Third-party random delivery gig",
                      local: "No accountability or verified ID",
                    },
                    {
                      factor: "Warranty & Support",
                      us: "5-Year Guarantee + Direct WhatsApp",
                      mass: "Limited return window",
                      local: "Zero warranty once paid",
                    },
                  ].map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-muted/10 transition-colors">
                      <td className="py-3.5 px-4 sm:px-6 font-semibold text-foreground">{row.factor}</td>
                      <td className="py-3.5 px-4 sm:px-6 font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/5">
                        <span className="inline-flex items-center gap-1.5">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          {row.us}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 sm:px-6 text-muted-foreground">{row.mass}</td>
                      <td className="py-3.5 px-4 sm:px-6 text-muted-foreground">{row.local}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Live Instagram Workshop Reels Spotlight */}
      <section className="bg-zinc-950 text-white border-y border-amber-500/30 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-xl text-center lg:text-left space-y-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-amber-500/20 border border-pink-500/30 text-pink-400">
                <Instagram className="h-3.5 w-3.5" /> Watch on Instagram • @business.raja.c
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Live Workshop Craftsmanship
              </h2>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Step inside the Tamil Nadu workshop with <strong className="text-amber-400">Founder & CEO Alexander Raja</strong>. Watch raw seasoned teak logs transformed into hand-carved temple pooja mandirs, solid wood doors, and precision doorstep installations.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a
                  href="https://www.instagram.com/business.raja.c/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-amber-600 text-white text-xs font-bold shadow-lg hover:brightness-110 transition active:scale-95 cursor-pointer"
                >
                  <Instagram className="h-4 w-4" /> Follow @business.raja.c
                </a>
                <Link
                  to="/reels"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 border border-zinc-700 hover:border-amber-500 text-amber-400 text-xs font-bold transition"
                >
                  Explore All WoodReels →
                </Link>
                <a
                  href="https://wa.me/918248651695?text=Hi%20Alexander%20Raja!%20I%20saw%20your%20Instagram%20Reel%20(DYR17lbSTCL)%20on%20CarpenterBullet.%20I%20want%20to%20discuss%20a%20woodworking%20order."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition active:scale-95 cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp Founder
                </a>
              </div>
            </div>

            {/* Reel Frame Container */}
            <div className="w-full max-w-sm sm:max-w-md">
              <InstagramReelEmbed
                permalink="https://www.instagram.com/reel/DYR17lbSTCL/"
                title="Alexander Raja Live Workshop Reel"
                caption="Behind-the-scenes master woodcraft, carved pooja mandirs & solid teak doors at CarpenterBullet by Alexander Raja (@business.raja.c)."
                authorHandle="@business.raja.c"
                authorUrl="https://www.instagram.com/business.raja.c/"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Verified Reviews Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 border-t border-border/40">
        <div className="mb-10 text-center sm:text-left">
          <span className="text-xs uppercase tracking-[0.25em] font-extrabold text-primary bg-primary/10 px-3.5 py-1.5 rounded-full inline-block">
            Real Reviews
          </span>
          <h2 className="mt-3 font-display text-3xl font-medium tracking-tight sm:text-4xl">
            Trusted by Custom Homeowners
          </h2>
          <p className="mt-1 text-muted-foreground text-sm">
            Read verified feedback from our custom commissions across South India.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              name: "Karthikeyan R.",
              location: "Chennai, Tamil Nadu",
              review: "Commissioned a 6-seater dining table in solid teak. The wood grain matching is brilliant and the traditional mortise-and-tenon joint construction is incredibly sturdy. Safe, crated transport to Chennai.",
              product: "Teak Dining Table",
              date: "May 2026",
            },
            {
              name: "Priya Krishnan",
              location: "Coimbatore, Tamil Nadu",
              review: "Got my home temple door custom carved here from premium Madurai teak. The moisture checks were sent to me throughout. Outstanding craftsmanship and mahogany glaze finish.",
              product: "Custom Pooja Door",
              date: "June 2026",
            },
            {
              name: "Muthuvel S.",
              location: "Madurai, Tamil Nadu",
              review: "Ordered processed teak planks for our wardrobe refurbishment project. Perfectly kiln-dried, absolutely straight wood. The best raw timber supplier in Tamil Nadu, highly recommended.",
              product: "Processed Teak Lumber",
              date: "April 2026",
            },
          ].map((rev, idx) => (
            <motion.div
              key={rev.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="rounded-2xl border border-border bg-card/60 p-6 flex flex-col justify-between hover:shadow-md hover:border-primary/30 transition-all duration-300"
            >
              <div>
                <div className="flex items-center gap-1 mb-3 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                  <span className="text-[9px] text-muted-foreground font-bold ml-1.5 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-450 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Verified Buyer
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed italic">
                  "{rev.review}"
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-border/40 pt-4 text-[11px] sm:text-xs">
                <div>
                  <h4 className="font-semibold text-foreground">{rev.name}</h4>
                  <p className="text-muted-foreground mt-0.5">{rev.location}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[9px] font-semibold bg-muted px-2 py-0.5 rounded text-muted-foreground inline-block">
                    {rev.product}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-1">{rev.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Story / Testimonial */}
      <section className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-12 sm:py-20 pb-28 sm:pb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-2xl sm:rounded-3xl gradient-wood px-6 py-12 sm:px-16 sm:py-24 text-center overflow-hidden"
        >
          {/* Grain texture overlay */}
          <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iLjA1Ii8+PC9zdmc+')] pointer-events-none" />

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <h2 className="mx-auto max-w-2xl font-display text-2xl font-medium leading-tight text-cream text-balance sm:text-5xl">
              "Every joint, every grain, every breath of finish — done by hand."
            </h2>
            <p className="mt-6 text-sm uppercase tracking-[0.2em] text-cream/70">
              — The CarpenterBullet Workshop
            </p>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
