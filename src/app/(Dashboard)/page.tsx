import { getOrCreateDefaultUser } from "@/lib/user-helper";
import CountdownClock from "@/components/CountdownClock";
import Image from "next/image";

async function getUserData() {
  const user = await getOrCreateDefaultUser();
  return user;
}

export default async function HomePage() {
  const user = await getUserData();

  // Default graduation date: 2.5 years from now if not set
  const defaultGraduation = new Date();
  defaultGraduation.setMonth(defaultGraduation.getMonth() + 30); // 2.5 years

  const targetDate = user?.graduationDate
    ? new Date(user.graduationDate)
    : defaultGraduation;

  // Cinematic Background Image (Space/Stars theme)
  const bgImage =
    "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?q=80&w=2613&auto=format&fit=crop";

  return (
    <div className="relative h-full w-full flex flex-col items-center justify-center min-h-[85vh] overflow-hidden rounded-3xl">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <Image
          src={bgImage}
          alt="Space Background"
          fill
          priority
          className="object-cover"
        />
        {/* Gradients for readability */}
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-transparent to-black/60"></div>
      </div>

      {/* Content Layer (Glassmorphism) */}
      <div className="relative z-10 w-full max-w-5xl px-6 py-20 flex flex-col gap-16 items-center">
        {/* Countdown Section */}
        <section className="w-full backdrop-blur-sm bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl">
          <h2 className="text-center text-stone-200 font-serif italic text-lg mb-8 opacity-80">
            Time Remaining Until Graduation
          </h2>
          <CountdownClock targetDate={targetDate} theme="dark" />
        </section>

        {/* Quote Section */}
        <section className="text-center max-w-2xl px-4 animate-fade-in-up md:delay-500">
          <blockquote className="font-serif text-2xl md:text-4xl text-white/90 leading-relaxed drop-shadow-lg italic">
            &ldquo;You have the right to perform your duty,
            <br className="hidden md:block" /> but not to the fruits of your
            actions.&rdquo;
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="h-[1px] w-12 bg-white/30"></div>
            <p className="text-xs text-white/60 uppercase tracking-[0.3em] font-medium">
              Shrimad Bhagavad Gita
            </p>
            <div className="h-[1px] w-12 bg-white/30"></div>
          </div>
        </section>
      </div>
    </div>
  );
}
