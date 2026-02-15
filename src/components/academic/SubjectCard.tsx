"use client";

import { useState } from "react";
import { CheckCircle2, Circle, Plus, Trash2, X } from "lucide-react";
import {
  addTopic,
  deleteSubject,
  deleteTopic,
  toggleTopic,
} from "@/actions/academic-actions";

export default function SubjectCard({ subject }: { subject: any }) {
  const [isAddingTopic, setIsAddingTopic] = useState(false);
  const [newTopicName, setNewTopicName] = useState("");

  const handleAddTopic = async () => {
    if (!newTopicName.trim()) return;
    const formData = new FormData();
    formData.append("name", newTopicName);
    await addTopic(subject._id, formData);
    setNewTopicName("");
    setIsAddingTopic(false);
  };

  const handleDeleteSubject = async () => {
    await deleteSubject(subject._id);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow duration-300 relative group">
      <div className="flex justify-between items-start mb-6">
        <h3 className="font-serif text-xl text-stone-800">{subject.name}</h3>
        <div className="flex items-center gap-2">
          <span
            className={`text-xs font-medium px-2 py-1 rounded-full ${subject.color || "bg-stone-100 text-stone-600"}`}
          >
            {Math.round(subject.progress)}%
          </span>
          <button
            onClick={handleDeleteSubject}
            className="text-stone-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
            title="Delete Subject"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-stone-100 rounded-full h-1.5 mb-6">
        <div
          className="bg-stone-400 h-1.5 rounded-full transition-all duration-500"
          style={{ width: `${subject.progress}%` }}
        ></div>
      </div>

      <ul className="space-y-3 mb-4">
        {subject.syllabus.map((topic: any) => (
          <li
            key={topic._id}
            className="flex items-start gap-3 text-sm text-stone-600 group/topic cursor-pointer"
          >
            <button
              onClick={async () =>
                await toggleTopic(subject._id, topic._id, !topic.completed)
              }
              className="shrink-0 mt-0.5"
            >
              {topic.completed ? (
                <CheckCircle2 size={16} className="text-stone-400" />
              ) : (
                <Circle
                  size={16}
                  className="text-stone-300 group-hover/topic:text-stone-400 transition-colors"
                />
              )}
            </button>
            <span
              className={`flex-1 ${topic.completed ? "line-through text-stone-400" : ""}`}
            >
              {topic.name}
            </span>
            <button
              onClick={async () => await deleteTopic(subject._id, topic._id)}
              className="opacity-0 group-hover/topic:opacity-100 text-stone-300 hover:text-red-400 transition-opacity"
            >
              <X size={14} />
            </button>
          </li>
        ))}
      </ul>

      {isAddingTopic ? (
        <div className="flex items-center gap-2 mt-2">
          <input
            type="text"
            value={newTopicName}
            onChange={(e) => setNewTopicName(e.target.value)}
            placeholder="Topic name..."
            className="flex-1 text-sm border-b border-stone-200 focus:border-stone-800 outline-none py-1 bg-transparent"
            autoFocus
            onKeyDown={(e) => e.key === "Enter" && handleAddTopic()}
          />
          <button
            onClick={handleAddTopic}
            className="text-stone-600 hover:text-stone-900"
          >
            <CheckCircle2 size={18} />
          </button>
          <button
            onClick={() => setIsAddingTopic(false)}
            className="text-stone-400 hover:text-stone-600"
          >
            <X size={18} />
          </button>
        </div>
      ) : (
        <button
          onClick={() => setIsAddingTopic(true)}
          className="flex items-center gap-2 text-xs font-medium text-stone-400 hover:text-stone-600 transition-colors mt-2"
        >
          <Plus size={14} /> Add Topic
        </button>
      )}
    </div>
  );
}
