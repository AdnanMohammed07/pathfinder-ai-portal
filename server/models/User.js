const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 6 },
  avatar: { type: String, default: '' },
  profile: {
    education: { type: String, default: '' },
    degree: { type: String, default: '' },
    institution: { type: String, default: '' },
    year: { type: Number, default: null },
    gpa: { type: Number, default: null },
    skills: [{ type: String }],
    interests: [{ type: String }],
    careerGoal: { type: String, default: '' },
    projects: [{
      title: { type: String },
      description: { type: String },
      techStack: [{ type: String }]
    }]
  },
  careerAnalysis: {
    readinessScore: { type: Number, default: 0 },
    strengths: [{ type: String }],
    weaknesses: [{ type: String }],
    summary: { type: String, default: '' },
    skillGap: { type: Number, default: 0 },
    careerMatches: [{
      title: { type: String },
      matchScore: { type: Number },
      reason: { type: String },
      salaryRange: { type: String }
    }],
    analyzedAt: { type: Date }
  },
  enrolledCourses: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Course' }],
  streak: {
    current: { type: Number, default: 0 },
    longest: { type: Number, default: 0 },
    lastActive: { type: Date, default: Date.now }
  },
  profileCompleted: { type: Boolean, default: false }
}, { timestamps: true });

userSchema.pre('save', async function() {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.toJSON = function() {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
