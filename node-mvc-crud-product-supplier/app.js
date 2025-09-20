require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const swaggerJSDoc = require('swagger-jsdoc');

const supplierRoutes = require('./routes/supplierRoutes');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB...'))
  .catch(err => console.error(err));

const swaggerSpec = swaggerJSDoc({
  definition: { openapi: '3.0.0', info: { title: 'CRUD API', version: '1.0.0' }, servers: [{ url: 'http://localhost:' + PORT }] },
  apis: ['./routes/*.js']
});
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/suppliers', supplierRoutes);
app.use('/products', productRoutes);
app.get('/', (req, res) => res.redirect('/suppliers'));

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
