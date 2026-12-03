export const SORT_OPTIONS = [
  { value: "rank", label: "Chart position" },
  { value: "name", label: "Album (A–Z)" },
  { value: "artist", label: "Artist (A–Z)" },
  { value: "newest", label: "Newest first" },
  { value: "priceLow", label: "Price (low → high)" },
];

export function getGenres(albums) {
  return [...new Set(albums.map((a) => a.genre))].sort();
}

const sorters = {
  rank: (a, b) => a.rank - b.rank,
  name: (a, b) => a.name.localeCompare(b.name),
  artist: (a, b) => a.artist.localeCompare(b.artist),
  newest: (a, b) =>
    (b.releaseDate ? Date.parse(b.releaseDate) : 0) -
    (a.releaseDate ? Date.parse(a.releaseDate) : 0),
  priceLow: (a, b) => a.priceAmount - b.priceAmount,
};

export function filterAlbums(
  albums,
  { query = "", genre = "all", sort = "rank" } = {}
) {
  const q = query.trim().toLowerCase();

  return albums
    .filter((a) => genre === "all" || a.genre === genre)
    .filter(
      (a) =>
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.artist.toLowerCase().includes(q)
    )
    .sort(sorters[sort] ?? sorters.rank);
}
