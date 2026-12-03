const FEED_URL = "https://itunes.apple.com/us/rss/topalbums/limit=100/json";

export function normalizeAlbum(entry, index) {
  const images = entry["im:image"] ?? [];
  const smallCover = images[images.length - 1]?.label ?? "";

  return {
    id: entry.id.attributes["im:id"],
    rank: index + 1,
    name: entry["im:name"].label,
    artist: entry["im:artist"].label,
    // feed gives 170px max; mzstatic lets us request a larger size
    image: smallCover.replace(/\d+x\d+bb/, "400x400bb"),
    price: entry["im:price"]?.label ?? "N/A",
    priceAmount: Number(entry["im:price"]?.attributes?.amount ?? 0),
    trackCount: Number(entry["im:itemCount"]?.label ?? 0),
    genre: entry.category?.attributes?.label ?? "Unknown",
    releaseDate: entry["im:releaseDate"]?.attributes?.label ?? "",
    releaseYear: Number(entry["im:releaseDate"]?.label?.slice(0, 4)) || null,
    rights: entry.rights?.label ?? "",
    url: entry.link?.attributes?.href ?? "",
  };
}

export async function getTopAlbums() {
  const res = await fetch(FEED_URL, { next: { revalidate: 600 } }); // cache 10 min
  if (!res.ok) {
    throw new Error(`iTunes feed request failed with status ${res.status}`);
  }
  const data = await res.json();
  return (data.feed?.entry ?? []).map(normalizeAlbum);
}
