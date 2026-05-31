import { Router } from 'express';
import { VideoCallController } from '../controllers/VideoCallController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.use(authMiddleware);

router.post('/', VideoCallController.initiateCall);
router.put('/:id/accept', VideoCallController.acceptCall);
router.put('/:id/end', VideoCallController.endCall);
router.put('/:id/reject', VideoCallController.rejectCall);
router.get('/history/all', VideoCallController.getCallHistory);

export default router;
