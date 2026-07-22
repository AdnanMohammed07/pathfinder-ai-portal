const Course = require('../models/Course');
const Progress = require('../models/Progress');
const User = require('../models/User');

// GET /api/courses
exports.getCourses = async (req, res, next) => {
  try {
    const courses = await Course.find({ isActive: true }).select('-modules.resources');
    res.json({ courses });
  } catch (error) {
    next(error);
  }
};

// GET /api/courses/:id
exports.getCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json({ course });
  } catch (error) {
    next(error);
  }
};

// POST /api/courses/:id/enroll
exports.enrollCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const existingProgress = await Progress.findOne({ userId: req.user._id, courseId: course._id });
    if (existingProgress) {
      return res.status(400).json({ message: 'Already enrolled in this course' });
    }

    const weeksToAdd = course.totalWeeks || 8;
    const estimatedCompletion = new Date();
    estimatedCompletion.setDate(estimatedCompletion.getDate() + weeksToAdd * 7);

    const progress = await Progress.create({
      userId: req.user._id,
      courseId: course._id,
      estimatedCompletion
    });

    const user = await User.findById(req.user._id);
    if (!user.enrolledCourses.includes(course._id)) {
      user.enrolledCourses.push(course._id);
      await user.save();
    }

    course.enrollmentCount += 1;
    await course.save();

    res.status(201).json({ progress, message: 'Enrolled successfully!' });
  } catch (error) {
    next(error);
  }
};
