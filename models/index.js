import config from '../config/index.js';
import logger from '../utils/logger.js';
import { Blockchain, Block, Transaction } from './blockchain.js';
import persistence from '../services/persistence.service.js';

const hydrateTransaction = (txData) => {
  const tx = new Transaction(txData.fromAddress, txData.toAddress, txData.amount, txData.timestamp);
  tx.signature = txData.signature || '';
  return tx;
};

const hydrateBlock = (blockData) => {
  const transactions = (blockData.transactions || []).map(hydrateTransaction);
  const block = new Block(blockData.timestamp, transactions, blockData.previousHash);
  block.nonce = blockData.nonce;
  block.hash = blockData.hash;
  return block;
};

const createBlockchain = () => {
  const saved = persistence.load();

  if (saved) {
    const blockchain = new Blockchain(saved.difficulty, saved.miningReward);
    blockchain.chain = saved.chain.map(hydrateBlock);
    blockchain.pendingTransactions = (saved.pendingTransactions || []).map(hydrateTransaction);

    if (!blockchain.isChainValid()) {
      logger.warn('Loaded blockchain is invalid, starting fresh');
      persistence.clear();
      return seedFresh();
    }

    logger.info(`Restored blockchain with ${blockchain.chain.length} blocks`);
    hookAutoSave(blockchain);
    return blockchain;
  }

  return seedFresh();
};

const seedFresh = () => {
  const blockchain = new Blockchain(
    config.blockchain.difficulty,
    config.blockchain.miningReward
  );

  if (config.demoData.enabled) {
    const { demoPrivateKey, demoPublicKey, transactions } = config.demoData;

    for (const { to, amount } of transactions) {
      const tx = new Transaction(demoPublicKey, to, amount);
      tx.signTransaction(demoPrivateKey);
      blockchain.addTransaction(tx);
    }

    if (blockchain.pendingTransactions.length > 0) {
      blockchain.minePendingTransactions(config.blockchain.initialMinerAddress);
      logger.info('Seeded demo blockchain data');
    }
  }

  hookAutoSave(blockchain);
  persistence.save(blockchain);
  return blockchain;
};

const hookAutoSave = (blockchain) => {
  const origAddTransaction = blockchain.addTransaction.bind(blockchain);
  blockchain.addTransaction = (transaction) => {
    origAddTransaction(transaction);
    persistence.save(blockchain);
  };

  const origMine = blockchain.minePendingTransactions.bind(blockchain);
  blockchain.minePendingTransactions = (miningRewardAddress) => {
    origMine(miningRewardAddress);
    persistence.save(blockchain);
  };
};

const blockchain = createBlockchain();

export { blockchain, Blockchain, Block, Transaction };