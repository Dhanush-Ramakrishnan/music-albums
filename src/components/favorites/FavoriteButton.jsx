"use client";

import { Button } from "antd";
import { HeartFilled, HeartOutlined } from "@ant-design/icons";
import { useFavorites } from "@/context/FavoritesContext";

export default function FavoriteButton({ albumId, albumName }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(albumId);

  return (
    <Button
      type="text"
      shape="circle"
      aria-pressed={active}
      aria-label={
        active
          ? `Remove ${albumName} from favorites`
          : `Add ${albumName} to favorites`
      }
      icon={
        active ? (
          <HeartFilled style={{ color: "#eb2f96" }} />
        ) : (
          <HeartOutlined />
        )
      }
      onClick={() => toggleFavorite(albumId)}
    />
  );
}
