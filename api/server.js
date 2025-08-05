import express from 'express';
import mongoose from 'mongoose';
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRoute from "./routes/auth.route.js";
import userRoute from "./routes/user.route.js";
import gigRoute from "./routes/gig.route.js";
import orderRoute from "./routes/order.route.js";
import messageRoute from "./routes/message.route.js";
import reviewRoute from "./routes/review.route.js";
import conversationRoute from "./routes/conversation.route.js"

dotenv.config();
const app = express ();

console.log("JWT_KEY from .env:", process.env.JWT_KEY);

mongoose.set('strictQuery', true);

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoute);
app.use("/api/users", userRoute);
app.use("/api/gigs", gigRoute);
app.use("/api/orders", orderRoute);
app.use("/api/messages", messageRoute);
app.use("/api/reviews", reviewRoute);
app.use("/api/conversations", conversationRoute);

app.use((err, req, res, next) => {
    const errorStatus = err.status || 500;
    const errMessage = err.message || "Something went wrong!";

    return res.status(errorStatus).send({
        success: false,
        status: errorStatus,
        message: errMessage,
        stack: process.env.NODE_ENV === "development" ? err.stack : undefined, 
    });
});

const connect = async () => {
  try {
    await mongoose.connect(process.env.MONGO);
    console.log("Connected to mongoDB!");
  } catch (error) {
    console.log(error);
  }
};

app.listen(8800, ()=> {
    connect();
    console.log("Backend is running!");
});