import { createBooking } from "../repositories/booking.repository.ts";
import type { BookingCreateInput } from "../generated/prisma/models.ts";

export async function createBookingService(bookingData: BookingCreateInput){
    return await createBooking(bookingData);
}