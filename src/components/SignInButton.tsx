"use client";

import { useState } from "react";
import { Dialog } from "@headlessui/react";

export default function SignInButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [tab, setTab] = useState<"login" | "register">("login");

  return (
    <>
      {/* دکمه ورود */}
      <button
        onClick={() => setIsOpen(true)}
        className="px-4 py-2 rounded bg-yellow-500 text-black hover:bg-yellow-600 transition"
      >
        Sign in
      </button>

      {/* مودال */}
      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/50" aria-hidden="true" />

        <div className="fixed inset-0 flex items-center justify-center">
          <div className="bg-[#1a1e2a] text-white rounded-xl p-6 w-full max-w-md">
            
            {/* تب‌ها */}
            <div className="flex justify-around mb-4 border-b border-gray-700">
              <button
                className={`flex-1 py-2 ${
                  tab === "login" ? "border-b-2 border-yellow-500" : ""
                }`}
                onClick={() => setTab("login")}
              >
                Login
              </button>
              <button
                className={`flex-1 py-2 ${
                  tab === "register" ? "border-b-2 border-yellow-500" : ""
                }`}
                onClick={() => setTab("register")}
              >
                Register
              </button>
            </div>

            {/* محتوای فرم */}
            {tab === "login" ? (
              <form className="space-y-4">
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-2 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-2 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-600 transition"
                >
                  Login
                </button>
              </form>
            ) : (
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full px-4 py-2 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full px-4 py-2 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-2 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-2 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-2 rounded bg-gray-900 border border-gray-700 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2 bg-green-600 rounded hover:bg-green-700 transition"
                >
                  Register
                </button>
              </form>
            )}
          </div>
        </div>
      </Dialog>
    </>
  );
}
