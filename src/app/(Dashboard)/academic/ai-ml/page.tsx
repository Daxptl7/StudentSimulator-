"use client";

import { CheckCircle2, Circle, Trophy } from "lucide-react";
import { useState, useEffect } from "react";

export default function AIMLPage() {
  const syllabus = [
    "Python",
    "Data Pre-processing",
    "Data Visualization",
    "Math for AI (Statistics & Probability)",
    "Precision, Recall, F1",
    "Bias/Variance Tradeoff",
    "Machine learning",
    "Supervised (Regression, classification)",
    "Unsupervised (Clustering, association)",
    "Reinforcement learning",
    "Logistic regression",
    "SVM, Decision Tree",
    "K-means clustering",
    "OpenAI APIs",
    "Deep learning",
    "Perceptron",
    "FNN, CNN & RNN architecture",
    "Transformer",
    "Tensorflow",
    "GenAI",
    "LLMs",
    "NLP",
    "RAG",
    "GAN",
    "Flask (Development with AI)",
    "SQL for Data science",
    "Git & GitHub",
    "Docker",
    "Kubernetes",
    "Multiple minor & major projects",
  ];

  const [completed, setCompleted] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("aiml-progress");
    if (saved) {
      setCompleted(JSON.parse(saved));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("aiml-progress", JSON.stringify(completed));
    }
  }, [completed, isLoaded]);

  const toggleTopic = (topic: string) => {
    setCompleted((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic],
    );
  };

  const progress = Math.round((completed.length / syllabus.length) * 100);

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-20">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-serif text-stone-800 mb-2">
          AI/ML Syllabus
        </h1>
        <p className="text-stone-500 font-light mb-8">
          Track your journey through Artificial Intelligence.
        </p>

        {/* Progress Section */}
        <div className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-semibold text-stone-500 uppercase tracking-widest">
              Progress
            </span>
            <span className="text-3xl font-bold text-stone-800">
              {progress}%
            </span>
          </div>
          <div className="h-3 w-full bg-stone-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 to-emerald-600 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-stone-400 mt-3 text-right">
            {completed.length} / {syllabus.length} Topics Completed
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 bg-white/50 p-8 rounded-3xl border border-stone-100 shadow-sm">
        {syllabus.map((topic, index) => {
          const isCompleted = completed.includes(topic);
          return (
            <button
              key={index}
              onClick={() => toggleTopic(topic)}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group w-full text-left
                    ${
                      isCompleted
                        ? "bg-emerald-50 hover:bg-emerald-100"
                        : "hover:bg-white hover:shadow-sm"
                    }
                `}
            >
              {isCompleted ? (
                <CheckCircle2
                  size={20}
                  className="text-emerald-500 flex-shrink-0"
                />
              ) : (
                <Circle
                  size={20}
                  className="text-stone-300 group-hover:text-amber-400 transition-colors flex-shrink-0"
                />
              )}

              <span
                className={`text-base font-medium transition-colors
                    ${
                      isCompleted
                        ? "text-stone-400 line-through decoration-stone-300 decoration-2"
                        : "text-stone-700 group-hover:text-stone-900"
                    }
                `}
              >
                {topic}
              </span>
            </button>
          );
        })}
      </div>

      {progress === 100 && (
        <div className="flex flex-col items-center justify-center p-8 bg-amber-50 rounded-2xl border border-amber-100 mt-8 animate-in fade-in slide-in-from-bottom-4">
          <Trophy size={48} className="text-amber-500 mb-4" />
          <h3 className="text-xl font-bold text-amber-800 mb-2">
            Create Mastery Achieved!
          </h3>
          <p className="text-amber-700 text-center max-w-sm">
            You have completed the entire AI/ML curriculum. Amazing work!
          </p>
        </div>
      )}
    </div>
  );
}
