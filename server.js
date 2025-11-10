import express from "express";
import "dotenv/config";
import connectDB from "./config/dbConnect.js";
import cookieParser from "cookie-parser";
import requestLogger from "./middleware/requestLogger.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;
connectDB();

app.use(express.json());
app.use(requestLogger);
app.use(cookieParser());

app.use("/api/users", userRoutes);

app.listen(PORT, () => {
    console.log(`Server is listening to PORT ${PORT}`);
});