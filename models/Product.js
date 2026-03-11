const mongoose = require('mongoose');

// Define a schema for product reviews (reusing if it was in the original)
const reviewSchema = new mongoose.Schema({
    name: { type: String, required: true },
    rating: { type: Number, required: true },
    comment: { type: String, required: true },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    }
}, { timestamps: true });

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    brand: { type: String, required: true, default: 'Generic' },
    description: { type: String, required: true },
    basePrice: { type: Number, required: true },
    salePrice: { type: Number }, // Optional, if on sale
    images: [{ type: String }],
    collectionCategory: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: false // Temporarily false until categories are fully populated
    },
    brandCategory: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: false
    },
    stock: { type: Number, required: true, default: 0 },
    specifications: {
        type: Map,
        of: String // e.g., "Gear Ratio": "6.2:1"
    },
    labels: [{ type: String }], // e.g., "New", "Sale"
    variants: [{
        size: String,
        color: String,
        sku: String,
        priceAdjustment: { type: Number, default: 0 },
        stock: { type: Number, default: 0 }
    }],
    reviews: [reviewSchema],
    rating: { type: Number, required: true, default: 0 },
    numReviews: { type: Number, required: true, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
