import { configDotenv } from "dotenv";
import express, { json } from "express";
import bookRouter from "./routes/books.js";
import cartRouter from "./routes/carts.js";
import deliveryRouter from "./routes/deliveries.js";
import likeRouter from "./routes/likes.js";
import orderRouter from "./routes/orders.js";
import userRouter from "./routes/users.js";

configDotenv();

const app = express();

app.use(json());

app.use("/users", userRouter);
app.use("/books", bookRouter);
app.use("/likes", likeRouter);
app.use("/carts", cartRouter);
app.use("/orders", orderRouter);
app.use("/deliveries", deliveryRouter);

app.listen(process.env.PORT || 3000);
