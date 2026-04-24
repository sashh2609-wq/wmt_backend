const mongoose = require('mongoose')

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI

  if (!mongoUri) {
    throw new Error(
      'MONGO_URI is missing. Add your MongoDB Atlas connection string to backend/.env.',
    )
  }

  const connection = await mongoose.connect(mongoUri, {
    dbName: process.env.MONGO_DB_NAME || undefined,
  })

  console.log(`MongoDB connected: ${connection.connection.host}`)
}

module.exports = connectDB
