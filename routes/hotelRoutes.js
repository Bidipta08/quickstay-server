import express from 'express'
import Hotel from '../models/Hotel.js'

const router = express.Router()

// Get all hotels
router.get('/', async (req, res) => {
  try {
    const hotels = await Hotel.find()
    res.json({ success: true, hotels })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
})

// Get single hotel
router.get('/:id', async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id)
    res.json({ success: true, hotel })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
})

// Search hotels by city
router.get('/search/:city', async (req, res) => {
  try {
    const hotels = await Hotel.find({
      city: { $regex: req.params.city, $options: 'i' }
    })
    res.json({ success: true, hotels })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
})

export default router