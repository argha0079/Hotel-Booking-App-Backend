import type { Request, Response, NextFunction } from "express";
import logger from "../config/logger.config.ts";
import { createBookingService } from "../services/booking.service.ts";

export const createbookingHandler = async (req: Request, res: Response) => {

    const booking = await createBookingService(req.body);

    res.status(200).json({ 
        data: booking
    });
}

