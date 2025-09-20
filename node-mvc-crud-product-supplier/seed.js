require('dotenv').config();
const mongoose = require('mongoose');
const Supplier = require('./models/Supplier');
const Product = require('./models/Product');

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB for seeding...'))
  .catch(err => console.error(err));

async function seed() {
  await Supplier.deleteMany();
  await Product.deleteMany();

  const suppliers = await Supplier.insertMany([
    { name: 'Nhà cung cấp A', address: '123 Đường ABC', phone: '0987654321' },
    { name: 'Nhà cung cấp B', address: '456 Đường XYZ', phone: '0912345678' },
    { name: 'Nhà cung cấp C', address: '789 Đường QWE', phone: '0901122334' }
  ]);

  await Product.insertMany([
    { name: 'Sản phẩm 1', price: 100, quantity: 50, supplierId: suppliers[0]._id },
    { name: 'Sản phẩm 2', price: 200, quantity: 30, supplierId: suppliers[1]._id },
    { name: 'Sản phẩm 3', price: 150, quantity: 20, supplierId: suppliers[2]._id }
  ]);

  console.log('Seeding done!');
  process.exit();
}

seed();
