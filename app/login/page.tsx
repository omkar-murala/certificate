"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // For now, skip authentication and redirect directly
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F7FF] px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-[#0D1B3E] mb-6 text-center">Welcome Back</h1>
        
        <form className="space-y-4" onSubmit={handleLogin}>
          <input 
            type="email" 
            placeholder="Email Address" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-xl border border-gray-300 focus:border-[#4C6FFF] outline-none"
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-xl border border-gray-300 focus:border-[#4C6FFF] outline-none"
          />

          <button 
            type="submit" 
            className="w-full py-3 rounded-xl bg-linear-to-r from-[#4C6FFF] to-[#A259FF] text-white font-semibold hover:opacity-90 transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-500 mt-4">
          Dont have an account? <a href="/signup" className="text-[#4C6FFF] font-semibold">Sign Up</a>
        </p>

        <p className="text-center text-gray-400 mt-2 text-sm cursor-pointer hover:text-[#4C6FFF]">
          Forgot Password?
        </p>
      </div>
    </div>
  );
}
