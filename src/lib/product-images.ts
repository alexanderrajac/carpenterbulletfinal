import hero from "@/assets/hero.jpg";
import woodenLaptopCase from "@/assets/wooden_laptop_case.jpg";
import realArtisanWardrobe from "@/assets/real_artisan_wardrobe.jpg";
import multiverseChair from "@/assets/multiverse_chair.jpg";
import p1 from "@/assets/p1-lounge-chair.jpg";
import p2 from "@/assets/p2-dining-table.jpg";
import p3 from "@/assets/p3-side-table.jpg";
import p4 from "@/assets/p4-floating-shelf.jpg";
import p5 from "@/assets/p5-bookshelf.jpg";
import p6 from "@/assets/p6-storage-trunk.jpg";
import p7 from "@/assets/p7-cutting-board.jpg";
import p8 from "@/assets/p8-serving-tray.jpg";
import p9 from "@/assets/p9-bowl-set.jpg";
import p10 from "@/assets/p10-chisel-set.jpg";
import p11 from "@/assets/p11-wood-plane.jpg";
import p12 from "@/assets/p12-tool-roll.jpg";
import woodenWatercanAmmaDesign from "@/assets/wooden_watercan_amma_design.jpg";
import ceoAlexanderRaja from "@/assets/ceo-alexander-raja.jpg";
import teakWindowFrameJannal from "@/assets/teak-window-frame-jannal.jpg";
import tataSteelWoodDoorFrame from "@/assets/tata-steel-wood-door-frame.jpg";
import teakMainDoorVasakal from "@/assets/teak-main-door-vasakal.jpg";
import teakWoodenVentilator from "@/assets/teak-wooden-ventilator.jpg";
import teakPoojaMandir from "@/assets/teak-pooja-mandir.jpg";
import pleatedMosquitoNetDoor from "@/assets/pleated-mosquito-net-door.jpg";
import { supabase } from "@/integrations/supabase/client";

const map: Record<string, string> = {
  "hero.jpg": hero,
  "ceo-alexander-raja.jpg": ceoAlexanderRaja,
  "wooden_watercan_amma_design.jpg": woodenWatercanAmmaDesign,
  "real_artisan_wardrobe.jpg": realArtisanWardrobe,
  "multiverse_chair.jpg": multiverseChair,
  "teak-window-frame-jannal.jpg": teakWindowFrameJannal,
  "tata-steel-wood-door-frame.jpg": tataSteelWoodDoorFrame,
  "teak-main-door-vasakal.jpg": teakMainDoorVasakal,
  "teak-wooden-ventilator.jpg": teakWoodenVentilator,
  "teak-pooja-mandir.jpg": teakPoojaMandir,
  "pleated-mosquito-net-door.jpg": pleatedMosquitoNetDoor,
  "p1-lounge-chair.jpg": p1,
  "p2-dining-table.jpg": p2,
  "p3-side-table.jpg": p3,
  "p4-floating-shelf.jpg": p4,
  "p5-bookshelf.jpg": p5,
  "p6-storage-trunk.jpg": p6,
  "p7-cutting-board.jpg": p7,
  "p8-serving-tray.jpg": p8,
  "p9-bowl-set.jpg": p9,
  "p10-chisel-set.jpg": p10,
  "p11-wood-plane.jpg": p11,
  "p12-tool-roll.jpg": p12,
};

export const heroImage = woodenLaptopCase;
export const woodenWatercanImage = woodenWatercanAmmaDesign;
export const ceoImage = ceoAlexanderRaja;

const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || "dssi8rbh3";
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || "carpenterbullet_uploads";

/**
 * Resolves an image URL or local asset key.
 * Directs fast CDN URLs (like Unsplash) directly without slow proxying.
 * For Cloudinary assets, applies auto-format and auto-quality transformations.
 * If multiple comma-separated image URLs are passed, returns the primary (first) image.
 */
