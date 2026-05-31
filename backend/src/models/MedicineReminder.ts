import mongoose, { Schema, Document } from 'mongoose';

export interface IMedicineReminder extends Document {
  userId: mongoose.Types.ObjectId;
  medicineName: string;
  dosage: string;
  frequency: 'once' | 'twice' | 'thrice' | 'four_times' | 'custom';
  scheduleTime: string[];
  description?: string;
  sideEffects?: string;
  isActive: boolean;
  remindBefore: number; // in minutes
  createdAt: Date;
  updatedAt: Date;
}

const medicineReminderSchema = new Schema<IMedicineReminder>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  medicineName: { type: String, required: true },
  dosage: { type: String, required: true },
  frequency: {
    type: String,
    enum: ['once', 'twice', 'thrice', 'four_times', 'custom'],
    required: true,
  },
  scheduleTime: [String], // e.g., ["08:00", "20:00"]
  description: String,
  sideEffects: String,
  isActive: { type: Boolean, default: true },
  remindBefore: { type: Number, default: 15 }, // 15 minutes before
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.model<IMedicineReminder>('MedicineReminder', medicineReminderSchema);
