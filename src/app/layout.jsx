import { AntdRegistry } from "@ant-design/nextjs-registry";
import Providers from "@/components/layout/Providers";
import AppShell from "@/components/layout/AppShell";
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
            <AppShell>{children}</AppShell>
          </Providers>
        </AntdRegistry>
      </body>
    </html>
  );
}
