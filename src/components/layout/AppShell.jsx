"use client";

import { Layout } from "antd";
import AppHeader from "./AppHeader";

export default function AppShell({ children }) {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <AppHeader />
      <Layout.Content className="page-container">{children}</Layout.Content>
    </Layout>
  );
}
