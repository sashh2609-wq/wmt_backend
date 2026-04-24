const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

const connectDB = require('./config/db')
const productRoutes = require('./routes/productRoutes')

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const frontendUrl =
  process.env.FRONTEND_URL || process.env.CLIENT_URL || 'http://localhost:5173'

app.use(
  cors({
    origin: frontendUrl,
  }),
)
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/products', productRoutes)

app.use((err, _req, res, _next) => {
  console.error(err)

  const statusCode = err.name === 'ValidationError' ? 400 : 500

  res.status(statusCode).json({
    message: err.message || 'Something went wrong on the server.',
  })
})

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
    })
  })
  .catch((error) => {
    console.error(`Failed to connect to MongoDB Atlas: ${error.message}`)
    process.exit(1)
  })
