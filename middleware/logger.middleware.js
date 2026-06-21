import morgan from 'morgan';
import config from '../config/index.js';

const format = config.env === 'production' ? 'combined' : 'dev';

export default morgan(format);