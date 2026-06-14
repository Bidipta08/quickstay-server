import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import hotelRoutes from './routes/hotelRoutes.js'
import bookingRoutes from './routes/bookingRoutes.js'
import stripeRoutes from './routes/stripeRoutes.js'
dotenv.config()

const app = express()

// Webhook MUST be before express.json()
app.use('/api/stripe/webhook', express.raw({ type: 'application/json' }))

app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Connected!'))
  .catch((err) => console.log('MongoDB Error:', err))

app.use('/api/hotels', hotelRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/stripe', stripeRoutes)

app.get('/', (req, res) => {
  res.send('Hotel Booking API is running!')
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))