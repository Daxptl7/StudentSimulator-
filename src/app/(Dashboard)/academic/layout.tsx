"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  BookCheck, 
  Users, 
  CalendarClock, 
  BrainCircuit, 
  Calculator 
} from "lucide-react";
import { motion } from "framer-motion";

const subNavItems = [
  { name: "Syllabus", href: "/academic/syllabus", icon: BookCheck },
  { name: "Faculty", href: "/academic/faculty", icon: Users },
  { name: "Timetable", href: "/academic/timetable", icon: CalendarClock },
  { name: "AI / ML", href: "/academic/ai-ml", icon: BrainCircuit },
  { name: "CGPA", href: "/academic/cgpa", icon: Calculator },
];

export default function AcademicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col md:flex-row h-full">
      {/* Sub-sidebar */}
      <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-stone-200 p-6 flex flex-col gap-2 bg-stone-50/50">
        <h2 className="text-sm font-sans font-semibold text-stone-400 uppercase tracking-widest mb-4 px-2">Academic</h2>
        <nav className="flex flex-row md:flex-col overflow-x-auto md:overflow-visible gap-2 pb-2 md:pb-0">
          {subNavItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 shrink-0 ${
                  isActive
                    ? "text-stone-800 bg-white shadow-sm border border-stone-100"
                    : "text-stone-500 hover:text-stone-700 hover:bg-stone-100"
                }`}
              >
                <Icon size={18} className={isActive ? "text-primary" : ""} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 md:p-10 overflow-y-auto">
        <motion.div
           key={pathname}
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
