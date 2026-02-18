require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env"),
});

const createServer = require("./utils/server");
const logger = require("./utils/logger");
const connect = require("./utils/connect");

const app = createServer();
const PORT = process.env.PORT || 5000;

const init = async () => {
  try {
    await connect.connectDatabase();
    app.listen(PORT, () => {
      logger.info(`Server is listening on PORT: ${PORT} 👂 ⬅`);
    });
  } catch (err) {
    await connect.closeConnection();
    logger.error("Error encountered", err);
  }
};

init();