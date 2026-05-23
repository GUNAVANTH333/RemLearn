import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod/v3";

export function validateRequest(schema: ZodSchema) {
    return function (req: Request, res: Response, next: NextFunction) {
        const result = schema.safeParse(req.body)
        if (!result.success) {
            res.status(400).json({ errors: result.error })
        }

    }
}