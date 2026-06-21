import fs from 'fs';
import path from 'path';
import logger from '../utils/logger.js';

const DATA_FILE = path.join(process.cwd(), 'blockchain.json');

const save = (blockchain) => {
  try {
    const data = {
      chain: blockchain.chain,
      pendingTransactions: blockchain.pendingTransactions,
      difficulty: blockchain.difficulty,
      miningReward: blockchain.miningReward,
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    logger.info('Blockchain saved to disk');
  } catch (err) {
    logger.error('Failed to save blockchain: ' + err.message);
  }
};

const load = () => {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      logger.info('No saved blockchain found, starting fresh');
      return null;
    }

    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const data = JSON.parse(raw);

    if (!data.chain || !Array.isArray(data.chain) || data.chain.length === 0) {
      logger.warn('Saved blockchain has no valid chain, starting fresh');
      return null;
    }

    logger.info('Blockchain loaded from disk');
    return data;
  } catch (err) {
    logger.warn('Failed to load blockchain, starting fresh: ' + err.message);
    return null;
  }
};

const clear = () => {
  try {
    if (fs.existsSync(DATA_FILE)) {
      fs.unlinkSync(DATA_FILE);
      logger.info('Saved blockchain cleared');
    }
  } catch (err) {
    logger.error('Failed to clear blockchain: ' + err.message);
  }
};

export default { save, load, clear };