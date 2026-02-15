"use client";

import { useState } from "react";
import { calendarEvents, weeklySchedule, timeSlots } from "@/lib/shared-data";
import CalendarView from "@/components/academic/CalendarView";
import { List, Calendar as CalendarIcon } from "lucide-react";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function TimetablePage() {
  const [view, setView] = useState<"weekly" | "monthly">("weekly");

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif text-stone-800 mb-2">
            Academic Schedule
          </h1>
          <p className="text-stone-500 font-light">Structure brings freedom.</p>
        </div>

        <div className="flex bg-stone-100 p-1 rounded-xl">
          <button
            onClick={() => setView("weekly")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              view === "weekly"
                ? "bg-white text-stone-800 shadow-sm"
                : "text-stone-500 hover:text-stone-700"
            }`}
          >
            <List size={16} /> Weekly
          </button>
          <button
            onClick={() => setView("monthly")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              view === "monthly"
                ? "bg-white text-stone-800 shadow-sm"
                : "text-stone-500 hover:text-stone-700"
            }`}
          >
            <CalendarIcon size={16} /> Monthly
          </button>
        </div>
      </header>

      {view === "weekly" ? (
        <div className="overflow-x-auto pb-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
          <div className="min-w-[800px] bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
            <div className="grid grid-cols-9 bg-stone-50/50 border-b border-stone-100">
              <div className="p-4 text-xs font-semibold text-stone-400 uppercase tracking-widest text-center">
                Time
              </div>
              {timeSlots.map((time) => (
                <div
                  key={time}
                  className="p-4 text-xs font-semibold text-stone-400 uppercase tracking-widest text-center border-l border-stone-100"
                >
                  {time}
                </div>
              ))}
            </div>

            <div className="divide-y divide-stone-100/50">
              {days.map((day) => (
                <div
                  key={day}
                  className="grid grid-cols-9 hover:bg-stone-50/30 transition-colors"
                >
                  <div className="p-4 flex items-center justify-center font-serif text-stone-600 bg-stone-50/30 font-medium border-r border-stone-100">
                    {day}
                  </div>
                  {timeSlots.map((time) => {
                    const event = weeklySchedule[day]?.[time];
                    return (
                      <div
                        key={`${day}-${time}`}
                        className="p-2 border-l border-stone-100 min-h-[80px] relative group"
                      >
                        {event && (
                          <div
                            className={`
                            absolute inset-1 rounded-lg flex items-center justify-center text-center p-2 text-xs font-medium transition-all duration-200
                            ${
                              event.toLowerCase().includes("self study")
                                ? "bg-stone-100 text-stone-600 border border-stone-200"
                                : event.toLowerCase().includes("lab")
                                  ? "bg-blue-50 text-blue-700 border border-blue-100"
                                  : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                            }
                            `}
                          >
                            {event}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          <CalendarView events={calendarEvents} />
        </div>
      )}
    </div>
  );
}
