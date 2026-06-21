import { blockchain } from '../models/index.js';
import { sendSuccess } from '../utils/response.js';

export const getStats = (req, res) => {
  const allTransactions = blockchain.getAllTransactions();

  sendSuccess(res, {
    chainLength: blockchain.chain.length,
    pendingTransactions: blockchain.pendingTransactions.length,
    totalTransactions: allTransactions.length,
    difficulty: blockchain.difficulty,
    miningReward: blockchain.miningReward,
    isValid: blockchain.isChainValid(),
    latestBlockHash: blockchain.getLatestBlock().hash,
  });
};