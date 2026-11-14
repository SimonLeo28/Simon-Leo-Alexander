const mongoose = require('mongoose');

const SkillSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  category: { type: String, required: true }, // e.g. "AI & ML", "Frontend", "Backend"
  level:    { type: Number, min: 0, max: 100, default: 80 }, // proficiency %
  icon:     String,
  order:    { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Skill', SkillSchema);
