"use client";

import { Mail, Clock, MapPin } from "lucide-react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";

const facultyList = [
  {
    name: "Dr. Pooja Shah",
    subject: "Design Thinking Lab",
    abbr: "PS",
    email: "pooja.shah@college.edu",
    office: "Block F, 204",
    hours: "Mon: 2:00 PM - 4:00 PM",
    notes: "Encourages creative confidence. Focus on empathy and prototyping.",
  },
  {
    name: "Dr. Amit Singh",
    subject: "Computer Organization and Architecture (COA)",
    abbr: "AMSG",
    email: "amit.singh@college.edu",
    office: "Block E, 216",
    hours: "Tue, Thu: 11:00 AM - 1:00 PM",
    notes: "Deep understanding of hardware is required. Regular quizzes.",
  },
  {
    name: "Prof. Archana Nigam",
    subject: "ITSS",
    abbr: "ARNI",
    email: "archana.n@college.edu",
    office: "Block F, 105",
    hours: "Wed: 10:00 AM - 12:00 PM",
    notes: "Mathematical rigor is expected. Practise automata designs.",
  },
  {
    name: "Prof. Kalgi Gandhi",
    subject: "Design and Analysis of Algorithm (DAA)",
    abbr: "KALG",
    email: "kalgi.g@college.edu",
    office: "Block F, 105",
    hours: "Thu: 4:00 PM - 5:00 PM",
    notes: "Strict about lab submission deadlines. Very practical approach.",
  },
  {
    name: "Prof. Punit Gupta",
    subject: "Software Engineering (SE)",
    abbr: "PUGU",
    email: "punit.g@college.edu",
    office: "Block F, 105",
    hours: "Mon: 11:00 AM - 12:00 PM",
    notes:
      "Known as 'superstar'. Engaging lectures, focuses on modern agile practices.",
  },
  {
    name: "Prof. Sujit Kumar Das",
    subject: "Theory of Computation (TOC)",
    abbr: "SUDA",
    email: "sujit.d@college.edu",
    office: "Block F, 404",
    hours: "Fri: 3:00 PM - 5:00 PM",
    notes: "Algorithms are life. Focus on time complexity analysis.",
  },
];

export default function FacultyPage() {
  return (
    <div className="space-y-4 max-w-4xl mx-auto pb-20">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-serif text-stone-800 mb-2">
          Faculty Directory
        </h1>
        <p className="text-stone-500 font-light">Connect with your mentors.</p>
      </header>

      <div className="flex flex-col items-center space-y-3">
        {facultyList.map((faculty) => (
          <CardContainer key={faculty.name} className="inter-var w-full">
            <CardBody className="bg-white/50 backdrop-blur-sm relative group/card dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-full h-auto rounded-xl p-6 border transition-all duration-300 hover:bg-white">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <CardItem
                    translateZ="50"
                    className="text-xl font-bold text-neutral-700 dark:text-white"
                  >
                    {faculty.name}
                  </CardItem>
                  <CardItem
                    as="p"
                    translateZ="60"
                    className="text-neutral-500 text-sm max-w-sm mt-1 dark:text-neutral-300"
                  >
                    {faculty.subject}
                  </CardItem>
                </div>
                <CardItem translateZ="100">
                  <div className="w-12 h-12 bg-stone-100 rounded-lg flex items-center justify-center dark:bg-stone-800">
                    <span className="text-lg font-serif font-bold opacity-40">
                      {faculty.abbr}
                    </span>
                  </div>
                </CardItem>
              </div>

              <div className="flex justify-between items-center mt-6 gap-4">
                <div className="flex gap-4 text-xs text-stone-500 font-medium">
                  <CardItem
                    translateZ={20}
                    className="flex items-center gap-1.5"
                  >
                    <MapPin size={14} /> {faculty.office}
                  </CardItem>
                  <CardItem
                    translateZ={20}
                    className="flex items-center gap-1.5"
                  >
                    <Clock size={14} /> {faculty.hours}
                  </CardItem>
                </div>

                <CardItem
                  translateZ={20}
                  as="button"
                  className="px-4 py-1.5 rounded-lg bg-black dark:bg-white dark:text-black text-white text-xs font-bold hover:bg-neutral-800 transition-colors"
                >
                  Contact
                </CardItem>
              </div>
            </CardBody>
          </CardContainer>
        ))}
      </div>
    </div>
  );
}
