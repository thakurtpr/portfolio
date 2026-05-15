import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Thakur Dev | Systems Engineer & Architect",
  description:
    "Portfolio of Thakur — Systems Engineer specializing in Golang, Rust, Kubernetes, and React. Building resilient infrastructure and interactive 3D experiences.",
  openGraph: {
    title: "Thakur Dev | Systems Engineer & Architect",
    description:
      "Portfolio of Thakur — Systems Engineer specializing in Golang, Rust, Kubernetes, and React. Building resilient infrastructure and interactive 3D experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
