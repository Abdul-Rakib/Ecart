import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GlobalContext } from '../../context/globalContext';
import { useCart } from '../../hooks/useCart';
import { useCheckout } from '../../hooks/useCheckout';
import CheckoutForm from '../../components/checkout/CheckoutForm';
import OrderReceipt from '../../components/checkout/OrderReceipt';

export default function Checkout() {
    const navigate = useNavigate();
    const { isLoggedIn } = useContext(GlobalContext);
    const { cart } = useCart();
    const { orderReceipt, resetReceipt } = useCheckout();

    const handleOrderSuccess = () => {
        // Receipt modal will show automatically via orderReceipt state
    };

    const handleCloseReceipt = () => {
        resetReceipt();
        navigate('/products');
    };

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                        Please login to checkout
                    </h2>
                    <Link
                        to="/login"
                        className="inline-block mt-4 px-6 py-3 bg-[#229799] text-white rounded-lg hover:bg-[#1a7678]"
                    >
                        Login
                    </Link>
                </div>
            </div>
        );
    }

    if (!cart || !cart.items || cart.items.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                        Your cart is empty
                    </h2>
                    <Link
                        to="/products"
                        className="inline-block mt-4 px-6 py-3 bg-[#229799] text-white rounded-lg hover:bg-[#1a7678]"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <Link
                        to="/cart"
                        className="text-[#229799] hover:text-[#1a7678] font-medium flex items-center gap-2 mb-4"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path
                                fillRule="evenodd"
                                d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
                                clipRule="evenodd"
                            />
                        </svg>
                        Back to Cart
                    </Link>
                    <h1 className="text-4xl font-bold text-gray-900">Checkout</h1>
                </div>

                {/* Checkout Form */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <CheckoutForm cart={cart} onSuccess={handleOrderSuccess} />
                </div>

                {/* Security Info */}
                <div className="mt-6 text-center">
                    <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path
                                fillRule="evenodd"
                                d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                                clipRule="evenodd"
                            />
                        </svg>
                        <span>Secure Checkout - Your information is protected</span>
                    </div>
                </div>
            </div>

            {/* Order Receipt Modal */}
            {orderReceipt && (
                <OrderReceipt receipt={orderReceipt} onClose={handleCloseReceipt} />
            )}
        </div>
    );
}
