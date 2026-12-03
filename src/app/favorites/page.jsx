import { Typography } from "antd";
import FavoritesList from "@/components/favorites/FavoritesList";
import { getTopAlbums } from "@/lib/itunes";

export const metadata = { title: "Favorites | XYZ Music" };

export default async function FavoritesPage() {
  const albums = await getTopAlbums();
  return (
    <>
      <Typography.Title level={2}>Your favorites</Typography.Title>
      <FavoritesList albums={albums} />
    </>
  );
}
