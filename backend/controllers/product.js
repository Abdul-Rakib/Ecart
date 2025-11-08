import Product from '../models/product.js';

export const getAllProducts = async (req, res) => {
    try {
        const { category, search, sortBy = 'createdAt', order = 'desc' } = req.query;

        // Build filter
        const filter = { isActive: true };

        if (category) {
            filter.category = category;
        }

        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
            ];
        }

        // Build sort
        const sortOrder = order === 'asc' ? 1 : -1;
        const sortOptions = { [sortBy]: sortOrder };

        const products = await Product.find(filter).sort(sortOptions);

        res.status(200).json({
            success: true,
            msg: 'Products retrieved successfully',
            data: products,
        });

    } catch (err) {
        console.error('Error fetching products:', err);
        res.status(500).json({ success: false, msg: 'Internal server error' });
    }
};

export const getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({ success: false, msg: 'Product not found' });
        }

        res.status(200).json({
            success: true,
            msg: 'Product retrieved successfully',
            data: product,
        });

    } catch (err) {
        console.error('Error fetching product:', err);
        res.status(500).json({ success: false, msg: 'Internal server error' });
    }
};

export const getCategories = async (req, res) => {
    try {
        const categories = await Product.distinct('category', { isActive: true });

        res.status(200).json({
            success: true,
            msg: 'Categories retrieved successfully',
            data: categories,
        });

    } catch (err) {
        console.error('Error fetching categories:', err);
        res.status(500).json({ success: false, msg: 'Internal server error' });
    }
};
