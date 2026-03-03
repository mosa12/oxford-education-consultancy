"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "employee@oxfordedu.in" && password === "oxford123") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);
      toast.success("Login successful!");
      router.push("/employee/dashboard");
    } else {
      toast.error("Invalid credentials. Use: employee@oxfordedu.in / oxford123");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={handleLogin} className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md">
        <h2 className="text-4xl font-bold text-oxford mb-8 text-center">Employee Login</h2>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-xl px-5 py-4 mb-5" required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-xl px-5 py-4 mb-8" required />
        <button type="submit" className="w-full oxford-btn py-4 text-lg">Login</button>
        <p className="text-center text-sm text-gray-500 mt-6">Demo: employee@oxfordedu.in / oxford123</p>
      </form>
    </div>
  );
}