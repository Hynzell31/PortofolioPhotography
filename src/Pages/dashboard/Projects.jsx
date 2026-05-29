import { useEffect, useState, useRef } from "react";
import { supabase } from "../../supabase";
import {
  Plus,
  Trash2,
  Upload,
  Camera,
  X,
  ImageIcon,
  Pencil,
  Play,
  Video,
  Tag,
} from "lucide-react";

const CATEGORIES = [
  "Wedding",
  "Prewedding",
  "Portrait",
  "Event",
  "Product",
  "Fashion",
  "Landscape",
  "Videography",
  "Other",
];

const CATEGORY_COLORS = {
  Wedding: "from-rose-500/80 to-pink-500/80",
  Prewedding: "from-pink-500/80 to-fuchsia-500/80",
  Portrait: "from-violet-500/80 to-purple-500/80",
  Event: "from-blue-500/80 to-indigo-500/80",
  Product: "from-emerald-500/80 to-teal-500/80",
  Fashion: "from-amber-500/80 to-orange-500/80",
  Landscape: "from-sky-500/80 to-cyan-500/80",
  Videography: "from-red-500/80 to-rose-500/80",
  Other: "from-gray-500/80 to-slate-500/80",
};

/* ─── Video Modal ────────────────────────────────────────────── */
const VideoModal = ({ url, onClose }) => {
  const getEmbedUrl = (raw) => {
    try {
      const u = new URL(raw);
      if (u.hostname.includes("youtube.com") || u.hostname.includes("youtu.be")) {
        const id = u.searchParams.get("v") || u.pathname.split("/").pop();
        return `https://www.youtube.com/embed/${id}?autoplay=1`;
      }
      if (u.hostname.includes("vimeo.com")) {
        const id = u.pathname.split("/").pop();
        return `https://player.vimeo.com/video/${id}?autoplay=1`;
      }
    } catch (_) {}
    return raw;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" />
      <div
        className="relative z-10 w-full max-w-4xl aspect-video rounded-2xl overflow-hidden border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          src={getEmbedUrl(url)}
          className="w-full h-full"
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      </div>
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-20 p-2 bg-white/10 hover:bg-white/20 rounded-full border border-white/15 transition-colors"
      >
        <X className="w-5 h-5 text-white" />
      </button>
    </div>
  );
};

