import type { ZodType } from "zod";
import type { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import logger from "../config/logger.config.ts";

export const validateRequestBody = (schema: ZodType) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            await schema.parseAsync(req.body);
            logger.info("Request body is valid", { correlationId: req.headers["x-correlation-id"] });
            next();
        } catch(error) {
             res.status(StatusCodes.BAD_REQUEST).json({
                message: "Invalid request body",
                success: false,
                error: error
            })

        }
    }

}

export const validateQueryParams = (schema: ZodType) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            await schema.parseAsync(req.query);
            console.log("Query params are valid");
            next();
        } catch(error) {
             res.status(StatusCodes.BAD_REQUEST).json({
                message: "Invalid query params",
                success: false,
                error: error
            })

        }
    }

}