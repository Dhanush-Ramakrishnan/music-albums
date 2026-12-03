"use client";

import { ConfigProvider } from "antd";
import { FavoritesProvider } from "@/context/FavoritesContext";

const theme = { token: { colorPrimary: "#eb2f96", borderRadius: 10 } };

export default function Providers({ children }) {
  return (
    <ConfigProvider theme={theme}>
      <FavoritesProvider>{children}</FavoritesProvider>
    </ConfigProvider>
  );
}
