import EC from 'elliptic';
import { sendSuccess, sendError } from '../utils/response.js';

const ec = new EC.ec('secp256k1');

export const createWallet = (req, res) => {
  try {
    const keyPair = ec.genKeyPair();

    sendSuccess(res, {
      publicKey: keyPair.getPublic('hex'),
      privateKey: keyPair.getPrivate('hex'),
    });
  } catch (err) {
    sendError(res, 'Failed to generate wallet: ' + err.message, 500);
  }
};