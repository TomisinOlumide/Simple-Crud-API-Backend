import express from "express";
import mongoose from "mongoose";
import Product from "./models/product.model.js";
import productRoute from "./routes/product.route.js";
const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.listen(3010, () => {
  console.log("Server is running on port 3010");
});

//route
app.use("/api/products", productRoute);



app.get("/", (req, res) => {
  res.send("Hello from Node API");
});


process.loadEnvFile();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to database!"))
  .catch((err) => console.log("Connection failed!", err));
