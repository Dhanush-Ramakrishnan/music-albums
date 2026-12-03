import { favoritesReducer } from "@/context/FavoritesContext";

describe("favoritesReducer", () => {
  const base = { ids: [], hydrated: true };

  it("adds an id when toggled the first time", () => {
    expect(favoritesReducer(base, { type: "TOGGLE", id: "1" }).ids).toEqual([
      "1",
    ]);
  });

  it("removes the id when toggled again", () => {
    const next = favoritesReducer(
      { ids: ["1", "2"], hydrated: true },
      { type: "TOGGLE", id: "1" }
    );
    expect(next.ids).toEqual(["2"]);
  });

  it("hydrates from stored ids", () => {
    expect(
      favoritesReducer(
        { ids: [], hydrated: false },
        { type: "HYDRATE", ids: ["9"] }
      )
    ).toEqual({ ids: ["9"], hydrated: true });
  });
});
