import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Flame,
  Instagram,
  ArrowLeft,
  Sparkles,
  Phone,
  MessageCircle,
  Eye,
  Heart,
  Share2,
  ExternalLink,
  Hammer,
  Award,
} from "lucide-react";
import { InstagramReelEmbed } from "@/components/instagram-reel-embed";
import { useState } from "react";
import { toast } from "sonner";

export const Route = createFileRoute("/reels")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.carpenterbullet.com/reels" }],
    meta: [
      {
        title: "WoodReels — Live Carpentry & Workshop Reels by Alexander Raja | CarpenterBullet",
      },
      {
        name: "description",
        content:
          "Watch master artisan Alexander Raja (@business_raja.c) showcase hand-chisel carving, teak woodturning, sliding wardrobe fittings, and live South Indian woodworking reels.",
      },
      { property: "og:title", content: "CarpenterBullet WoodReels — Live Artisan Videos" },
      {
        property: "og:description",
        content:
          "Watch live Instagram reels and master craft vlogs from CarpenterBullet's Tamil Nadu workshop.",
      },
    ],
  }),
  component: ReelsHubPage,
});

function ReelsHubPage() {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "CarpenterBullet Live Workshop Reels",
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success("Link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-zinc-950 text-white min-h-screen py-8 sm:py-12 select-none">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Navigation & Header */}
        <div className="flex items-center justify-between pb-6 mb-8 border-b border-zinc-800">
          <Link
            to="/feed"
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-400 hover:text-amber-400 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Work Feed
          </Link>

          <div className="flex items-center gap-3">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs text-zinc-300 transition cursor-pointer"
            >
              <Share2 className="h-3.5 w-3.5" /> Share
            </button>
            <a
              href="https://www.instagram.com/business_raja.c/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-pink-600 via-purple-600 to-amber-600 text-white text-xs font-bold shadow-sm hover:brightness-110 transition active:scale-95"
            >
              <Instagram className="h-3.5 w-3.5" /> Follow @business_raja.c
            </a>
          </div>
        </div>

        {/* Hero Title */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-500/10 text-amber-400 border border-amber-500/30">
            <Flame className="h-3.5 w-3.5 fill-amber-500 text-amber-500" /> Official CarpenterBullet WoodReels
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Watch Master Craft in Motion
          </h1>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Real chisel strokes, lathe woodturning, and doorstep installations by{" "}
            <strong className="text-amber-400 font-semibold">Master Artisan Alexander Raja</strong> across Tamil Nadu.
          </p>
        </div>

        {/* Featured Instagram Reels */}
        <div className="grid gap-8 md:grid-cols-2 mb-12">
          <InstagramReelEmbed
            permalink="https://www.instagram.com/reel/DYR17lbSTCL/"
            title="Alexander Raja New Workshop Reel"
            caption="Latest woodcraft reel by Founder & CEO Alexander Raja (@business.raja.c). Hand-carved doors, pooja mandirs & custom carpentry."
            authorHandle="@business.raja.c"
            authorUrl="https://www.instagram.com/business.raja.c/"
          />
          <InstagramReelEmbed
            permalink="https://www.instagram.com/reel/DfgStpFhi9a/"
            title="Alexander Raja Live Workshop Reel"
            caption="Behind-the-scenes woodcraft, lathe turning, and custom furniture construction at CarpenterBullet. Watch full craftsmanship on Instagram!"
            authorHandle="@business_raja.c"
            authorUrl="https://www.instagram.com/business_raja.c/"
          />
        </div>

        {/* Additional Reel Cards & Video Highlights */}
        <div className="pt-6 border-t border-zinc-800">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-400" /> More Workshop Highlights
            </h2>
            <Link
              to="/blog"
              className="text-xs text-amber-400 hover:underline font-semibold"
            >
              View Woodworking Vlogs →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Card 1 */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-3">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-400">
                  <Award className="h-3.5 w-3.5" /> Eco-Wood Innovation
                </span>
                <span>Pre-Order Active</span>
              </div>
              <h3 className="font-semibold text-sm text-white">
                Handcrafted Wooden Water Can with 'Amma' Sculpture
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Single log organic lathe turning, carved with mother & child relief artwork. 100% beeswax cured.
              </p>
              <div className="pt-2 flex items-center gap-2">
                <Link
                  to="/blog/$slug"
                  params={{ slug: "coming-soon-handcrafted-wooden-watercan-amma-mom-design" }}
                  className="text-xs font-semibold text-amber-400 hover:underline"
                >
                  Read Story & Watch Vlogs →
                </Link>
              </div>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 space-y-3">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1 font-semibold text-blue-400">
                  <Hammer className="h-3.5 w-3.5" /> Doorstep Service Reel
                </span>
                <span>Chennai Metro</span>
              </div>
              <h3 className="font-semibold text-sm text-white">
                Sliding Wardrobe Telescopic Channel & Mosquito Net Fitting
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Smooth silent glide rollers and SS304 magnetic mesh installation in 45 minutes flat.
              </p>
              <div className="pt-2 flex items-center gap-2">
                <Link
                  to="/services"
                  className="text-xs font-semibold text-emerald-400 hover:underline"
                >
                  Book Doorstep Service →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 rounded-3xl border border-amber-500/20 bg-gradient-to-r from-amber-500/10 via-zinc-900 to-zinc-950 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h3 className="font-display text-lg font-bold text-white">
              Want a Custom Piece Handcrafted by Alexander Raja?
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              WhatsApp your sketch or reference photo directly to the workshop.
            </p>
          </div>
          <a
            href="https://wa.me/918248651695?text=Hi%20Alexander%20Raja!%20I%20saw%20your%20carpentry%20reels%20and%20want%20to%20discuss%20a%20custom%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-xl transition active:scale-95"
          >
            <MessageCircle className="h-4 w-4" /> Message on WhatsApp (+91 82486 51695)
          </a>
        </div>
      </div>
    </div>
  );
}
