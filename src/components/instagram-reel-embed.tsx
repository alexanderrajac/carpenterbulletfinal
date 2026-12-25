import { useEffect, useRef, useState } from "react";
import { Instagram, ExternalLink, Play, MessageCircle, Sparkles } from "lucide-react";

interface InstagramReelEmbedProps {
  permalink?: string;
  title?: string;
  caption?: string;
  authorHandle?: string;
  authorUrl?: string;
  className?: string;
}

export function InstagramReelEmbed({
  permalink = "https://www.instagram.com/reel/DfgStpFhi9a/",
  title = "Master Artisan Alexander Raja Live Workshop Reel",
  caption = "Behind-the-scenes carpentry craftsmanship & lathe woodturning at CarpenterBullet.",
  authorHandle = "@business_raja.c",
  authorUrl = "https://www.instagram.com/business_raja.c/",
  className = "",
}: InstagramReelEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [embedMode, setEmbedMode] = useState<"iframe" | "script">("iframe");

  // Clean permalink to ensure embed format
  const cleanUrl = permalink.split("?")[0].replace(/\/$/, "");
  const embedUrl = `${cleanUrl}/embed`;

  useEffect(() => {
    // Attempt to load Instagram embed script if window.instgrm is available
    if ((window as any).instgrm) {
      try {
        (window as any).instgrm.Widgets.load();
      } catch (err) {
        // Fallback to iframe
      }
    } else {
      const script = document.createElement("script");
      script.async = true;
      script.defer = true;
      script.src = "//www.instagram.com/embed.js";
      script.onload = () => {
        try {
          if ((window as any).instgrm) {
            (window as any).instgrm.Widgets.load();
          }
        } catch (e) {
          // ignore
        }
      };
      document.body.appendChild(script);
    }
  }, [permalink]);

  return (
    <div
      ref={containerRef}
      className={`relative mx-auto rounded-3xl overflow-hidden border border-amber-500/30 bg-zinc-950 p-4 sm:p-6 shadow-2xl ${className}`}
    >
      {/* Header bar */}
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800">
        <a
          href={authorUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 p-[2px]">
            <div className="h-full w-full rounded-full bg-zinc-950 flex items-center justify-center">
              <Instagram className="h-4 w-4 text-pink-400 group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div>
            <div className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors flex items-center gap-1">
              Alexander Raja <span className="text-[10px] text-pink-400 font-normal">({authorHandle})</span>
            </div>
            <div className="text-[10px] text-zinc-400">Master Artisan • CarpenterBullet</div>
          </div>
        </a>

        <a
          href={authorUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 border border-pink-500/30 transition cursor-pointer"
        >
          Follow <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      {/* Embed Frame */}
      <div className="relative mx-auto w-full max-w-[380px] rounded-2xl overflow-hidden bg-black shadow-inner aspect-[9/16] max-h-[580px] border border-zinc-800/80">
        <iframe
          src={embedUrl}
          title={title}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          scrolling="no"
        />
      </div>

      {/* Caption & Actions */}
      <div className="mt-4 pt-3 border-t border-zinc-800/80 space-y-3">
        <p className="text-xs text-zinc-300 line-clamp-2 leading-relaxed">
          {caption}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <a
            href={permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:brightness-110 text-white text-xs font-semibold shadow-md transition active:scale-95"
          >
            <Instagram className="h-3.5 w-3.5" /> Watch on Instagram
          </a>

          <a
            href="https://wa.me/918248651695?text=Hi%20Alexander%20Raja!%20I%20saw%20your%20Instagram%20Reel%20(DfgStpFhi9a)%20on%20CarpenterBullet.%20I%20want%20to%20order/book."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md transition active:scale-95"
          >
            <MessageCircle className="h-3.5 w-3.5" /> Chat with Alexander
          </a>
        </div>
      </div>
    </div>
  );
}
