const mongoose = require('mongoose');
const borrowLogSchema = new mongoose.Schema({
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
  memberId: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true },
  borrowDate: { type: Date, default: Date.now },
  returnDate: { type: Date },
  status: { type: String, enum: ['Borrowed', 'Returned'], default: 'Borrowed' }
}, { timestamps: true });
module.exports = mongoose.model('BorrowLog', borrowLogSchema);