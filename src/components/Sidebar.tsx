"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BookOpen,
  Sun,
  Activity,
  BookHeart,
  Settings,
} from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Academic", href: "/academic", icon: BookOpen },
  { name: "Daily Life", href: "/dailylife", icon: Sun },
  { name: "Running", href: "/running", icon: Activity },
  { name: "Bhagavad Gita", href: "/gita", icon: BookHeart },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <motion.div
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="hidden md:flex flex-col w-20 lg:w-64 h-[95vh] fixed left-4 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-xl border border-stone-200 rounded-3xl shadow-2xl z-50 justify-between p-4"
    >
      <div>
        <div className="mb-10 text-center lg:text-left lg:pl-4 mt-4">
          <h1 className="font-serif text-2xl text-stone-900 tracking-tight drop-shadow-sm hidden lg:block">
            DxLife
          </h1>
          <span className="lg:hidden font-serif text-2xl text-stone-900 font-bold">
            D
          </span>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname?.startsWith(item.href));
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-4 px-3 lg:px-4 py-3 rounded-2xl transition-all duration-300 ease-in-out group relative overflow-hidden ${
                  isActive
                    ? "bg-stone-900 shadow-lg text-white"
                    : "text-stone-500 hover:bg-stone-100 hover:text-stone-900"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabGlow"
                    className="absolute inset-0 bg-stone-800 blur-xl opacity-50"
                  />
                )}

                <Icon
                  size={22}
                  className={`relative z-10 transition-transform duration-300 ${isActive ? "scale-110" : "group-hover:scale-110"}`}
                />
                <span className="font-sans font-medium text-sm relative z-10 hidden lg:block">
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="text-center p-4">
        <p className="text-[10px] text-stone-400 uppercase tracking-widest hidden lg:block">
          v1.0 Local
        </p>
        <p className="text-[10px] text-stone-400 uppercase tracking-widest hidden lg:block mt-1">
          All rights reserved of dxlife
        </p>
      </div>
    </motion.div>
  );
}
