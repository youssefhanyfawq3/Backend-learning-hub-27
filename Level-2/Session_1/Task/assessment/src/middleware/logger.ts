import { Request, Response, NextFunction } from "express";
import { log } from "node:console";

export const logger = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  log(req.method, req.url, new Date().toISOString());
  next();
};
