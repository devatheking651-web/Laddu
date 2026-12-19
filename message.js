import { getSql } from "./_db.js";
import { isAdmin, sameOrigin } from "./_auth.js";

const fields = {
  title: 100,
  line1: 150,
  line2: 150,
  subtitle: 200
};

export default async function handler(req, res) {
  try {
    const sql = await getSql();

    if (req.method === "GET") {
      const rows = await sql`
        SELECT title, line1, line2, subtitle, updated_at
        FROM site_message WHERE id = 1
      `;
      return res.status(200).json({ success: true, data: rows[0] });
    }

    if (req.method === "PUT") {
      if (!sameOrigin(req)) {
        return res.status(403).json({ message: "Invalid request origin" });
      }
      if (!(await isAdmin(req))) {
        return res.status(401).json({ message: "Please login first" });
      }

      const data = {};
      for (const [field, max] of Object.entries(fields)) {
        const value = req.body?.[field];
        if (typeof value !== "string" || !value.trim() || value.length > max) {
          return res.status(400).json({
            message: `Invalid ${field}; maximum ${max} characters.`
          });
        }
        data[field] = value.trim();
      }

      const rows = await sql`
        UPDATE site_message SET
          title = ${data.title},
          line1 = ${data.line1},
          line2 = ${data.line2},
          subtitle = ${data.subtitle},
          updated_at = NOW()
        WHERE id = 1
        RETURNING title, line1, line2, subtitle, updated_at
      `;
      return res.status(200).json({
        success: true,
        message: "Message updated successfully",
        data: rows[0]
      });
    }

    return res.status(405).json({ message: "Method not allowed" });
  } catch (error) {
    console.error("Message API error:", error.message);
    return res.status(500).json({ success: false, message: "Database operation failed" });
  }
}
