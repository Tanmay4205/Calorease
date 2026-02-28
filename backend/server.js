import dotenv from 'dotenv'
dotenv.config()


import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import authRoutes from './routes/auth.routes.js'
import profileRoutes from './routes/profile.routes.js'
import mealRoutes from './routes/meal.routes.js'
import summaryRoutes from './routes/summary.routes.js'

const app = express()


app.use(express.json());
app.use(cookieParser())
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use('/auth',authRoutes)
app.use('/profile',profileRoutes)
app.use('/meals',mealRoutes)
app.use('/summary',summaryRoutes)
//console.log("Gemini key loaded:", process.env.GEMINI_API_KEY);

const PORT = process.env.PORT || 3000

app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`)
})