import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "localoom | Busan, beyond the guidebook.",
  description: "부산을 가장 부산답게 만나는 로컬 에디토리얼 브랜드"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
