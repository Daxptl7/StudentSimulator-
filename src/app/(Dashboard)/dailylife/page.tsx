import { getOrCreateDefaultUser } from "@/lib/user-helper";
import DailyLife from "@/models/DailyLife";
import { revalidatePath } from "next/cache";
import { Sun, Moon, Brain, PenLine } from "lucide-react";

async function getTodayLog() {
  const user = await getOrCreateDefaultUser();

  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const log = await DailyLife.findOne({
    userId: user._id,
    date: startOfDay,
  });

  return JSON.parse(JSON.stringify(log));
}

async function saveLog(formData: FormData) {
  "use server";
  const user = await getOrCreateDefaultUser();

  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const reflection = formData.get("reflection") as string;
  const focusHours = parseFloat(formData.get("focusHours") as string) || 0;
  const sleepHours = parseFloat(formData.get("sleepHours") as string) || 0;
  const mood = formData.get("mood") as string;

  await DailyLife.findOneAndUpdate(
    { userId: user._id, date: startOfDay },
    {
      userId: user._id,
      date: startOfDay,
      reflection,
      focusHours,
      sleepHours,
      mood,
    },
    { upsert: true, new: true },
  );

  revalidatePath("/dailylife");
}

export default async function DailyLifePage() {
  const log = await getTodayLog();

  return (
    <div className="max-w-2xl mx-auto space-y-10">
      <header className="text-center space-y-2">
        <h1 className="text-3xl font-serif text-stone-800">Daily Balance</h1>
        <p className="text-stone-500 font-light">Reflect, reset, and grow.</p>
      </header>

      <form
        action={saveLog}
        className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 space-y-8"
      >
        {/* Mood Section */}
        <div className="space-y-4 text-center">
          <label className="text-xs font-bold text-stone-400 uppercase tracking-widest">
            How do you feel today?
          </label>
          <div className="flex justify-center gap-4 flex-wrap">
            {["Happy", "Calm", "Neutral", "Tired", "Stressed"].map((m) => (
              <label key={m} className="cursor-pointer">
                <input
                  type="radio"
                  name="mood"
                  value={m}
                  defaultChecked={
                    log?.mood === m || (m === "Neutral" && !log?.mood)
                  }
                  className="peer sr-only"
                />
                <span className="px-5 py-2 rounded-full border border-stone-300 text-stone-700 peer-checked:bg-stone-800 peer-checked:text-white peer-checked:border-stone-800 hover:bg-stone-100 transition-all text-sm font-medium block">
                  {m}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Focus */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-stone-600 mb-2">
              <Brain size={18} />
              <span className="font-medium text-sm">Focus Hours</span>
            </div>
            <input
              type="number"
              name="focusHours"
              step="0.5"
              defaultValue={log?.focusHours || 0}
              className="w-full p-3 bg-stone-50 rounded-xl border-none focus:ring-1 focus:ring-stone-300 transition-all font-serif text-lg"
              placeholder="0.0"
            />
          </div>

          {/* Sleep */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-stone-600 mb-2">
              <Moon size={18} />
              <span className="font-medium text-sm">Sleep Hours</span>
            </div>
            <input
              type="number"
              name="sleepHours"
              step="0.5"
              defaultValue={log?.sleepHours || 0}
              className="w-full p-3 bg-stone-50 rounded-xl border-none focus:ring-1 focus:ring-stone-300 transition-all font-serif text-lg"
              placeholder="0.0"
            />
          </div>
        </div>

        {/* Reflection */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-stone-600 mb-2">
            <PenLine size={18} />
            <span className="font-medium text-sm">One Sentence Reflection</span>
          </div>
          <textarea
            name="reflection"
            rows={2}
            defaultValue={log?.reflection || ""}
            className="w-full p-4 bg-stone-50 rounded-xl border-none focus:ring-1 focus:ring-stone-300 transition-all resize-none text-stone-700 font-serif leading-relaxed"
            placeholder="Today I learned..."
          />
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-stone-800 text-white rounded-xl font-medium tracking-wide hover:bg-stone-700 transition-all active:scale-[0.98]"
        >
          Save Entry
        </button>
      </form>
    </div>
  );
}
