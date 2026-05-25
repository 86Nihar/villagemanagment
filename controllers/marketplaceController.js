const Product = require('../models/Product');

module.exports.getMarketplace = async (req, res) => {
    const products = await Product.find({}).populate('sellerId', 'name');
    res.render('marketplace/marketplace', { products, user: req.user });
}

module.exports.getProduct = async (req, res) => {
    const product = await Product.findById(req.params.id).populate('sellerId', 'name');
    res.render('marketplace/productDetails', { product, user: req.user });
}

module.exports.postProduct = async (req, res) => {
    try {
        await Product.create({
            sellerId: req.user._id,
            productName: req.body.productName,
            price: req.body.price,
            description: req.body.description,
            imageUrl: req.body.imageUrl || 'https://images.unsplash.com/photo-1590483448135-2aa31ac447ed?q=80&w=300&auto=format&fit=crop'
        });
        res.redirect('/marketplace');
    } catch (err) {
        res.status(400).send("Error creating product");
    }
}

module.exports.deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (err) {
        res.status(400).json({ error: 'Error deleting' });
    }
}
