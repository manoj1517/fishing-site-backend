const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    customer: {
        email: { type: String, required: true },
        firstName: { type: String, required: true },
        lastName: { type: String, required: true },
        address: { type: String, required: true },
        city: { type: String, required: true },
        postalCode: { type: String, required: true }
    },
    items: [
        {
            product: { 
                type: mongoose.Schema.Types.ObjectId, 
                ref: 'Product',
                required: true 
            },
            variant: { type: mongoose.Schema.Types.Mixed }, // Store the specific selected variant snapshot
            quantity: { type: Number, required: true },
            priceAtPurchase: { type: Number, required: true } // Snapshot of the price to prevent historical changes
        }
    ],
    totalAmount: { type: Number, required: true },
    status: { 
        type: String, 
        enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
        default: 'Pending'
    },
    paymentMethod: { type: String, default: 'Credit Card' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
