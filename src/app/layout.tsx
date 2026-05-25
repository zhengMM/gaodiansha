import type { Metadata, Viewport } from "next";
import { Toaster } from "sonner";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import "./globals.css";

export const metadata: Metadata = {
  title: "今天整点啥 | 随机决定吃什么喝什么",
  description:
    "告别选择困难症！随机决定今天吃什么、喝什么，附带 AI 毒舌吐槽，年轻人都爱用的趣味决策工具。",
  keywords: ["随机", "吃什么", "喝什么", "今天整点啥", "选择困难"],
  openGraph: {
    title: "今天整点啥",
    description: "随机决定今天吃什么喝什么，AI 毒舌陪你选",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="min-h-screen font-body scanline-overlay antialiased">
        <BackgroundEffects />
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "hsl(240 10% 8%)",
              border: "1px solid rgba(0, 245, 255, 0.3)",
              color: "#fff",
            },
          }}
        />
      </body>
    </html>
  );
}
