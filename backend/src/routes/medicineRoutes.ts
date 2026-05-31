import { Router } from 'express';
import { MedicineController } from '../controllers/MedicineController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.use(authMiddleware);

router.post('/', MedicineController.createReminder);
router.get('/', MedicineController.getReminders);
router.put('/:id', MedicineController.updateReminder);
router.delete('/:id', MedicineController.deleteReminder);

export default router;
