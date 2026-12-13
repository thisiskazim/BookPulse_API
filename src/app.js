const express = require("express");
const itemRoutes = require("./routes/itemRoutes");
const loggerMiddleware = require("./middlewares/loggerMiddleware");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(loggerMiddleware);
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "BookPulse REST API çalışıyor."
  });
});

app.use("/items", itemRoutes);

app.use((req, res, next) => {
  const error = new Error("Endpoint bulunamadı.");
  error.status = 404;
  next(error);
});

app.use(errorHandler);

module.exports = app;