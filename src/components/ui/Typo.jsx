"use client";

import { Typography, Skeleton } from "antd";

export function Title(props) {
  return <Typography.Title {...props} />;
}

export function Text(props) {
  return <Typography.Text {...props} />;
}

export function Paragraph(props) {
  return <Typography.Paragraph {...props} />;
}

export function AntDSkeleton(props) {
  return <Skeleton.Image {...props} />;
}
