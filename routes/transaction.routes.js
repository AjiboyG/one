import { Router } from 'express';
import {
  addTransaction,
  getPendingTransactions,
  getAllTransactions,
} from '../controllers/transaction.controller.js';
import { validateBody } from '../middleware/validateRequest.middleware.js';
import { writeLimiter } from '../middleware/rateLimit.middleware.js';

const router = Router();

router.post('/', writeLimiter, validateBody(['fromAddress', 'toAddress', 'amount']), addTransaction);
router.get('/pending', getPendingTransactions);
router.get('/all', getAllTransactions);

export default router;