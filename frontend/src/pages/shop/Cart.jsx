import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GlobalContext } from '../../context/globalContext';
import { useCart } from '../../hooks/useCart';
import CartItem from '../../components/cart/CartItem';
import CartSummary from '../../components/cart/CartSummary';

export default function Cart() {
    const navigate = useNavigate();
    const { isLoggedIn } = useContext(GlobalContext);
    const { cart, loading, clearCart, updateCartItem, removeFromCart } = useCart();

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
                <div className="text-center">
                    <svg
                        className="mx-auto h-16 w-16 text-gray-400 mb-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                    </svg>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                        Please login to view your cart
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

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#229799]"></div>
            </div>
        );
    }

    const handleCheckout = () => {
        navigate('/checkout');
    };

    const handleClearCart = async () => {
        if (window.confirm('Are you sure you want to clear your cart?')) {
            await clearCart();
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-4 sm:py-6 lg:py-8 pb-24 lg:pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <div>
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
                            Shopping Cart
                        </h1>
                        <p className="text-xs sm:text-sm text-gray-600 mt-1">
                            {cart?.totalItems || 0} items
                        </p>
                    </div>
                    {cart && cart.items && cart.items.length > 0 && (
                        <button
                            onClick={handleClearCart}
                            className="text-sm sm:text-base text-red-500 hover:text-red-700 font-medium"
                        >
                            Clear Cart
                        </button>
                    )}
                </div>

                {/* Empty Cart */}
                {!cart || !cart.items || cart.items.length === 0 ? (
                    <div className="text-center py-16">
                        <svg
                            className="mx-auto h-24 w-24 text-gray-400 mb-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                            />
                        </svg>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">
                            Your cart is empty
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Looks like you haven't added any items to your cart yet
                        </p>
                        <Link
                            to="/products"
                            className="inline-block px-6 py-3 bg-[#229799] text-white rounded-lg hover:bg-[#1a7678]"
                        >
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-3 sm:space-y-4">
                            {cart.items.map((item) => (
                                <CartItem
                                    key={item._id}
                                    item={item}
                                    onUpdate={updateCartItem}
                                    onRemove={removeFromCart}
                                    loading={loading}
                                />
                            ))}
                        </div>

                        {/* Cart Summary - Sticky on Desktop, Fixed Bottom on Mobile */}
                        <div className="lg:col-span-1">
                            <div className="hidden lg:block">
                                <CartSummary cart={cart} onCheckout={handleCheckout} />
                            </div>
                        </div>
                    </div>
                )}

                {/* Mobile Fixed Bottom Summary */}
                {cart && cart.items && cart.items.length > 0 && (
                    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-10">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs text-gray-500">Total ({cart.totalItems} items)</p>
                                <p className="text-xl font-bold text-[#229799]">
                                    ₹{cart.totalAmount.toLocaleString('en-IN')}
                                </p>
                            </div>
                            <button
                                onClick={handleCheckout}
                                className="px-6 py-3 bg-[#229799] text-white rounded-lg font-semibold hover:bg-[#1a7678] transition-colors"
                            >
                                Checkout
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
