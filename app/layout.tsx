
import React from "react";
import { Inter, Newsreader } from "next/font/google";
import Page from "../components/Page";
import { Metadata } from 'next'
import { Analytics } from "@vercel/analytics/react";
import { UserProvider } from "@auth0/nextjs-auth0/client";
import { croppedLogoSrc } from "../components/utils";
import "aos/dist/aos.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
    title: 'ResponAi',
    description: 'Ask any thread a question. ResponAi answers from your real messages and suggests what to say next.',
    icons: [
        {
            url: croppedLogoSrc,
            rel: 'icon',
        },
        ],
  }

export default function RootLayout({
    // Layouts must accept a children prop.
    // This will be populated with nested layouts or pages
    children,
  }: {
    children: React.ReactNode
  }) {
    return (
      <html lang="en" className={`${newsreader.variable} ${inter.variable}`}>
        <body className={inter.className}>
        <Page>
        <UserProvider>
            {children}
            <Analytics />
        </UserProvider>
      </Page>
            </body>
      </html>
    )
  }



   