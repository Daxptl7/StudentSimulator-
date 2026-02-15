import mongoose, { Schema, Document } from "mongoose";

export interface ITopic {
    name: string;
    completed: boolean;
}

export interface ISubject {
    name: string;
    syllabus: ITopic[];
    progress: number; // 0-100
    color?: string; // Optional aesthetic color
    image?: string;
}

export interface IAcademic extends Document {
    userId: mongoose.Types.ObjectId;
    subjects: ISubject[];
}

const TopicSchema = new Schema<ITopic>({
    name: { type: String, required: true },
    completed: { type: Boolean, default: false },
});

const SubjectSchema = new Schema<ISubject>({
    name: { type: String, required: true },
    syllabus: [TopicSchema],
    progress: { type: Number, default: 0 },
    color: { type: String },
    image: { type: String },
});

const AcademicSchema = new Schema<IAcademic>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        subjects: [SubjectSchema],
    },
    { timestamps: true }
);

export default mongoose.models.Academic || mongoose.model<IAcademic>("Academic", AcademicSchema);
