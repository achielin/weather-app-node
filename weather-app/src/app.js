require('dotenv').config()
const express = require('express')
const app = express()

const connectDB = require('./config/db');
connectDB()

app.use(express.json())

const weatherRoutes = require('./routes/weather.routes')
const favoritesRoutes =require('./routes/favorites.routes')
const historyRoutes = require('./routes/history.routes')
const authRoutes = require('./routes/auth.routes');




app.use('/api/weather',weatherRoutes)
app.use('/',historyRoutes)

app.use('/api/favorites', require('./routes/favorite.routes'))

app.use('/', authRoutes);
const errorHandler = require('./middleware/errorHandler')
app.use(errorHandler)

const PORT = 3000
app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`)
})