import React from 'react';

export default function CartSummary({ cart, onCheckout }) {
    if (!cart || !cart.items || cart.items.length === 0) {
        return (
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Cart Summary</h2>
                <p className="text-gray-500 text-center py-8">Your cart is empty</p>
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-md sticky top-4">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Cart Summary</h2>

            <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                    <span>Items ({cart.totalItems})</span>
                    <span>₹{cart.totalAmount.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="text-green-600 font-semibold">FREE</span>
                </div>

                <div className="border-t pt-3 mt-3">
                    <div className="flex justify-between text-lg font-bold text-gray-800">
                        <span>Total</span>
                        <span className="text-[#229799]">
                            ₹{cart.totalAmount.toLocaleString('en-IN')}
                        </span>
                    </div>
                </div>
            </div>

            <button
                onClick={onCheckout}
                className="w-full bg-[#229799] text-white py-3 rounded-lg font-semibold hover:bg-[#1a7678] transition-colors"
            >
                Proceed to Checkout
            </button>

            <div className="mt-4 text-center">
                <p className="text-sm text-gray-500">
                    Secure checkout powered by E-Cart
                </p>
            </div>
        </div>
    );
}
