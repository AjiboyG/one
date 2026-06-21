import EC from 'elliptic';

const ec = new EC.ec('secp256k1');

const bufferToHex = (buffer) => {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
};

export const computeHash = async (data) => {
  const encoder = new TextEncoder();
  const dataBuffer = encoder.encode(data);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', dataBuffer);
  return bufferToHex(hashBuffer);
};

export const signData = async (privateKeyHex, data) => {
  const keyPair = ec.keyFromPrivate(privateKeyHex);
  const hash = await computeHash(data);
  const sig = keyPair.sign(hash);
  return sig.toDER('hex');
};

export const getPublicKey = (privateKeyHex) => {
  const keyPair = ec.keyFromPrivate(privateKeyHex);
  return keyPair.getPublic('hex');
};