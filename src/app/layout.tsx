import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ansh Sharma — Full-Stack Developer",
  description:
    "B.Tech CSE student specializing in React, Node.js, and scalable web architectures.",
  openGraph: {
    title: "Ansh Sharma — Full-Stack Developer",
    description: "Building scalable web experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="noise">{children}</body>
    </html>
  );
}
