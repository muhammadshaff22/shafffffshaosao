import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AuthModal({ open, onClose, onSuccess, videoId }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ videoId, username, password })
      });
      const data = await res.json();
      if (data.ok) {
        // Mark this video unlocked in sessionStorage
        if (typeof window !== "undefined") {
          const key = `unlocked:${videoId}`;
          sessionStorage.setItem(key, "1");
        }
        onSuccess?.();
      } else {
        setError(data.message || "Invalid credentials");
      }
    } catch (e) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="w-[92%] max-w-sm rounded-2xl bg-neutral-900 border border-white/10 p-6"
          >
            <h3 className="text-xl font-semibold mb-4">
              Enter Admin Credentials
            </h3>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-white/10 px-3 py-2 outline-none focus:border-gold"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl bg-black/40 border border-white/10 px-3 py-2 outline-none focus:border-gold"
              />
              {error && <p className="text-red-400 text-sm">{error}</p>}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl border border-white/10 hover:bg-white/5 transition"
              >
                Cancel
              </button>
              <button
                onClick={submit}
                disabled={loading}
                className="px-4 py-2 rounded-xl bg-gold text-black font-medium hover:shadow-glow transition disabled:opacity-60"
              >
                {loading ? "Checking..." : "Unlock"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
