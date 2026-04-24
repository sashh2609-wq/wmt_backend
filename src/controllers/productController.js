const Product = require('../models/Product')

const getProducts = async (_req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 })
    res.json(products)
  } catch (error) {
    next(error)
  }
}

const createProduct = async (req, res, next) => {
  try {
    const product = await Product.create({
      ...req.body,
      price: Number(req.body.price),
    })

    res.status(201).json(product)
  } catch (error) {
    next(error)
  }
}

module.exports = {
  getProducts,
  createProduct,
}
