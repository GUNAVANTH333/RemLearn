import jwt from "jsonwebtoken";
import { Secret,JwtPayload } from 'jsonwebtoken';
const JWT_SECRET: Secret = process.env.JWT_SECRET as Secret

export const generateToken = (payload:JwtPayload) => {
    return jwt.sign(payload,JWT_SECRET)
}
