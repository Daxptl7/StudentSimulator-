"use client";

import { useState } from "react";
import { saveReflection } from "@/actions/gita-actions";
import { RefreshCw, BookOpen } from "lucide-react";

const verses = [
  {
    id: "2.47",
    text: "You have a right to perform your prescribed duty, but you are not entitled to the fruits of action.",
    meaning: "Focus on the work, not the results.",
  },
  {
    id: "2.14",
    text: "The nonpermanent appearance of happiness and distress, and their disappearance in due course, are like the appearance and disappearance of winter and summer seasons.",
    meaning: "Tolerate ups and downs without being disturbed.",
  },
  {
    id: "6.5",
    text: "One must deliver himself with the help of his mind, and not degrade himself. The mind is the friend of the conditioned soul, and his enemy as well.",
    meaning: "Master your mind to elevate yourself.",
  },
  {
    id: "18.66",
    text: "Abandon all varieties of religion and just surrender unto Me. I shall deliver you from all sinful reactions. Do not fear.",
    meaning: "Surrender to the higher power (Nature/God) relieves anxiety.",
  },
  {
    id: "2.20",
    text: "For the soul there is neither birth nor death at any time. He has not come into being, does not come into being, and will not come into being.",
    meaning: "The soul is eternal; do not fear death or change.",
  },
  {
    id: "2.62",
    text: "While contemplating the objects of the senses, a person develops attachment for them, and from such attachment lust develops, and from lust anger arises.",
    meaning: "Attachment leads to suffering; control your senses.",
  },
  {
    id: "3.21",
    text: "Whatever action a great man performs, common men follow. And whatever standards he sets by exemplary acts, all the world pursues.",
    meaning: "Lead by example.",
  },
  {
    id: "4.7",
    text: "Whenever and wherever there is a decline in religious practice, and a predominant rise of irreligion—at that time I descend Myself.",
    meaning: "Goodness will always triumph eventually.",
  },
  {
    id: "6.6",
    text: "For him who has conquered the mind, the mind is the best of friends; but for one who has failed to do so, his mind will remain the greatest enemy.",
    meaning: "Your mind is your tool; use it wisely.",
  },
  {
    id: "11.55",
    text: "My dear Arjuna, he who engages in My pure devotional service, free from the contaminations of previous activities and from mental speculation, who is friendly to every living entity, certainly comes to Me.",
    meaning: "Love and service lead to liberation.",
  },
  {
    id: "16.1",
    text: "The Supreme Personality of Godhead said: Fearlessness; purification of one's existence; cultivation of spiritual knowledge; charity; self-control; performance of sacrifice; study of the Vedas; austerity; simplicity...",
    meaning: "Cultivate divine qualities like fearlessness and simplicity.",
  },
  {
    id: "17.15",
    text: "Austerity of speech consists in speaking words that are truthful, pleasing, beneficial, and not agitating to others, and also in regularly reciting Vedic literature.",
    meaning: "Speak truth, but speak it pleasantly.",
  },
  {
    id: "18.37",
    text: "That which in the beginning may be just like poison but at the end is just like nectar and which awakens one to self-realization is said to be happiness in the mode of goodness.",
    meaning: "Hard work feels bitter at first but sweet in the end.",
  },
  {
    id: "2.3",
    text: "O son of Prtha, do not yield to this degrading impotence. It does not become you. Give up such petty weakness of heart and arise, O chastiser of the enemy.",
    meaning: "Be strong; do not give in to weakness.",
  },
  {
    id: "2.63",
    text: "From anger, complete delusion arises, and from delusion bewilderment of memory. When memory is bewildered, intelligence is lost, and when intelligence is lost one falls down.",
    meaning: "Anger destroys intelligence.",
  },
];

export default function GitaQuotes() {
  // Start with a random verse
  const [currentVerse, setCurrentVerse] = useState(
    () => verses[Math.floor(Math.random() * verses.length)],
  );
  const [isAnimating, setIsAnimating] = useState(false);

  const handleNextVerse = () => {
    setIsAnimating(true);
    setTimeout(() => {
      let nextIndex;
      do {
        nextIndex = Math.floor(Math.random() * verses.length);
      } while (verses[nextIndex].id === currentVerse.id);

      setCurrentVerse(verses[nextIndex]);
      setIsAnimating(false);
    }, 300); // 300ms fade out
  };

  return (
    <div className="max-w-3xl mx-auto h-full flex flex-col justify-center">
      <div
        onClick={handleNextVerse}
        className="bg-stone-100/50 p-10 md:p-16 rounded-3xl text-center space-y-10 relative overflow-hidden cursor-pointer group transition-all duration-500 hover:bg-stone-100 hover:shadow-lg"
      >
        {/* Background decorative element */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-amber-100 via-orange-100 to-amber-100 opacity-50"></div>

        {/* Helper text */}
        <div className="absolute top-4 right-4 text-xs font-semibold text-stone-300 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
          <RefreshCw size={12} className="animate-spin-slow" />
          Click for new insight
        </div>

        <div
          className={`transition-opacity duration-300 ${isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-stone-400 mb-4 block flex items-center justify-center gap-2">
            <BookOpen size={14} />
            Bhagavad Gita • {currentVerse.id}
          </span>
          <p className="font-serif text-2xl md:text-3xl text-stone-800 leading-relaxed italic select-none">
            &ldquo;{currentVerse.text}&rdquo;
          </p>
          <p className="mt-8 text-stone-600 font-light max-w-lg mx-auto border-t border-stone-200/50 pt-8">
            <span className="font-semibold text-stone-800">Meaning:</span>{" "}
            {currentVerse.meaning}
          </p>
        </div>

        <div
          className="mt-8 pt-8 border-t border-stone-200/30"
          onClick={(e) => e.stopPropagation()}
        >
          <form action={saveReflection} className="max-w-lg mx-auto text-left">
            <label className="text-xs font-bold text-stone-400 uppercase mb-2 block">
              Your Reflection
            </label>
            <input type="hidden" name="verseId" value={currentVerse.id} />
            <textarea
              key={currentVerse.id} // Reset on verse change
              name="reflection"
              placeholder="How does this apply to your life today?"
              className="w-full bg-white p-4 rounded-xl shadow-sm border border-stone-100 focus:ring-1 focus:ring-amber-200 focus:border-amber-200 transition-all resize-none text-stone-700 font-serif"
              rows={3}
            ></textarea>
            <div className="mt-4 flex justify-end">
              <button className="text-xs font-semibold uppercase tracking-wider text-stone-500 hover:text-stone-800 transition-colors">
                Save Reflection →
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
