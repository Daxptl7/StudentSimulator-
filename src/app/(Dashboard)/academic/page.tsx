import { getAcademicData } from "@/lib/academic-data";
import Link from "next/link";
import { BookOpen, GraduationCap, ArrowRight } from "lucide-react";
import Image from "next/image";

export default async function AcademicPage() {
  const academic = await getAcademicData();

  if (!academic) return <div>Loading...</div>;

  return (
    <div className="space-y-12">
      <header className="relative z-10">
        <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-4 tracking-tight">Academic Expedition</h1>
        <p className="text-lg text-stone-600 font-light max-w-2xl text-balance">
          Explore the frontiers of your knowledge. Technical mastery is a journey, not a destination.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {academic.subjects.map((subject: any, index: number) => (
          <div 
            key={subject.name} 
            className={`group relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:-translate-y-2 ${index === 0 ? 'md:col-span-2' : ''}`}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
               {subject.image ? (
                 <Image 
                   src={subject.image} 
                   alt={subject.name}
                   fill
                   className="object-cover transition-transform duration-700 group-hover:scale-110"
                   sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                 />
               ) : (
                 <div className={`w-full h-full ${subject.color?.replace('text-', 'bg-') || "bg-stone-800"}`} />
               )}
               {/* Dark Gradient Overlay */}
               <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
            </div>

            {/* Content Content - Positioning it at the bottom */}
            <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 text-white">
              <div className="flex flex-col gap-4">
                
                <div className="flex items-center justify-between">
                    <span className="text-xs md:text-sm font-medium tracking-[0.2em] uppercase text-stone-300 border border-stone-600 px-3 py-1 rounded-full backdrop-blur-sm">
                        Semester 4
                    </span>
                    <div className="flex items-center gap-2 text-stone-300">
                        <BookOpen size={18} />
                        <span className="text-sm">{subject.syllabus.length} Topics</span>
                    </div>
                </div>

                <h3 className="font-serif text-3xl md:text-5xl font-bold leading-tight text-white mb-2">
                  {subject.name}
                </h3>

                {/* Progress Bar with "Space" styling */}
                <div className="space-y-2 max-w-md">
                   <div className="flex justify-between text-sm text-stone-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      <span>Completion</span>
                      <span className="font-mono">{subject.progress}%</span>
                   </div>
                   <div className="w-full bg-white/20 rounded-full h-1 backdrop-blur-md overflow-hidden">
                      <div 
                        className="bg-white h-1 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.7)]" 
                        style={{ width: `${subject.progress}%` }}
                      ></div>
                   </div>
                </div>

                <div className="pt-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 delay-200">
                  <Link href="/academic/syllabus" className="inline-flex items-center gap-2 text-white border-b border-white/30 pb-1 hover:border-white transition-colors">
                    <span>View Syllabus</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>

              </div>
            </div>
            
          </div>
        ))}

        {/* Add New Subject Card - Minimalist Style to blend in */}
        <button className="relative h-[400px] md:h-[500px] rounded-3xl border border-dashed border-stone-300 flex flex-col items-center justify-center text-stone-500 hover:text-stone-800 hover:border-stone-800 hover:bg-stone-50 transition-all duration-300 group">
             <div className="p-6 rounded-full bg-stone-100 group-hover:scale-110 transition-transform duration-300">
                <GraduationCap size={48} className="text-stone-400 group-hover:text-stone-800" />
             </div>
             <span className="mt-6 text-lg font-serif">Discover New Subject</span>
        </button>

      </div>
    </div>
  );
}
