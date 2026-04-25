import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "슭돈 맘스 & 베이비 — 투명하게 기록된 한 팩의 여정",
  description:
    "QR 스캔 한 번으로 사육부터 배송까지 5단계 데이터를 확인하는 임산부·유아식 프리미엄 돈육 플랫폼.",
  applicationName: "슭돈 맘스 & 베이비",
  keywords: [
    "슭돈",
    "맘스앤베이비",
    "무항생제 돼지고기",
    "임산부 식단",
    "유아식",
    "콜드체인",
    "KOTITI",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen overflow-x-hidden bg-white text-ink antialiased">
        <div className="mx-auto min-h-screen max-w-[480px] overflow-x-hidden bg-white shadow-soft md:my-6 md:overflow-hidden md:rounded-3xl md:border md:border-line">
          {children}
        </div>
      </body>
    </html>
  );
}
