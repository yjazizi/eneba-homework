import { useEffect, useMemo, useState } from "react";
import { fetchGames } from "./api";
import "./App.css";
import enebaLogo from "./assets/eneba-logo.png";
import fifa23 from "./assets/games/fifa-23.jpg";
import rdr2 from "./assets/games/red-dead-redemption-2.jpg";
import splitFiction from "./assets/games/split-fiction.jpg";
const gameImages = {
  "fifa-23": fifa23,
  "red-dead-redemption-2": rdr2,
  "split-fiction": splitFiction
};
function formatPrice(cents) {
  return `€${(cents / 100).toFixed(2)}`;
}

function pseudoLikes(id) {
  return 200 + (id * 137) % 1200;
}

export default function App() {
  const [q, setQ] = useState("split fiction");
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("idle");
  const [sort, setSort] = useState("relevance");

  useEffect(() => {
    let alive = true;
    setStatus("loading");

    const t = setTimeout(() => {
      fetchGames(q)
        .then((data) => {
          if (!alive) return;
          setItems(data.items || []);
          setStatus("idle");
        })
        .catch(() => {
          if (!alive) return;
          setStatus("error");
        });
    }, 250);

    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [q]);

  const sortedItems = useMemo(() => {
    const arr = [...items];
    if (sort === "price_asc") return arr.sort((a, b) => a.price_cents - b.price_cents);
    if (sort === "price_desc") return arr.sort((a, b) => b.price_cents - a.price_cents);
    return arr;
  }, [items, sort]);

  const resultsLabel = useMemo(() => {
    if (status === "loading") return "Results found: …";
    if (status === "error") return "Results found: 0";
    return `Results found: ${sortedItems.length}`;
  }, [sortedItems.length, status]);

  return (
    <div className="enebaPage">
      <header className="enebaHeader">
        <div className="enebaHeaderInner">
          <div className="brand">
            
            <img src={enebaLogo} alt="Eneba" className="brandLogo"/>

          </div>

          <div className="searchBar">
            <span className="icon">🔍</span>
            <input
              className="searchInput"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search games…"
            />
            {q && (
              <button className="clearBtn" onClick={() => setQ("")}>
                ×
              </button>
            )}
          </div>

         
        </div>
      </header>

      <main className="enebaContent">
        <div className="resultsTopRow">
          <div className="resultsRow">{resultsLabel}</div>

          <div className="sortWrap">
            <label className="sortLabel" htmlFor="sort">
              Sort by
            </label>
            <select
              id="sort"
              className="sortSelect"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="relevance">Relevance</option>
              <option value="price_asc">Price: low to high</option>
              <option value="price_desc">Price: high to low</option>
            </select>
          </div>
        </div>

        <section className="cardsGrid">
          {sortedItems.map((g) => (
            <article key={g.id} className="gameCard">
              <div className="coverWrap">
                <img
                  className="cover"
                  src={gameImages[g.image_key] || fallbackImage}
                  alt={g.title}
                />
                  
                <div className="cashbackBadge">CASHBACK</div>
              </div>

              <div className="cardBody">
                <div className="platformRow">
                  <span className="platformDot" />
                  <span className="platformText">{g.platform || "PC"}</span>
                </div>

                <div className="gameTitle">{g.title} Key (PC) GLOBAL</div>

                <div className="region">GLOBAL</div>

                <div className="priceLabel">From</div>

                <div className="priceRow">
                  <div className="price">{formatPrice(g.price_cents)}</div>
                </div>

                <div className="cashbackLine">
                  Cashback: €{((g.price_cents * 0.1) / 100).toFixed(2)}
                </div>

                <div className="bottomRow">
                  <div className="heart">
                    <span>♡</span>
                    <span className="likes">{pseudoLikes(g.id)}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}