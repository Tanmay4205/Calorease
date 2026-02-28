import prisma from "../prisma.js";
import { calculateTargetsWithAI } from "../services/targetCalorie.service.js";

export const setupProfileWithAI = async (req, res) => {
  try {
    console.log("req.user:", req.user);
    const userId = req.user.id;
    console.log("User ID being used:", userId);
    const { height, weight, targetWeight, age } = req.body;

    if (!height || !weight || !targetWeight || !age) {
      return res.status(400).json({ message: "All fields required" });
    }

    const userInDb = await prisma.user.findUnique({
      where: { id: userId }
    });
    console.log("User found in DB:", userInDb);

    // 1. Call AI
    const targets = await calculateTargetsWithAI({
      height,
      weight,
      targetWeight,
    });

    // 2. Basic validation (VERY IMPORTANT)
    if (
      !targets.targetCalories ||
      !targets.proteinTarget ||
      !targets.carbsTarget ||
      !targets.fatTarget
    ) {
      return res.status(500).json({ message: "Invalid AI response" });
    }

    // 3. Save to DB
    const profile = await prisma.profile.upsert({
      where: { userId: userId },
      update: {
        height,
        weight,
        targetWeight,
        ...targets,
      },
      create: {
        userId,
        age: age,
        height,
        weight,
        targetWeight,
        ...targets,
      },
    });

    res.json({
      message: "Profile created using AI",
      profile,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Profile setup failed" });
  }
};
