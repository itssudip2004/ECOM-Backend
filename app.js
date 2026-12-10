const express = require("express");
const cors = require("cors");
const cookieParser=require("cookie-parser")

const userRoute = require("./routes/userRoutes");
const productRoute = require("./routes/productRoute");
const errorController = require("./controllers/errorController");
const cartRoute = require("./routes/cartRoute");


const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());
app.use(cookieParser())

app.get("/", (req, res) => {
  res.send("Hello from the backend");
});
app.use("/api/v1/users", userRoute);
app.use("/api/v1/products", productRoute);
app.use("/api/v1/cart", cartRoute);
//Global error handler
app.use(errorController);

module.exports = app;
