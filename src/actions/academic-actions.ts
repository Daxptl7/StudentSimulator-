"use server";

import mongoose from "mongoose";
import Academic from "@/models/Academic";
import { getOrCreateDefaultUser } from "@/lib/user-helper";
import { revalidatePath } from "next/cache";

export async function addSubject(formData: FormData) {
  const user = await getOrCreateDefaultUser();
  await Academic.init();

  const name = formData.get("name") as string;
  const color = formData.get("color") as string || "bg-stone-100 text-stone-600";
  // Random simple image if none provided? For now, we'll leave it empty or use a placeholder
  const image = "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?q=80&w=2573&auto=format&fit=crop"; 

  const newSubject = {
    name,
    progress: 0,
    color,
    image,
    syllabus: []
  };

  await Academic.findOneAndUpdate(
    { userId: user._id },
    { $push: { subjects: newSubject } },
    { new: true, upsert: true } // Create if doesn't exist (though it should)
  );

  revalidatePath("/academic/syllabus");
}

export async function deleteSubject(subjectId: string) {
  const user = await getOrCreateDefaultUser();
  
  await Academic.findOneAndUpdate(
    { userId: user._id },
    { $pull: { subjects: { _id: subjectId } } }
  );

  revalidatePath("/academic/syllabus");
}

export async function addTopic(subjectId: string, formData: FormData) {
  const user = await getOrCreateDefaultUser();
  const name = formData.get("name") as string;

  await Academic.findOneAndUpdate(
    { userId: user._id, "subjects._id": subjectId },
    { 
      $push: { "subjects.$.syllabus": { name, completed: false } }
    }
  );

  revalidatePath("/academic/syllabus");
}

export async function deleteTopic(subjectId: string, topicId: string) {
  const user = await getOrCreateDefaultUser();

  await Academic.findOneAndUpdate(
    { userId: user._id, "subjects._id": subjectId },
    { 
      $pull: { "subjects.$.syllabus": { _id: topicId } }
    }
  );
  
  // Recalculate progress for this subject
  await updateSubjectProgress(user._id, subjectId);

  revalidatePath("/academic/syllabus");
}

export async function toggleTopic(subjectId: string, topicId: string, completed: boolean) {
  const user = await getOrCreateDefaultUser();

  // We need to use arrayFilters to update a specific item continuously nested
  // Actually simpler might be finding the doc, finding the subdoc, and saving.
  // But arrayFilters is more atomic.
  
  // However, Mongoose typical pattern:
  const academic = await Academic.findOne({ userId: user._id });
  const subject = academic.subjects.id(subjectId);
  const topic = subject.syllabus.id(topicId);
  
  if (topic) {
    topic.completed = completed;
    
    // Update progress
    const total = subject.syllabus.length;
    const done = subject.syllabus.filter((t: any) => t.completed).length;
    subject.progress = total === 0 ? 0 : Math.round((done / total) * 100);
    
    await academic.save();
  }

  revalidatePath("/academic/syllabus");
}

// Helper to recalculate progress (mostly for delete)
async function updateSubjectProgress(userId: any, subjectId: string) {
    const academic = await Academic.findOne({ userId });
    const subject = academic.subjects.id(subjectId);
    
    if (subject) {
        const total = subject.syllabus.length;
        const done = subject.syllabus.filter((t: any) => t.completed).length;
        subject.progress = total === 0 ? 0 : Math.round((done / total) * 100);
        await academic.save();
    }
}
