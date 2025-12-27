import { initDb, openDb } from "./db.js";

initDb();
const db = openDb();

const games = [
  { title: "FIFA 23", platform: "PC", price_cents: 1299, currency: "EUR", image_key: "fifa-23", tag: "Sports" },
  { title: "Red Dead Redemption 2", platform: "PC", price_cents: 1999, currency: "EUR", image_key: "red-dead-redemption-2", tag: "Action" },
  { title: "Split Fiction", platform: "PC", price_cents: 1499, currency: "EUR", image_key: "split-fiction", tag: "Adventure" }
];

db.serialize(() => {
  db.run("DELETE FROM games", (err) => {
    if (err) console.error("DELETE error:", err.message);
  });

  const stmt = db.prepare(
    "INSERT INTO games(title, platform, price_cents, currency, image_key, tag) VALUES (?, ?, ?, ?, ?, ?)",
    (err) => {
      if (err) console.error("PREPARE error:", err.message);
    }
  );

  for (const g of games) {
    stmt.run(g.title, g.platform, g.price_cents, g.currency, g.image_key, g.tag, (err) => {
      if (err) console.error("INSERT error:", err.message);
    });
  }

  stmt.finalize((err) => {
    if (err) console.error("FINALIZE error:", err.message);

    db.get("SELECT COUNT(*) AS c FROM games", (err2, row) => {
      if (err2) console.error("COUNT error:", err2.message);
      else console.log("✅ Seed complete. Rows in games:", row.c);
      db.close();
    });
  });
});
