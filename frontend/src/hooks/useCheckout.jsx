import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

export const useCheckout = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [orderReceipt, setOrderReceipt] = useState(null);

    // Checkout
    const checkout = async (customerName, customerEmail) => {
        if (!customerName || !customerEmail) {
            toast.error('Please provide your name and email');
            return { success: false, error: 'Missing information' };
        }

        setLoading(true);
        setError(null);

        try {
            const response = await axios.post('/api/cart/checkout', {
                customerName,
                customerEmail,
            });

            if (response.data.success) {
                setOrderReceipt(response.data.data);
                toast.success('Order placed successfully!');
                return { success: true, data: response.data.data };
            } else {
                toast.error(response.data.msg || 'Checkout failed');
                setError(response.data.msg);
                return { success: false, error: response.data.msg };
            }
        } catch (err) {
            const msg = err.response?.data?.msg || 'Error during checkout';
            toast.error(msg);
            setError(msg);
            console.error('Error during checkout:', err);
            return { success: false, error: msg };
        } finally {
            setLoading(false);
        }
    };

    // Get orders
    const fetchOrders = async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await axios.get('/api/cart/orders/all');

            if (response.data.success) {
                return response.data.data;
            } else {
                setError(response.data.msg || 'Failed to fetch orders');
                return [];
            }
        } catch (err) {
            const msg = err.response?.data?.msg || 'Error fetching orders';
            setError(msg);
            console.error('Error fetching orders:', err);
            return [];
        } finally {
            setLoading(false);
        }
    };

    // Get order by ID
    const fetchOrderById = async (orderId) => {
        setLoading(true);
        setError(null);

        try {
            const response = await axios.get(`/api/cart/orders/${orderId}`);

            if (response.data.success) {
                return response.data.data;
            } else {
                setError(response.data.msg || 'Order not found');
                return null;
            }
        } catch (err) {
            const msg = err.response?.data?.msg || 'Error fetching order';
            setError(msg);
            console.error('Error fetching order:', err);
            return null;
        } finally {
            setLoading(false);
        }
    };

    const resetReceipt = () => {
        setOrderReceipt(null);
    };

    return {
        loading,
        error,
        orderReceipt,
        checkout,
        fetchOrders,
        fetchOrderById,
        resetReceipt,
    };
};
