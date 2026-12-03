import { AntdRegistry } from "@ant-design/nextjs-registry";
import { Layout } from "antd";
import Providers from "@/components/layout/Providers";
import AppHeader from "@/components/layout/AppHeader";
import "./globals.css";

export const metadata = {
  title: "XYZ Music: Top 100 Albums",
  description:
    "Browse the iTunes Top 100 albums, search, filter and save favorites.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AntdRegistry>
          <Providers>
            <Layout style={{ minHeight: "100vh" }}>
              <AppHeader />
              <Layout.Content className="page-container">
                {children}
              </Layout.Content>
            </Layout>
          </Providers>
        </AntdRegistry>
      </body>
    </html>
  );
}
