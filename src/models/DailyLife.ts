import mongoose, { Schema, Document } from "mongoose";

export interface IDailyLife extends Document {
  userId: mongoose.Types.ObjectId;
  date: Date;
  reflection: string;
  focusHours: number;
  sleepHours: number;
  mood: string;
}

const DailyLifeSchema = new Schema<IDailyLife>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: Date, required: true },
    reflection: { type: String, default: "" },
    focusHours: { type: Number, default: 0 },
    sleepHours: { type: Number, default: 0 },
    mood: { type: String, default: "" },
  },
  { timestamps: true }
);

// Prevent overwriting the model if it's already compiled
const DailyLife = mongoose.models.DailyLife || mongoose.model<IDailyLife>("DailyLife", DailyLifeSchema);

export default DailyLife;
