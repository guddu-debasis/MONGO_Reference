import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import userRoutes from "./routes/UserRoutes.js";

dotenv.config();
connectDB();


const app = express();
app.use(express.json());

app.use("/api/users", userRoutes);


app.listen(process.env.PORT, () => {
  console.log('Server is running on port 5000');
});