import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import type { HttpError } from "http-errors";
import { logger } from "./config/logger";
import createHttpError from "http-errors";

const app = express();

app.get("/", (req, res, next) => {
  const err = createHttpError(404, "Not Found Example");
  next(err);
  res.send("Hello, World!");
});

app.use((err: HttpError, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  const status = err.status || 500;

  res.status(status).json({
    error: [
      {
        type: err.name,
        msg: err.message || "Internal Server Error",
        status,
        path: "",
        location: "",
      },
    ],
  });
});

export default app;
