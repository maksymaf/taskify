import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import todoRoutes from './routes/todoRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running!' });
});

async function main() {
    try{
        if (typeof MONGODB_URI === 'string'){
            await mongoose.connect(MONGODB_URI);
            console.log('Connected to MongoDB');
        }
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    }catch(error){
        console.error(`An error occured: ${(error as Error).message}`);
    }
}

main();
