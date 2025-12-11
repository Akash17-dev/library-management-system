const express = require('express');
const router = express.Router();
const BorrowLog = require('../models/BorrowLog');
const Book = require('../models/Book');

router.post('/checkout', async (req, res) => {
  const { bookId, memberId } = req.body;
  try {
    const book = await Book.findById(bookId);
    if (!book || book.available < 1) {
      return res.status(400).json({ error: 'Book not available' });
    }
    
    // Decrement availability
    book.available -= 1;
    await book.save();
    
    const log = new BorrowLog({ bookId, memberId });
    await log.save();
    res.status(201).json(log);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/return/:logId', async (req, res) => {
  try {
    const log = await BorrowLog.findById(req.params.logId);
    if (!log || log.status === 'Returned') {
      return res.status(400).json({ error: 'Invalid operation' });
    }
    
    log.status = 'Returned';
    log.returnDate = new Date();
    await log.save();
    
    const book = await Book.findById(log.bookId);
    if (book) {
      book.available += 1;
      await book.save();
    }
    res.json(log);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;