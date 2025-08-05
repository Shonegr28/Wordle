require('dotenv').config(); //loads environment variables from .env file

const express = require('express'); //Import Express framework into create web server
const mongoose = require('mongoose');   //Import mongoose to connect with MongoDB
const cors = require('cors');   //Import CORS middleware to allow cross-origin requests (frontend can call backend)

const app= express();   //Create an express application instance

const corsOptions = {
    origin: ['http://localhost:5173', 'http://localhost:3000'], //Allow these origins
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],   //Allow these HTTP methods
    allowedHeaders: ['Content-Type', 'Authorization'],   //Alow these header
    credentials: true   //Allow credentials (cookies, authorization header, etc.)

};

app.use(cors(corsOptions));  //Use CORS middleware with specific configuration
app.use(express.json());    //Middleware to parse incoming JSON request and make the data available in req.body

mongoose.connect(process.env.MONGO_URI) //Connect to MongoDB database using the connection string from the env
.then(() => console.log('MongoDB connected'))   //Log success message on connection
.catch(err => console.error('MonogoDB connection error:', err));    //Log error if connection fail

const wordSchema = new mongoose.Schema({
    word: { type: String, required: true}
});

const Word = mongoose.model('Word', wordSchema);

app.get('/api/word', async (req, res) => {
    try {
        const [randomWord] = await Word.aggregate([{ $sample: { size: 1 }}]);
        if (!randomWord) return res.status(404).json({ message: 'No words found'});

        res.json(randomWord);
    } catch(error){
        res.status(500).json({ error: 'Server error fetching word' });
    }

});

app.get('/api/test', (req, res) => {
    res.json ({ message: 'Backend server is running!'});
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));



