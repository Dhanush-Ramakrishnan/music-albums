import { Col, Empty, Row } from "antd";
import AlbumCard from "./AlbumCard";

export default function AlbumGrid({
  albums,
  emptyText = "No albums match your search",
}) {
  if (albums.length === 0)
    return <Empty description={emptyText} style={{ margin: "64px 0" }} />;
  return (
    <Row gutter={[16, 16]}>
      {albums.map((album) => (
        <Col key={album.id} xs={24} sm={12} md={8} lg={6} xl={4}>
          <AlbumCard album={album} />
        </Col>
      ))}
    </Row>
  );
}
