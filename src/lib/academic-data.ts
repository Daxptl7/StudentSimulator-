import { getOrCreateDefaultUser } from "@/lib/user-helper";
import Academic from "@/models/Academic";

export async function getAcademicData() {
    const user = await getOrCreateDefaultUser();
    await Academic.init(); // Ensure indexes are built

    let academic = await Academic.findOne({ userId: user._id });

    const defaultSubjects = [
        {
            name: "Theory of Computation (TOC)",
            progress: 0,
            color: "bg-purple-100 text-purple-700",
            image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2670&auto=format&fit=crop", // Abstract Math/Space
            syllabus: [
                { name: "Finite Automata", completed: false },
                { name: "Pushdown Automata", completed: false },
                { name: "Turing Machines", completed: false },
            ]
        },
        {
            name: "Computer Org & Architecture (COA)",
            progress: 0,
            color: "bg-blue-100 text-blue-700",
            image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2670&auto=format&fit=crop", // Circuitry
            syllabus: [
                { name: "Digital Logic", completed: false },
                { name: "Processor Design", completed: false },
                { name: "Memory Organization", completed: false },
            ]
        },
        {
            name: "Probability & Statistics",
            progress: 0,
            color: "bg-emerald-100 text-emerald-700",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop", // Data/Stars
            syllabus: [
                { name: "Probability Theory", completed: false },
                { name: "Distributions", completed: false },
                { name: "Hypothesis Testing", completed: false },
            ]
        },
        {
            name: "Software Engineering",
            progress: 0,
            color: "bg-amber-100 text-amber-700",
            image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=2669&auto=format&fit=crop", // Coding/Matrix
            syllabus: [
                { name: "SDLC Models", completed: false },
                { name: "Requirements", completed: false },
                { name: "Design & Testing", completed: false },
            ]
        },
        {
            name: "Design & Analysis of Algorithms (DAA)",
            progress: 0,
            color: "bg-rose-100 text-rose-700",
            image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=2670&auto=format&fit=crop", // Fractal/Nodes
            syllabus: [
                { name: "Divide and Conquer", completed: false },
                { name: "Dynamic Programming", completed: false },
                { name: "Graph Algorithms", completed: false },
            ]
        }
    ];

    if (!academic) {
        academic = await Academic.create({
            userId: user._id,
            subjects: defaultSubjects
        });
    } else {
        // Optional: Update subjects if they don't match (simple check for now)
        // If user has 0 subjects (maybe cleared), or we want to force these new ones:
        // For now, I'll rely on the user manually adding more if needed, 
        // BUT since the user explicitly asked for these, I should probably check if they are missing.
        // Let's just append any missing ones from our default list.

        // Simple logic: if subject count is 3 (old defaults), update it.
        // Or just look for specific names.
        let needsSave = false;

        for (const defSub of defaultSubjects) {
            const subjectIndex = academic.subjects.findIndex((s: any) => s.name.includes(defSub.name.split('(')[0].trim()));

            if (subjectIndex === -1) {
                academic.subjects.push(defSub);
                needsSave = true;
            } else if (!academic.subjects[subjectIndex].image) {
                // If image is missing, add it
                academic.subjects[subjectIndex].image = defSub.image;
                needsSave = true;
            }
        }

        if (needsSave) {
            await academic.save();
        }
    }

    return JSON.parse(JSON.stringify(academic));
}


