import express from "express";
import cors from "cors";

const app = express();

// 1. Middlewares
app.use(cors()); // Allow frontend (website & admin) to call this backend
app.use(express.json()); // Allow backend to read JSON data from requests

// 2. Test / Health-check route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Jewellery Website API is running!",
  });
});

export default app;