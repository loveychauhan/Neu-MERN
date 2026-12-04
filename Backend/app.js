import express from 'express';
import cors from 'cors';
import helmet from 'helmet'

import errorHandler from './middleware/error.middleware.js';
import notFound from './middleware/notFound.middleware.js';

const app = express()


app.use(helmet())

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}))



app.use(express.json({ limit: '1mb' }));


app.get("/api/v1/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Neu API is running"
    });



});

app.use(notFound);
app.use(errorHandler);

export default app;