import { Router } from 'express';
import { createWallet } from '../controllers/wallet.controller.js';

const router = Router();

router.post('/', createWallet);

export default router;