import Cart from '../models/cart.js';
import Product from '../models/product.js';
import Order from '../models/order.js';

const generateOrderId = () => {
    const date = new Date();
    const yy = String(date.getFullYear()).slice(-2);
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const datePart = yy + mm + dd;

    const randomPart = Math.random()
        .toString(36)
        .substr(2, 6)
        .toUpperCase();

    return 'ORD' + datePart + randomPart;
};

export const getCart = async (req, res) => {
    try {
        const userId = req.user._id;

        let cart = await Cart.findOne({ userId }).populate('items.productId');

        if (!cart) {
            cart = new Cart({ userId, items: [] });
            await cart.save();
        }

        res.status(200).json({
            success: true,
            msg: 'Cart retrieved successfully',
            data: cart,
        });

    } catch (err) {
        console.error('Error fetching cart:', err);
        res.status(500).json({ success: false, msg: 'Internal server error' });
    }
};

export const addToCart = async (req, res) => {
    try {
        const userId = req.user._id;
        const { productId, quantity = 1 } = req.body;

        if (!productId) {
            return res.status(400).json({ success: false, msg: 'Product ID is required' });
        }

        if (quantity < 1) {
            return res.status(400).json({ success: false, msg: 'Quantity must be at least 1' });
        }

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({ success: false, msg: 'Product not found' });
        }

        if (!product.isActive) {
            return res.status(400).json({ success: false, msg: 'Product is not available' });
        }

        if (product.stock < quantity) {
            return res.status(400).json({
                success: false,
                msg: `Only ${product.stock} items available in stock`
            });
        }

        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = new Cart({ userId, items: [] });
        }

        const existingItemIndex = cart.items.findIndex(
            item => item.productId.toString() === productId
        );

        if (existingItemIndex > -1) {
            const newQuantity = cart.items[existingItemIndex].quantity + quantity;

            if (product.stock < newQuantity) {
                return res.status(400).json({
                    success: false,
                    msg: `Only ${product.stock} items available in stock`
                });
            }

            cart.items[existingItemIndex].quantity = newQuantity;
        } else {
            cart.items.push({
                productId: product._id,
                quantity,
                price: product.price,
            });
        }

        await cart.save();
        await cart.populate('items.productId');

        res.status(200).json({
            success: true,
            msg: 'Item added to cart successfully',
            data: cart,
        });

    } catch (err) {
        console.error('Error adding to cart:', err);
        res.status(500).json({ success: false, msg: 'Internal server error' });
    }
};

export const updateCartItem = async (req, res) => {
    try {
        const userId = req.user._id;
        const { itemId } = req.params;
        const { quantity } = req.body;

        if (!quantity || quantity < 1) {
            return res.status(400).json({ success: false, msg: 'Valid quantity is required' });
        }

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({ success: false, msg: 'Cart not found' });
        }

        const itemIndex = cart.items.findIndex(item => item._id.toString() === itemId);

        if (itemIndex === -1) {
            return res.status(404).json({ success: false, msg: 'Item not found in cart' });
        }

        const product = await Product.findById(cart.items[itemIndex].productId);

        if (product.stock < quantity) {
            return res.status(400).json({
                success: false,
                msg: `Only ${product.stock} items available in stock`
            });
        }

        cart.items[itemIndex].quantity = quantity;
        await cart.save();
        await cart.populate('items.productId');

        res.status(200).json({
            success: true,
            msg: 'Cart updated successfully',
            data: cart,
        });

    } catch (err) {
        console.error('Error updating cart:', err);
        res.status(500).json({ success: false, msg: 'Internal server error' });
    }
};

export const removeFromCart = async (req, res) => {
    try {
        const userId = req.user._id;
        const { itemId } = req.params;

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({ success: false, msg: 'Cart not found' });
        }

        const itemIndex = cart.items.findIndex(item => item._id.toString() === itemId);

        if (itemIndex === -1) {
            return res.status(404).json({ success: false, msg: 'Item not found in cart' });
        }

        cart.items.splice(itemIndex, 1);
        await cart.save();
        await cart.populate('items.productId');

        res.status(200).json({
            success: true,
            msg: 'Item removed from cart successfully',
            data: cart,
        });

    } catch (err) {
        console.error('Error removing from cart:', err);
        res.status(500).json({ success: false, msg: 'Internal server error' });
    }
};

export const clearCart = async (req, res) => {
    try {
        const userId = req.user._id;

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({ success: false, msg: 'Cart not found' });
        }

        cart.items = [];
        await cart.save();

        res.status(200).json({
            success: true,
            msg: 'Cart cleared successfully',
            data: cart,
        });

    } catch (err) {
        console.error('Error clearing cart:', err);
        res.status(500).json({ success: false, msg: 'Internal server error' });
    }
};

export const checkout = async (req, res) => {
    try {
        const userId = req.user._id;
        const { customerName, customerEmail } = req.body;

        if (!customerName || !customerEmail) {
            return res.status(400).json({
                success: false,
                msg: 'Customer name and email are required'
            });
        }

        const cart = await Cart.findOne({ userId }).populate('items.productId');

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ success: false, msg: 'Cart is empty' });
        }

        // Validate stock availability
        for (const item of cart.items) {
            if (!item.productId.isActive) {
                return res.status(400).json({
                    success: false,
                    msg: `Product ${item.productId.name} is no longer available`
                });
            }

            if (item.productId.stock < item.quantity) {
                return res.status(400).json({
                    success: false,
                    msg: `Insufficient stock for ${item.productId.name}`
                });
            }
        }

        const orderItems = cart.items.map(item => ({
            productId: item.productId._id,
            name: item.productId.name,
            quantity: item.quantity,
            price: item.price,
        }));

        const order = new Order({
            orderId: generateOrderId(),
            userId,
            customerName,
            customerEmail,
            items: orderItems,
            totalAmount: cart.totalAmount,
            totalItems: cart.totalItems,
        });

        await order.save();

        // Update product stock
        for (const item of cart.items) {
            await Product.findByIdAndUpdate(
                item.productId._id,
                { $inc: { stock: -item.quantity } }
            );
        }

        // Clear cart
        cart.items = [];
        await cart.save();

        res.status(200).json({
            success: true,
            msg: 'Order placed successfully',
            data: {
                orderId: order.orderId,
                totalAmount: order.totalAmount,
                totalItems: order.totalItems,
                orderDate: order.createdAt,
                items: order.items,
            },
        });

    } catch (err) {
        console.error('Error during checkout:', err);
        res.status(500).json({ success: false, msg: 'Internal server error' });
    }
};

export const getOrders = async (req, res) => {
    try {
        const userId = req.user._id;

        const orders = await Order.find({ userId })
            .sort({ createdAt: -1 })
            .populate('items.productId');

        res.status(200).json({
            success: true,
            msg: 'Orders retrieved successfully',
            data: orders,
        });

    } catch (err) {
        console.error('Error fetching orders:', err);
        res.status(500).json({ success: false, msg: 'Internal server error' });
    }
};

export const getOrderById = async (req, res) => {
    try {
        const userId = req.user._id;
        const { orderId } = req.params;

        const order = await Order.findOne({ orderId, userId })
            .populate('items.productId');

        if (!order) {
            return res.status(404).json({ success: false, msg: 'Order not found' });
        }

        res.status(200).json({
            success: true,
            msg: 'Order retrieved successfully',
            data: order,
        });

    } catch (err) {
        console.error('Error fetching order:', err);
        res.status(500).json({ success: false, msg: 'Internal server error' });
    }
};
