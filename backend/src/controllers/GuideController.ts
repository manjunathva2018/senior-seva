import { Response } from 'express';
import Guide from '../models/Guide';
import { AuthRequest } from '../middleware/auth';

export class GuideController {
  // Create guide (admin only)
  static async createGuide(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { category, title, content, steps, links } = req.body;

      const guide = new Guide({
        category,
        title,
        content,
        author: 'Admin',
        steps,
        links,
      });

      await guide.save();

      res.status(201).json({
        message: 'Guide created',
        guide,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Get all guides
  static async getGuides(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { category } = req.query;
      const filters: any = {};

      if (category) {
        filters.category = category;
      }

      const guides = await Guide.find(filters).sort({ createdAt: -1 });
      res.status(200).json(guides);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Get guide by ID
  static async getGuide(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const guide = await Guide.findById(id);

      if (!guide) {
        res.status(404).json({ message: 'Guide not found' });
        return;
      }

      res.status(200).json(guide);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Update guide
  static async updateGuide(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { category, title, content, steps, links } = req.body;

      const guide = await Guide.findByIdAndUpdate(
        id,
        {
          category,
          title,
          content,
          steps,
          links,
          updatedAt: new Date(),
        },
        { new: true }
      );

      res.status(200).json({
        message: 'Guide updated',
        guide,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  // Delete guide
  static async deleteGuide(req: AuthRequest, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await Guide.findByIdAndDelete(id);
      res.status(200).json({ message: 'Guide deleted' });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
}
