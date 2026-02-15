"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { addSubject } from "@/actions/academic-actions";
import SubjectCard from "./SubjectCard";

export default function SyllabusManager({
  initialSubjects,
}: {
  initialSubjects: any[];
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newSubjectName, setNewSubjectName] = useState("");
  // Simple color picker options
  const colors = [
    "bg-purple-100 text-purple-700",
    "bg-blue-100 text-blue-700",
    "bg-emerald-100 text-emerald-700",
    "bg-amber-100 text-amber-700",
    "bg-rose-100 text-rose-700",
    "bg-cyan-100 text-cyan-700",
  ];
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  const handleAddSubject = async () => {
    if (!newSubjectName.trim()) return;

    const formData = new FormData();
    formData.append("name", newSubjectName);
    formData.append("color", selectedColor);

    await addSubject(formData);

    setNewSubjectName("");
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="flex justify-end mb-6">
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-stone-800 text-white rounded-xl shadow-sm hover:bg-stone-700 transition-colors"
        >
          <Plus size={18} /> Add Subject
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {initialSubjects.map((subject: any) => (
          <SubjectCard key={subject._id} subject={subject} />
        ))}
      </div>

      {/* Add Subject Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-2xl w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-serif text-stone-800">New Subject</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-stone-400 hover:text-stone-600"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">
                  Subject Name
                </label>
                <input
                  type="text"
                  value={newSubjectName}
                  onChange={(e) => setNewSubjectName(e.target.value)}
                  className="w-full p-3 bg-stone-50 rounded-xl border-none focus:ring-1 focus:ring-stone-300 transition-all font-serif"
                  placeholder="e.g. Quantum Physics"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">
                  Color Theme
                </label>
                <div className="flex gap-2 flex-wrap">
                  {colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${c.split(" ")[0]} ${selectedColor === c ? "border-stone-800 scale-110" : "border-transparent hover:scale-105"}`}
                    />
                  ))}
                </div>
              </div>

              <button
                onClick={handleAddSubject}
                className="w-full py-3 bg-stone-800 text-white rounded-xl font-medium mt-4 hover:bg-stone-700 transition-all"
              >
                Create Subject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
