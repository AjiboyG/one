import { Router } from 'express';
import { mineBlock } from '../controllers/mining.controller.js';
import { writeLimiter } from '../middleware/rateLimit.middleware.js';

const router = Router();

router.post('/', writeLimiter, mineBlock);

export default router;