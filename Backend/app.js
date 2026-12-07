import express from 'express';
import cors from 'cors';
import helmet from 'helmet'


import cartRoutes from './routes/cartRoutes.js'
import homeRoutes from "./routes/homeRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import authRoutes from './modules/auth/auth.routes.js';


import errorHandler from './middleware/error.middleware.js';
import notFound from './middleware/notFound.middleware.js';
import userRoutes from './modules/users/user.route.js';

const app = express()


app.use(helmet());

app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}))



app.use(express.urlencoded({ extended: true }));
app.use(express.json({ limit: "1mb" }));


app.use(homeRoutes)
app.use(cartRoutes)
app.use(paymentRoutes)
app.use(adminRoutes)


//Postgres routes
app.use("/api/v1/auth", authRoutes)
app.use("/api/v1/user", userRoutes)
app.get("/api/v1/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Neu API is running"
    });

});


app.use(notFound);
app.use(errorHandler);

export default app;