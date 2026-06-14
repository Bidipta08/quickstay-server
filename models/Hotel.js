import mongoose from 'mongoose'

const hotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  pricePerNight: { type: Number, required: true },
  images: [String],
  amenities: [String],
  rating: { type: Number, default: 4.5 },
  isBestSeller: { type: Boolean, default: false },
}, { timestamps: true })

export default mongoose.model('Hotel', hotelSchema)