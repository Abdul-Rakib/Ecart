import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiXCircle, FiPackage, FiHome, FiShoppingBag } from 'react-icons/fi';

export default function OrderSuccess() {
    const location = useLocation();
    const navigate = useNavigate();
    const orderData = location.state?.orderData;
    const success = location.state?.success;

    // If no order data, redirect to home
    React.useEffect(() => {
        if (!orderData && success === undefined) {
            navigate('/');
        }
    }, [orderData, success, navigate]);

    if (success === false) {
        return (
            <div className="min-h-screen flex items-center justify-center py-12 px-4">
                <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
                    {/* Error Icon */}
                    <div className="mb-6">
                        <FiXCircle className="w-20 h-20 text-red-500 mx-auto" />
                    </div>

                    {/* Error Message */}
                    <h1 className="text-3xl font-bold text-gray-900 mb-4">
                        Order Failed
                    </h1>
                    <p className="text-gray-600 mb-2">
                        {orderData?.message || 'Something went wrong while processing your order.'}
                    </p>
                    <p className="text-sm text-gray-500 mb-8">
                        Please try again or contact support if the problem persists.
                    </p>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                        <Link
                            to="/cart"
                            className="block w-full px-6 py-3 bg-[#229799] text-white rounded-lg font-semibold hover:bg-[#1a7678] transition-colors"
                        >
                            Back to Cart
                        </Link>
                        <Link
                            to="/"
                            className="block w-full px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                        >
                            Go to Home
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-8 sm:py-12 px-4">
            <div className="max-w-3xl mx-auto">
                {/* Success Card */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                    {/* Header with Success Icon */}
                    <div className="bg-gradient-to-r from-[#229799] to-[#1a7678] p-8 text-center">
                        <div className="mb-4">
                            <FiCheckCircle className="w-16 h-16 sm:w-20 sm:h-20 text-white mx-auto" />
                        </div>
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
                            Order Confirmed!
                        </h1>
                        <p className="text-white text-opacity-90 text-sm sm:text-base">
                            Thank you for your purchase
                        </p>
                    </div>

                    {/* Order Details */}
                    <div className="p-6 sm:p-8">
                        {/* Order ID */}
                        <div className="bg-gray-50 rounded-lg p-4 sm:p-6 mb-6">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                                <div>
                                    <p className="text-xs sm:text-sm text-gray-500 mb-1">Order ID</p>
                                    <p className="text-lg sm:text-xl font-bold text-gray-900">
                                        {orderData?.orderId}
                                    </p>
                                </div>
                                <div className="text-left sm:text-right">
                                    <p className="text-xs sm:text-sm text-gray-500 mb-1">Order Date</p>
                                    <p className="text-sm sm:text-base font-semibold text-gray-700">
                                        {orderData?.orderDate
                                            ? new Date(orderData.orderDate).toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric'
                                            })
                                            : new Date().toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric'
                                            })
                                        }
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="mb-6">
                            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <FiPackage className="text-[#229799]" />
                                Order Summary
                            </h2>
                            <div className="space-y-3">
                                {orderData?.items?.map((item, index) => (
                                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100">
                                        <div className="flex-1">
                                            <p className="font-medium text-gray-800 text-sm sm:text-base">
                                                {item.name}
                                            </p>
                                            <p className="text-xs sm:text-sm text-gray-500">
                                                Quantity: {item.quantity}
                                            </p>
                                        </div>
                                        <p className="font-semibold text-gray-600 text-sm sm:text-base">
                                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Total */}
                        <div className="bg-[#229799] bg-opacity-5 rounded-lg p-4 sm:p-6 mb-6">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="text-sm text-gray-200 mb-1">Total Amount</p>
                                    <p className="text-xs text-gray-200">
                                        {orderData?.totalItems} item(s)
                                    </p>
                                </div>
                                <p className="text-2xl sm:text-3xl font-bold text-gray-100">
                                    ₹{orderData?.totalAmount?.toLocaleString('en-IN')}
                                </p>
                            </div>
                        </div>

                        {/* Info Message */}
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                            <p className="text-sm text-blue-800">
                                <strong>What's next?</strong> We've sent a confirmation email with your order details.
                                Your order will be delivered within 3-5 business days.
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <Link
                                to="/products"
                                className="flex items-center justify-center gap-2 px-6 py-3 bg-[#229799] text-white rounded-lg font-semibold hover:bg-[#1a7678] transition-colors"
                            >
                                <FiShoppingBag />
                                Continue Shopping
                            </Link>
                            <Link
                                to="/"
                                className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                            >
                                <FiHome />
                                Go to Home
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
