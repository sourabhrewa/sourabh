const express = require('express');
const path = require('path');
require('dotenv').config();

const cors = require('cors');


const userRouter = require('./routes/userRoute');

const loginRouter = require('./routes/loginRoute');
const contactRouter = require('./routes/contactRoute');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connect
const connectDB = require('./db');
connectDB();

// Static frontend folder
app.use(express.static(path.join(__dirname, 'dist')));

// Routes
app.use('/user', userRouter);
app.use('/login', loginRouter);
app.use('/send', contactRouter);

// React/Vite build fallback route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist/index.html'));
});

// Server start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);

// Export for deployment (like Vercel)
// module.exports = app;
module.exports= (req,res)=>  app(req,res)