const mongoose = require("mongoose");
const express = require("express");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const connectDB = require("./config/db");
const userRoutes = require("./route/userRoute");
const taskRoutes = require("./route/taskRoute");
const notificationRoutes = require("./route/notificationRoute");
const { notFound, errorHandler } = require("./middleware/errMiddleware");

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/user", userRoutes);
app.use("/task", taskRoutes);
app.use("/notification", notificationRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

connectDB();

mongoose.connection.once("open", () => {
  console.log("Database connected!");
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
