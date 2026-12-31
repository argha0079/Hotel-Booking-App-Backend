import { Router } from "express";
import { StatusCodes } from "http-status-codes";
import { pingHandler } from "../controllers/ping.controller.ts";
import { pingSchema } from "../validators/ping.validator.ts";
import { validateRequestBody, validateQueryParams } from "../validators/index.ts";
const pingRouter = Router();

pingRouter.get("/", validateRequestBody(pingSchema), pingHandler);

pingRouter.get("/health", (req, res) => {
    return res.status(StatusCodes.OK).json({ message: "Server is healthy" });
} )

export default pingRouter;