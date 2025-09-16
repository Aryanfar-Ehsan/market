"use client";

import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function SignUpForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    setLoading(true);
    setError(null);

    // ثبت‌نام در Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    // ثبت پروفایل در جدول profiles
    const { error: profileError } = await supabase
      .from("profiles")
      .insert([
        {
          id: authData.user?.id,
          first_name: firstName,
          last_name: lastName,
          phone,
        },
      ]);

    if (profileError) setError(profileError.message);

    setLoading(false);
  };

  return (
    <div className="p-4 bg-gray-800 rounded-lg max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Sign Up</h2>

      <input
        type="text"
        placeholder="First Name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        className="w-full mb-2 p-2 rounded bg-gray-900 text-white"
      />
      <input
        type="text"
        placeholder="Last Name"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
        className="w-full mb-2 p-2 rounded bg-gray-900 text-white"
      />
      <input
        type="text"
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="w-full mb-2 p-2 rounded bg-gray-900 text-white"
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full mb-2 p-2 rounded bg-gray-900 text-white"
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full mb-2 p-2 rounded bg-gray-900 text-white"
      />

      {error && <p className="text-red-500 mb-2">{error}</p>}

      <button
        onClick={handleSignUp}
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 p-2 rounded text-white"
      >
        {loading ? "Signing up..." : "Sign Up"}
      </button>
    </div>
  );
}
