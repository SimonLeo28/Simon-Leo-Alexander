const mongoose = require('mongoose');

const CertificationSchema = new mongoose.Schema({
  title:     { type: String, required: true },
  issuer:    String,
  date:      String,
  url:       String,
  badgeIcon: String,
  order:     { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Certification', CertificationSchema);
