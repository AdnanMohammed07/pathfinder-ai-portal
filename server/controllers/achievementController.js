const Achievement = require('../models/Achievement');

// GET /api/achievements
exports.getAchievements = async (req, res, next) => {
  try {
    const earned = await Achievement.find({ userId: req.user._id }).sort('-earnedAt');
    
    // All possible achievements
    const allAchievements = [
      { key: 'first_step', title: 'First Step', description: 'Complete your first module', icon: '🏅', type: 'milestone' },
      { key: 'streak_7', title: 'On Fire', description: '7-day learning streak', icon: '🔥', type: 'streak' },
      { key: 'streak_30', title: 'Unstoppable', description: '30-day learning streak', icon: '⚡', type: 'streak' },
      { key: 'focused', title: 'Focused', description: 'Complete 3 modules in a day', icon: '🎯', type: 'milestone' },
      { key: 'career_ready', title: 'Career Ready', description: '80%+ career readiness score', icon: '🚀', type: 'milestone' },
      { key: 'explorer', title: 'Explorer', description: 'Enroll in 3 different courses', icon: '🧭', type: 'milestone' },
      { key: 'night_owl', title: 'Night Owl', description: 'Study after midnight', icon: '🦉', type: 'badge' },
      { key: 'speed_learner', title: 'Speed Learner', description: 'Complete a module in under 10 minutes', icon: '⚡', type: 'badge' }
    ];

    const earnedKeys = earned.map(e => e.key);
    const combined = allAchievements.map(a => {
      const earnedAch = earned.find(e => e.key === a.key);
      return {
        ...a,
        earned: earnedKeys.some(k => k === a.key || k.startsWith(a.key.split('_')[0])),
        earnedAt: earnedAch?.earnedAt || null
      };
    });

    // Add dynamic course-based achievements
    const courseAchievements = earned.filter(e => e.key.startsWith('halfway_') || e.key.startsWith('graduate_'));
    courseAchievements.forEach(ca => {
      if (!combined.find(c => c.key === ca.key)) {
        combined.push({ ...ca.toObject(), earned: true });
      }
    });

    res.json({ achievements: combined, totalEarned: earned.length });
  } catch (error) {
    next(error);
  }
};
