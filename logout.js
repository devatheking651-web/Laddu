import { clearAdminCookie, isAdmin, sameOrigin } from "./_auth.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }
  if (!sameOrigin(req)) {
    return res.status(403).json({ message: "Invalid request origin" });
  }
  if (!(await isAdmin(req))) {
    return res.status(401).json({ message: "Not authenticated" });
  }
  clearAdminCookie(res);
  return res.status(200).json({ success: true, message: "Logged out" });
}
