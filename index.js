import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import expenseRoute from './routes/expense.route.js';
import categoryRoute from './routes/category.route.js';

dotenv.config()
const app = express()

// middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Enable CORS - Allow all origins
app.use(cors());

// routes
app.use("/api/expenses", expenseRoute)
app.use("/api/categories", categoryRoute)

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected!'));