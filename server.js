const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));
// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/educationDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.log('❌ MongoDB connection error:', err));

// Schema and Model
const StudentSchema = new mongoose.Schema({
  name: String,
  problem: String,
  date: { type: Date, default: Date.now }
});

const Student = mongoose.model('Student', StudentSchema);

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
app.post('/submit-problem', async (req, res) => {
  try {
    const { name, problem } = req.body;
    const newEntry = new Student({ name, problem });
    await newEntry.save();
    res.json({ message: 'Problem submitted successfully!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/get-problems', async (req, res) => {
  const problems = await Student.find();
  res.json(problems);
});

// Server start
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
