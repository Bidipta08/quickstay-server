import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Hotel from './models/Hotel.js'
dotenv.config()

const hotels = [
  { name: "Urbanza Suites", address: "Main Road 123 Street, 23 Colony", city: "Mumbai", pricePerNight: 399, rating: 4.5, isBestSeller: true, amenities: ["WiFi", "Pool", "Gym", "Spa"], images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400"] },
  { name: "The Grand Palace", address: "45 Palace Road, City Center", city: "Delhi", pricePerNight: 299, rating: 4.3, isBestSeller: false, amenities: ["WiFi", "Restaurant", "Parking"], images: ["https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400"] },
  { name: "Ocean View Resort", address: "Beach Road, Seafront", city: "Goa", pricePerNight: 249, rating: 4.7, isBestSeller: true, amenities: ["WiFi", "Pool", "Beach Access", "Bar"], images: ["https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400"] },
  { name: "Mountain Retreat", address: "Hill Station, Top View", city: "Shimla", pricePerNight: 199, rating: 4.2, isBestSeller: false, amenities: ["WiFi", "Fireplace", "Trekking"], images: ["https://images.unsplash.com/photo-1551882547-ff40c4a49e6f?w=400"] },
  { name: "City Lights Hotel", address: "Downtown, Central Square", city: "Bangalore", pricePerNight: 349, rating: 4.6, isBestSeller: true, amenities: ["WiFi", "Gym", "Restaurant", "Bar"], images: ["https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=400"] },
]

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    await Hotel.deleteMany()
    await Hotel.insertMany(hotels)
    console.log('Hotels seeded successfully!')
    process.exit()
  })
  .catch(err => console.log(err))