import { sendError } from '../utils/response.js';

export default (req, res) => {
  sendError(res, `Route ${req.method} ${req.originalUrl} not found`, 404);
};