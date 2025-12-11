const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/books', require('./routes/books'));
app.use('/api/members', require('./routes/members'));
app.use('/api/borrow', require('./routes/borrow'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Library service is functional' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`[Server] running on port ${PORT}`));