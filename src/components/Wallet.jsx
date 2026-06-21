import React, { useState } from 'react';
import './Wallet.css';
import { createWallet, fetchBalance } from '../api/blockchain.api.js';

export default function Wallet({ onWalletCreated }) {
  const [wallet, setWallet] = useState(null);
  const [balance, setBalance] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await createWallet();
      const newWallet = {
        publicKey: res.publicKey,
        privateKey: res.privateKey,
      };
      setWallet(newWallet);

      const balanceRes = await fetchBalance(newWallet.publicKey);
      setBalance(balanceRes.balance);

      onWalletCreated(newWallet);
    } catch (err) {
      setError(err.message || 'Failed to generate wallet');
    } finally {
      setLoading(false);
    }
  };

  const handleRefreshBalance = async () => {
    if (!wallet) return;
    try {
      const res = await fetchBalance(wallet.publicKey);
      setBalance(res.balance);
    } catch (err) {
      setError(err.message || 'Failed to fetch balance');
    }
  };

  return (
    <div className="wallet-panel animate-fade-in">
      <h2 className="panel-title">Wallet</h2>

      {!wallet ? (
        <div className="wallet-generate">
          <p>Create a new wallet to start making transactions.</p>
          <button
            className="wallet-button"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? 'Generating...' : 'Generate Wallet'}
          </button>
        </div>
      ) : (
        <div className="wallet-info">
          <div className="wallet-field">
            <span className="wallet-label">Public Key (Address)</span>
            <span className="wallet-value wallet-key">{wallet.publicKey}</span>
          </div>
          <div className="wallet-field">
            <span className="wallet-label">Balance</span>
            <span className="wallet-value wallet-balance">{balance !== null ? balance : 0}</span>
            <button className="refresh-button" onClick={handleRefreshBalance}>
              Refresh
            </button>
          </div>
        </div>
      )}

      {error && <div className="wallet-error">{error}</div>}
    </div>
  );
}