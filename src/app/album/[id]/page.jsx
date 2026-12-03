import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button, Col, Descriptions, Row, Space, Tag, Typography } from "antd";
import FavoriteButton from "@/components/favorites/FavoriteButton";
import { getTopAlbums } from "@/lib/itunes";

async function getAlbum(id) {
  const albums = await getTopAlbums(); // cached by Next, so no extra network hit
  return albums.find((a) => a.id === id);
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const album = await getAlbum(id);
  return {
    title: album ? `${album.name}: ${album.artist}` : "Album not found",
  };
}

export default async function AlbumPage({ params }) {
  const { id } = await params; // params is a Promise in Next 15+
  const album = await getAlbum(id);
  if (!album) notFound();

  return (
    <Row gutter={[32, 24]}>
      <Col xs={24} md={9}>
        <Image
          src={album.image}
          alt={`${album.name} cover`}
          width={400}
          height={400}
          priority
          style={{ width: "100%", height: "auto", borderRadius: 12 }}
        />
      </Col>
      <Col xs={24} md={15}>
        <Space align="center">
          <Typography.Title level={2} style={{ margin: 0 }}>
            {album.name}
          </Typography.Title>
          <FavoriteButton albumId={album.id} albumName={album.name} />
        </Space>
        <Typography.Title level={4} type="secondary" style={{ marginTop: 4 }}>
          {album.artist}
        </Typography.Title>
        <Tag color="magenta">{album.genre}</Tag>
        <Descriptions
          column={1}
          style={{ marginTop: 16 }}
          items={[
            {
              key: "rank",
              label: "Chart position",
              children: `#${album.rank}`,
            },
            { key: "tracks", label: "Tracks", children: album.trackCount },
            { key: "price", label: "Price", children: album.price },
            { key: "release", label: "Released", children: album.releaseDate },
            { key: "rights", label: "Rights", children: album.rights },
          ]}
        />
        <Space>
          <Button
            type="primary"
            href={album.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Apple Music
          </Button>
          <Link href="/">
            <Button>Back to Top 100</Button>
          </Link>
        </Space>
      </Col>
    </Row>
  );
}
