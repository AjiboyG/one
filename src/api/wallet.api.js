import client from './client.js';
import { ENDPOINTS } from './endpoints.js';

export const createWallet = () => client.post(ENDPOINTS.WALLETS);