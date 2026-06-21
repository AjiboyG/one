import { Router } from 'express';
import { getChain, validateChain } from '../controllers/blockchain.controller.js';

const router = Router();

router.get('/', getChain);
router.get('/valid', validateChain);

export default router;