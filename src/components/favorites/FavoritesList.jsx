"use client";

import { Skeleton } from "antd";
import AlbumGrid from "@/components/albums/AlbumGrid";
import { useFavorites } from "@/context/FavoritesContext";

export default function FavoritesList({ albums }) {
  const { ids, hydrated } = useFavorites();
  if (!hydrated) return <Skeleton active />;
  const favorites = albums.filter((a) => ids.includes(a.id));
  return (
    <AlbumGrid
      albums={favorites}
      emptyText="No favorites yet. Tap the heart on any album."
    />
  );
}
