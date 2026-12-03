import { Request, Response, NextFunction } from "express";
import { TokenPayload,verifyToken } from "../utils/token";

export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  try{
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) 
    {
    res.status(401).json({ message: "No token provided" });
    return;
  }
  const token = header.split(" ")[1];
  const decoded: TokenPayload = verifyToken(token);
  req.user = decoded;
  next();
  }catch{
    res.status(401).json({ message: `Invalid token`  });
  }
};

// BONUS
export const requireRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user || req.user.role !== role) {
      res.status(403).json({ message: "Forbidden" });
      return;
    } 
    next();
};
};
