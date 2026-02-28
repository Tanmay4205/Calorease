import prisma from "../prisma.js";
import { estimateMealWithGemini } from "../services/foodCalorie.service.js";

export const setupMeal = async (req, res) => {
  try {
    const userId = req.user.id;

    const { name } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "please enter food name",
      });
    }

    // 1. AI estimation
    const mealCalories = await estimateMealWithGemini(name);

    const { calories, protein, carbs, fats } = mealCalories;

    // 2. Validate AI response (allow 0 values)
    if (calories == null || protein == null || carbs == null || fats == null) {
      return res.status(500).json({ message: "Invalid AI response" });
    }

    // 3. Save meal
    const meal = await prisma.meal.create({
      data: {
        userId,
        name,
        calories,
        protein,
        carbs,
        fats,
      },
    });

    res.status(201).json({
      message: "Meal added using AI",
      meal,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to estimate meal" });
  }
};

export const getAllMeals = async (req, res) => {
  try {
    const userID = req.user.id;
    const dateParam = req.query.date; // e.g. "2026-02-28"

    const targetDate = dateParam ? new Date(dateParam) : new Date();
    const startOfDay = new Date(targetDate);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(targetDate);
    endOfDay.setHours(23, 59, 59, 999);

    const allmeals = await prisma.meal.findMany({
      where: {
        userId: userID,
        date: { gte: startOfDay, lte: endOfDay },
      },
      orderBy: { date: "desc" },
    });

    return res.status(200).json({
      message: "all meals received",
      allmeals,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to get all meals" });
  }
};