/* ─── Portfolio Card ─────────────────────────────────────────── */
const PortfolioCard = ({ item, onDelete, onEdit, onPlay }) => {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const colorClass = CATEGORY_COLORS[item.Category] || CATEGORY_COLORS.Other;

  // Autoplay when card enters viewport
  useEffect(() => {
    if (!item.VideoUrl) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.45 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [item.VideoUrl]);

  // Build embed URL (muted + autoplay + no controls)
  const getEmbedUrl = (url) => {
    try {
      const u = new URL(url);
      if (u.hostname.includes("youtube.com") || u.hostname.includes("youtu.be")) {
        const id = u.searchParams.get("v") || u.pathname.split("/").pop();
        return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&disablekb=1&modestbranding=1&rel=0&iv_load_policy=3`;
      }
      if (u.hostname.includes("vimeo.com")) {
        const id = u.pathname.split("/").pop();
        return `https://player.vimeo.com/video/${id}?autoplay=1&muted=1&loop=1&background=1`;
      }
    } catch (_) {}
    return null;
  };

  const isDirectVideo = item.VideoUrl && /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(item.VideoUrl);
  const embedUrl = item.VideoUrl && !isDirectVideo ? getEmbedUrl(item.VideoUrl) : null;
  const showVideo = isVisible && item.VideoUrl;

  return (
    <div ref={cardRef} className="relative group rounded-2xl overflow-hidden aspect-[4/5] bg-white/5 border border-white/8 cursor-pointer">

      {/* ── Thumbnail (selalu ada sebagai fallback) ── */}
      {item.Img && (
        <img
          src={item.Img}
          alt={item.Title}
          onLoad={() => setImgLoaded(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
            showVideo ? "opacity-0" : "opacity-100 group-hover:scale-105"
          }`}
        />
      )}
      {!item.Img && !item.VideoUrl && (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-indigo-500/10 to-purple-500/10">
          <ImageIcon className="w-10 h-10 text-white/20" />
        </div>
      )}

      {/* ── Autoplay video (saat card terlihat) ── */}
      {showVideo && (
        <div className="absolute inset-0 overflow-hidden">
          {isDirectVideo ? (
            // Direct file (mp4/webm/mov)
            <video
              src={item.VideoUrl}
              autoPlay
              muted
              loop
              playsInline
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full w-auto h-auto object-cover"
              style={{ minWidth: "100%", minHeight: "100%" }}
            />
          ) : embedUrl ? (
            // YouTube / Vimeo iframe — scaled to cover portrait card
            <iframe
              key={isVisible ? "on" : "off"}  // remount saat visible toggle
              src={embedUrl}
              allow="autoplay; muted"
              className="absolute top-1/2 left-1/2"
              style={{
                width: "222%",          // cover portrait card dengan video landscape
                height: "100%",
                transform: "translate(-50%, -50%)",
                border: "none",
                pointerEvents: "none",
              }}
            />
          ) : null}
        </div>
      )}

      {/* ── Gradient overlay ── */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none" />

      {/* ── Category badge ── */}
      {item.Category && (
        <div className="absolute top-3 left-3 z-10">
          <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold text-white bg-gradient-to-r ${colorClass} backdrop-blur-sm shadow-lg`}>
            {item.Category}
          </span>
        </div>
      )}

      {/* ── Video indicator / play with sound button ── */}
      {item.VideoUrl && (
        <button
          onClick={() => onPlay(item.VideoUrl)}
          className={`absolute top-3 right-3 z-10 flex items-center gap-1 px-2.5 py-1.5 rounded-full border backdrop-blur-sm transition-all duration-300 ${
            showVideo
              ? "bg-red-500/80 border-red-400/40 text-white"
              : "bg-black/50 border-white/20 text-white hover:bg-red-500/80"
          }`}
          title="Putar video dengan suara"
        >
          <Play className="w-3 h-3 fill-white" />
          {showVideo && <span className="text-[9px] font-medium">LIVE</span>}
        </button>
      )}

      {/* ── Info bawah ── */}
      <div className="absolute bottom-0 left-0 right-0 p-3 z-10">
        <h3 className="text-white font-semibold text-sm leading-tight line-clamp-1 mb-1">{item.Title}</h3>
        {item.Tags?.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {item.Tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-[9px] text-white/60 bg-white/10 px-1.5 py-0.5 rounded-full">#{tag}</span>
            ))}
          </div>
        )}
      </div>

      {/* ── Hover overlay — edit/delete ── */}
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3 z-20">
        <button
          onClick={() => onEdit(item)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-500/80 hover:bg-indigo-500 border border-indigo-400/40 text-white text-xs font-medium backdrop-blur-sm transition-all shadow-lg"
        >
          <Pencil className="w-3.5 h-3.5" /> Edit
        </button>
        <button
          onClick={() => onDelete(item.id)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-500/80 hover:bg-red-500 border border-red-400/40 text-white text-xs font-medium backdrop-blur-sm transition-all shadow-lg"
        >
          <Trash2 className="w-3.5 h-3.5" /> Hapus
        </button>
      </div>
    </div>
  );
};

/* ─── Skeleton ───────────────────────────────────────────────── */
const SkeletonCard = () => (
  <div className="aspect-[4/5] rounded-2xl bg-white/5 border border-white/8 animate-pulse" />
);

/* ─── Modal wrapper ──────────────────────────────────────────── */
const Modal = ({ title, onClose, children }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
    <div className="relative z-10 w-full max-w-2xl flex flex-col" style={{ maxHeight: "calc(100vh - 24px)" }}>
      <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-2xl blur opacity-20 pointer-events-none" />
      <div className="relative bg-[#0a0a1a] border border-white/12 rounded-2xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/8 shrink-0">
          <h2 className="text-base font-semibold text-white">{title}</h2>
          <button type="button" onClick={onClose} className="p-1 text-gray-500 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  </div>
);

