import jwt from "jsonwebtoken";

export const authMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(400).json({
        message: "token doesnt exist",
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("JWT decoded payload:", decoded);

    if (!decoded) {
      return res.status(400).json({
        message: "invalid token",
      });
    }
    req.user = {
      id: decoded.userId,
    };
    next();
  } catch (e) {
    console.error("Auth middleware error:", e.message);

    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};
