import { useEffect, useState } from "react";
import AuthModal from "./AuthModal";
import { motion } from "framer-motion";

export default function VideoCard({ video, index }) {
  const { id, title, src, thumbnail, description } = video;
  const [unlocked, setUnlocked] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const key = `unlocked:${id}`;
      setUnlocked(sessionStorage.getItem(key) === "1");
    }
  }, [id]);

  const onSuccess = () => {
    setUnlocked(true);
    setOpen(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group rounded-2xl overflow-hidden border border-white/10 bg-neutral-950"
    >
      <div className="relative aspect-video w-full overflow-hidden">
        {unlocked ? (
          <video
            className="w-full h-full object-cover"
            src={src}
            controls
            preload="metadata"
          />
        ) : (
          <>
            <img
              src={thumbnail}
              alt={title}
              className="w-full h-full object-cover opacity-70"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-3">
              <div className="h-12 w-12 rounded-full border border-gold flex items-center justify-center">
                <span className="text-gold text-lg">🔒</span>
              </div>
              <button
                onClick={() => setOpen(true)}
                className="px-4 py-2 rounded-xl bg-gold text-black font-medium hover:shadow-glow transition"
              >
                Unlock to Watch
              </button>
              <p className="text-xs text-white/70">Each video has its own login</p>
            </div>
          </>
        )}
      </div>

      <div className="p-4 md:p-5">
        <h4 className="text-lg md:text-xl font-semibold">{title}</h4>
        {description && <p className="text-white/70 text-sm mt-1">{description}</p>}
      </div>

      <AuthModal
        open={open}
        onClose={() => setOpen(false)}
        onSuccess={onSuccess}
        videoId={id}
      />
    </motion.div>
  );
}
