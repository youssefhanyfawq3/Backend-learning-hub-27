import { Request, Response } from "express";
import { Treasure } from "../models/treasure.model";
import { error } from "node:console";

export const getAllTreasures = async (req: Request, res: Response): Promise<Response> => {
  try{
    const {category} = req.query;
    const filter = category ? {category} : {};
    const treasure = await Treasure.find(filter);

    return res.status(200).json({message: "success", treasures: treasure});

  }catch(e){
    error("get treasure errro",e);
    return res.status(500).json({message: "internal server error", error: e})
  }
};

export const createTreasure = async (req: Request, res: Response): Promise<Response> => {
    try{
    const {name, category, value, description} = req.body;

    const treasure = await Treasure.create({name, category, value, description});

    return res.status(201).json({message: "success", treasure: treasure});
    }catch(e){
      error("create treasure error",e);
      return res.status(500).json({message: "internal server error", error: e})

    }
};

// BONUS
export const getTreasureById = async (req: Request, res: Response): Promise<Response> => {
  try{
    const {id} = req.params
    const treasure = await Treasure.findById(id);

    if (!treasure) {
      return res.status(404).json({ message: "Treasure not found" });
    }

    return res.status(200).json({message: "success", treasure: treasure});
  }catch(e){
    error("get treasure error",e);
    return res.status(500).json({message: "internal server error", error: e})
  }
};
