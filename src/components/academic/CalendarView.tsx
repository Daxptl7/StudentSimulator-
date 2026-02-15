"use client";

import { useState } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  getDay,
} from "date-fns";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Clock,
} from "lucide-react";
import { type CalendarEvent, weeklySchedule } from "@/lib/shared-data";

// Map day index (0=Sun) to Schedule Key
const dayKeyMap = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CalendarView({ events }: { events: CalendarEvent[] }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({ start: startDate, end: endDate });

  const [selectedDateDetails, setSelectedDateDetails] = useState<{
    date: Date;
    events: CalendarEvent[];
    lectures: string[];
  } | null>(null);

  const handleDateClick = (date: Date) => {
    const events = getEventsForDay(date);
    const lectures = getLecturesForDay(date);
    // Only open if there's something to show
    if (events.length > 0 || lectures.length > 0) {
      setSelectedDateDetails({ date, events, lectures });
    }
  };

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const getEventsForDay = (date: Date) => {
    return events.filter((e) => isSameDay(e.date, date));
  };

  const getLecturesForDay = (date: Date) => {
    const dayKey = dayKeyMap[getDay(date)];
    const daySchedule = weeklySchedule[dayKey];
    if (!daySchedule) return [];

    // Sort lectures by time
    const sortedTimes = Object.keys(daySchedule).sort((a, b) => {
      // Simple AM/PM sort hack or just rely on object insertion order if sufficient
      const timeToValue = (t: string) => {
        const [time, period] = t.split(" ");
        let [hours, minutes] = time.split(":").map(Number);
        if (period === "PM" && hours !== 12) hours += 12;
        if (period === "AM" && hours === 12) hours = 0;
        return hours * 60 + minutes;
      };
      return timeToValue(a) - timeToValue(b);
    });

    return sortedTimes.map((time) => `${time} - ${daySchedule[time]}`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden relative">
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-stone-100 bg-stone-50/50">
        <h2 className="text-xl font-serif text-stone-800 flex items-center gap-2">
          <CalendarIcon size={20} className="text-stone-400" />
          {format(currentDate, "MMMM yyyy")}
        </h2>
        <div className="flex bg-white rounded-lg border border-stone-200 p-1">
          <button
            onClick={prevMonth}
            className="p-1 hover:bg-stone-100 rounded-md transition-colors text-stone-500"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextMonth}
            className="p-1 hover:bg-stone-100 rounded-md transition-colors text-stone-500"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Days Header */}
      <div className="grid grid-cols-7 border-b border-stone-100">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div
            key={day}
            className="py-3 text-center text-xs font-semibold uppercase tracking-widest text-stone-400 bg-stone-50/30"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 divide-x divide-y divide-stone-100">
        {calendarDays.map((day, idx) => {
          const dayEvents = getEventsForDay(day);
          const dayLectures = getLecturesForDay(day);
          const isCurrentMonth = isSameMonth(day, monthStart);
          const isToday = isSameDay(day, new Date());
          const hasContent =
            dayEvents.length > 0 || (isCurrentMonth && dayLectures.length > 0);

          return (
            <div
              key={day.toISOString()}
              onClick={() => handleDateClick(day)}
              className={`min-h-[140px] p-2 transition-colors duration-200 group relative ${
                !isCurrentMonth
                  ? "bg-stone-50/50 text-stone-300"
                  : "bg-white hover:bg-stone-50/50"
              } ${hasContent ? "cursor-pointer active:bg-stone-100" : "cursor-default"}`}
            >
              <div className="flex justify-between items-start mb-2">
                <span
                  className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full ${
                    isToday ? "bg-stone-800 text-white" : "text-inherit"
                  }`}
                >
                  {format(day, "d")}
                </span>
                {hasContent && (
                  <div className="w-1.5 h-1.5 rounded-full bg-stone-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                )}
              </div>

              <div className="space-y-1.5">
                {/* Custom Events */}
                {dayEvents.map((event, i) => (
                  <div
                    key={i}
                    className={`text-[10px] px-2 py-1 rounded border truncate font-medium ${
                      event.type === "exam"
                        ? "bg-rose-50 text-rose-700 border-rose-100"
                        : event.type === "holiday"
                          ? "bg-amber-50 text-amber-700 border-amber-100"
                          : "bg-sky-50 text-sky-700 border-sky-100"
                    }`}
                    title={event.title}
                  >
                    {event.title}
                  </div>
                ))}

                {/* Lectures (Only show if current month for clarity) */}
                {isCurrentMonth && dayLectures.length > 0 && (
                  <div className="mt-2 pt-2 border-t border-stone-100/50 opacity-60 group-hover:opacity-100 transition-opacity">
                    {dayLectures.slice(0, 2).map((lecture, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-1 text-[10px] text-stone-500 mb-0.5 truncate"
                      >
                        <Clock size={10} />
                        {lecture}
                      </div>
                    ))}
                    {dayLectures.length > 2 && (
                      <div className="text-[9px] text-stone-400 pl-3.5">
                        +{dayLectures.length - 2} more
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Event Details Modal */}
      {selectedDateDetails && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-[2px] flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-stone-100 flex justify-between items-center bg-stone-50/50">
              <div>
                <h3 className="text-xl font-serif text-stone-800">
                  {format(selectedDateDetails.date, "EEEE, MMMM do")}
                </h3>
                <p className="text-xs text-stone-400 font-medium uppercase tracking-widest mt-1">
                  Daily Schedule
                </p>
              </div>
              <button
                onClick={() => setSelectedDateDetails(null)}
                className="p-2 hover:bg-stone-200/50 rounded-full transition-colors text-stone-400 hover:text-stone-600"
              >
                <ChevronLeft className="rotate-180" size={20} />{" "}
                {/* Using chevron as close icon or import X */}
              </button>
            </div>

            <div className="p-6 max-h-[60vh] overflow-y-auto space-y-6">
              {/* Events Section */}
              {selectedDateDetails.events.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-stone-400 uppercase tracking-wider mb-3">
                    Events
                  </h4>
                  <div className="space-y-3">
                    {selectedDateDetails.events.map((event, i) => (
                      <div
                        key={i}
                        className={`p-4 rounded-xl border ${
                          event.type === "exam"
                            ? "bg-rose-50 border-rose-100 text-rose-900"
                            : event.type === "holiday"
                              ? "bg-amber-50 border-amber-100 text-amber-900"
                              : "bg-sky-50 border-sky-100 text-sky-900"
                        }`}
                      >
                        <div className="font-medium">{event.title}</div>
                        <div className="text-xs opacity-70 mt-1 uppercase tracking-wide font-bold">
                          {event.type}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Lectures Section */}
              {selectedDateDetails.lectures.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-stone-400 uppercase tracking-wider mb-3">
                    Lectures
                  </h4>
                  <div className="space-y-2">
                    {selectedDateDetails.lectures.map((lecture, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-3 rounded-xl bg-stone-50 border border-stone-100 text-stone-600"
                      >
                        <div className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-stone-400 shadow-sm">
                          <Clock size={14} />
                        </div>
                        <span className="font-medium">{lecture}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedDateDetails.events.length === 0 &&
                selectedDateDetails.lectures.length === 0 && (
                  <div className="text-center py-8 text-stone-400 italic">
                    No events or lectures scheduled for this day.
                  </div>
                )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
