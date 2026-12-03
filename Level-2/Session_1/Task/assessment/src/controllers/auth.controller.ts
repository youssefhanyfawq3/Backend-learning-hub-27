import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { User } from "../models/user.model";
import { error } from "node:console";
import { generateToken } from "../utils/token";
export const register = async (req: Request, res: Response): Promise<Response> => {
  try{
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }
   const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already registered" });
    }
  const hashed = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hashed });
  return res.status(201).json({ message: "User registered successfully" });
  }catch(e){
    error("register eror",e);
    return res.status(500).json({ message: "Internal server error" });

  }

};

export const login = async (req: Request, res: Response): Promise<Response> => {
  try{
    const { email, password } = req.body;
    if(!email || !password){
      return res.status(400).json({ message: "Email and password are required" });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = generateToken({ id: user.id, email: user.email, role: user.role });
    return res.status(200).json({ token });
  }catch(e){
    error("login error",e);
    return res.status(500).json({ message: "Internal server error" });
  }
};
