import { blockchain } from '../models/index.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { isValidAddress, sanitizeAddress } from '../utils/validator.js';

export const getBalance = (req, res) => {
  const address = sanitizeAddress(req.params.address);

  if (!isValidAddress(address)) {
    return sendError(res, 'Invalid wallet address', 400);
  }

  const balance = blockchain.getBalanceOfAddress(address);

  sendSuccess(res, { address, balance });
};