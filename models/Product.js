const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    sellerId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    },
    productName: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    imageUrl: {
        type: String,
        default: 'https://images.unsplash.com/photo-1590483448135-2aa31ac447ed?q=80&w=300&auto=format&fit=crop'
    }
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
module.exports = Product;
