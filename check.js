import { isAdmin } from "./_auth.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }
  if (!(await isAdmin(req))) {
    return res.status(401).json({ success: false, message: "Not logged in" });
  }
  return res.status(200).json({ success: true });
}
