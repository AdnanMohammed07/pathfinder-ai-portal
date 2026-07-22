const User = require('../models/User');

// PUT /api/profile
exports.updateProfile = async (req, res, next) => {
  try {
    const { education, degree, institution, year, gpa, skills, interests, careerGoal, projects } = req.body;
    const user = await User.findById(req.user._id);
    
    user.profile = {
      education: education || user.profile.education,
      degree: degree || user.profile.degree,
      institution: institution || user.profile.institution,
      year: year || user.profile.year,
      gpa: gpa || user.profile.gpa,
      skills: skills || user.profile.skills,
      interests: interests || user.profile.interests,
      careerGoal: careerGoal || user.profile.careerGoal,
      projects: projects || user.profile.projects
    };
    user.profileCompleted = true;
    await user.save();
    
    res.json({ user, message: 'Profile updated successfully' });
  } catch (error) {
    next(error);
  }
};

// GET /api/profile
exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({ profile: user.profile, profileCompleted: user.profileCompleted });
  } catch (error) {
    next(error);
  }
};
