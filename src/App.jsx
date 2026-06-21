import React, { useState } from 'react';
import './App.css';

import BlockchainViewer from './components/BlockchainViewer.jsx';
import TransactionForm from './components/TransactionForm.jsx';
import StatsPanel from './components/StatsPanel.jsx';
import Header from './components/Header.jsx';
import Wallet from './components/Wallet.jsx';

import useBlockchain from './hooks/useBlockchain.js';
import { mineBlock } from './api/blockchain.api.js';

function App() {
  const { chain, stats, loading, error, refresh } = useBlockchain();
  const [wallet, setWallet] = useState(null);

  const handleMine = async () => {
    try {
      const minerAddress = wallet ? wallet.publicKey : 'miner1';
      await mineBlock(minerAddress);
      await refresh();
    } catch (err) {
      console.error('Mining failed:', err.message);
    }
  };

  if (loading) {
    return (
      <div className="app-loading">
        <div className="spinner"></div>
        <p>Loading Blockchain...</p>
      </div>
    );
  }

  return (
    <div className="App">
      <Header />
      <div className="app-container">
        {error && (
          <div className="error-banner">
            <p>{error}</p>
          </div>
        )}

        <div className="main-content">
          <div className="left-panel">
            <Wallet onWalletCreated={setWallet} />
            <StatsPanel stats={stats} onMine={handleMine} />
            <TransactionForm onTransactionAdded={refresh} wallet={wallet} />
          </div>

          <div className="right-panel">
            <BlockchainViewer blockchain={chain} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;