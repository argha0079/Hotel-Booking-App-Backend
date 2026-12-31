import { Router } from "express";
import { createbookingHandler } from "../../controllers/booking.controller.ts";

const bookingRouter = Router();
bookingRouter.post("/", createbookingHandler)

export default bookingRouter;