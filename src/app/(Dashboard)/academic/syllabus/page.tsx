import { getAcademicData } from "@/lib/academic-data";
import SyllabusManager from "@/components/academic/SyllabusManager";

async function getSyllabusData() {
  return await getAcademicData();
}

export default async function SyllabusPage() {
  const academic = await getSyllabusData();

  if (!academic) return <div>Please log in.</div>;

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-serif text-stone-800 mb-2">
          Syllabus Tracker
        </h1>
        <p className="text-stone-500 font-light">
          Monitor your academic progress calmly.
        </p>
      </header>

      <SyllabusManager initialSubjects={academic.subjects} />
    </div>
  );
}
