import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "우리 지역 AI 날씨 기상캐스터 | 초등 교실용",
  description:
    "초등 교실 맞춤형 AI 날씨 기상캐스터 - 실시간 날씨, 위성 구름 사진 시뮬레이션, Gemini AI 기상캐스터 조언, Google Sheets 한 줄 소감 저장",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="bg-slate-50 text-slate-800 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
