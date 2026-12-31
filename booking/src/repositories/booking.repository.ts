import prisma from "../config/db.config.ts"
import type { BookingCreateInput } from "../generated/prisma/models.ts";

export async function createBooking(bookingData: BookingCreateInput) {
    const booking = await prisma.booking.create({
        data: bookingData
    });
    return booking;
}