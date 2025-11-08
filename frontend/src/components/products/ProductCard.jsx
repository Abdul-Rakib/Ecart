import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';

export default function ProductCard({ product }) {
    const { addToCart, loading } = useCart();
    const navigate = useNavigate();
    const [quantity, setQuantity] = useState(1);
    const [showQuantity, setShowQuantity] = useState(false);
    const [addedToCart, setAddedToCart] = useState(false);

    const handleAddToCart = async () => {
        const success = await addToCart(product._id, quantity);
        if (success) {
            setQuantity(1);
            setShowQuantity(false);
            setAddedToCart(true);
        }
    };

    const increaseQuantity = (e) => {
        e.stopPropagation();
        if (quantity < product.stock) {
            setQuantity(quantity + 1);
        }
    };

    const decreaseQuantity = (e) => {
        e.stopPropagation();
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    const toggleQuantity = () => {
        if (product.stock > 0) {
            setShowQuantity(!showQuantity);
        }
    };

    return (
        <div className="group bg-white rounded-lg shadow hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100">
            {/* Image Container */}
            <div className="relative h-48 overflow-hidden bg-gray-50">
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/500?text=Product+Image';
                    }}
                />

                {/* Stock Badge */}
                {product.stock < 10 && product.stock > 0 && (
                    <div className="absolute top-2 right-2 bg-orange-500 text-white px-2 py-0.5 rounded text-xs">
                        Only {product.stock} left
                    </div>
                )}
                {product.stock === 0 && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <span className="bg-red-500 text-white px-3 py-1 rounded text-sm">
                            Out of Stock
                        </span>
                    </div>
                )}

                {/* Category Badge */}
                <div className="absolute top-2 left-2 bg-white bg-opacity-95 px-2 py-0.5 rounded text-xs text-gray-600 capitalize">
                    {product.category}
                </div>
            </div>

            {/* Content */}
            <div className="p-3">
                {/* Product Name */}
                <h3 className="text-sm font-medium text-gray-800 mb-1 line-clamp-2 h-10 group-hover:text-[#229799] transition-colors">
                    {product.name}
                </h3>

                {/* Price */}
                <div className="mb-3">
                    <span className="text-lg font-semibold text-[#229799]">
                        ₹{product.price.toLocaleString('en-IN')}
                    </span>
                </div>

                {/* Add to Cart Button with Integrated Quantity */}
                {addedToCart ? (
                    <button
                        onClick={() => navigate('/cart')}
                        className="w-full py-2 rounded text-sm font-medium text-white bg-green-600 hover:bg-green-700 transition-colors"
                    >
                        Go to Cart
                    </button>
                ) : !showQuantity ? (
                    <button
                        onClick={toggleQuantity}
                        disabled={product.stock === 0}
                        className={`w-full py-2 rounded text-sm font-medium text-white transition-colors ${product.stock === 0
                            ? 'bg-gray-300 cursor-not-allowed'
                            : 'bg-[#229799] hover:bg-[#1a7678]'
                            }`}
                    >
                        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                    </button>
                ) : (
                    <div className="space-y-2">
                        {/* Quantity Selector */}
                        <div className="flex items-center justify-between bg-gray-50 rounded p-1.5">
                            <button
                                onClick={decreaseQuantity}
                                disabled={quantity <= 1}
                                className="w-7 h-7 flex items-center justify-center bg-white rounded border border-gray-200 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                            >
                                <span className="text-base text-gray-600">−</span>
                            </button>

                            <span className="text-sm font-medium text-gray-800">{quantity}</span>

                            <button
                                onClick={increaseQuantity}
                                disabled={quantity >= product.stock}
                                className="w-7 h-7 flex items-center justify-center bg-white rounded border border-gray-200 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                            >
                                <span className="text-base text-gray-600">+</span>
                            </button>
                        </div>

                        {/* Confirm Add to Cart */}
                        <div className="flex gap-1.5">
                            <button
                                onClick={() => setShowQuantity(false)}
                                className="flex-1 py-1.5 rounded text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleAddToCart}
                                disabled={loading}
                                className="flex-1 py-1.5 rounded text-xs font-medium text-white bg-[#229799] hover:bg-[#1a7678] disabled:opacity-50 transition-colors"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-1">
                                        <svg className="animate-spin h-3 w-3" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        Adding...
                                    </span>
                                ) : (
                                    'Confirm'
                                )}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
