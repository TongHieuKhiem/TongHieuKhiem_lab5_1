const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

// List all products
exports.listProducts = async (req, res) => {
  try {
    const products = await Product.find().populate('supplierId');
    res.render('products/index', { products });
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// Show form to create new product
exports.showNewForm = async (req, res) => {
  const suppliers = await Supplier.find();
  res.render('products/new', { suppliers });
};

// Create new product
exports.createProduct = async (req, res) => {
  try {
    const { name, price, quantity, supplierId } = req.body;
    await Product.create({ name, price, quantity, supplierId });
    res.redirect('/products');
  } catch (err) {
    res.status(400).send(err.message);
  }
};

// Show form to edit product
exports.showEditForm = async (req, res) => {
  const product = await Product.findById(req.params.id);
  const suppliers = await Supplier.find();
  res.render('products/edit', { product, suppliers });
};

// Update product
exports.updateProduct = async (req, res) => {
  const { name, price, quantity, supplierId } = req.body;
  await Product.findByIdAndUpdate(req.params.id, { name, price, quantity, supplierId });
  res.redirect('/products');
};

// Delete product
exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.redirect('/products');
};
