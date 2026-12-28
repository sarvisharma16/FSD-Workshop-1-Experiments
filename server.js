const express = require('express');
const mongoose = require('mongoose');

const Student = mongoose.model('Student', new mongoose.Schema({
  name: { type: String, required: true },
  branch: { type: String, required: true },
}, { versionKey: false }));

const app = express();
app.use(express.json());

app.get('/api/students', async (req, res) => res.json(await Student.find()));
app.post('/api/students', async (req, res) => res.status(201).json(await Student.create(req.body)));
app.put('/api/students/:id', async (req, res) => {
  const s = await Student.findByIdAndUpdate(req.params.id, req.body,
    { returnDocument: 'after', runValidators: true });
  s ? res.json(s) : res.status(404).json({ error: 'Not found' });
});
app.delete('/api/students/:id', async (req, res) => {
  const s = await Student.findByIdAndDelete(req.params.id);
  s ? res.json({ message: 'Deleted' }) : res.status(404).json({ error: 'Not found' });
});
app.use((err, req, res, next) => res.status(400).json({ error: err.message }));

const PORT = process.env.PORT || 3000;
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/collegeDB')
  .then(() => app.listen(PORT, () => console.log(`MongoDB connected, API on port ${PORT}`)));