/* ─── Input helpers ──────────────────────────────────────────── */
const inputCls =
  "w-full bg-[#0d0d22] border border-white/10 rounded-xl px-4 py-2.5 text-gray-200 placeholder-gray-600 text-sm outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/20 transition-all";

const Label = ({ children }) => (
  <label className="text-xs text-indigo-300/70 uppercase tracking-wider font-medium">{children}</label>
);

/* ─── Portfolio Form ─────────────────────────────────────────── */
const PortfolioForm = ({ initial, onSubmit, onCancel, submitLabel = "Simpan", uploading, uploadProgress }) => {
  const [form, setForm] = useState({
    Title: initial?.Title || "",
    Description: initial?.Description || "",
    Category: initial?.Category || "Portrait",
    Tags: Array.isArray(initial?.Tags) ? initial.Tags.join(", ") : initial?.Tags || "",
  });
  const [photoFile, setPhotoFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(initial?.Img || null);
  const [videoPreview, setVideoPreview] = useState(initial?.VideoUrl || null);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handlePhotoChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setPhotoFile(f);
    setPhotoPreview(URL.createObjectURL(f));
  };

  const handleVideoChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setVideoFile(f);
    setVideoPreview(URL.createObjectURL(f));
  };

  const fmtSize = (bytes) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
    return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
  };

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onSubmit(form, photoFile, videoFile); }}
      className="p-5 sm:p-6 space-y-4"
    >
      {/* Title */}
      <div className="space-y-1.5">
        <Label>Judul / Nama Sesi</Label>
        <input type="text" value={form.Title} onChange={set("Title")}
          placeholder="e.g. Wedding Aditya & Risa" required className={inputCls} />
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <Label>Deskripsi</Label>
        <textarea value={form.Description} onChange={set("Description")}
          placeholder="Ceritakan tentang sesi foto/video ini..."
          rows={3} className={`${inputCls} resize-none`} />
      </div>

      {/* Category + Tags */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Kategori</Label>
          <select value={form.Category} onChange={set("Category")} className={inputCls}>
            {CATEGORIES.map((c) => <option key={c} value={c} className="bg-[#0d0d22]">{c}</option>)}
          </select>
        </div>
        <div className="space-y-1.5">
          <Label>Tags (pisah koma)</Label>
          <input type="text" value={form.Tags} onChange={set("Tags")}
            placeholder="e.g. outdoor, golden hour, intimate" className={inputCls} />
        </div>
      </div>

      {/* Photo upload */}
      <div className="space-y-1.5">
        <Label>Upload Foto (thumbnail)</Label>
        <label className="flex items-center gap-4 w-full bg-[#0d0d22] border border-dashed border-white/15 rounded-xl px-4 py-4 cursor-pointer hover:border-indigo-500/40 hover:bg-white/4 transition-all">
          {photoPreview ? (
            <img src={photoPreview} className="h-20 w-16 object-cover rounded-lg border border-white/10" alt="preview" />
          ) : (
            <div className="w-16 h-20 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
              <Camera className="w-5 h-5 text-gray-600" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-300">{photoFile ? photoFile.name : (photoPreview ? "Ganti foto" : "Klik untuk upload foto")}</p>
            <p className="text-xs text-gray-600 mt-0.5">
              {photoFile ? fmtSize(photoFile.size) : "PNG, JPG, WEBP — hingga 5 GB"}
            </p>
          </div>
          <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
        </label>
      </div>

      {/* Video upload */}
      <div className="space-y-1.5">
        <Label>Upload Video (opsional)</Label>
        <label className="flex items-center gap-4 w-full bg-[#0d0d22] border border-dashed border-white/15 rounded-xl px-4 py-4 cursor-pointer hover:border-red-500/30 hover:bg-white/4 transition-all">
          {videoPreview ? (
            <video src={videoPreview} className="h-20 w-16 object-cover rounded-lg border border-white/10" muted />
          ) : (
            <div className="w-16 h-20 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
              <Video className="w-5 h-5 text-gray-600" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-300">{videoFile ? videoFile.name : (videoPreview ? "Ganti video" : "Klik untuk upload video")}</p>
            <p className="text-xs text-gray-600 mt-0.5">
              {videoFile ? fmtSize(videoFile.size) : "MP4, MOV, WEBM — hingga 5 GB"}
            </p>
          </div>
          <input type="file" accept="video/*" onChange={handleVideoChange} className="hidden" />
        </label>
      </div>

      {/* Upload progress bar */}
      {uploading && (
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-gray-400">
            <span>Mengupload...</span>
            <span>{uploadProgress}%</span>
          </div>
          <div className="w-full bg-white/5 rounded-full h-2 overflow-hidden">
            <div
              className="h-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
          <p className="text-[10px] text-gray-600 text-center">
            Jangan tutup halaman ini saat upload berlangsung
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-2 pt-1">
        <button type="button" onClick={onCancel}
          className="px-4 py-2 rounded-xl border border-white/10 text-gray-400 hover:text-white text-sm transition-colors">
          Batal
        </button>
        <button type="submit" disabled={uploading} className="relative group/s">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#4f52c9] to-[#8644c5] rounded-xl opacity-60 blur group-hover/s:opacity-100 transition duration-300" />
          <div className="relative flex items-center gap-2 px-5 py-2 bg-[#030014] rounded-xl border border-white/10">
            {uploading ? (
              <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <Upload className="w-4 h-4 text-indigo-400" />
            )}
            <span className="text-sm text-gray-200">{uploading ? `Mengupload ${uploadProgress}%` : submitLabel}</span>
          </div>
        </button>
      </div>
    </form>
  );
};

/* ─── Main Component ─────────────────────────────────────────── */
export default function Projects() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [videoUrl, setVideoUrl] = useState(null);
  const [filterCat, setFilterCat] = useState("All");

  const fetchItems = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });
    setItems(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchItems(); }, []);

  // Upload file dengan progress tracking via XHR
  const uploadFileWithProgress = (file, bucket) => {
    return new Promise((resolve, reject) => {
      const ext = file.name.split(".").pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      const xhr = new XMLHttpRequest();

      xhr.upload.addEventListener("progress", (e) => {
        if (e.lengthComputable) {
          setUploadProgress(Math.round((e.loaded / e.total) * 100));
        }
      });

      xhr.addEventListener("load", () => {
        if (xhr.status === 200) {
          const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
          resolve(data.publicUrl);
        } else {
          reject(new Error(`Upload gagal: ${xhr.status} — ${xhr.responseText}`));
        }
      });

      xhr.addEventListener("error", () => reject(new Error("Koneksi terputus saat upload")));

      xhr.open("POST", `${supabaseUrl}/storage/v1/object/${bucket}/${fileName}`);
      xhr.setRequestHeader("Authorization", `Bearer ${supabaseKey}`);
      xhr.setRequestHeader("Content-Type", file.type || "application/octet-stream");
      xhr.setRequestHeader("x-upsert", "false");
      xhr.send(file);
    });
  };

  const buildPayload = (form, imgUrl, vidUrl) => ({
    Title: form.Title,
    Description: form.Description,
    Category: form.Category,
    Tags: form.Tags.split(",").map((s) => s.trim()).filter(Boolean),
    Img: imgUrl,
    VideoUrl: vidUrl,
  });

  const handleCreate = async (form, photoFile, videoFile) => {
    setUploading(true);
    setUploadProgress(0);
    try {
      let imgUrl = "";
      let vidUrl = "";

      if (photoFile) {
        imgUrl = await uploadFileWithProgress(photoFile, "project-images");
        setUploadProgress(0);
      }
      if (videoFile) {
        vidUrl = await uploadFileWithProgress(videoFile, "project-images");
      }

      await supabase.from("projects").insert(buildPayload(form, imgUrl, vidUrl));
      setShowCreate(false);
    } catch (err) {
      alert("Upload gagal: " + err.message);
    } finally {
      setUploading(false);
      setUploadProgress(0);
      fetchItems();
    }
  };

  const handleEdit = async (form, photoFile, videoFile) => {
    setUploading(true);
    setUploadProgress(0);
    try {
      let imgUrl = editItem.Img || "";
      let vidUrl = editItem.VideoUrl || "";

      if (photoFile) {
        imgUrl = await uploadFileWithProgress(photoFile, "project-images");
        setUploadProgress(0);
      }
      if (videoFile) {
        vidUrl = await uploadFileWithProgress(videoFile, "project-images");
      }

      await supabase.from("projects").update(buildPayload(form, imgUrl, vidUrl)).eq("id", editItem.id);
      setEditItem(null);
    } catch (err) {
      alert("Upload gagal: " + err.message);
    } finally {
      setUploading(false);
      setUploadProgress(0);
      fetchItems();
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Hapus item ini dari portfolio?")) return;
    await supabase.from("projects").delete().eq("id", id);
    fetchItems();
  };

  const categories = ["All", ...CATEGORIES.filter((c) => items.some((i) => i.Category === c))];
  const displayed = filterCat === "All" ? items : items.filter((i) => i.Category === filterCat);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-xl blur opacity-50" />
            <div className="relative w-9 h-9 bg-[#030014] rounded-xl border border-white/15 flex items-center justify-center">
              <Camera className="w-4 h-4 text-indigo-400" />
            </div>
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white">Portfolio</h1>
            <p className="text-gray-500 text-xs">
              {loading ? "Memuat..." : `${items.length} karya`}
            </p>
          </div>
        </div>

        <button onClick={() => setShowCreate(true)} className="relative group shrink-0">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#4f52c9] to-[#8644c5] rounded-xl opacity-50 blur group-hover:opacity-80 transition duration-300" />
          <div className="relative flex items-center gap-2 px-4 py-2.5 bg-[#030014] rounded-xl border border-white/10">
            <Plus className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-gray-200">Tambah Karya</span>
          </div>
        </button>
      </div>

      {/* Category filter pills */}
      {!loading && items.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${
                filterCat === cat
                  ? "bg-indigo-500/20 border-indigo-500/50 text-indigo-300"
                  : "bg-white/5 border-white/10 text-gray-400 hover:border-white/20 hover:text-gray-200"
              }`}
            >
              {cat}
              {cat !== "All" && (
                <span className="ml-1.5 text-[10px] opacity-60">
                  {items.filter((i) => i.Category === cat).length}
                </span>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Modals */}
      {showCreate && (
        <Modal title="Tambah Karya Baru" onClose={() => setShowCreate(false)}>
          <PortfolioForm
            onSubmit={handleCreate}
            onCancel={() => setShowCreate(false)}
            submitLabel="Simpan Karya"
            uploading={uploading}
            uploadProgress={uploadProgress}
          />
        </Modal>
      )}
      {editItem && (
        <Modal title="Edit Karya" onClose={() => setEditItem(null)}>
          <PortfolioForm
            initial={editItem}
            onSubmit={handleEdit}
            onCancel={() => setEditItem(null)}
            submitLabel="Update Karya"
            uploading={uploading}
            uploadProgress={uploadProgress}
          />
        </Modal>
      )}
      {videoUrl && <VideoModal url={videoUrl} onClose={() => setVideoUrl(null)} />}

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
          {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : displayed.length === 0 ? (
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-2xl blur opacity-10" />
          <div className="relative bg-white/5 border border-white/12 rounded-2xl p-16 text-center">
            <Camera className="w-10 h-10 text-gray-700 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">
              {filterCat === "All"
                ? "Belum ada karya. Tambahkan karya pertamamu!"
                : `Belum ada karya di kategori "${filterCat}"`}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3">
          {displayed.map((item) => (
            <PortfolioCard
              key={item.id}
              item={item}
              onDelete={handleDelete}
              onEdit={setEditItem}
              onPlay={setVideoUrl}
            />
          ))}
        </div>
      )}
    </div>
  );
}
