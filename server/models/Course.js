const mongoose = require('mongoose');

const moduleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  duration: { type: String, default: '1 week' },
  order: { type: Number, required: true },
  topics: [{ type: String }],
  resources: [{ title: String, url: String, type: String }]
});

const courseSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  shortDescription: { type: String, default: '' },
  category: { type: String, required: true, enum: ['web-dev', 'data', 'mobile', 'backend', 'devops', 'design'] },
  difficulty: { type: String, required: true, enum: ['beginner', 'intermediate', 'advanced'] },
  duration: { type: String, required: true },
  totalWeeks: { type: Number, default: 8 },
  skills: [{ type: String }],
  prerequisites: [{ type: String }],
  salaryRange: { type: String, default: '' },
  icon: { type: String, default: '📚' },
  color: { type: String, default: '#6366f1' },
  modules: [moduleSchema],
  enrollmentCount: { type: Number, default: 0 },
  rating: { type: Number, default: 4.5 },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);
