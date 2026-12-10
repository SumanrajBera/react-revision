import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import authRouter from './routes/auth.route.js'
import taskRouter from './routes/task.route.js'

export const app = express()
app.use(express.json())
app.use(cookieParser())

app.use(cors({
    origin: "http://localhost:5173"
}))

app.use("/api/auth", authRouter)
app.use("/api/tasks", taskRouter)

app.use((err, req, res, next) => {
    const statusCode = err.statusCode || 500;

    const isOperational = err.isOperational;

    if (!isOperational) console.error(err);

    res.status(statusCode).json({
        message: isOperational
            ? err.message
            : "Internal Server Error"
    });
})