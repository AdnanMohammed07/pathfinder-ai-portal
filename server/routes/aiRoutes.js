const router = require('express').Router();
const { analyzeProfile, skillGap, recommendations, mentor } = require('../controllers/aiController');
const auth = require('../middleware/auth');
const { aiLimiter } = require('../middleware/rateLimiter');

router.post('/analyze', auth, aiLimiter, analyzeProfile);
router.post('/skill-gap', auth, aiLimiter, skillGap);
router.get('/recommendations', auth, aiLimiter, recommendations);
router.post('/mentor', auth, aiLimiter, mentor);

module.exports = router;
