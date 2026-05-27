"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface NavbarProps {
  userName: string;
}

export default function Navbar({ userName }: NavbarProps) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <nav
      className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between"
      data-testid="navbar"
    >
      <Link
        href="/"
        className="flex items-center gap-2 font-black text-xl text-blue-600 hover:text-blue-700"
        data-testid="nav-logo-link"
      >
        <span className="text-2xl">🩹</span>
        <span data-testid="nav-logo-text">Patch</span>
      </Link>
      <div className="flex items-center gap-4">
        <span className="text-sm text-slate-600" data-testid="nav-welcome-message">
          Welcome, {userName}
        </span>
        <Link
          href="/incidents"
          className="text-sm font-medium text-blue-600 hover:text-blue-700"
          data-testid="nav-incidents-link"
        >
          Incidents
        </Link>
        <button
          onClick={handleLogout}
          className="text-sm font-medium text-slate-600 hover:text-slate-900 border border-slate-300 rounded-lg px-3 py-1.5 hover:bg-slate-50 transition"
          data-testid="nav-logout-btn"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
