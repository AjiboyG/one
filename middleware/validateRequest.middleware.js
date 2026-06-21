import { sendError } from '../utils/response.js';

export const validateBody = (requiredFields) => (req, res, next) => {
  const missing = requiredFields.filter((field) => {
    const value = req.body[field];
    return value === undefined || value === null || value === '';
  });

  if (missing.length > 0) {
    return sendError(res, `Missing required fields: ${missing.join(', ')}`, 400);
  }

  next();
};

export const validateParams = (requiredParams) => (req, res, next) => {
  const missing = requiredParams.filter((param) => !req.params[param]);

  if (missing.length > 0) {
    return sendError(res, `Missing required params: ${missing.join(', ')}`, 400);
  }

  next();
};