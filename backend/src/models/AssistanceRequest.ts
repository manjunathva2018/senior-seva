import mongoose, { Schema, Document } from 'mongoose';

export interface IAssistanceRequest extends Document {
  elderlyId: mongoose.Types.ObjectId;
  serviceType: 'grocery' | 'medical' | 'household' | 'tech_support' | 'other';
  title: string;
  description: string;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  preferredDate: Date;
  preferredTime: string;
  budget?: number;
  acceptedBy?: mongoose.Types.ObjectId;
  status: 'open' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';
  completedAt?: Date;
  rating?: number;
  feedback?: string;
  createdAt: Date;
  updatedAt: Date;
}

const assistanceRequestSchema = new Schema<IAssistanceRequest>({
  elderlyId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  serviceType: {
    type: String,
    enum: ['grocery', 'medical', 'household', 'tech_support', 'other'],
    required: true,
  },
  title: { type: String, required: true },
  description: { type: String, required: true },
  location: {
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    address: { type: String, required: true },
  },
  preferredDate: Date,
  preferredTime: String,
  budget: Number,
  acceptedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  status: {
    type: String,
    enum: ['open', 'accepted', 'in_progress', 'completed', 'cancelled'],
    default: 'open',
  },
  completedAt: Date,
  rating: { type: Number, min: 1, max: 5 },
  feedback: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.model<IAssistanceRequest>('AssistanceRequest', assistanceRequestSchema);
