import { Request, Response, NextFunction } from "express";
import { register,login } from "./auth.service";

export const registerUser = async (req: Request, res: Response) => {
    try {
        const result = await register(req.body)
        return 
    } catch(err) {

    }
}

export const loginUser = async (req: Request, res: Response) => {
    try {
        const result = await login(req.body)
        return
    } catch(err) {

    }
}