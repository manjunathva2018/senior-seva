import mongoose, { Schema, Document } from 'mongoose';

export interface IGuide extends Document {
  category: 'pension' | 'health' | 'benefits' | 'legal' | 'technology' | 'other';
  title: string;
  content: string;
  author: string;
  steps?: string[];
  links?: { title: string; url: string }[];
  createdAt: Date;
  updatedAt: Date;
}

const guideSchema = new Schema<IGuide>({
  category: {
    type: String,
    enum: ['pension', 'health', 'benefits', 'legal', 'technology', 'other'],
    required: true,
  },
  title: { type: String, required: true },
  content: { type: String, required: true },
  author: { type: String, default: 'Admin' },
  steps: [String],
  links: [
    {
      title: String,
      url: String,
    },
  ],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.model<IGuide>('Guide', guideSchema);
