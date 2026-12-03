import mongoose, { Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
}

const userSchema = new mongoose.Schema({
  //   name:     String, required
  name: { type: String, required: true},
  //   email:    String, required, unique
  email: {type: String, required:true, unique:true},
  //   password: String, required
  password: {type: String, required:true},
  //   role:     String, enum ["user","admin"], default "user"
  role: {type: String, enum:["user", "admin"], default:"user"},
});

export const User = mongoose.model<IUser>("User",userSchema );
