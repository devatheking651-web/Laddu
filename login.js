import bcrypt from "bcryptjs";
import { getSql } from "./_db.js";
import { makeToken, setAdminCookie, sameOrigin, clientIpHash } from "./_auth.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }
  if (!sameOrigin(req)) {
    return res.status(403).json({ message: "Invalid request origin" });
  }

  try {
    const { username, password } = req.body || {};
    if (typeof username !== "string" || typeof password !== "string" ||
        username.length > 100 || password.length > 200) {
      return res.status(400).json({ message: "Invalid login details" });
    }

    const sql = await getSql();
    const ipHash = clientIpHash(req);
    const attempts = await sql`
      SELECT attempts, window_started_at
      FROM admin_login_attempts WHERE ip_hash = ${ipHash}
    `;

    if (attempts.length) {
      const age = Date.now() - new Date(attempts[0].window_started_at).getTime();
      if (age < 15 * 60 * 1000 && attempts[0].attempts >= 5) {
        return res.status(429).json({
          message: "Too many attempts. Try again in 15 minutes."
        });
      }
      if (age >= 15 * 60 * 1000) {
        await sql`DELETE FROM admin_login_attempts WHERE ip_hash = ${ipHash}`;
      }
    }

    const expectedHash = process.env.ADMIN_PASSWORD_HASH || "";
    const validUser = username === process.env.ADMIN_USERNAME;
    const validPassword = expectedHash.startsWith("$2") &&
      await bcrypt.compare(password, expectedHash);

    if (!validUser || !validPassword) {
      await sql`
        INSERT INTO admin_login_attempts (ip_hash, attempts, window_started_at)
        VALUES (${ipHash}, 1, NOW())
        ON CONFLICT (ip_hash) DO UPDATE SET
          attempts = CASE
            WHEN admin_login_attempts.window_started_at < NOW() - INTERVAL '15 minutes'
            THEN 1 ELSE admin_login_attempts.attempts + 1 END,
          window_started_at = CASE
            WHEN admin_login_attempts.window_started_at < NOW() - INTERVAL '15 minutes'
            THEN NOW() ELSE admin_login_attempts.window_started_at END
      `;
      return res.status(401).json({ message: "Incorrect username or password" });
    }

    await sql`DELETE FROM admin_login_attempts WHERE ip_hash = ${ipHash}`;
    setAdminCookie(res, await makeToken());
    return res.status(200).json({ success: true, message: "Login successful" });
  } catch (error) {
    console.error("Login error:", error.message);
    return res.status(500).json({ message: "Login service unavailable" });
  }
}
