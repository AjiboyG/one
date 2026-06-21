export const isNonEmptyString = (value) =>
  typeof value === 'string' && value.trim().length > 0;

export const isValidAddress = (address) => isNonEmptyString(address);

export const isValidAmount = (amount) => {
  const parsed = parseFloat(amount);
  return !isNaN(parsed) && isFinite(parsed) && parsed > 0;
};

export const sanitizeAddress = (address) => String(address).trim();

export const sanitizeAmount = (amount) => parseFloat(amount);