import mongoose, { Schema, Document } from "mongoose";

// Running Model
export interface IRunningLog extends Document {
    userId: mongoose.Types.ObjectId;
    date: Date;
    distance: number; // in km
}

const RunningLogSchema = new Schema<IRunningLog>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        date: { type: Date, required: true },
        distance: { type: Number, required: true },
    },
    { timestamps: true }
);

RunningLogSchema.index({ userId: 1, date: 1 }, { unique: true });

export const RunningLog = mongoose.models.RunningLog || mongoose.model<IRunningLog>("RunningLog", RunningLogSchema);

// Gita Reflection Model
export interface IGitaReflection extends Document {
    userId: mongoose.Types.ObjectId;
    verseId: string; // e.g., "2:47"
    reflection: string;
    date: Date;
}

const GitaReflectionSchema = new Schema<IGitaReflection>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        verseId: { type: String, required: true },
        reflection: { type: String, required: true },
        date: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

export const GitaReflection = mongoose.models.GitaReflection || mongoose.model<IGitaReflection>("GitaReflection", GitaReflectionSchema);
