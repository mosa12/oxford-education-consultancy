"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, User } from "lucide-react";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState("");

  useEffect(() => {
    const logged = localStorage.getItem("isLoggedIn");
    const email = localStorage.getItem("userEmail");
    if (!logged) router.push("/employee/login");
    else setUser(email || "");
  }, [router]);

  const logout = () => {
    localStorage.clear();
    router.push("/employee");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-72 bg-oxford text-white p-8">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center"><User /></div>
          <div>
            <p className="font-semibold">Welcome,</p>
            <p className="text-sm opacity-80">{user}</p>
          </div>
        </div>
        <nav className="space-y-6 text-lg">
          <div className="font-semibold text-accent">Dashboard</div>
          <div>My Applications</div>
          <div>Internal Notices</div>
          <div>Profile Settings</div>
        </nav>
        <button onClick={logout} className="mt-auto absolute bottom-8 flex items-center gap-3 text-red-400 hover:text-red-300">
          <LogOut /> Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-12">
        <h1 className="text-4xl font-bold mb-8">Welcome to Employee Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-10 shadow">
            <h3 className="text-2xl font-semibold mb-4">Recent Job Applications</h3>
            <p className="text-gray-500">3 new applications received this week</p>
          </div>
          <div className="bg-white rounded-3xl p-10 shadow">
            <h3 className="text-2xl font-semibold mb-4">Notices</h3>
            <p className="text-emerald-600">Office closed on 15th March for Holi</p>
          </div>
        </div>
      </div>
    </div>
  );
}