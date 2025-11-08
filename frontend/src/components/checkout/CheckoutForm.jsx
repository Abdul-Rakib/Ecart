import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCheckout } from '../../hooks/useCheckout';

export default function CheckoutForm({ cart, onSuccess }) {
    const navigate = useNavigate();
    const { checkout, loading } = useCheckout();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
    });
    const [errors, setErrors] = useState({});

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!emailRegex.test(formData.email)) {
            newErrors.email = 'Invalid email format';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: '',
            }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const result = await checkout(formData.name, formData.email);
        if (result.success) {
            // Navigate to success page with order data
            navigate('/order-success', {
                state: {
                    success: true,
                    orderData: result.data
                }
            });
        } else {
            // Navigate to success page with error
            navigate('/order-success', {
                state: {
                    success: false,
                    orderData: {
                        message: result.error
                    }
                }
            });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Contact Information
                </h3>

                {/* Name Field */}
                <div className="mb-4">
                    <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 mb-2"
                    >
                        Full Name *
                    </label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#229799] ${errors.name ? 'border-red-500' : 'border-gray-300'
                            }`}
                        placeholder="Enter your full name"
                    />
                    {errors.name && (
                        <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                    )}
                </div>

                {/* Email Field */}
                <div className="mb-4">
                    <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-2"
                    >
                        Email Address *
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#229799] ${errors.email ? 'border-red-500' : 'border-gray-300'
                            }`}
                        placeholder="your.email@example.com"
                    />
                    {errors.email && (
                        <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                    )}
                </div>
            </div>

            {/* Order Summary */}
            <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">Order Summary</h4>
                <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="text-gray-600">Total Items:</span>
                        <span className="font-medium">{cart?.totalItems || 0}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600">Subtotal:</span>
                        <span className="font-medium">₹{cart?.totalAmount.toLocaleString('en-IN') || '0'}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600">Shipping:</span>
                        <span className="font-medium text-green-600">FREE</span>
                    </div>
                    <div className="border-t pt-2 mt-2">
                        <div className="flex justify-between text-lg font-bold">
                            <span>Total:</span>
                            <span className="text-[#229799]">
                                ₹{cart?.totalAmount.toLocaleString('en-IN') || '0'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 rounded-lg font-semibold transition-colors ${loading
                    ? 'bg-gray-400 text-white cursor-wait'
                    : 'bg-[#229799] text-white hover:bg-[#1a7678]'
                    }`}
            >
                {loading ? 'Processing...' : 'Place Order'}
            </button>

            <p className="text-xs text-gray-500 text-center">
                By placing this order, you agree to our Terms of Service and Privacy Policy.
            </p>
        </form>
    );
}
