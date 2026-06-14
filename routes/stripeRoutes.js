import express from 'express'
import Stripe from 'stripe'
import Booking from '../models/Booking.js'
import dotenv from 'dotenv'
dotenv.config()

const router = express.Router()
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

// Create checkout session
router.post('/create-checkout', async (req, res) => {
  try {
    const { hotelId, userId, checkIn, checkOut, guests, totalPrice, hotelName } = req.body

    const booking = await Booking.create({
      hotel: hotelId,
      userId,
      checkIn,
      checkOut,
      guests,
      totalPrice,
      isPaid: false
    })

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'usd',
          product_data: { name: hotelName },
          unit_amount: totalPrice * 100,
        },
        quantity: 1,
      }],
      mode: 'payment',
      success_url: `http://localhost:5173/my-bookings`,
      cancel_url: `http://localhost:5173/hotel/${hotelId}`,
      metadata: { bookingId: booking._id.toString() }
    })

    res.json({ success: true, url: session.url })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
})

// Webhook
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature']
  let event

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    )
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`)
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object
    const bookingId = session.metadata.bookingId
    await Booking.findByIdAndUpdate(bookingId, { isPaid: true })
    console.log('✅ Booking marked as paid:', bookingId)
  }

  res.json({ received: true })
})

export default router