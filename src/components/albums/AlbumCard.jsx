import Image from "next/image";
import Link from "next/link";
import { Card, Tag, Typography } from "antd";
import FavoriteButton from "@/components/favorites/FavoriteButton";

export default function AlbumCard({ album }) {
  return (
    <Card
      hoverable
      cover={
        <Link href={`/album/${album.id}`}>
          <Image
            src={album.image}
            alt={`${album.name} cover`}
            width={400}
            height={400}
            style={{ width: "100%", height: "auto" }}
            priority={album.rank <= 6}
          />
        </Link>
      }
      actions={[
        <FavoriteButton key="fav" albumId={album.id} albumName={album.name} />,
      ]}
    >
      <Typography.Text type="secondary">#{album.rank}</Typography.Text>
      <Typography.Title
        level={5}
        ellipsis={{ rows: 2, tooltip: album.name }}
        style={{ margin: "4px 0" }}
      >
        {album.name}
      </Typography.Title>
      <Typography.Paragraph
        ellipsis
        type="secondary"
        style={{ marginBottom: 8 }}
      >
        {album.artist}
      </Typography.Paragraph>
      <Tag>{album.genre}</Tag>
    </Card>
  );
}
