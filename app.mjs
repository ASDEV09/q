import express from 'express';
import mongoose from 'mongoose';
import productRouter from './routes/productRoutes.mjs';
import userRouter from './routes/userRoute.mjs';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// MongoDB connection
async function main() {
    try {
        await mongoose.connect(process.env.MONOGO_URI);
        console.log('MongoDB Connected');
    } catch (err) {
        console.error('Error connecting to MongoDB:', err);
    }
}

main();

// Routes
app.use('/products', productRouter);
app.use('/users', userRouter);

app.post('/newcontact', (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    res.json({ success: true, name, email, message });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
