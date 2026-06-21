import 'dotenv/config';
import EC from 'elliptic';

const ec = new EC.ec('secp256k1');
const demoKeyPair = ec.genKeyPair();

const config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT, 10) || 3002,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  blockchain: {
    difficulty: parseInt(process.env.BLOCKCHAIN_DIFFICULTY, 10) || 2,
    miningReward: parseFloat(process.env.BLOCKCHAIN_MINING_REWARD) || 100,
    initialMinerAddress: process.env.INITIAL_MINER_ADDRESS || 'genesis-miner',
  },
  demoData: {
    enabled: process.env.SEED_DEMO_DATA !== 'false',
    demoPrivateKey: demoKeyPair.getPrivate('hex'),
    demoPublicKey: demoKeyPair.getPublic('hex'),
    transactions: [
      { to: 'demo-recipient-1', amount: 25 },
      { to: 'demo-recipient-2', amount: 10 },
    ],
  },
  fee: {
    defaultAmount: parseFloat(process.env.FEE_AMOUNT) || 100,
    defaultPercentage: parseFloat(process.env.FEE_PERCENTAGE) || 2.5,
  },
};

export default config;
