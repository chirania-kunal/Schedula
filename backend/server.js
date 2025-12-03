const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectwithDB = require('./config/database');
const cookieParser = require("cookie-parser");

// Load environment variables
dotenv.config();

// Import routes
const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/task');
const dailyActivityRoutes = require('./routes/dailyActivity');
// const statsRoutes = require('./routes/stats');

// Initialize Express app
const app = express();

// Middleware


app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://schedula-sigma.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);


app.use(express.json());
app.use(cookieParser());

// Connect to MongoDB
connectwithDB();

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);
app.use('/api/v1/daily-activities', dailyActivityRoutes);
// app.use('/api/v1/stats', statsRoutes);


// Set port
const PORT = process.env.PORT || 5000;

// Start server
app.get("/", (req,res)=>{
    return res.status(200).json({
        success : true,
        message :"Your server is up and running",
    });
});

app.listen(PORT,()=>{
    console.log(`App is runnig at ${PORT}`);
})

