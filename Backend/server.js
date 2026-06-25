require('dotenv').config()
const express = require('express');
const cors = require('cors')
const connectDb = require('./db/connectDb');
const productRoutes = require('./routes/productRoutes');
const app = express();
connectDb()
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
    optionsSuccessStatus:200,
}));
app.use(express.json())
app.use('/products', productRoutes)
app.listen(3000, () => { console.log("server running");
})

//76TADknyPuyWHknv
//mongodb+srv://mithlageta_db_user:76TADknyPuyWHknv@cluster0.tqq5rre.mongodb.net/?appName=Cluster0