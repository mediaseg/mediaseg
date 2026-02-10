import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"

export const metadata: Metadata = {
  title: "MEDIASEG - Software, Performance Marketing & Media Integration",
  description:
    "Custom software development, performance marketing campaigns, and media management services. Integrated solutions for business growth.",
  generator: "v0.app",
  metadataBase: new URL("https://mediaseg.space"),
  openGraph: {
    title: "MEDIASEG - Software, Performance Marketing & Media Integration",
    description:
      "Custom software development, performance marketing campaigns, and media management services. Integrated solutions for business growth.",
    url: "https://mediaseg.space",
    siteName: "MEDIASEG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MEDIASEG - Software, Performance Marketing & Media Integration",
    description:
      "Custom software development, performance marketing campaigns, and media management services. Integrated solutions for business growth.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>{children}</body>
    </html>
  )
}
