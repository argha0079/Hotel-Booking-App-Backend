import logger from "../config/logger.config.ts";
import { Hotel } from "../db/models/hotel.ts";
import type { createHotelDTO } from "../dto/hotel.dto.ts";
import { NotFoundError } from "../utils/errors/app.error.ts";

export async function createHotel(hotelData: createHotelDTO) {
    const hotel = await Hotel.create({
        name: hotelData.name,
        address: hotelData.address,
        location: hotelData.location,
        rating: hotelData.rating,
        rating_count: hotelData.rating_count
    });
    logger.info(`Hotel Created: ${hotel.id}`);
    return hotel;
}

export async function getHotelById(id: number) {
    const hotel = await Hotel.findByPk(id);

    if(!hotel) {
        logger.error(`Hotel not found: ${id}`);
        throw new NotFoundError(`Hotel with ${id} not found`);
    }
    return hotel;
}

export async function getAllHotels() {
    const hotels = await Hotel.findAll({
        where: {
            deletedAt: null
        }
    });
    if(!hotels) {
        logger.error("No hotels found");
        throw new NotFoundError(`No hotels found`);
    }
    logger.info(`Hotels found: ${hotels.length}`);
    return hotels;
}

export async function softDeleteHotel(id: number) {

    const hotel = await Hotel.findByPk(id);

    if(!hotel) {
        logger.error(`Hotel not found: ${id}`);
        throw new NotFoundError(`Hotel with ${id} not found`);
    }
    hotel.deletedAt = new Date();
    await hotel.save();
    logger.info(`Hotel soft deleted: ${id}`);
    return true;
}