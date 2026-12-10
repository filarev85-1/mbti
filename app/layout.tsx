import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "요놈스 MBTI 테스트",
  description: "나원주형이 술먹다 부탁해서 만든 요놈스 실화 기반 MBTI 테스트",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "요놈스 MBTI",
  },
  openGraph: {
    title: "요놈스 MBTI 테스트 🍻",
    description: "엠밸리 카지노부터 태안 해루질까지, 요놈스 실화 기반으로 알아보는 나의 진짜 성향!",
    images: ["/icon.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#1e1b4b",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">{children}</body>
    </html>
  );
}