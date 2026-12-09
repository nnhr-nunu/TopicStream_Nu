import type { Metadata } from "next";
import { Geist_Mono, Noto_Sans_JP } from "next/font/google";

import { AiNotice } from "@/components/ai-notice";
import { AppProviders } from "@/components/app-providers";
import { CfBeacon } from "@/components/cf-beacon";
import { adConfig } from "@/lib/ads";
import { SHARE_TITLE, SITE_DESCRIPTION, SITE_ROBOTS, SITE_TITLE } from "@/lib/page-metadata";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";
import "./app-chrome.css";
import "./topic-accents.css";

const notoSans = Noto_Sans_JP({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // X などで共有したときのカード画像（opengraph-image.png）を絶対 URL にするための基準。公開先ごとに変えられる
  metadataBase: new URL(siteUrl()),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  robots: SITE_ROBOTS,
  keywords: ["マインドマップ", "マンダラート", "雑談配信", "話題", "ネタ出し", "ネタ切れ", "トークテーマ", "話題ジェネレーター", "アイデア出し", "お悩み相談", "目標設定", "VTuber"],
  openGraph: {
    type: "website",
    siteName: "TopicStream(ぬ)",
    locale: "ja_JP",
    title: SHARE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SHARE_TITLE,
    description: SITE_DESCRIPTION,
  },
  other: {
    // AI の学習への利用の予約（TDM Reservation Protocol）。GitHub Pages ではヘッダを足せないので HTML にも出す
    "tdm-reservation": "1",
    // AdSense のサイト所有確認用。ID 未設定なら出さない。
    ...(adConfig.client ? { "google-adsense-account": adConfig.client } : {}),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      data-theme="fresh"
      suppressHydrationWarning
      className={`${notoSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <AppProviders>{children}</AppProviders>
        <AiNotice />
        <CfBeacon />
      </body>
    </html>
  );
}
