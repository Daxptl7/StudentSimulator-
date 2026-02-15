import { getOrCreateDefaultUser } from "@/lib/user-helper";
import { RunningLog } from "@/models/Wellness";
import { revalidatePath } from "next/cache";
import { Footprints, Trophy } from "lucide-react";
import { format, subDays, startOfDay } from "date-fns";

async function getRunningData() {
  const user = await getOrCreateDefaultUser();

  const today = startOfDay(new Date());
  
  // Get last 7 days Logs
  const sevenDaysAgo = subDays(today, 6);
  const logs = await RunningLog.find({
    userId: user._id,
    date: { $gte: sevenDaysAgo }
  }).sort({ date: 1 });

  return { logs: JSON.parse(JSON.stringify(logs)) };
}

async function addRun(formData: FormData) {
  "use server";
  const user = await getOrCreateDefaultUser();

  const distance = parseFloat(formData.get("distance") as string);
  const date = startOfDay(new Date());

  await RunningLog.findOneAndUpdate(
    { userId: user._id, date },
    { userId: user._id, date, distance },
    { upsert: true }
  );

  revalidatePath("/running");
}

export default async function RunningPage() {
  const data = await getRunningData();
  
  // Calculate streak (simplified)
  // Real implementation would check consecutive days
  const streak = data?.logs?.filter((l: any) => l.distance > 0).length || 0;

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-serif text-stone-800 mb-2">Running Log</h1>
          <p className="text-stone-500 font-light">Consistency over intensity.</p>
        </div>
        <div className="flex items-center gap-3 bg-stone-100 px-4 py-2 rounded-full">
          <Trophy size={18} className="text-amber-500" />
          <span className="font-semibold text-stone-700">{streak} Days Active</span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Input Card */}
        <div className="bg-white p-8 rounded-2xl border border-stone-100 shadow-sm h-fit">
          <h2 className="text-lg font-serif text-stone-700 mb-6">Today's Run</h2>
          <form action={addRun} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-stone-400 uppercase">Distance (km)</label>
              <div className="flex items-center gap-4">
                <Footprints className="text-stone-400" />
                <input 
                  type="number" 
                  name="distance" 
                  step="0.01" 
                  required
                  placeholder="0.00"
                  className="flex-1 text-3xl font-serif bg-transparent border-b border-stone-200 focus:border-stone-800 focus:outline-none transition-colors"
                />
              </div>
            </div>
            <button className="w-full py-3 bg-stone-800 text-white rounded-xl hover:bg-stone-700 transition-colors">
              Log Activity
            </button>
          </form>
        </div>

        {/* Weekly Chart Placeholder */}
        <div className="space-y-6">
          <h2 className="text-lg font-serif text-stone-700">Last 7 Days</h2>
          <div className="space-y-4">
            {[6, 5, 4, 3, 2, 1, 0].map(daysAgo => {
              const date = startOfDay(subDays(new Date(), daysAgo));
              const log = data?.logs?.find((l: any) => new Date(l.date).getTime() === date.getTime());
              const dist = log?.distance || 0;
              const dateStr = format(date, "EEE, MMM d");
              
              return (
                <div key={daysAgo} className="flex items-center gap-4 text-sm group">
                  <span className="w-24 text-stone-400 font-medium">{dateStr}</span>
                  <div className="flex-1 h-2 bg-stone-50 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-stone-400 group-hover:bg-stone-600 transition-colors rounded-full"
                      style={{ width: `${Math.min(dist * 10, 100)}%` }} // Scaling factor
                    ></div>
                  </div>
                  <span className="w-12 text-right text-stone-600 font-medium">{dist} km</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
