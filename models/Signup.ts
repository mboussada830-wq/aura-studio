import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISignup extends Document {
  email: string;
  createdAt: Date;
}

const SignupSchema = new Schema<ISignup>(
  {
    email: { type: String, required: true, trim: true, lowercase: true, unique: true },
  },
  { timestamps: true }
);

export const Signup: Model<ISignup> =
  mongoose.models.Signup || mongoose.model<ISignup>('Signup', SignupSchema);
