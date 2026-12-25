import { useState, useEffect, useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Layers,
  Plus,
  Image as ImageIcon,
  MapPin,
  IndianRupee,
  Clock,
  Sparkles,
  CheckCircle2,
  Trash2,
  Loader2,
  Upload,
  X,
  Star,
  ArrowLeft,
  ArrowRight
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { resolveImage, uploadImage, uploadMultipleImages } from "@/lib/product-images";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/vendor/projects")({
  component: VendorProjectsPage,
});

function VendorProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "Cupboard & Drawer",
    city: "Chennai",
    area: "Ambattur",
    beforeImageUrl: "",
    afterImageUrl: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80",
    durationDays: 3,
    priceRangeText: "₹25,000 - ₹35,000",
    materialsUsedText: "Greenply Plywood, Hettich Soft-Close Hinges",
  });

  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string | null>(null);
  const [isDraggingGallery, setIsDraggingGallery] = useState(false);

  const beforeFileRef = useRef<HTMLInputElement>(null);
  const afterFileRef = useRef<HTMLInputElement>(null);
  const galleryFileRef = useRef<HTMLInputElement>(null);

  const categories = [
    "Cupboard & Drawer",
    "Wooden Door",
    "Modular Kitchen",
    "Furniture Assembly",
    "Furniture Repair",
    "Shelf & Cabinet",
  ];

  useEffect(() => {
    fetchMyProjects();
  }, []);

  const fetchMyProjects = async () => {
    setIsLoading(true);
    try {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData?.user?.id) return;

      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("vendor_id", userData.user.id)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setProjects(data);
      }
    } catch (err) {
      console.error("Fetch projects error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUploadSingle = async (file: File, field: "beforeImageUrl" | "afterImageUrl") => {
    if (file.size > 10 * 1024 * 1024) {
      toast.error("File exceeds 10MB limit.");
      return;
    }
    setUploading(true);
    setUploadProgress(`Uploading ${field === "beforeImageUrl" ? "Before" : "After"} photo...`);
    try {
      const fileExt = file.name.split(".").pop() || "jpg";
      const filePath = `projects/${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
      const url = await uploadImage(file, filePath);
      setForm((prev) => ({ ...prev, [field]: url }));
      toast.success("Photo uploaded successfully!");
    } catch (err: any) {
      toast.error(`Upload failed: ${err.message}`);
    } finally {
      setUploading(false);
      setUploadProgress(null);
    }
  };

  const handleUploadGalleryImages = async (filesList: FileList | File[]) => {
    const rawFiles = Array.from(filesList);
    if (rawFiles.length === 0) return;

    const validFiles: File[] = [];
    for (const f of rawFiles) {
      if (f.size > 10 * 1024 * 1024) {
        toast.error(`"${f.name}" exceeds 10MB limit.`);
      } else {
        validFiles.push(f);
      }
    }
    if (validFiles.length === 0) return;

    setUploading(true);
    setUploadProgress(`Uploading ${validFiles.length} project photo${validFiles.length > 1 ? "s" : ""}...`);
    try {
      const publicUrls = await uploadMultipleImages(
        validFiles,
        "projects",
        (done, total, name) => {
          setUploadProgress(`Uploading project photo ${done}/${total}... (${name})`);
        }
      );
      setGalleryImages((prev) => [...prev, ...publicUrls]);
      toast.success(`Uploaded ${publicUrls.length} project photo${publicUrls.length > 1 ? "s" : ""}!`);
      if (galleryFileRef.current) galleryFileRef.current.value = "";
    } catch (err: any) {
      toast.error(`Upload failed: ${err.message}`);
    } finally {
      setUploading(false);
      setUploadProgress(null);
    }
  };

  const handleSubmitProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.afterImageUrl) {
      toast.error("Please enter project title and completed after photo.");
      return;
    }

    setIsSubmitting(true);
    try {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData?.user?.id) {
        toast.error("User not authenticated.");
        return;
      }

      const slug = `${form.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`;
      const materialsArray = form.materialsUsedText.split(",").map((m) => m.trim()).filter(Boolean);

      const { error } = await supabase.from("projects").insert({
        vendor_id: userData.user.id,
        slug,
        title: form.title,
        description: form.description,
        category: form.category,
        city: form.city,
        area: form.area,
        before_image_url: form.beforeImageUrl || null,
        after_image_url: form.afterImageUrl,
        gallery_images: galleryImages.length > 0 ? galleryImages : null,
        duration_days: Number(form.durationDays),
        price_range_text: form.priceRangeText,
        materials_used: materialsArray,
        featured: true,
      });

      if (error) throw error;

      toast.success("Project portfolio entry published!");
      setIsAdding(false);
      setGalleryImages([]);
      setForm({
        title: "",
        description: "",
        category: "Cupboard & Drawer",
        city: "Chennai",
        area: "Ambattur",
        beforeImageUrl: "",
        afterImageUrl: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=800&q=80",
        durationDays: 3,
        priceRangeText: "₹25,000 - ₹35,000",
        materialsUsedText: "Greenply Plywood, Hettich Soft-Close Hinges",
      });
      fetchMyProjects();
    } catch (err: any) {
      console.error("Create project error:", err);
      toast.error(err.message || "Failed to publish project.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div>
          <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
            Portfolio Showcase Manager
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight mt-0.5">
            My Carpentry Projects
          </h1>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md cursor-pointer transition"
        >
          <Plus className="w-4 h-4" /> {isAdding ? "Cancel" : "Add New Project"}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmitProject} className="bg-card rounded-2xl p-6 border border-border space-y-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <h2 className="font-bold text-base">Add New Portfolio Project</h2>
            <span className="text-xs text-muted-foreground">Upload 2 or more before/after & progress photos</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Project Title *</label>
              <input
                type="text"
                required
                placeholder="e.g. 3-Door Teak Wardrobe in Ambattur"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-xl border border-border bg-background p-2.5 text-xs outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-xl border border-border bg-background p-2.5 text-xs outline-none focus:border-primary"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Description</label>
            <textarea
              rows={3}
              placeholder="Describe materials, custom fittings, and work duration..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full rounded-xl border border-border bg-background p-2.5 text-xs outline-none focus:border-primary"
            />
          </div>

          {/* Before & After Photos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Before Photo */}
            <div className="p-3.5 rounded-2xl border border-border bg-muted/10 space-y-2">
              <label className="block text-xs font-bold text-foreground">Before Photo (Optional)</label>
              {form.beforeImageUrl && (
                <div className="relative h-28 rounded-xl overflow-hidden border border-border bg-slate-800">
                  <img src={resolveImage(form.beforeImageUrl)} alt="Before" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, beforeImageUrl: "" })}
                    className="absolute top-1.5 right-1.5 bg-black/70 hover:bg-black text-white p-1 rounded-full cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Paste URL or upload below"
                  value={form.beforeImageUrl}
                  onChange={(e) => setForm({ ...form, beforeImageUrl: e.target.value })}
                  className="flex-1 rounded-xl border border-border bg-background p-2 text-xs outline-none"
                />
                <button
                  type="button"
                  onClick={() => beforeFileRef.current?.click()}
                  className="px-3 py-2 rounded-xl bg-secondary text-xs font-semibold border border-border hover:bg-accent flex items-center gap-1 cursor-pointer"
                >
                  <Upload className="w-3 h-3" /> Upload
                </button>
                <input
                  ref={beforeFileRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => e.target.files?.[0] && handleUploadSingle(e.target.files[0], "beforeImageUrl")}
                  className="sr-only"
                />
              </div>
            </div>

            {/* After Photo */}
            <div className="p-3.5 rounded-2xl border border-border bg-muted/10 space-y-2">
              <label className="block text-xs font-bold text-foreground">After (Completed) Photo *</label>
              {form.afterImageUrl && (
                <div className="relative h-28 rounded-xl overflow-hidden border border-border bg-slate-800">
                  <img src={resolveImage(form.afterImageUrl)} alt="After" className="w-full h-full object-cover" />
                  <span className="absolute top-1.5 left-1.5 bg-emerald-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                    Primary Cover
                  </span>
                </div>
              )}
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  placeholder="Paste completed photo URL or upload"
                  value={form.afterImageUrl}
                  onChange={(e) => setForm({ ...form, afterImageUrl: e.target.value })}
                  className="flex-1 rounded-xl border border-border bg-background p-2 text-xs outline-none"
                />
                <button
                  type="button"
                  onClick={() => afterFileRef.current?.click()}
                  className="px-3 py-2 rounded-xl bg-secondary text-xs font-semibold border border-border hover:bg-accent flex items-center gap-1 cursor-pointer"
                >
                  <Upload className="w-3 h-3" /> Upload
                </button>
                <input
                  ref={afterFileRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => e.target.files?.[0] && handleUploadSingle(e.target.files[0], "afterImageUrl")}
                  className="sr-only"
                />
              </div>
            </div>
          </div>

          {/* Additional Multi-Image Gallery for Project */}
          <div className="space-y-3 p-4 rounded-2xl border-2 border-dashed border-border bg-muted/10">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Upload className="h-3.5 w-3.5" />
                Additional Project Gallery Photos (Upload 2 or more images)
              </label>
              <span className="text-[10px] text-muted-foreground bg-muted px-2 py-0.5 rounded-full font-mono">
                {galleryImages.length} additional photo{galleryImages.length !== 1 ? "s" : ""}
              </span>
            </div>

            {/* Gallery Thumbnails */}
            {galleryImages.length > 0 && (
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 max-h-[200px] overflow-y-auto p-2 border border-border/40 rounded-xl bg-card">
                {galleryImages.map((img, idx) => (
                  <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-border group shrink-0 shadow-sm bg-muted/20">
                    <img src={resolveImage(img)} alt={`Gallery ${idx + 1}`} className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setGalleryImages((prev) => prev.filter((_, i) => i !== idx))}
                      className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition cursor-pointer"
                      title="Remove photo"
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Multi-file Dropzone */}
            <label
              onDragOver={(e) => {
                e.preventDefault();
                setIsDraggingGallery(true);
              }}
              onDragLeave={() => setIsDraggingGallery(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDraggingGallery(false);
                if (e.dataTransfer.files?.length) {
                  handleUploadGalleryImages(e.dataTransfer.files);
                }
              }}
              className={`flex flex-col items-center justify-center gap-2 p-5 rounded-xl border border-dashed cursor-pointer transition-colors ${
                isDraggingGallery
                  ? "border-primary bg-primary/10"
                  : uploading
                  ? "border-primary/50 bg-primary/5 animate-pulse"
                  : "border-border hover:border-primary/50 hover:bg-primary/5"
              }`}
            >
              {uploading ? (
                <>
                  <Loader2 className="h-6 w-6 text-primary animate-spin" />
                  <p className="text-xs text-primary font-medium">{uploadProgress}</p>
                </>
              ) : (
                <>
                  <Upload className="h-6 w-6 text-muted-foreground" />
                  <div className="text-center">
                    <p className="text-xs font-semibold text-foreground">
                      Click to upload 2 or more project photos (or drag & drop)
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      Select multiple angle photos, craftsmanship close-ups, and in-progress shots
                    </p>
                  </div>
                </>
              )}
              <input
                ref={galleryFileRef}
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => e.target.files && handleUploadGalleryImages(e.target.files)}
                disabled={uploading}
                className="sr-only"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Area / Locality</label>
              <input
                type="text"
                value={form.area}
                onChange={(e) => setForm({ ...form, area: e.target.value })}
                className="w-full rounded-xl border border-border bg-background p-2.5 text-xs outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Cost Range Text</label>
              <input
                type="text"
                placeholder="e.g. ₹20,000 - ₹30,000"
                value={form.priceRangeText}
                onChange={(e) => setForm({ ...form, priceRangeText: e.target.value })}
                className="w-full rounded-xl border border-border bg-background p-2.5 text-xs outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Materials Used (Comma Separated)</label>
              <input
                type="text"
                placeholder="e.g. Teak Plywood, Hettich Hinges"
                value={form.materialsUsedText}
                onChange={(e) => setForm({ ...form, materialsUsedText: e.target.value })}
                className="w-full rounded-xl border border-border bg-background p-2.5 text-xs outline-none focus:border-primary"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting || uploading}
            className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer transition disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Publishing...
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" /> Publish Project to Portfolio Gallery
              </>
            )}
          </button>
        </form>
      )}

      {/* Projects List */}
      {isLoading ? (
        <div className="py-12 text-center text-muted-foreground">Loading portfolio projects...</div>
      ) : projects.length === 0 ? (
        <div className="p-12 text-center border border-dashed rounded-2xl bg-card">
          <Layers className="w-10 h-10 text-muted-foreground mx-auto mb-2" />
          <h3 className="font-bold text-base">No Portfolio Projects Published Yet</h3>
          <p className="text-xs text-muted-foreground mt-1">
            Showcase your completed wardrobes, door repairs, and custom woodwork to attract more customer leads.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p) => {
            const hasMultiple = (p.gallery_images && p.gallery_images.length > 0) || p.before_image_url;
            const allImagesCount = 1 + (p.before_image_url ? 1 : 0) + (p.gallery_images?.length || 0);

            return (
              <div key={p.id} className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm space-y-3 p-4">
                <div className="h-48 rounded-xl overflow-hidden relative bg-slate-800">
                  <img src={resolveImage(p.after_image_url)} alt={p.title} className="w-full h-full object-cover" />
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold">
                    {p.category}
                  </span>
                  {allImagesCount >= 2 && (
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-sm text-white text-[10px] font-bold flex items-center gap-1">
                      <ImageIcon className="w-3 h-3" /> {allImagesCount} photos
                    </span>
                  )}
                </div>

                {/* Additional gallery photo row preview */}
                {p.gallery_images && p.gallery_images.length > 0 && (
                  <div className="flex gap-1.5 overflow-x-auto pb-1">
                    {p.gallery_images.map((gImg: string, idx: number) => (
                      <div key={idx} className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-border/50">
                        <img src={resolveImage(gImg)} alt="" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                )}

                <h3 className="font-bold text-sm line-clamp-1">{p.title}</h3>
                <p className="text-xs text-muted-foreground line-clamp-2">{p.description}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border/60 font-medium">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-amber-600" /> {p.area}, {p.city}</span>
                  <span className="text-emerald-600 font-bold">{p.price_range_text}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
