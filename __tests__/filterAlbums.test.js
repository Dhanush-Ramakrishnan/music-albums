import { filterAlbums, getGenres } from "@/app/lib/filterAlbums";

const albums = [
  {
    id: "1",
    rank: 1,
    name: "Zebra",
    artist: "Alpha",
    genre: "Pop",
    priceAmount: 9.99,
    releaseDate: "2020-01-01",
  },
  {
    id: "2",
    rank: 2,
    name: "Apple",
    artist: "Beta",
    genre: "Rock",
    priceAmount: 4.99,
    releaseDate: "2024-01-01",
  },
  {
    id: "3",
    rank: 3,
    name: "Mango",
    artist: "Gamma",
    genre: "Pop",
    priceAmount: 7.99,
    releaseDate: "2022-01-01",
  },
];

describe("filterAlbums", () => {
  it("searches by album name or artist, case-insensitive", () => {
    expect(filterAlbums(albums, { query: "apple" }).map((a) => a.id)).toEqual([
      "2",
    ]);
    expect(filterAlbums(albums, { query: "GAMMA" }).map((a) => a.id)).toEqual([
      "3",
    ]);
  });

  it("filters by genre", () => {
    expect(filterAlbums(albums, { genre: "Pop" })).toHaveLength(2);
  });

  it("sorts by name and by newest", () => {
    expect(filterAlbums(albums, { sort: "name" }).map((a) => a.name)).toEqual([
      "Apple",
      "Mango",
      "Zebra",
    ]);
    expect(filterAlbums(albums, { sort: "newest" })[0].id).toBe("2");
  });

  it("does not mutate the input", () => {
    const copy = [...albums];
    filterAlbums(albums, { sort: "name" });
    expect(albums).toEqual(copy);
  });

  it("returns unique sorted genres", () => {
    expect(getGenres(albums)).toEqual(["Pop", "Rock"]);
  });
});
