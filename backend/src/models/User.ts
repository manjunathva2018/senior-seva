import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'elderly' | 'volunteer' | 'medical' | 'provider';
  avatar?: string;
  dateOfBirth?: Date;
  address: string;
  city: string;
  emergencyContacts: {
    name: string;
    phone: string;
    relationship: string;
  }[];
  medicalHistory?: string;
  isVerified: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ['elderly', 'volunteer', 'medical', 'provider'],
    required: true,
  },
  avatar: String,
  dateOfBirth: Date,
  address: { type: String, required: true },
  city: { type: String, required: true },
  emergencyContacts: [
    {
      name: String,
      phone: String,
      relationship: String,
    },
  ],
  medicalHistory: String,
  isVerified: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.model<IUser>('User', userSchema);
