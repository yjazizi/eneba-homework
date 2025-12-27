const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

export async function fetchGames(search) {
  const url = new URL(`${API_BASE}/list`);
  if (search && search.trim()) url.searchParams.set("search", search.trim());

  const res = await fetch(url.toString());
  if (!res.ok) throw new Error("Failed to fetch games");
  return res.json();
}
