import { Col, Row, Skeleton } from "antd";
import AntDSkeleton from "@/components/ui/Typo";
export default function Loading() {
  return (
    <Row gutter={[16, 16]}>
      {Array.from({ length: 12 }).map((_, i) => (
        <Col key={i} xs={24} sm={12} md={8} lg={6} xl={4}>
          <AntDSkeleton active style={{ width: "100%", height: 180 }} />
          <Skeleton active paragraph={{ rows: 1 }} />
        </Col>
      ))}
    </Row>
  );
}