export function resolveImage(key: string | null | undefined, transformations?: string): string {
  if (!key || key.trim() === "") return p1;
  const rawKey = key.includes(",") ? key.split(",")[0].trim() : key.trim();
  if (!rawKey) return p1;
  const mapped = map[rawKey] ?? rawKey;

  // If it's already an Unsplash URL, Unsplash's global Imgix CDN is faster and already serves WebP/AVIF
  if (mapped.includes("images.unsplash.com")) {
    return mapped;
  }

  if (CLOUDINARY_CLOUD_NAME && (mapped.startsWith("http://") || mapped.startsWith("https://"))) {
    const tx = transformations || "f_auto,q_auto";
    
    // If it's already a Cloudinary upload URL, inject the transformations directly
    if (mapped.includes("res.cloudinary.com") && mapped.includes("/upload/")) {
      if (!mapped.includes("/upload/f_auto") && !mapped.includes("/upload/q_auto")) {
        return mapped.replace("/upload/", `/upload/${tx}/`);
      }
      return mapped;
    }
    
    // For Supabase or other external URLs, use Cloudinary Fetch API
    return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/fetch/${tx}/${encodeURIComponent(mapped)}`;
  }
  return mapped;
}

/**
 * Resolves an image string that may contain one or multiple comma-separated image keys/URLs.
 * Returns an array of resolved image URLs.
 */
export function resolveImageList(key: string | null | undefined, transformations?: string): string[] {
  if (!key || key.trim() === "") return [p1];
  const list = key
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);
  if (list.length === 0) return [p1];
  return list.map((item) => resolveImage(item, transformations));
}

/**
 * Uploads an image to Cloudinary if configured. Otherwise, uploads to Supabase storage.
 * Returns the public secure URL of the uploaded image.
 */
export async function uploadImage(file: File, path: string): Promise<string> {
  if (CLOUDINARY_CLOUD_NAME && CLOUDINARY_UPLOAD_PRESET) {
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
      formData.append("folder", "woodverse");

      const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        const data = await response.json();
        return data.secure_url;
      }
      const errorData = await response.json().catch(() => ({}));
      console.warn("[Image Upload] Cloudinary failed, falling back to Supabase storage:", errorData.error?.message || response.status);
    } catch (err) {
      console.warn("[Image Upload] Cloudinary request failed, falling back to Supabase storage:", err);
    }
  }

  // Fallback to Supabase storage upload
  const { error } = await supabase.storage
    .from("product-images")
    .upload(path, file, { cacheControl: "3600", upsert: true });

  if (error) {
    throw new Error(error.message);
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from("product-images").getPublicUrl(path);

  return publicUrl;
}

/**
 * Uploads multiple images sequentially/concurrently with progress reporting.
 * Returns an array of uploaded public URLs.
 */
export async function uploadMultipleImages(
  files: File[],
  folderPrefix = "products",
  onProgress?: (completed: number, total: number, currentName: string) => void
): Promise<string[]> {
  const urls: string[] = [];
  const total = files.length;

  for (let i = 0; i < total; i++) {
    const file = files[i];
    if (onProgress) {
      onProgress(i, total, file.name);
    }
    const fileExt = file.name.split(".").pop() || "jpg";
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
    const filePath = `${folderPrefix}/${fileName}`;

    const url = await uploadImage(file, filePath);
    urls.push(url);

    if (onProgress) {
      onProgress(i + 1, total, file.name);
    }
  }

  return urls;
}

/**
 * Uploads video clips or photos directly to Cloudinary with automatic fallback preview URL.
 */
export async function uploadMediaFile(file: File, folder = "woodreels"): Promise<string> {
  const isVideo = file.type.startsWith("video/");
  if (CLOUDINARY_CLOUD_NAME && CLOUDINARY_UPLOAD_PRESET) {
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
      formData.append("folder", folder);

      const endpoint = isVideo ? "video" : "image";
      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/${endpoint}/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (response.ok) {
        const data = await response.json();
        return data.secure_url;
      }
    } catch (err) {
      console.warn("[Media Upload] Cloudinary fallback triggered", err);
    }
  }

  // Fallback preview URL
  return URL.createObjectURL(file);
}

