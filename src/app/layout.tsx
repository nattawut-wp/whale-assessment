import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Asset Registry",
  description: "Manage and track company assets with ease",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body style={{ fontFamily: "var(--font-inter, 'Inter', system-ui, sans-serif)" }}>
        {/* Sticky glass navbar */}
        <header
          style={{
            position: "sticky",
            top: 0,
            zIndex: 50,
            background: "rgba(254,250,232,0.75)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            borderBottom: "1px solid rgba(237,217,122,0.5)",
            boxShadow: "0 2px 20px rgba(200,159,0,0.10)",
          }}
        >
          <div
            style={{
              maxWidth: 960,
              margin: "0 auto",
              padding: "0 24px",
              height: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* Logo */}
            <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: "linear-gradient(135deg, #F5C800, #E0A800)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 18,
                  boxShadow: "0 4px 12px rgba(200,159,0,0.35)",
                }}
              >
                🏛️
              </div>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: "#3D2800",
                  letterSpacing: "-0.4px",
                }}
              >
                Asset<span style={{ color: "#C89F00" }}>Registry</span>
              </span>
            </Link>

            {/* Nav */}
            <nav style={{ display: "flex", gap: 6 }}>
              <Link
                href="/"
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  color: "#5A3800",
                  textDecoration: "none",
                  padding: "6px 16px",
                  borderRadius: 99,
                  background: "rgba(245,200,0,0.15)",
                  border: "1px solid rgba(237,217,122,0.6)",
                  transition: "all 0.2s",
                }}
              >
                🏠 Home
              </Link>
            </nav>
          </div>
        </header>

        {/* Content */}
        <main style={{ minHeight: "calc(100vh - 120px)" }}>
          {children}
        </main>

        {/* Footer */}
        <footer
          style={{
            borderTop: "1px solid rgba(237,217,122,0.4)",
            marginTop: 80,
            padding: "24px",
            textAlign: "center",
            fontSize: 13,
            color: "#A07830",
            fontWeight: 500,
          }}
        >
          © 2025 AssetRegistry · Built for modern teams
        </footer>
      </body>
    </html>
  );
}
