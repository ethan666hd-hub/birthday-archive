import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { DiffusedCursor, Navbar } from "@/components";

const siteUrl =
     process.env.NEXT_PUBLIC_SITE_URL ??
     process.env.URL ??
     "http://localhost:3000";

export const metadata: Metadata = {
     metadataBase: new URL(siteUrl),
     title: "时间在这里停了一下 | 曾子怡",
     description:
          "给曾子怡的一份小小生日档案。关于 06 / 18、十八张照片，和一些被认真留下的瞬间。",
     openGraph: {
          title: "时间在这里停了一下 | 曾子怡",
          description:
               "给曾子怡的一份小小生日档案。关于 06 / 18、十八张照片，和一些被认真留下的瞬间。",
          type: "website",
          locale: "zh_CN",
          siteName: "时间在这里停了一下",
          images: [
               {
                    url: "/images/share/time-stopped-here-og.jpg",
                    width: 1200,
                    height: 630,
                    alt: "时间在这里停了一下 - 曾子怡 06 / 18",
               },
          ],
     },
     twitter: {
          card: "summary_large_image",
          title: "时间在这里停了一下 | 曾子怡",
          description:
               "给曾子怡的一份小小生日档案。关于 06 / 18、十八张照片，和一些被认真留下的瞬间。",
          images: ["/images/share/time-stopped-here-og.jpg"],
     },
     robots: {
          index: false,
          follow: false,
     },
};

// Loads the Rosaline font.
const rosaline = localFont({
     src: [
          {
               path: "../fonts/RosalineRegular.woff2",
               weight: "400",
               style: "normal",
          },
     ],
     variable: "--font-rosaline",
});

// Loads the Sora variable font.
const sora = localFont({
     src: [
          {
               path: "../fonts/SoraVariable.woff2",
               weight: "100 200 300 400 500 600 700 800",
               style: "normal",
          },
     ],
     variable: "--font-sora",
});

/**
 * @component RootLayout
 * @description This is the root layout for the entire application, setting up
 * the basic HTML structure. It loads and applies custom local fonts (`Rosaline`
 * and `Sora`) using CSS variables. The layout includes the main navigation
 * bar and a custom cursor, wrapping the main page content (`children`) to
 * ensure a consistent look and feel across all pages.
 */
export default function RootLayout({
     children,
}: Readonly<{
     children: React.ReactNode;
}>) {
     return (
          <html lang="zh-CN">
               <body
                    className={`${rosaline.variable} ${sora.variable} max-h-screen w-full noise`} // Applies fonts and base styles.
               >
                    <DiffusedCursor /> {/* Renders the custom cursor. */}
                    <Navbar /> {/* Renders the main navbar. */}
                    <main className="min-h-screen min-w-full">
                         {children} {/* Renders the active page. */}
                    </main>
               </body>
          </html>
     );
}
