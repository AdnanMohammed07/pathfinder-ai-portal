const router = require('express').Router();
const { getCourses, getCourse, enrollCourse } = require('../controllers/courseController');
const auth = require('../middleware/auth');

router.get('/', getCourses);
router.get('/:id', getCourse);
router.post('/:id/enroll', auth, enrollCourse);

module.exports = router;
