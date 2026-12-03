import { Title } from "@/components/ui/Typo";
import AlbumsExplorer from "@/components/albums/AlbumsExplorer";
import { getTopAlbums } from "@/lib/itunes";

export default async function HomePage() {
  const albums = await getTopAlbums();
  return (
    <>
      <Title level={2}>Top 100 Albums</Title>
      <AlbumsExplorer albums={albums} />
    </>
  );
}
