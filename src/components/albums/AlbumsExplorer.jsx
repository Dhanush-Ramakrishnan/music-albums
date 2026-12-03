"use client";

import { useMemo } from "react";
import { FiltersProvider, useFilters } from "@/context/FiltersContext";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { filterAlbums, getGenres } from "@/lib/filterAlbums";
import AlbumFilters from "./AlbumFilters";
import AlbumGrid from "./AlbumGrid";

function Results({ albums }) {
  const { filters } = useFilters();
  const debouncedQuery = useDebouncedValue(filters.query, 250);
  const genres = useMemo(() => getGenres(albums), [albums]);
  const visible = useMemo(
    () => filterAlbums(albums, { ...filters, query: debouncedQuery }),
    [albums, filters, debouncedQuery]
  );

  return (
    <>
      <AlbumFilters genres={genres} resultCount={visible.length} />
      <AlbumGrid albums={visible} />
    </>
  );
}

export default function AlbumsExplorer({ albums }) {
  return (
    <FiltersProvider>
      <Results albums={albums} />
    </FiltersProvider>
  );
}
