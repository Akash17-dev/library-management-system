const mongoose = require('mongoose');
const memberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  membershipId: { type: String, required: true, unique: true },
  active: { type: Boolean, default: true }
}, { timestamps: true });
module.exports = mongoose.model('Member', memberSchema);