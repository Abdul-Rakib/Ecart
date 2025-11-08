import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../../hooks/useProducts';
import ProductGrid from '../../components/products/ProductGrid';
import CartModal from '../../components/cart/cartModal';

export default function Products() {
    const { products, loading, error } = useProducts();

    return (
        <div className="min-h-screen py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">
                        Our Products
                    </h1>
                    <p className="text-gray-600">
                        Discover our wide range of quality products at great prices
                    </p>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
                        {error}
                    </div>
                )}

                {/* Products Grid */}
                <ProductGrid products={products} loading={loading} />

<CartModal/>
            </div>
        </div>
    );
}
