import { Router } from 'express';
import { EmergencyController } from '../controllers/EmergencyController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.use(authMiddleware);

router.post('/', EmergencyController.createAlert);
router.get('/', EmergencyController.getAlerts);
router.get('/user/alerts', EmergencyController.getUserAlerts);
router.put('/:id/acknowledge', EmergencyController.acknowledgeAlert);
router.put('/:id/resolve', EmergencyController.resolveAlert);

export default router;
