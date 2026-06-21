import Web3TokenHelper from 'web3-token-helper';

function computeFee(amount, percentage) {
  const fee = Web3TokenHelper.calculateFee(amount, percentage);
  return fee;
}

export { computeFee };