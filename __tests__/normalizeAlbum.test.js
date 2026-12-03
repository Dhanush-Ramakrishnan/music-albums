import { normalizeAlbum } from "@/app/lib/itunes";

const rawEntry = {
  "im:name": { label: "Thriller" },
  "im:image": [
    { label: "https://x.mzstatic.com/a/55x55bb.png" },
    { label: "https://x.mzstatic.com/a/170x170bb.png" },
  ],
  "im:itemCount": { label: "9" },
  "im:price": { label: "$9.99", attributes: { amount: "9.99" } },
  rights: { label: "℗ 1982 MJJ" },
  link: { attributes: { href: "https://music.apple.com/album" } },
  id: { attributes: { "im:id": "269572838" } },
  "im:artist": { label: "Michael Jackson" },
  category: { attributes: { label: "Pop" } },
  "im:releaseDate": {
    label: "1982-11-29T00:00:00-07:00",
    attributes: { label: "November 29, 1982" },
  },
};

describe("normalizeAlbum", () => {
  it("maps the raw entry to a flat album", () => {
    const album = normalizeAlbum(rawEntry, 4);
    expect(album).toMatchObject({
      id: "269572838",
      rank: 5,
      name: "Thriller",
      artist: "Michael Jackson",
      genre: "Pop",
      trackCount: 9,
      priceAmount: 9.99,
      releaseYear: 1982,
    });
  });

  it("requests a larger cover image", () => {
    expect(normalizeAlbum(rawEntry, 0).image).toContain("400x400bb");
  });

  it("does not crash on missing optional fields", () => {
    const minimal = {
      ...rawEntry,
      "im:price": undefined,
      category: undefined,
      "im:releaseDate": undefined,
    };
    const album = normalizeAlbum(minimal, 0);
    expect(album.price).toBe("N/A");
    expect(album.genre).toBe("Unknown");
  });
});
