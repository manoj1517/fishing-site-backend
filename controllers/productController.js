const Product = require('../models/Product');

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
    try {
        const products = await Product.find({}).populate('collectionCategory brandCategory');
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('collectionCategory brandCategory');
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a product
// @route   POST /api/products // ADMIN ONLY
// @access  Private/Admin
const createProduct = async (req, res) => {
    try {
        const { 
            title, 
            brand, 
            description, 
            basePrice, 
            salePrice, 
            collectionCategory, 
            brandCategory, 
            stock, 
            images,
            specifications,
            labels,
            variants
        } = req.body;

        const product = new Product({
            title,
            brand,
            description,
            basePrice,
            salePrice: salePrice || null,
            collectionCategory: collectionCategory || null,
            brandCategory: brandCategory || null,
            stock: stock || 0,
            images: images || [],
            specifications: specifications || {},
            labels: labels || [],
            variants: variants || []
        });

        const createdProduct = await product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a product
// @route   PUT /api/products/:id // ADMIN ONLY
// @access  Private/Admin
const updateProduct = async (req, res) => {
    try {
        const { 
            title, 
            brand, 
            description, 
            basePrice, 
            salePrice, 
            collectionCategory, 
            brandCategory, 
            stock, 
            images,
            specifications,
            labels,
            variants
        } = req.body;

        const product = await Product.findById(req.params.id);

        if (product) {
            product.title = title || product.title;
            product.brand = brand || product.brand;
            product.description = description || product.description;
            product.basePrice = basePrice !== undefined ? basePrice : product.basePrice;
            product.salePrice = salePrice !== undefined ? salePrice : product.salePrice;
            
            if (collectionCategory !== undefined) product.collectionCategory = collectionCategory || null;
            if (brandCategory !== undefined) product.brandCategory = brandCategory || null;
            
            product.stock = stock !== undefined ? stock : product.stock;
            product.images = images !== undefined ? images : product.images;
            product.specifications = specifications !== undefined ? specifications : product.specifications;
            product.labels = labels !== undefined ? labels : product.labels;
            product.variants = variants !== undefined ? variants : product.variants;

            const updatedProduct = await product.save();
            res.json(updatedProduct);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id // ADMIN ONLY
// @access  Private/Admin
const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (product) {
            res.json({ message: 'Product removed' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
