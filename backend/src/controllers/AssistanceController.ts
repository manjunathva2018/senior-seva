import { Response } from 'express';
import AssistanceRequest from '../models/AssistanceRequest';
import Notification from '../models/Notification';
import User from '../models/User';
import { AuthRequest } from '../middleware/auth';

export class AssistanceController {
  // Create assistance request
  static async createRequest(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { serviceType, title, description, location, preferredDate, preferredTime, budget } = req.body;

      const request = new AssistanceRequest({
        elderlyId: req.userId,
        serviceType,
        title,
        description,
        location,
        preferredDate,
        preferredTime,
        budget,
      });

      await request.save();

      // Notify nearby providers
      const nearbyProviders = await User.find({
        role: { $in: ['provider', 'volunteer'] },
        city: location.address.split(',')[0],
      });

      for (const provider of nearbyProviders) {
        await Notification.create({
          userId: provider._id,
          type: 'request',
          title: 'New Assistance Request',
          message: `${title} - ${description}`,
          data: { requestId: request._id, serviceType },
        });
      }

      res.status(201).json({
        message: 'Assistance request created',
        request,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Get open requests
  static async getOpenRequests(req: AuthRequest, res: Response): Promise<void> {
    try {
      const requests = await AssistanceRequest.find({ status: 'open' })
        .populate('elderlyId', 'name phone address')
        .sort({ createdAt: -1 });

      res.status(200).json(requests);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Get user's requests
  static async getUserRequests(req: AuthRequest, res: Response): Promise<void> {
    try {
      const requests = await AssistanceRequest.find({ elderlyId: req.userId })
        .populate('acceptedBy', 'name phone')
        .sort({ createdAt: -1 });

      res.status(200).json(requests);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Accept request
  static async acceptRequest(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const request = await AssistanceRequest.findByIdAndUpdate(
        id,
        {
          acceptedBy: req.userId,
          status: 'accepted',
          updatedAt: new Date(),
        },
        { new: true }
      ).populate('elderlyId', 'name phone');

      // Notify elderly
      await Notification.create({
        userId: request?.elderlyId,
        type: 'request',
        title: 'Request Accepted',
        message: `Your request has been accepted`,
        data: { requestId: id },
      });

      res.status(200).json({
        message: 'Request accepted',
        request,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Complete request
  static async completeRequest(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { rating, feedback } = req.body;

      const request = await AssistanceRequest.findByIdAndUpdate(
        id,
        {
          status: 'completed',
          completedAt: new Date(),
          rating,
          feedback,
          updatedAt: new Date(),
        },
        { new: true }
      );

      res.status(200).json({
        message: 'Request completed',
        request,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Cancel request
  static async cancelRequest(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const request = await AssistanceRequest.findByIdAndUpdate(
        id,
        {
          status: 'cancelled',
          updatedAt: new Date(),
        },
        { new: true }
      );

      res.status(200).json({
        message: 'Request cancelled',
        request,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
}
