const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  enrolledAt: { type: Date, default: Date.now },
  completedModules: [{
    moduleIndex: { type: Number },
    completedAt: { type: Date, default: Date.now },
    score: { type: Number, default: 100 }
  }],
  overallProgress: { type: Number, default: 0 },
  estimatedCompletion: { type: Date },
  status: { type: String, enum: ['active', 'completed', 'paused'], default: 'active' },
  lastAccessedAt: { type: Date, default: Date.now },
  totalStudyTime: { type: Number, default: 0 },
  weeklyActivity: [{
    date: { type: Date },
    minutes: { type: Number, default: 0 }
  }]
}, { timestamps: true });

progressSchema.index({ userId: 1, courseId: 1 }, { unique: true });

module.exports = mongoose.model('Progress', progressSchema);
