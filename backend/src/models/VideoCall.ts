import mongoose, { Schema, Document } from 'mongoose';

export interface IVideoCall extends Document {
  initiatorId: mongoose.Types.ObjectId;
  recipientId: mongoose.Types.ObjectId;
  startTime: Date;
  endTime?: Date;
  duration?: number; // in seconds
  status: 'pending' | 'active' | 'completed' | 'rejected' | 'missed';
  callType: 'audio' | 'video';
  recordingUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const videoCallSchema = new Schema<IVideoCall>({
  initiatorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  recipientId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  startTime: { type: Date, default: Date.now },
  endTime: Date,
  duration: Number,
  status: {
    type: String,
    enum: ['pending', 'active', 'completed', 'rejected', 'missed'],
    default: 'pending',
  },
  callType: {
    type: String,
    enum: ['audio', 'video'],
    default: 'video',
  },
  recordingUrl: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export default mongoose.model<IVideoCall>('VideoCall', videoCallSchema);
