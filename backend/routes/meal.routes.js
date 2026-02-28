import express from "express"
import { authMiddleware } from "../middlewares/auth.middleware.js"
import { setupMeal,getAllMeals } from "../controllers/meal.controllers.js"

const router = express.Router()

router.post('/setupmeal',authMiddleware,setupMeal)
router.get('/getall',authMiddleware,getAllMeals)

export default router