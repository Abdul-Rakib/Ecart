import { useState, useEffect, useContext } from 'react';
import { GlobalContext } from '../context/globalContext';
import axios from 'axios';
import { toast } from 'react-toastify';

export const useCart = () => {
    const { isLoggedIn } = useContext(GlobalContext);
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch cart
    const fetchCart = async () => {
        if (!isLoggedIn) return;

        setLoading(true);
        setError(null);

        try {
            const response = await axios.get('/api/cart');

            if (response.data.success) {
                setCart(response.data.data);
            } else {
                setError(response.data.msg || 'Failed to fetch cart');
            }
        } catch (err) {
            const msg = err.response?.data?.msg || 'Error fetching cart';
            setError(msg);
            console.error('Error fetching cart:', err);
        } finally {
            setLoading(false);
        }
    };

    // Add to cart
    const addToCart = async (productId, quantity = 1) => {
        if (!isLoggedIn) {
            toast.error('Please login to add items to cart');
            return false;
        }

        setLoading(true);

        try {
            const response = await axios.post('/api/cart', {
                productId,
                quantity,
            });

            if (response.data.success) {
                setCart(response.data.data);
                toast.success('Item added to cart!');
                return true;
            } else {
                toast.error(response.data.msg || 'Failed to add item to cart');
                return false;
            }
        } catch (err) {
            const msg = err.response?.data?.msg || 'Error adding item to cart';
            toast.error(msg);
            console.error('Error adding to cart:', err);
            return false;
        } finally {
            setLoading(false);
        }
    };

    // Update cart item
    const updateCartItem = async (itemId, quantity) => {
        setLoading(true);

        try {
            const response = await axios.put(`/api/cart/${itemId}`, {
                quantity,
            });

            if (response.data.success) {
                setCart(response.data.data);
                toast.success('Cart updated!');
                return true;
            } else {
                toast.error(response.data.msg || 'Failed to update cart');
                return false;
            }
        } catch (err) {
            const msg = err.response?.data?.msg || 'Error updating cart';
            toast.error(msg);
            console.error('Error updating cart:', err);
            return false;
        } finally {
            setLoading(false);
        }
    };

    // Remove from cart
    const removeFromCart = async (itemId) => {
        setLoading(true);

        try {
            const response = await axios.delete(`/api/cart/${itemId}`);

            if (response.data.success) {
                setCart(response.data.data);
                toast.success('Item removed from cart');
                return true;
            } else {
                toast.error(response.data.msg || 'Failed to remove item');
                return false;
            }
        } catch (err) {
            const msg = err.response?.data?.msg || 'Error removing item';
            toast.error(msg);
            console.error('Error removing from cart:', err);
            return false;
        } finally {
            setLoading(false);
        }
    };

    // Clear cart
    const clearCart = async () => {
        setLoading(true);

        try {
            const response = await axios.delete('/api/cart');

            if (response.data.success) {
                setCart(response.data.data);
                toast.success('Cart cleared');
                return true;
            } else {
                toast.error(response.data.msg || 'Failed to clear cart');
                return false;
            }
        } catch (err) {
            const msg = err.response?.data?.msg || 'Error clearing cart';
            toast.error(msg);
            console.error('Error clearing cart:', err);
            return false;
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isLoggedIn) {
            fetchCart();
        }
    }, [isLoggedIn]);

    return {
        cart,
        loading,
        error,
        fetchCart,
        addToCart,
        updateCartItem,
        removeFromCart,
        clearCart,
    };
};
