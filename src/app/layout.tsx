import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tea Cafe",
  description: "Tea Cafe website built with Next.js 15 + Tailwind CSS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-amber-50 text-gray-900 flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-amber-800 text-white p-4">
          <nav className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">☕ Tea Cafe</h1>
            <ul className="flex space-x-6">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex-1 container mx-auto p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-amber-800 text-white text-center p-4">
          <p>© {new Date().getFullYear()} Tea Cafe. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
