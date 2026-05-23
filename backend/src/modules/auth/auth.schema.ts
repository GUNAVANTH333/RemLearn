import { z } from "zod";

export const registerSchema = z.object({
    email: z.email().min(5).max(100),
    displayName: z.string().min(6).max(100),
    password: z.string()
})

export const loginSchema = z.object({
    email: z.email().min(5).max(100),
    password: z.string()
})

