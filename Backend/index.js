import mongoose from "mongoose";
import app from "./app.js";
import connectDB from "./Db/db.js";

connectDB();
const PORT = 4000;

app.listen(PORT, () => {
  console.log("Server is running on localhost:4000");
});

