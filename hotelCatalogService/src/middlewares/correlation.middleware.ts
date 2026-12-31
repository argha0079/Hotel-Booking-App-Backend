import { v4 as uuidv4 } from "uuid";
import type { Request, Response, NextFunction } from "express";
import { asyncLocalStorage } from "../utils/helpers/request.helper.ts";

export const attachCorrelationMiddlware = (req: Request, res: Response, next: NextFunction) => {

    const correlationId = uuidv4();
    req.headers["x-correlation-id"] = correlationId;
    asyncLocalStorage.run({ correlationId }, () => {
        next();
    })

}