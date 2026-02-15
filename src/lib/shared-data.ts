export type CalendarEvent = {
  date: Date;
  title: string;
  type: "exam" | "holiday" | "event";
};

export const calendarEvents: CalendarEvent[] = [
  // Even Semester 2026
  { date: new Date(2026, 0, 5), title: "Sem Registration & Classes Start", type: "event" }, // Jan 5
  { date: new Date(2026, 0, 10), title: "Alumni Day", type: "event" }, // Jan 10
  { date: new Date(2026, 0, 26), title: "Republic Day", type: "holiday" }, // Jan 26
  { date: new Date(2026, 0, 29), title: "Energy Cup (Sports Fest) Start", type: "event" }, // Jan 29
  { date: new Date(2026, 1, 2), title: "Internal Assessment-1 Start", type: "exam" }, // Feb 2
  { date: new Date(2026, 1, 4), title: "Energy Cup Ends", type: "event" }, // Feb 4
  { date: new Date(2026, 1, 6), title: "Internal Assessment-1 End", type: "exam" }, // Feb 6
  { date: new Date(2026, 1, 23), title: "Attendance Review-I Start", type: "event" }, // Feb 23
  { date: new Date(2026, 2, 2), title: "Mid Sem Exams Start", type: "exam" }, // Mar 2
  { date: new Date(2026, 2, 27), title: "Mid Sem Results / Flare Fest Start", type: "event" }, // Mar 27
  { date: new Date(2026, 2, 29), title: "Flare Fest Ends", type: "event" }, // Mar 29
  { date: new Date(2026, 3, 6), title: "Internal Assessment-2 Start", type: "exam" }, // Apr 6
  { date: new Date(2026, 3, 10), title: "Internal Assessment-2 End", type: "exam" }, // Apr 10
  { date: new Date(2026, 3, 24), title: "Classes End & Farewell", type: "event" }, // Apr 24
  { date: new Date(2026, 3, 27), title: "Practical Exams Start", type: "exam" }, // Apr 27
  { date: new Date(2026, 4, 1), title: "Practical Exams End", type: "exam" }, // May 1
  { date: new Date(2026, 4, 4), title: "End Sem Exams Start", type: "exam" }, // May 4
  { date: new Date(2026, 5, 5), title: "End Sem Results", type: "event" }, // June 5
  { date: new Date(2026, 6, 20), title: "Odd Sem 2026 Registration", type: "event" }, // July 20
];

export const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"
];

export const weeklySchedule: Record<string, Record<string, string>> = {
  "Mon": {
    "11:00 AM": "SE (F-504)", 
    "12:00 PM": "DAA (F-504)",
    "02:00 PM": "COA (F-404)",
    "03:00 PM": "TOC (F-404)"
  },
  "Tue": {
    "09:00 AM": "Design Thinking Lab (E-306)",
    "10:00 AM": "Design Thinking Lab (E-306)",
    "11:00 AM": "COA (F-402)",
    "01:00 PM": "TOC (F-404)"
  },
  "Wed": {
    "12:00 PM": "SE (E-306)",
    "02:00 PM": "TOC (F-503)",
    "03:00 PM": "DAA (F-503)",
    "04:00 PM": "Statistics (D-004)"
  },
  "Thu": {
    "11:00 AM": "SE (E-306)",
    "02:00 PM": "COA (F-503)",
    "03:00 PM": "DAA (F-503)",
    "04:00 PM": "DAA Lab (F-104)" // Assuming DAA at 4-5 is Lab based on context or extra class
  },
  "Fri": {
    "11:00 AM": "DAA Lab (F-104)",
    "12:00 PM": "DAA Lab (F-104)",
    "02:00 PM": "COA (F-404)",
    "03:00 PM": "TOC (F-404)"
  }, 
  "Sat": {}
};
