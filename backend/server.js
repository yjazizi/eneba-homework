import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initDb, openDb } from "./db.js";

dotenv.config();
initDb();

const app = express();

const PORT = process.env.PORT || 8080;
const CORS_ORIGIN = process.env.CORS_ORIGIN || "*";

app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());

function normalize(s) {
  return (s || "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");
}

// Simple fuzzy-ish scoring: exact > prefix > contains > token match
function scoreMatch(title, q) {
  const t = normalize(title);
  const query = normalize(q);
  if (!query) return 0;
  if (t === query) return 100;
  if (t.startsWith(query)) return 80;
  if (t.includes(query)) return 60;

  const tokens = query.split(" ");
  const allTokensPresent = tokens.every((tok) => t.includes(tok));
  return allTokensPresent ? 40 : -1;
}

app.get("/health", (req, res) => res.json({ ok: true }));

app.get("/list", (req, res) => {
  const search = req.query.search?.toString() || "";
  const db = openDb();

  db.all("SELECT * FROM games ORDER BY created_at DESC", [], (err, rows) => {
    db.close();
    if (err) return res.status(500).json({ error: "DB error" });

    if (!search) return res.json({ items: rows });

    const scored = rows
      .map((r) => ({ ...r, _score: scoreMatch(r.title, search) }))
      .filter((r) => r._score >= 0)
      .sort((a, b) => b._score - a._score);

    res.json({ items: scored });
  });
});

app.listen(PORT, () => {
  console.log(`API running on http://localhost:${PORT}`);
});
