const { rateLimit } = require('express-rate-limit');

const aiLimiter = (req, res, next) => next();
const authLimiter = (req, res, next) => next();

module.exports = { aiLimiter, authLimiter };
