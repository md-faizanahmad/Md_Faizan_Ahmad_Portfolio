// // app/layout.tsx
// import type { Metadata } from "next";
// import { Geist, Geist_Mono } from "next/font/google";
// import "./globals.css";
// import Footer from "@/components/footer/Footer";
// import Navbar from "@/components/nav/Nav";
// import SocialLink from "@/shared/SocialLinks";
// import { Analytics } from "@vercel/analytics/next";
// import ThemeProvider from "./providers";
// import CursorSpotlight from "@/components/visual/CursorSpotlight";

// const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: "Md Faizan Ahmad",
//   description: "a web developer full stack",
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <head>
//         <link
//           rel="stylesheet"
//           href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
//         />
//       </head>
//       <body
//         className={`${geistSans.variable} ${geistMono.variable} antialiased`}
//       >
//         <ThemeProvider>
//           <CursorSpotlight />
//           <Navbar />
//           {children}
//           <Analytics />
//           <SocialLink />
//           <Footer />
//         </ThemeProvider>
//       </body>
//     </html>
//   );
// }
// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/nav/Navbar";
import SocialLink from "@/shared/SocialLinks";
import { Analytics } from "@vercel/analytics/next";
import ThemeProvider from "./providers";
import CursorSpotlight from "@/components/visual/CursorSpotlight";
import Footer from "../components/footer/Footer";
import AssetGuard from "@/shared/AssetGuard";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 1. Enhanced Metadata for better SEO and Social Sharing
// app/layout.tsx

export const metadata: Metadata = {
  metadataBase: new URL("https://mdfaizanahmad.in"),
  title: {
    default: "Md Faizan Ahmad – Frontend & Full Stack Web Developer",
    template: "%s | Md Faizan Ahmad",
  },
  description:
    "Frontend & Full Stack Web Developer building fast, SEO-friendly web applications using React, Next.js, and modern JavaScript.",
  openGraph: {
  type: "website",
  images: [
    {
      url: "https://res.cloudinary.com/dyefyrszz/image/upload/v1798582333/file_000000007f4c92119fe01175007e53d0_vrvkc7.png",
      width: 1200,
      height: 630,
      alt: "Md Faizan Ahmad - Frontend Developer",
    },
  ],
},
twitter: {
  card: "summary_large_image",
  images: [
    "https://res.cloudinary.com/dyefyrszz/image/upload/v1798582333/file_000000007f4c92119fe01175007e53d0_vrvkc7.png",
  ],
},
};

// 2. Person Schema Object

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
        {/* 3. Injecting the Schema */}
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <AssetGuard />
          <CursorSpotlight />
          <Navbar />
          {children}
          <Analytics />
          <SocialLink />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
