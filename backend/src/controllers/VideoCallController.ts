import { Response } from 'express';
import VideoCall from '../models/VideoCall';
import User from '../models/User';
import Notification from '../models/Notification';
import { AuthRequest } from '../middleware/auth';

export class VideoCallController {
  // Initiate call
  static async initiateCall(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { recipientId, callType } = req.body;

      const call = new VideoCall({
        initiatorId: req.userId,
        recipientId,
        callType: callType || 'video',
        status: 'pending',
      });

      await call.save();

      // Notify recipient
      const initiator = await User.findById(req.userId);
      await Notification.create({
        userId: recipientId,
        type: 'call',
        title: 'Incoming Call',
        message: `${initiator?.name} is calling you`,
        data: { callId: call._id, callType },
      });

      res.status(201).json({
        message: 'Call initiated',
        call,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Accept call
  static async acceptCall(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const call = await VideoCall.findByIdAndUpdate(
        id,
        {
          status: 'active',
          updatedAt: new Date(),
        },
        { new: true }
      );

      res.status(200).json({
        message: 'Call accepted',
        call,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // End call
  static async endCall(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const call = await VideoCall.findById(id);
      if (!call) {
        res.status(404).json({ message: 'Call not found' });
        return;
      }

      const duration = call.startTime
        ? Math.floor((new Date().getTime() - call.startTime.getTime()) / 1000)
        : 0;

      const updatedCall = await VideoCall.findByIdAndUpdate(
        id,
        {
          status: 'completed',
          endTime: new Date(),
          duration,
          updatedAt: new Date(),
        },
        { new: true }
      );

      res.status(200).json({
        message: 'Call ended',
        call: updatedCall,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Reject call
  static async rejectCall(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const call = await VideoCall.findByIdAndUpdate(
        id,
        {
          status: 'rejected',
          updatedAt: new Date(),
        },
        { new: true }
      );

      res.status(200).json({
        message: 'Call rejected',
        call,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Get call history
  static async getCallHistory(req: AuthRequest, res: Response): Promise<void> {
    try {
      const calls = await VideoCall.find({
        $or: [{ initiatorId: req.userId }, { recipientId: req.userId }],
      })
        .populate('initiatorId', 'name avatar')
        .populate('recipientId', 'name avatar')
        .sort({ createdAt: -1 });

      res.status(200).json(calls);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
}
