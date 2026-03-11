const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    slug: {
        type: String,
        required: true,
        unique: true
    },
    iconImage: {
        type: String // URL to an icon/image
    },
    type: {
        type: String,
        enum: ['collection', 'brand'],
        default: 'collection',
        required: true
    },
    parentCategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        default: null // null means it is a top-level category
    }
}, { timestamps: true });

// Pre-validate hook to generate slug if not provided, before required validation runs
categorySchema.pre('validate', function() {
    if (!this.slug && this.name) {
        this.slug = this.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    }
});

module.exports = mongoose.model('Category', categorySchema);
