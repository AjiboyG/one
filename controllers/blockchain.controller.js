import { blockchain } from '../models/index.js';
import { sendSuccess } from '../utils/response.js';

export const getChain = (req, res) => {
  sendSuccess(res, {
    chain: blockchain.chain,
    length: blockchain.chain.length,
  });
};

export const validateChain = (req, res) => {
  sendSuccess(res, { isValid: blockchain.isChainValid() });
};