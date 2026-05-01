const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

app.use(cors());
app.use(express.json());

const noteRoutes = require('./Routes/note.route');

// MongoDB connection
const mongooseConnect = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://riteshssinghrajpoot_db_user:VBX78NrisIf5ul9w@cluster1.nm19ndx.mongodb.net/NotesDB', {
      // Additional options if needed
    });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1);
  }
};

mongooseConnect();

// Routes
app.use('/api/v1/notesApp', noteRoutes);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
