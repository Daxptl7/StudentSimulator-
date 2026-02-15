"use client";

import { useEffect, useState } from "react";
import { intervalToDuration, formatDuration } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

interface TimeLeft {
  years?: number;
  months?: number;
  days?: number;
  hours?: number;
  minutes?: number;
  seconds?: number;
}

export default function CountdownClock({ targetDate, theme = "light" }: { targetDate: Date; theme?: "light" | "dark" }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      const now = new Date();
      if (now > targetDate) {
        clearInterval(timer);
        setTimeLeft({});
        return;
      }
      const duration = intervalToDuration({
        start: now,
        end: targetDate,
      });
      setTimeLeft(duration);
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!mounted) return null;

  const timeUnits = [
    { label: "Years", value: timeLeft.years || 0 },
    { label: "Months", value: timeLeft.months || 0 },
    { label: "Days", value: timeLeft.days || 0 },
    { label: "Hours", value: timeLeft.hours || 0 },
    { label: "Minutes", value: timeLeft.minutes || 0 },
    { label: "Seconds", value: timeLeft.seconds || 0 },
  ];

  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="grid grid-cols-3 md:grid-cols-6 gap-4 md:gap-8 text-center">
        {timeUnits.map((unit) => (
          <motion.div
            key={unit.label}
            className="flex flex-col items-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <AnimatePresence mode="popLayout">
              <motion.span
                key={unit.value}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`text-3xl md:text-5xl font-serif font-medium ${theme === 'dark' ? 'text-white drop-shadow-md' : 'text-stone-800'}`}
              >
                {String(unit.value).padStart(2, "0")}
              </motion.span>
            </AnimatePresence>
            <span className={`text-xs md:text-sm uppercase tracking-widest mt-2 ${theme === 'dark' ? 'text-stone-400' : 'text-stone-400'}`}>{unit.label}</span>
          </motion.div>
        ))}
      </div>
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-12 text-stone-400 italic font-sans font-light tracking-wide text-sm"
      >
        Every second matters.
      </motion.p>
    </div>
  );
}
