"use client";

import Link from "next/link";
import { Badge, Layout, Space, Typography } from "antd";
import { HeartFilled } from "@ant-design/icons";
import { useFavorites } from "@/context/FavoritesContext";

export default function AppHeader() {
  const { count } = useFavorites();
  return (
    <Layout.Header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
      }}
    >
      <Link href="/">
        <Typography.Title level={4} style={{ color: "#fff", margin: 0 }}>
          🎵 XYZ Music
        </Typography.Title>
      </Link>
      <Link href="/favorites" aria-label={`Favorites (${count})`}>
        <Space style={{ color: "#fff" }}>
          <Badge count={count} showZero size="small">
            <HeartFilled style={{ color: "#fff", fontSize: 20 }} />
          </Badge>
          <span>Favorites</span>
        </Space>
      </Link>
    </Layout.Header>
  );
}
