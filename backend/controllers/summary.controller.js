import prisma from "../prisma.js";

export const getTodaySummary = async (req, res) => {
  try {
    const userID = req.user.id;
    const dateParam = req.query.date; // e.g. "2026-02-28"

    const targetDate = dateParam ? new Date(dateParam) : new Date();
    const startOfDay = new Date(targetDate);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(targetDate);
    endOfDay.setHours(23, 59, 59, 999);

    const meals = await prisma.meal.findMany({
      where: {
        userId: userID,
        date: {
          gte: startOfDay,
          lte: endOfDay,
        },
      },
    });

    const consumed = meals.reduce(
      (acc, meal) => {
        acc.calories += meal.calories;
        acc.protein += meal.protein;
        acc.carbs += meal.carbs;
        acc.fats += meal.fats;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fats: 0 },
    );

    const profile = await prisma.profile.findUnique({
      where: { userId: userID },
    });

    if (!profile) {
      return res.status(404).json({ message: "profile not found" });
    }

    const remaining = {
      calories: Math.max(profile.targetCalories - consumed.calories, 0),
      protein: Math.max(profile.proteinTarget - consumed.protein, 0),
      carbs: Math.max(profile.carbsTarget - consumed.carbs, 0),
      fats: Math.max(profile.fatTarget - consumed.fats, 0),
    };

    res.json({
      date: new Date().toISOString().split("T")[0],
      consumed,
      targets: {
        calories: profile.targetCalories,
        protein: profile.proteinTarget,
        carbs: profile.carbsTarget,
        fats: profile.fatTarget,
      },
      remaining,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to get daily summary" });
  }
};
