import { getOrCreateDefaultUser } from "@/lib/user-helper";
import iUser from "@/models/User";
import { revalidatePath } from "next/cache";

async function getUserSettings() {
  const user = await getOrCreateDefaultUser();
  return JSON.parse(JSON.stringify(user));
}

async function updateSettings(formData: FormData) {
  "use server";
  const user = await getOrCreateDefaultUser();
  
  const graduationDate = formData.get("graduationDate") as string;
  const semester = parseInt(formData.get("semester") as string);

  // Use the ID directly since we have the user object
  await iUser.findByIdAndUpdate(
    user._id,
    { 
      graduationDate: new Date(graduationDate),
      semester: semester
    }
  );

  revalidatePath("/");
  revalidatePath("/settings");
}

export default async function SettingsPage() {
  const user = await getUserSettings();

  return (
    <div className="max-w-xl mx-auto space-y-10">
      <header>
        <h1 className="text-3xl font-serif text-stone-800 mb-2">Settings</h1>
        <p className="text-stone-500 font-light">Customize your experience.</p>
      </header>

      <form action={updateSettings} className="bg-white p-8 rounded-2xl border border-stone-100 shadow-sm space-y-6">
        
        <div className="space-y-2">
          <label className="text-xs font-bold text-stone-400 uppercase tracking-widest">Graduation Date</label>
          <input 
            type="date" 
            name="graduationDate" 
            defaultValue={user?.graduationDate ? new Date(user.graduationDate).toISOString().split('T')[0] : ""}
            className="w-full p-3 bg-stone-50 rounded-xl border border-transparent focus:border-stone-200 focus:bg-white focus:outline-none transition-all font-serif"
          />
          <p className="text-xs text-stone-400">Used for the countdown clock on the home page.</p>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-stone-400 uppercase tracking-widest">Current Semester</label>
          <input 
            type="number" 
            name="semester" 
            min="1" 
            max="8"
            defaultValue={user?.semester || 4}
            className="w-full p-3 bg-stone-50 rounded-xl border border-transparent focus:border-stone-200 focus:bg-white focus:outline-none transition-all font-serif"
          />
        </div>

        <button className="w-full py-4 bg-stone-800 text-white rounded-xl font-medium tracking-wide hover:bg-stone-700 transition-all">
          Save Changes
        </button>
      </form>
      
      <div className="text-center">
        <p className="text-xs text-stone-300">DxLife v1.0 • Built with calm persistence.</p>
      </div>
    </div>
  );
}
