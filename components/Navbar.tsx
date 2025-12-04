"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter, usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import Image from "next/image";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();

  // 🔒 Hide Navbar on auth/admin routes
  if (
    pathname === "/login" ||
    pathname === "/register" ||
    pathname.startsWith("/admin")
  ) {
    return null;
  }

  // 🧠 Listen for user login state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsubscribe();
  }, []);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/login");
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Dashboard", href: "/dashboard/user" },
    { label: "Plans", href: "/plans" },
    { label: "Community", href: "/community" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full backdrop-blur-md border-b border-gray-200 dark:border-gray-800 z-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3 flex justify-between items-center">
        {/* 🔷 Logo */}
        <div
          onClick={() => router.push("/")}
          className="flex items-center gap-2 cursor-pointer"
        >
          <Image width={40} height={40} alt="logo" src="/logo.png" />
          <span className="font-bold text-xl text-gray-800 dark:text-white">
            StudyXP
          </span>
        </div>

        {/* 💻 Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "text-violet-600 dark:text-violet-400"
                  : "text-gray-700 dark:text-gray-300 hover:text-violet-600 dark:hover:text-violet-400"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <button
            onClick={toggleTheme}
            className="ml-2 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
            title="Toggle Theme"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          {/* 👤 User / Login */}
          {user ? (
            <div className="flex items-center gap-3">
              <Image
                src={user.photoURL || "/user.png"}
                alt="User"
                width={36}
                height={36}
                className="rounded-full border border-gray-300 dark:border-gray-700"
              />
              <Button
                variant="ghost"
                onClick={handleLogout}
                className="text-sm text-red-500 hover:text-red-600 flex items-center gap-1"
              >
                <LogOut size={16} /> Logout
              </Button>
            </div>
          ) : (
            <Button
              onClick={() => router.push("/login")}
              className="bg-violet-600 hover:bg-violet-700 text-white text-sm px-5"
            >
              Login
            </Button>
          )}
        </div>

        {/* 📱 Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <X className="text-gray-800 dark:text-gray-200" />
          ) : (
            <Menu className="text-gray-800 dark:text-gray-200" />
          )}
        </button>
      </div>

      {/* 📱 Mobile Dropdown Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-700 px-5 py-4 space-y-4 shadow-lg"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block text-base font-medium ${
                  pathname === link.href
                    ? "text-violet-600 dark:text-violet-400"
                    : "text-gray-700 dark:text-gray-300 hover:text-violet-600 dark:hover:text-violet-400"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="flex justify-between items-center pt-3 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                {theme === "light" ? "🌙 Dark" : "☀️ Light"}
              </button>

              {user ? (
                <Button
                  onClick={() => {
                    setMenuOpen(false);
                    handleLogout();
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white text-sm px-4"
                >
                  Logout
                </Button>
              ) : (
                <Button
                  onClick={() => {
                    setMenuOpen(false);
                    router.push("/login");
                  }}
                  className="bg-violet-600 hover:bg-violet-700 text-white text-sm px-4"
                >
                  Login
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
