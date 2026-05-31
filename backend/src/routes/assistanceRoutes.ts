import { Router } from 'express';
import { AssistanceController } from '../controllers/AssistanceController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.use(authMiddleware);

router.post('/', AssistanceController.createRequest);
router.get('/open/requests', AssistanceController.getOpenRequests);
router.get('/user/requests', AssistanceController.getUserRequests);
router.put('/:id/accept', AssistanceController.acceptRequest);
router.put('/:id/complete', AssistanceController.completeRequest);
router.put('/:id/cancel', AssistanceController.cancelRequest);

export default router;
