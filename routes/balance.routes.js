import { Router } from 'express';
import { getBalance } from '../controllers/balance.controller.js';
import { validateParams } from '../middleware/validateRequest.middleware.js';

const router = Router();

router.get('/:address', validateParams(['address']), getBalance);

export default router;