import { Router } from "express";
import { pingHandler } from "../controllers/ping.controller.ts";
import { pingSchema } from "../validators/ping.validator.ts";
import { validateRequestBody, validateQueryParams } from "../validators/index.ts";
const pingRouter = Router();

// pingRouter.get("/", validateRequestBody(pingSchema), pingHandler);

pingRouter.post("/", pingHandler);

pingRouter.get("/health", (req, res) => {
    return res.status(200).json({ message: "Server is healthy" });
} )

export default pingRouter;