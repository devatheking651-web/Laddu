import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);
let initializationPromise;

export async function getSql() {
  if (!initializationPromise) {
    initializationPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS site_message (
          id INTEGER PRIMARY KEY CHECK (id = 1),
          title TEXT NOT NULL,
          line1 TEXT NOT NULL,
          line2 TEXT NOT NULL,
          subtitle TEXT NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS admin_login_attempts (
          ip_hash TEXT PRIMARY KEY,
          attempts INTEGER NOT NULL DEFAULT 0,
          window_started_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        INSERT INTO site_message
          (id, title, line1, line2, subtitle)
        VALUES
          (1, 'UN AZHAGAI', 'PARUGA EN KANGAL', 'PODHA DHA DIII',
           'Some feelings are written in the eyes ✨')
        ON CONFLICT (id) DO NOTHING
      `;
    })().catch((error) => {
      initializationPromise = undefined;
      throw error;
    });
  }

  await initializationPromise;
  return sql;
}
