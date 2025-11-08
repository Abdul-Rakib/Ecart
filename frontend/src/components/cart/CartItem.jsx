import React, { useState, useEffect } from 'react';
import { useCart } from '../../hooks/useCart';

export default function CartItem({ item }) {
    const { updateCartItem, removeFromCart, loading } = useCart();
    const [localQuantity, setLocalQuantity] = useState(item.quantity);

    // Sync local quantity with item.quantity when it changes
    useEffect(() => {
        setLocalQuantity(item.quantity);
    }, [item.quantity]);

    const handleQuantityChange = async (newQuantity) => {
        if (newQuantity < 1) return;

        setLocalQuantity(newQuantity); // Optimistic update
        const success = await updateCartItem(item._id, newQuantity);

        if (!success) {
            // Revert on failure
            setLocalQuantity(item.quantity);
        }
    };

    const handleRemove = async () => {
        await removeFromCart(item._id);
    };

    if (!item.productId) {
        return null;
    }

    return (
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
            {/* Product Image and Details */}
            <div className="flex items-center gap-3 flex-1">
                {/* Product Image */}
                <div className="flex-shrink-0">
                    <img
                        src={item.productId.imageUrl}
                        alt={item.productId.name}
                        className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-md"
                        onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/80?text=Product';
                        }}
                    />
                </div>

                {/* Product Details */}
                <div className="flex-grow min-w-0">
                    <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-gray-800 truncate">
                        {item.productId.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-500 capitalize">
                        {item.productId.category}
                    </p>
                    <p className="text-base sm:text-lg font-bold text-[#229799] mt-1">
                        ₹{item.price.toLocaleString('en-IN')}
                    </p>
                </div>
            </div>

            {/* Quantity Controls and Actions */}
            <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4">
                {/* Quantity Controls */}
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => handleQuantityChange(localQuantity - 1)}
                        disabled={loading || localQuantity <= 1}
                        className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm sm:text-base"
                    >
                        -
                    </button>
                    <span className="w-8 sm:w-12 text-center font-semibold text-sm sm:text-base">
                        {localQuantity}
                    </span>
                    <button
                        onClick={() => handleQuantityChange(localQuantity + 1)}
                        disabled={loading || localQuantity >= item.productId.stock}
                        className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm sm:text-base"
                    >
                        +
                    </button>
                </div>

                {/* Subtotal - Hidden on mobile */}
                <div className="hidden sm:block text-right">
                    <p className="text-xs sm:text-sm text-gray-500">Subtotal</p>
                    <p className="text-base sm:text-lg font-bold text-gray-800">
                        ₹{(item.price * localQuantity).toLocaleString('en-IN')}
                    </p>
                </div>

                {/* Remove Button */}
                <button
                    onClick={handleRemove}
                    disabled={loading}
                    className="text-red-500 hover:text-red-700 p-1 sm:p-2 disabled:opacity-50"
                    title="Remove item"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 sm:h-6 sm:w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                    </svg>
                </button>
            </div>

            {/* Subtotal - Visible only on mobile */}
            <div className="sm:hidden flex justify-between items-center pt-2 border-t border-gray-100">
                <span className="text-xs text-gray-500">Subtotal:</span>
                <span className="text-base font-bold text-gray-800">
                    ₹{(item.price * localQuantity).toLocaleString('en-IN')}
                </span>
            </div>
        </div>
    );
}
