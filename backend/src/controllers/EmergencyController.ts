import { Response } from 'express';
import EmergencyAlert from '../models/EmergencyAlert';
import Notification from '../models/Notification';
import User from '../models/User';
import { AuthRequest } from '../middleware/auth';

export class EmergencyController {
  // Create emergency alert
  static async createAlert(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { title, description, severity, location } = req.body;

      const alert = new EmergencyAlert({
        userId: req.userId,
        title,
        description,
        severity,
        location,
        respondents: [req.userId],
      });

      await alert.save();

      // Notify nearby volunteers and medical helpers
      const nearbyUsers = await User.find({
        role: { $in: ['volunteer', 'medical'] },
        city: location.address.split(',')[0], // Basic city match
      });

      for (const user of nearbyUsers) {
        await Notification.create({
          userId: user._id,
          type: 'emergency',
          title: 'Emergency Alert Nearby',
          message: description,
          data: { alertId: alert._id, severity },
        });
      }

      res.status(201).json({
        message: 'Emergency alert created',
        alert,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Get all alerts
  static async getAlerts(req: AuthRequest, res: Response): Promise<void> {
    try {
      const filters: any = { status: 'open' };
      
      const alerts = await EmergencyAlert.find(filters)
        .populate('userId', 'name phone')
        .populate('respondents', 'name phone')
        .sort({ createdAt: -1 });

      res.status(200).json(alerts);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Get user's alerts
  static async getUserAlerts(req: AuthRequest, res: Response): Promise<void> {
    try {
      const alerts = await EmergencyAlert.find({ userId: req.userId })
        .populate('userId', 'name phone')
        .populate('respondents', 'name phone')
        .sort({ createdAt: -1 });

      res.status(200).json(alerts);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Acknowledge alert
  static async acknowledgeAlert(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const alert = await EmergencyAlert.findByIdAndUpdate(
        id,
        {
          $addToSet: { respondents: req.userId },
          status: 'acknowledged',
          updatedAt: new Date(),
        },
        { new: true }
      );

      res.status(200).json({
        message: 'Alert acknowledged',
        alert,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Resolve alert
  static async resolveAlert(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const alert = await EmergencyAlert.findByIdAndUpdate(
        id,
        {
          status: 'resolved',
          resolvedAt: new Date(),
          updatedAt: new Date(),
        },
        { new: true }
      );

      res.status(200).json({
        message: 'Alert resolved',
        alert,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
}
