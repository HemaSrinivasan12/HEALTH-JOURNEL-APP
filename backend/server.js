require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const userRoutes = require('./routes/users');
const medicalDetailsRoutes = require('./routes/medicalDetails');
// const appointmentsRoutes = require('./routes/appointments');
// const personalInfoRoutes = require('./routes/personalInfo');

const app = express();
app.use(cors());
app.use(bodyParser.json());


mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/health-journal', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected!'))
.catch(err => console.error('MongoDB connection error:', err));

app.use('/api/users', userRoutes);

app.use('/api/medical-details', medicalDetailsRoutes);

// app.use('/api/appointments', appointmentsRoutes);

// app.use('/api/personal-info', personalInfoRoutes);

app.get('/', (req, res) => {
  res.send('Health Journal API');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));