const express = require('express');
const dotenv = require('dotenv').config();
const mongoose = require('mongoose');
const userRoutes = require('./routes/userRoutes');

const PORT = process.env.PORT || 5000;


const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

connectDB();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));


app.use('/api/users', userRoutes);

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));