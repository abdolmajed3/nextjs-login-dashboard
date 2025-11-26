"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { LayoutDashboard, Moon, Sun, LogOut } from "lucide-react";
import { useTheme } from "@/app/_components/context/theme-context";
import { Button } from "@/app/_components/ui/button";

export const Navbar = () => {
  const { isDark, toggleTheme } = useTheme();
  const router = useRouter();

  // In a real app you'd read the user's auth/session state from an Auth context or session.
  // For simplicity here we assume if we're not on the login page we're logged in.

  const handleLogout = () => {
    localStorage.removeItem("user_session");
    router.push("/login");
  };

  // Simple client-side check to show the logout button.
  // In a real project use NextAuth or another proper auth solution.
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);

  React.useEffect(() => {
    // Prevent UI flicker by checking localStorage on mount
    const user = localStorage.getItem("user_session");
    setIsLoggedIn(!!user);
  }, []);

  return (
    <nav className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-blue-600 dark:text-blue-400">
          <LayoutDashboard />
          <span>NextDash</span>
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            onClick={toggleTheme}
            className="rounded-full w-10 h-10 p-0"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </Button>

          {isLoggedIn && (
            <div className="flex items-center gap-4 pl-4 border-l border-slate-200 dark:border-slate-800">
              <Button
                variant="secondary"
                onClick={handleLogout}
                className="gap-2"
              >
                <LogOut size={16} />{" "}
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
