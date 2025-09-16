"use client";

import { useUser } from "../context/UserContext";
import Link from "next/link";

export default function NavbarButtons() {
  const { user, login, logout } = useUser();

  if (user) {
    return (
      <div className="flex items-center gap-4">
        <span>Hello, {user.name}</span>
        <Link href="/profile">
          <button className="px-4 py-2 rounded bg-green-600 hover:bg-green-700 transition">
            Profile
          </button>
        </Link>
        <button
          onClick={logout}
          className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => login("Ehsan")} // برای تست
      className="px-4 py-2 rounded bg-yellow-500 text-black hover:bg-yellow-600 transition"
    >
      Sign in
    </button>
  );
}
