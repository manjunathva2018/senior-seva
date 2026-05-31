import { Router } from 'express';
import { GuideController } from '../controllers/GuideController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/', GuideController.getGuides);
router.get('/:id', GuideController.getGuide);

// Protected routes
router.post('/', authMiddleware, GuideController.createGuide);
router.put('/:id', authMiddleware, GuideController.updateGuide);
router.delete('/:id', authMiddleware, GuideController.deleteGuide);

export default router;
