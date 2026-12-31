import type { Request, Response, NextFunction } from "express"
import { createHotelService, getHotelByIdService, getAllHotelsService, deleteHotelService } from "../services/hotel.service.ts"
import { StatusCodes } from "http-status-codes";

export async function createHotelHandler (req: Request, res: Response, next: NextFunction) {
    const hotelResponse = await createHotelService(req.body);
    return res.status(StatusCodes.CREATED).json({
        message: "hotel created successfully",
        data: hotelResponse,
        success: true
    })
}

export async function getHotelByIdHandler (req: Request, res: Response, next: NextFunction) {
    const hotelResponse = await getHotelByIdService(Number(req.params.id));
    return res.status(StatusCodes.OK).json({
        message: "hotel fetched successfully",
        data: hotelResponse,
        success: true
    })
}

export async function getAllHotelsHandler (req: Request, res: Response, next: NextFunction) {
    const hotelResponse = await getAllHotelsService();
    return res.status(StatusCodes.OK).json({
        message: "hotels fetched successfully",
        data: hotelResponse,
        success: true
    })
}

export async function deleteHotelHandler (req: Request, res: Response, next: NextFunction) {
    const hotelResponse = await deleteHotelService(Number(req.params.id));
    return res.status(StatusCodes.OK).json({
        message: "hotel deleted successfully",
        data: hotelResponse,
        success: true
    })
}

