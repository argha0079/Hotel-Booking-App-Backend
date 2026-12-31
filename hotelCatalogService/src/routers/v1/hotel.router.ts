import { Router } from "express"
import { createHotelHandler, deleteHotelHandler, getAllHotelsHandler, getHotelByIdHandler } from "../../controllers/hotel.controller.ts";
import { validateRequestBody } from "../../validators/index.ts";
import { hotelSchema } from "../../validators/hotel.validator.ts";
const hotelRouter = Router();

hotelRouter.post(
    "/",
    validateRequestBody(hotelSchema),
    createHotelHandler
);

hotelRouter.get("/:id", getHotelByIdHandler);
hotelRouter.get("/", getAllHotelsHandler);
hotelRouter.delete("/:id", deleteHotelHandler);

export default hotelRouter;