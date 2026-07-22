const User = require('../models/User');
const Course = require('../models/Course');
const { analyzeCareerProfile, generateSkillGapAnalysis, generateCourseRecommendations, mentorChat } = require('../services/groqService');

// POST /api/ai/analyze
exports.analyzeProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user.profileCompleted) {
      return res.status(400).json({ message: 'Please complete your profile first' });
    }

    const analysis = await analyzeCareerProfile({
      name: user.name,
      ...user.profile.toObject()
    });

    user.careerAnalysis = {
      readinessScore: analysis.readinessScore || 0,
      strengths: analysis.strengths || [],
      weaknesses: analysis.weaknesses || [],
      summary: analysis.summary || '',
      skillGap: analysis.skillGap || 0,
      careerMatches: analysis.careerMatches || [],
      analyzedAt: new Date()
    };
    await user.save();

    res.json({ analysis: user.careerAnalysis });
  } catch (error) {
    next(error);
  }
};

// POST /api/ai/skill-gap
exports.skillGap = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const { targetCareer } = req.body;
    const career = targetCareer || user.profile.careerGoal;
    
    const result = await generateSkillGapAnalysis(user.profile.skills || [], career);
    res.json({ skillGap: result });
  } catch (error) {
    next(error);
  }
};

// GET /api/ai/recommendations
exports.recommendations = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const courses = await Course.find({ isActive: true });
    
    const result = await generateCourseRecommendations(user.profile.toObject(), courses);
    
    // Map AI recommendations to actual course data
    const enriched = (result.recommendations || []).map(rec => {
      const course = courses.find(c => c.title.toLowerCase().includes(rec.courseTitle.toLowerCase()) || rec.courseTitle.toLowerCase().includes(c.title.toLowerCase()));
      return {
        ...rec,
        course: course || null
      };
    }).filter(r => r.course);

    res.json({ recommendations: enriched });
  } catch (error) {
    next(error);
  }
};

// POST /api/ai/mentor
exports.mentor = async (req, res, next) => {
  try {
    const { message, conversationHistory } = req.body;
    const user = await User.findById(req.user._id);
    
    const userContext = {
      careerGoal: user.profile.careerGoal,
      skills: user.profile.skills,
      currentCourse: '',
      progress: 0
    };

    const response = await mentorChat(message, conversationHistory || [], userContext);
    res.json({ response });
  } catch (error) {
    next(error);
  }
};
