import express from "express";
import { serverConfig } from "./config/index.ts";
import pingRouter from "./routers/ping.router.ts";
import apiRouter from "./routers/api.router.ts";
import logger from "./config/logger.config.ts";
import { attachCorrelationMiddlware } from "./middlewares/correlation.middleware.ts";
import { appErrorHandler, genericErrorHandler } from "./middlewares/error.middleware.ts";
import sequelize from "./db/models/sequelize.ts";
const app = express();

app.use(express.json());

app.use(attachCorrelationMiddlware);

app.use("/ping", pingRouter);
app.use("/api", apiRouter);
app.use(appErrorHandler);
app.use(genericErrorHandler);

app.listen(serverConfig.PORT, async() => {
    logger.info(`Server is running on port ${serverConfig.PORT}`);
    await sequelize.authenticate();
    logger.info(`[Database]: Connection Established successfully`);
})