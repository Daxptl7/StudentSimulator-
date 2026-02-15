"use client";

import { useState } from "react";
import { Calculator, RefreshCw } from "lucide-react";

// Sem 4 Subjects
// Sem 4 Subjects (Based on User Timetable)
const subjects = [
  { name: "Computer Organization & Architecture (COA)", credit: 4 },
  { name: "Theory of Computation (TOC)", credit: 4 },
  { name: "Software Engineering (SE)", credit: 3 },
  { name: "Design & Analysis of Algorithms (DAA)", credit: 4 },
  { name: "Design Thinking Lab", credit: 2 },
  { name: "SE Laboratory", credit: 1 },
  { name: "DAA Laboratory", credit: 1 },
  { name: "Statistics", credit: 3 }, // Added based on Wednesday 4-5 slot
];

export default function CGPAPage() {
  const [marks, setMarks] = useState<Record<string, number>>({});
  const [currentCGPA, setCurrentCGPA] = useState(8.5); // Default example
  const [predictedCGPA, setPredictedCGPA] = useState<number | null>(null);
  const [semSGPA, setSemSGPA] = useState<number | null>(null);

  const handleMarkChange = (subjectName: string, value: string) => {
    const num = parseFloat(value);
    setMarks((prev) => ({ ...prev, [subjectName]: num }));
  };

  const calculate = () => {
    let totalCredits = 0;
    let weightedPoints = 0;

    subjects.forEach((sub) => {
      const mark = marks[sub.name] || 0;
      let gradePoint = 0;
      if (mark >= 90) gradePoint = 10;
      else if (mark >= 80) gradePoint = 9;
      else if (mark >= 70) gradePoint = 8;
      else if (mark >= 60) gradePoint = 7;
      else if (mark >= 50) gradePoint = 6;
      else if (mark >= 40) gradePoint = 5;
      else gradePoint = 0;

      weightedPoints += gradePoint * sub.credit;
      totalCredits += sub.credit;
    });

    const sgpa = weightedPoints / totalCredits;
    setSemSGPA(parseFloat(sgpa.toFixed(2)));

    // Assuming Sem 4 is the 4th semester out of 8, and previous semesters average is currentCGPA
    // New CGPA = ((CurrentCGPA * 3) + SGPA) / 4
    const newOverall = (currentCGPA * 3 + sgpa) / 4;
    setPredictedCGPA(parseFloat(newOverall.toFixed(2)));
  };

  return (
    <div className="space-y-8 max-w-2xl mx-auto">
      <header className="text-center">
        <h1 className="text-3xl font-serif text-stone-800 mb-2">
          CGPA Simulator
        </h1>
        <p className="text-stone-500 font-light">
          "What if" scenarios for your academic goals.
        </p>
      </header>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100">
        <div className="flex items-center justify-between mb-8 pb-8 border-b border-stone-100">
          <div>
            <label className="block text-xs font-semibold text-stone-400 uppercase tracking-widest mb-2">
              Current CGPA
            </label>
            <input
              type="number"
              value={currentCGPA}
              onChange={(e) => setCurrentCGPA(parseFloat(e.target.value))}
              className="text-3xl font-serif text-stone-800 bg-transparent focus:outline-none w-24"
              step="0.01"
            />
          </div>
          {semSGPA !== null && (
            <div className="text-right">
              <div className="text-xs font-semibold text-stone-400 uppercase tracking-widest mb-1">
                Sem 4 SGPA
              </div>
              <div className="text-3xl font-serif text-emerald-600 font-medium">
                {semSGPA}
              </div>
              <div className="text-xs text-stone-400 mt-1">
                Predicted CGPA:{" "}
                <span className="text-stone-800 font-bold">
                  {predictedCGPA}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          {subjects.map((sub) => (
            <div
              key={sub.name}
              className="flex items-center justify-between group"
            >
              <div className="flex-1">
                <label className="text-sm font-medium text-stone-600 group-hover:text-stone-900 transition-colors">
                  {sub.name}
                </label>
                <span className="text-xs text-stone-400 ml-2">
                  ({sub.credit} credits)
                </span>
              </div>
              <input
                type="number"
                placeholder="Marks (0-100)"
                className="w-24 px-3 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm text-center focus:outline-none focus:ring-1 focus:ring-stone-300 transition-all"
                onChange={(e) => handleMarkChange(sub.name, e.target.value)}
              />
            </div>
          ))}
        </div>

        <button
          onClick={calculate}
          className="mt-8 w-full flex items-center justify-center gap-2 bg-stone-800 text-white py-4 rounded-xl hover:bg-stone-700 transition-all active:scale-[0.98] duration-200"
        >
          <Calculator size={18} />
          <span className="font-medium text-sm tracking-wide">
            Calculate Prediction
          </span>
        </button>
      </div>
    </div>
  );
}
