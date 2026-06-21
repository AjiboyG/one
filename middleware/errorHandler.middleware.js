import logger from '../utils/logger.js';
import { sendError } from '../utils/response.js';

export default (err, req, res, next) => {
  const status = err.status || err.statusCode || 500;
  const message = status < 500 ? err.message : 'An unexpected error occurred';

  logger.error(`[${req.method}] ${req.originalUrl} → ${status}: ${err.message}`);

  sendError(res, message, status);
};