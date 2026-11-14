const mongoose = require('mongoose');

const ExperienceSchema = new mongoose.Schema({
  type:        { type: String, enum: ['work', 'education'], required: true },
  title:       { type: String, required: true },
  company:     String,
  location:    String,
  startDate:   String,
  endDate:     String,
  current:     { type: Boolean, default: false },
  description: [String],
  skills:      [String],
  order:       { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Experience', ExperienceSchema);
