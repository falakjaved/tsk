import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Todo App",
  description: "A simple and stylish Todo App with Next.js + Tailwind",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Header */}
        <header className="bg-blue-600 text-white py-4 shadow-md">
          <div className="max-w-3xl mx-auto px-4 flex justify-between items-center">
            <h1 className="text-xl font-bold">Todo App</h1>
            <nav>
              <ul className="flex gap-6">
                <li>
                  <a href="/" className="hover:underline">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/about" className="hover:underline">
                    About
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:underline">
                    Contact
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="min-h-screen py-8">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-100 text-center py-4 mt-8 text-gray-600 text-sm">
          © {new Date().getFullYear()} Todo App. Built with Next.js + Tailwind.
        </footer>
      </body>
    </html>
  );
}
