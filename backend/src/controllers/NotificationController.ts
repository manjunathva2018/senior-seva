import { Response } from 'express';
import Notification from '../models/Notification';
import { AuthRequest } from '../middleware/auth';

export class NotificationController {
  // Get user notifications
  static async getNotifications(req: AuthRequest, res: Response): Promise<void> {
    try {
      const notifications = await Notification.find({ userId: req.userId })
        .sort({ createdAt: -1 });

      res.status(200).json(notifications);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Get unread count
  static async getUnreadCount(req: AuthRequest, res: Response): Promise<void> {
    try {
      const count = await Notification.countDocuments({
        userId: req.userId,
        isRead: false,
      });

      res.status(200).json({ unreadCount: count });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Mark as read
  static async markAsRead(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const notification = await Notification.findByIdAndUpdate(
        id,
        { isRead: true, updatedAt: new Date() },
        { new: true }
      );

      res.status(200).json({
        message: 'Notification marked as read',
        notification,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Mark all as read
  static async markAllAsRead(req: AuthRequest, res: Response): Promise<void> {
    try {
      await Notification.updateMany(
        { userId: req.userId, isRead: false },
        { isRead: true, updatedAt: new Date() }
      );

      res.status(200).json({ message: 'All notifications marked as read' });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Delete notification
  static async deleteNotification(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await Notification.findByIdAndDelete(id);
      res.status(200).json({ message: 'Notification deleted' });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
}
