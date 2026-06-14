import express from 'express'
import Booking from '../models/Booking.js'

const router = express.Router()

// Create booking
router.post('/', async (req, res) => {
  try {
    const booking = await Booking.create(req.body)
    res.json({ success: true, booking })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
})

// Get user bookings
router.get('/user/:userId', async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId })
      .populate('hotel')
    res.json({ success: true, bookings })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
})

export default router