const router = require('express').Router();
const { getProgress, completeModule, getStats } = require('../controllers/progressController');
const auth = require('../middleware/auth');

router.get('/', auth, getProgress);
router.get('/stats', auth, getStats);
router.put('/:courseId/complete-module', auth, completeModule);

module.exports = router;
