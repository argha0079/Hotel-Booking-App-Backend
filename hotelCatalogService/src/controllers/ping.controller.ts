import type { Request, Response, NextFunction } from "express";
import { StatusCodes } from "http-status-codes";
import logger from "../config/logger.config.ts";

export const pingHandler = (req: Request, res: Response) => {
    logger.info("Ping request received");
    res.status(StatusCodes.OK).json({ message: "pong" });
}

