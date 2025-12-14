import app from "./app";
import { Config } from "./config/index";
import { logger } from "./config/logger";

console.log(Config.PORT);

const startServer = () => {
  const PORT = Config.PORT;
  try {
    app.listen(PORT, () => {
      logger.info(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};
startServer();
