import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import resumeRoutes from './routes/resume.js';


dotenv.config();

const app = express();
connectDB();

app.use(helmet());
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

//Routes
app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);


app.get("/api/health", (req, res) => {
    res.json({ status: "OK" });
});

app.get('/', (req, res) => {
    res.send("Hello world!");
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});