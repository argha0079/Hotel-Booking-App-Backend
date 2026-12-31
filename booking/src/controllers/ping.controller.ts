import type { Request, Response, NextFunction } from "express";
import logger from "../config/logger.config.ts";
import { createBookingService } from "../services/booking.service.ts";

export const pingHandler = async (req: Request, res: Response) => {
    logger.info("Ping request received");
    //Test
    const booking = await createBookingService(req.body);

    res.status(200).json({ message: "pong", data: booking});
}

