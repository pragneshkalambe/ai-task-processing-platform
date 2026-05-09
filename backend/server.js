// creating express server
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require("./routes/taskRoutes");

const connectDB = require('./config/db');
dotenv.config();

connectDB();

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

let limiter = rateLimit({
    windowMs : 15*60*1000,
    max : 10000
});

app.use(limiter);

app.get("/",(req,res) => {
    res.send("api is running");
});

app.use("/api/auth",authRoutes);
app.use("/api/tasks", taskRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT,() => {
    console.log("server running on port : ",PORT);
});

