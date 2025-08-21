import { videoCredentials } from "@/lib/videos";

/**
 * POST /api/login
 * body: { videoId, username, password }
 * Returns: { ok: boolean, message?: string }
 *
 * NOTE: For production, consider adding rate limiting and real auth.
 */
export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, message: "Method not allowed" });
  }

  const { videoId, username, password } = req.body || {};
  if (!videoId || !username || !password) {
    return res.status(400).json({ ok: false, message: "Missing fields" });
  }

  const record = videoCredentials[videoId];
  if (!record) {
    return res.status(404).json({ ok: false, message: "Video not found" });
  }

  const ok = record.username === username && record.password === password;
  if (!ok) {
    return res.status(401).json({ ok: false, message: "Invalid credentials" });
  }

  // No token — client uses sessionStorage by videoId.
  return res.status(200).json({ ok: true });
}
