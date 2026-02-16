import "./globals.css";

export const metadata = {
  title: "Harsha Vardhan Reddy | Portfolio",
  description: "Classic modern portfolio built with Next.js 15 and Tailwind CSS",
  icons: {
    icon: "/favicon.ico", // 👈 favicon file inside public/
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] min-h-screen text-white font-sans">
        {/* Navbar */}
        <header className="fixed top-0 w-full bg-white/10 backdrop-blur-md border-b border-white/20 z-50">
          <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
            <h1 className="text-2xl font-extrabold tracking-wide bg-gradient-to-r from-yellow-300 to-pink-500 bg-clip-text text-transparent">
              Harsha Vardhan Reddy
            </h1>
            <nav className="space-x-6">
              <a href="/" className="hover:text-yellow-300 transition">Home</a>
              <a href="/about" className="hover:text-yellow-300 transition">About</a>
              <a href="/projects" className="hover:text-yellow-300 transition">Projects</a>
              <a href="/contact" className="hover:text-yellow-300 transition">Contact</a>
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="pt-24 px-6">{children}</main>

        {/* Footer */}
        <footer className="text-center py-6 bg-white/10 backdrop-blur-md border-t border-white/20 mt-10 text-sm">
          © {new Date().getFullYear()} Harsha Vardhan Reddy | Made with ❤️ using Next.js & Tailwind
        </footer>
      </body>
    </html>
  );
}
