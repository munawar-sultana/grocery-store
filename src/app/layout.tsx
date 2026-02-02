import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Grocery Store",
  description: "Fresh Grocery Online Store",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Header */}
        <header className="bg-green-600 text-white">
          <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
            <h1 className="text-2xl font-bold">🥦 Grocery Store</h1>
            <nav className="space-x-6">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>
        </header>

        {/* Content */}
        <main className="max-w-7xl mx-auto p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white text-center p-4 mt-10">
          © {new Date().getFullYear()} Grocery Store. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
