const Supplier = require('../models/Supplier');

// Lấy danh sách
exports.listSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find();
    res.json(suppliers);
  } catch (err) {
    res.status(500).send(err.message);
  }
};

// Tạo mới
exports.createSupplier = async (req, res) => {
  try {
    const supplier = new Supplier(req.body);
    await supplier.save();
    res.status(201).json(supplier);
  } catch (err) {
    res.status(400).send(err.message);
  }
};

// Cập nhật
exports.updateSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!supplier) return res.status(404).send('Supplier not found');
    res.json(supplier);
  } catch (err) {
    res.status(400).send(err.message);
  }
};

// Xóa
exports.deleteSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.findByIdAndDelete(req.params.id);
    if (!supplier) return res.status(404).send('Supplier not found');
    res.json({ message: 'Supplier deleted' });
  } catch (err) {
    res.status(400).send(err.message);
  }
};
