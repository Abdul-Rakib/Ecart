import { useState, useEffect, useContext } from 'react';
import { GlobalContext } from '../context/globalContext';
import axios from 'axios';
import { toast } from 'react-toastify';

export const useProducts = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Fetch all products
    const fetchProducts = async (filters = {}) => {
        setLoading(true);
        setError(null);

        try {
            const params = new URLSearchParams();

            if (filters.category) params.append('category', filters.category);
            if (filters.search) params.append('search', filters.search);
            if (filters.sortBy) params.append('sortBy', filters.sortBy);
            if (filters.order) params.append('order', filters.order);

            const response = await axios.get(`/api/products?${params.toString()}`);

            if (response.data.success) {
                setProducts(response.data.data);
            } else {
                setError(response.data.msg || 'Failed to fetch products');
            }
        } catch (err) {
            const msg = err.response?.data?.msg || 'Error fetching products';
            setError(msg);
            console.error('Error fetching products:', err);
        } finally {
            setLoading(false);
        }
    };

    // Fetch categories
    const fetchCategories = async () => {
        try {
            const response = await axios.get('/api/products/categories');

            if (response.data.success) {
                setCategories(response.data.data);
            }
        } catch (err) {
            console.error('Error fetching categories:', err);
        }
    };

    // Fetch single product
    const fetchProductById = async (id) => {
        setLoading(true);
        setError(null);

        try {
            const response = await axios.get(`/api/products/${id}`);

            if (response.data.success) {
                return response.data.data;
            } else {
                setError(response.data.msg || 'Product not found');
                return null;
            }
        } catch (err) {
            const msg = err.response?.data?.msg || 'Error fetching product';
            setError(msg);
            console.error('Error fetching product:', err);
            return null;
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    return {
        products,
        categories,
        loading,
        error,
        fetchProducts,
        fetchCategories,
        fetchProductById,
    };
};
