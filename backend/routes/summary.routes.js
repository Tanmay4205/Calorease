import express from 'express'
import { getTodaySummary } from '../controllers/summary.controller.js'
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router()

router.get('/today',authMiddleware,getTodaySummary)

export default router