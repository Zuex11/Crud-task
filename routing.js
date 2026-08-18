const { createProduct, editProduct, deleteProduct, retrieveAll, retrievebyID } = require('./crud');
const express = require('express')
const router = express.Router()
router.get('/', (req, res) => {
    res.json(retrieveAll());
});

router.get('/:id', (req, res) => {
    const product = retrievebyID(Number(req.params.id));
    if (product) res.json(product);
    else res.status(404).json({ message: "Product not found" });
});

router.post('/', (req, res) => {
    const { id, name, desc, price } = req.body;
    const product = createProduct(id, name, desc, price);
    res.status(201).json(product);
});

router.put('/:id', (req, res) => {
    const { name, desc, price } = req.body;
    const updated = editProduct(Number(req.params.id), name, desc, price);
    if (updated) res.json(updated);
    else res.status(404).json({ message: "Product not found" });
});

router.delete('/:id', (req, res) => {
    const ok = deleteProduct(Number(req.params.id));
    if (ok) res.json({ message: "Product deleted" });
    else res.status(404).json({ message: "Product not found" });
});
module.exports = router;
