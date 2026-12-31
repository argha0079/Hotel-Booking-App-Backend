import type { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import type { AppError } from "../utils/errors/app.error.ts";

export const appErrorHandler = (err: AppError, req: Request, res: Response, next: NextFunction) => {

    console.log(err);

    res.status(err.statusCode).json({
        success: false,
        message: err.message
    });
}

export const genericErrorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
    console.log(err);

    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: "Internal Server Error"
    });
}