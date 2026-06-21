import { Router } from 'express';
import blockchainRoutes from './blockchain.routes.js';
import transactionRoutes from './transaction.routes.js';
import miningRoutes from './mining.routes.js';
import balanceRoutes from './balance.routes.js';
import statsRoutes from './stats.routes.js';
import walletRoutes from './wallet.routes.js';

const router = Router();

router.use('/chain', blockchainRoutes);
router.use('/transactions', transactionRoutes);
router.use('/mine', miningRoutes);
router.use('/balance', balanceRoutes);
router.use('/stats', statsRoutes);
router.use('/wallets', walletRoutes);

export default router;