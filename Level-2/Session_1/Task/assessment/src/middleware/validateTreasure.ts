import { Request, Response, NextFunction } from "express";

export const validateTreasure = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const { name, category, value } = req.body;
  const isValid =
    typeof name === "string" &&
    typeof category === "string" &&
    typeof value === "number";
  if (!isValid) {
    res.status(400).json({ message: "Invalid treasure data" });
  }
  next();
};
