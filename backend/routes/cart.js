import express from 'express';
import {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    checkout,
    getOrders,
    getOrderById
} from '../controllers/cart.js';
import { verifyToken } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', verifyToken, getCart);
router.post('/', verifyToken, addToCart);
router.put('/:itemId', verifyToken, updateCartItem);
router.delete('/:itemId', verifyToken, removeFromCart);
router.delete('/', verifyToken, clearCart);
router.post('/checkout', verifyToken, checkout);
router.get('/orders/all', verifyToken, getOrders);
router.get('/orders/:orderId', verifyToken, getOrderById);

export default router;
