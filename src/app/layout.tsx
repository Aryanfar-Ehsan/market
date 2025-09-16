"use client";

import Image from "next/image";
import { Menu } from "lucide-react";
import "./globals.css";
import SignInButton from "../components/SignInButton";
import { UserProvider } from "../context/UserContext";
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0f1219] text-white antialiased">
        {/* Navbar */}
        <header className="w-full border-b border-gray-800 bg-[#0f1219]">
          <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
            {/* Left: Logo + Title */}
            <div className="flex items-center gap-3">
              <Image
                src="https://uploadkon.ir/uploads/aa4714_25free-logoa.jpg"
                alt="Logo"
                width={40}
                height={40}
                className="rounded"
              />
              <h1 className="text-xl font-bold">Blizzard market</h1>
              {/* Hamburger Menu */}
              <button className="ml-2 p-2 hover:bg-gray-800 rounded">
                <Menu size={22} />
              </button>
            </div>

            {/* Middle: Search */}
            <div className="hidden md:flex flex-1 max-w-md mx-6">
              <input
                type="text"
                placeholder="Search Your Service..."
                className="w-full px-4 py-2 rounded bg-gray-900 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Right: Buttons */}
            <div className="flex items-center gap-4">
  <button className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 transition">
    Cart
  </button>
  <SignInButton />
</div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto p-6">{children}</main>
      </body>
    </html>
  );
}
