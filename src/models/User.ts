import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
    email: string;
    name: string;
    image?: string;
    graduationDate?: Date;
    semester?: number;
    themePref?: string;
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
    {
        email: { type: String, required: true, unique: true },
        name: { type: String, required: true },
        image: { type: String },
        graduationDate: { type: Date },
        semester: { type: Number, default: 4 },
        themePref: { type: String, default: "light" },
    },
    { timestamps: true }
);

export default mongoose.models.User || mongoose.model<IUser>("User", UserSchema);
