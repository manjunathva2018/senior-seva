import { Response } from 'express';
import MedicineReminder from '../models/MedicineReminder';
import Notification from '../models/Notification';
import { AuthRequest } from '../middleware/auth';

export class MedicineController {
  // Create medicine reminder
  static async createReminder(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { medicineName, dosage, frequency, scheduleTime, description, sideEffects, remindBefore } = req.body;

      const reminder = new MedicineReminder({
        userId: req.userId,
        medicineName,
        dosage,
        frequency,
        scheduleTime,
        description,
        sideEffects,
        remindBefore: remindBefore || 15,
      });

      await reminder.save();

      // Create notification
      await Notification.create({
        userId: req.userId,
        type: 'medicine',
        title: 'Medicine Reminder Created',
        message: `Reminder created for ${medicineName}`,
      });

      res.status(201).json({
        message: 'Medicine reminder created',
        reminder,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Get all reminders for user
  static async getReminders(req: AuthRequest, res: Response): Promise<void> {
    try {
      const reminders = await MedicineReminder.find({ userId: req.userId }).sort({ createdAt: -1 });
      res.status(200).json(reminders);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Update reminder
  static async updateReminder(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { medicineName, dosage, frequency, scheduleTime, description, sideEffects, isActive } = req.body;

      const reminder = await MedicineReminder.findByIdAndUpdate(
        id,
        {
          medicineName,
          dosage,
          frequency,
          scheduleTime,
          description,
          sideEffects,
          isActive,
          updatedAt: new Date(),
        },
        { new: true }
      );

      res.status(200).json({
        message: 'Reminder updated',
        reminder,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Delete reminder
  static async deleteReminder(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await MedicineReminder.findByIdAndDelete(id);
      res.status(200).json({ message: 'Reminder deleted' });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Send medicine reminder notification
  static async sendReminder(reminderId: string): Promise<void> {
    try {
      const reminder = await MedicineReminder.findById(reminderId);
      if (!reminder) return;

      await Notification.create({
        userId: reminder.userId,
        type: 'medicine',
        title: 'Time for your medicine',
        message: `Take ${reminder.medicineName} - ${reminder.dosage}`,
        data: { reminderId },
      });
    } catch (error) {
      console.error('Error sending reminder:', error);
    }
  }
}
