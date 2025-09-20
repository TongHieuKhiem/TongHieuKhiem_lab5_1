const express = require('express');
const router = express.Router();
const Supplier = require('../models/Supplier');

/**
 * @swagger
 * tags:
 *   name: Suppliers
 *   description: Supplier management
 */

/**
 * @swagger
 * /suppliers/api:
 *   get:
 *     summary: Get all suppliers
 *     tags: [Suppliers]
 *     responses:
 *       200:
 *         description: List of suppliers
 */
router.get('/api', async (req, res) => {
  const suppliers = await Supplier.find();
  res.json(suppliers);
});

/**
 * @swagger
 * /suppliers/api:
 *   post:
 *     summary: Create a new supplier
 *     tags: [Suppliers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Supplier'
 *     responses:
 *       201:
 *         description: Supplier created
 */
router.post('/api', async (req, res) => {
  try {
    const supplier = new Supplier(req.body);
    await supplier.save();
    res.status(201).json(supplier);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * @swagger
 * /suppliers/api/{id}:
 *   put:
 *     summary: Update supplier by ID
 *     tags: [Suppliers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Supplier'
 *     responses:
 *       200:
 *         description: Supplier updated
 */
router.put('/api/:id', async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!supplier) return res.status(404).json({ message: 'Supplier not found' });
    res.json(supplier);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * @swagger
 * /suppliers/api/{id}:
 *   delete:
 *     summary: Delete supplier by ID
 *     tags: [Suppliers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Supplier deleted
 */
router.delete('/api/:id', async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndDelete(req.params.id);
    if (!supplier) return res.status(404).json({ message: 'Supplier not found' });
    res.json({ message: 'Deleted', supplier });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ==== EJS Routes ====

// Index
router.get('/', async (req, res) => {
  const suppliers = await Supplier.find();
  res.render('suppliers/index', { suppliers });
});

// New
router.get('/new', (req, res) => {
  res.render('suppliers/new');
});

// Create
router.post('/', async (req, res) => {
  try {
    const supplier = new Supplier(req.body);
    await supplier.save();
    res.redirect('/suppliers');
  } catch (err) {
    res.status(400).send(err.message);
  }
});

// Edit
router.get('/edit/:id', async (req, res) => {
  const supplier = await Supplier.findById(req.params.id);
  if (!supplier) return res.redirect('/suppliers');
  res.render('suppliers/edit', { supplier });
});

// Update
router.post('/edit/:id', async (req, res) => {
  await Supplier.findByIdAndUpdate(req.params.id, req.body, { runValidators: true });
  res.redirect('/suppliers');
});

// Delete
router.post('/delete/:id', async (req, res) => {
  await Supplier.findByIdAndDelete(req.params.id);
  res.redirect('/suppliers');
});

module.exports = router;
