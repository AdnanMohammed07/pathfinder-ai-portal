const Progress = require('../models/Progress');
const Course = require('../models/Course');
const Achievement = require('../models/Achievement');
const User = require('../models/User');

// GET /api/progress
exports.getProgress = async (req, res, next) => {
  try {
    const progress = await Progress.find({ userId: req.user._id }).populate('courseId');
    res.json({ progress });
  } catch (error) {
    next(error);
  }
};

// PUT /api/progress/:courseId/complete-module
exports.completeModule = async (req, res, next) => {
  try {
    const { moduleIndex } = req.body;
    const progress = await Progress.findOne({ userId: req.user._id, courseId: req.params.courseId });
    
    if (!progress) {
      return res.status(404).json({ message: 'Not enrolled in this course' });
    }

    const alreadyCompleted = progress.completedModules.find(m => m.moduleIndex === moduleIndex);
    if (alreadyCompleted) {
      return res.status(400).json({ message: 'Module already completed' });
    }

    progress.completedModules.push({ moduleIndex, completedAt: new Date(), score: req.body.score || 100 });
    
    const course = await Course.findById(req.params.courseId);
    const totalModules = course.modules.length;
    progress.overallProgress = Math.round((progress.completedModules.length / totalModules) * 100);
    
    if (progress.overallProgress >= 100) {
      progress.status = 'completed';
    }

    progress.lastAccessedAt = new Date();
    
    // Add study time
    progress.weeklyActivity.push({ date: new Date(), minutes: req.body.studyMinutes || 30 });

    await progress.save();

    // Update user streak
    const user = await User.findById(req.user._id);
    const now = new Date();
    const lastActive = new Date(user.streak.lastActive);
    const diffDays = Math.floor((now - lastActive) / (1000 * 60 * 60 * 24));
    if (diffDays >= 1) {
      user.streak.current = diffDays === 1 ? user.streak.current + 1 : 1;
      if (user.streak.current > user.streak.longest) user.streak.longest = user.streak.current;
    }
    user.streak.lastActive = now;
    await user.save();

    // Check for achievements
    const newAchievements = [];
    
    // First module completed
    if (progress.completedModules.length === 1) {
      const existing = await Achievement.findOne({ userId: req.user._id, key: 'first_step' });
      if (!existing) {
        const ach = await Achievement.create({
          userId: req.user._id, type: 'milestone', key: 'first_step',
          title: 'First Step', description: 'Completed your first module!', icon: '🏅'
        });
        newAchievements.push(ach);
      }
    }

    // Halfway
    if (progress.overallProgress >= 50) {
      const existing = await Achievement.findOne({ userId: req.user._id, key: `halfway_${course._id}` });
      if (!existing) {
        const ach = await Achievement.create({
          userId: req.user._id, type: 'milestone', key: `halfway_${course._id}`,
          title: 'Halfway There', description: `50% through ${course.title}!`, icon: '💪'
        });
        newAchievements.push(ach);
      }
    }

    // Course completed
    if (progress.overallProgress >= 100) {
      const existing = await Achievement.findOne({ userId: req.user._id, key: `graduate_${course._id}` });
      if (!existing) {
        const ach = await Achievement.create({
          userId: req.user._id, type: 'milestone', key: `graduate_${course._id}`,
          title: 'Graduate', description: `Completed ${course.title}!`, icon: '🏆'
        });
        newAchievements.push(ach);
      }
    }

    // 7-day streak
    if (user.streak.current >= 7) {
      const existing = await Achievement.findOne({ userId: req.user._id, key: 'streak_7' });
      if (!existing) {
        const ach = await Achievement.create({
          userId: req.user._id, type: 'streak', key: 'streak_7',
          title: 'On Fire', description: '7-day learning streak!', icon: '🔥'
        });
        newAchievements.push(ach);
      }
    }

    res.json({ progress, newAchievements, message: 'Module completed!' });
  } catch (error) {
    next(error);
  }
};

// GET /api/progress/stats
exports.getStats = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const allProgress = await Progress.find({ userId: req.user._id }).populate('courseId');
    const achievements = await Achievement.find({ userId: req.user._id });

    const activeCourse = allProgress.find(p => p.status === 'active');
    const totalModulesCompleted = allProgress.reduce((sum, p) => sum + p.completedModules.length, 0);
    const totalStudyMinutes = allProgress.reduce((sum, p) => 
      sum + p.weeklyActivity.reduce((s, w) => s + w.minutes, 0), 0
    );

    // Build weekly activity data for charts
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dayStr = date.toLocaleDateString('en-US', { weekday: 'short' });
      const dayStart = new Date(date.setHours(0, 0, 0, 0));
      const dayEnd = new Date(date.setHours(23, 59, 59, 999));
      
      let minutes = 0;
      allProgress.forEach(p => {
        p.weeklyActivity.forEach(w => {
          const wDate = new Date(w.date);
          if (wDate >= dayStart && wDate <= dayEnd) {
            minutes += w.minutes;
          }
        });
      });
      last7Days.push({ day: dayStr, minutes });
    }

    res.json({
      stats: {
        careerGoal: user.profile.careerGoal || 'Not set',
        overallProgress: activeCourse?.overallProgress || 0,
        currentModule: activeCourse ? `Module ${(activeCourse.completedModules.length || 0) + 1}` : 'None',
        currentCourse: activeCourse?.courseId?.title || 'None',
        estimatedCompletion: activeCourse?.estimatedCompletion || null,
        totalModulesCompleted,
        totalStudyMinutes,
        coursesEnrolled: allProgress.length,
        coursesCompleted: allProgress.filter(p => p.status === 'completed').length,
        streak: user.streak,
        achievementCount: achievements.length,
        weeklyActivity: last7Days
      }
    });
  } catch (error) {
    next(error);
  }
};
