import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { GlobalContext } from '../../context/globalContext';
import { useCheckout } from '../../hooks/useCheckout';
import { FiPackage, FiCalendar, FiShoppingBag, FiChevronDown, FiChevronUp } from 'react-icons/fi';

export default function Orders() {
    const { isLoggedIn } = useContext(GlobalContext);
    const { fetchOrders, loading } = useCheckout();
    const [orders, setOrders] = useState([]);
    const [expandedOrder, setExpandedOrder] = useState(null);

    useEffect(() => {
        if (isLoggedIn) {
            loadOrders();
        }
    }, [isLoggedIn]);

    const loadOrders = async () => {
        const fetchedOrders = await fetchOrders();
        setOrders(fetchedOrders);
    };

    const toggleOrderDetails = (orderId) => {
        setExpandedOrder(expandedOrder === orderId ? null : orderId);
    };

    if (!isLoggedIn) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
                <div className="text-center">
                    <FiPackage className="mx-auto h-16 w-16 text-gray-400 mb-4" />
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                        Please login to view your orders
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

    return (
        <div className="min-h-screen bg-gray-50 py-6 sm:py-8 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-6 sm:mb-8">
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                        My Orders
                    </h1>
                    <p className="text-sm sm:text-base text-gray-600">
                        View and track your order history
                    </p>
                </div>

                {/* Orders List */}
                {orders.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-lg shadow-sm">
                        <FiPackage className="mx-auto h-20 w-20 sm:h-24 sm:w-24 text-gray-400 mb-4" />
                        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
                            No orders yet
                        </h2>
                        <p className="text-sm sm:text-base text-gray-600 mb-6">
                            Start shopping to see your orders here
                        </p>
                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-[#229799] text-white rounded-lg hover:bg-[#1a7678] transition-colors"
                        >
                            <FiShoppingBag />
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {orders.map((order) => (
                            <div
                                key={order._id}
                                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
                            >
                                {/* Order Header */}
                                <div 
                                    className="p-4 sm:p-6 cursor-pointer hover:bg-gray-50 transition-colors"
                                    onClick={() => toggleOrderDetails(order._id)}
                                >
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                                        {/* Order Info */}
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                <FiPackage className="text-[#229799] text-lg" />
                                                <span className="font-semibold text-gray-900 text-sm sm:text-base">
                                                    Order #{order.orderId}
                                                </span>
                                            </div>
                                            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-gray-600">
                                                <div className="flex items-center gap-1">
                                                    <FiCalendar className="text-gray-400" />
                                                    <span>
                                                        {new Date(order.createdAt).toLocaleDateString('en-IN', {
                                                            day: 'numeric',
                                                            month: 'short',
                                                            year: 'numeric'
                                                        })}
                                                    </span>
                                                </div>
                                                <span className="text-gray-400">•</span>
                                                <span>{order.totalItems} item(s)</span>
                                            </div>
                                        </div>

                                        {/* Order Total and Status */}
                                        <div className="flex items-center justify-between sm:justify-end gap-4">
                                            <div className="text-right">
                                                <p className="text-xs text-gray-500 mb-1">Total Amount</p>
                                                <p className="text-lg sm:text-xl font-bold text-[#229799]">
                                                    ₹{order.totalAmount.toLocaleString('en-IN')}
                                                </p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                                                    {order.status || 'Completed'}
                                                </span>
                                                {expandedOrder === order._id ? (
                                                    <FiChevronUp className="text-gray-400" />
                                                ) : (
                                                    <FiChevronDown className="text-gray-400" />
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Order Details (Expandable) */}
                                {expandedOrder === order._id && (
                                    <div className="border-t border-gray-200 p-4 sm:p-6 bg-gray-50">
                                        <h3 className="text-sm font-semibold text-gray-900 mb-3">Order Items</h3>
                                        <div className="space-y-3">
                                            {order.items.map((item, index) => (
                                                <div 
                                                    key={index}
                                                    className="flex items-center gap-3 sm:gap-4 bg-white p-3 rounded-lg"
                                                >
                                                    {/* Product Image (if available) */}
                                                    {item.productId?.imageUrl && (
                                                        <img
                                                            src={item.productId.imageUrl}
                                                            alt={item.name}
                                                            className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded"
                                                            onError={(e) => {
                                                                e.target.src = 'https://via.placeholder.com/64?text=Product';
                                                            }}
                                                        />
                                                    )}
                                                    
                                                    {/* Product Details */}
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-medium text-gray-900 text-sm sm:text-base truncate">
                                                            {item.name}
                                                        </p>
                                                        <p className="text-xs sm:text-sm text-gray-500">
                                                            Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}
                                                        </p>
                                                    </div>
                                                    
                                                    {/* Item Total */}
                                                    <div className="text-right">
                                                        <p className="font-semibold text-gray-900 text-sm sm:text-base">
                                                            ₹{(item.quantity * item.price).toLocaleString('en-IN')}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Customer Info */}
                                        <div className="mt-4 pt-4 border-t border-gray-200">
                                            <h3 className="text-sm font-semibold text-gray-900 mb-2">Customer Details</h3>
                                            <div className="text-xs sm:text-sm text-gray-600 space-y-1">
                                                <p><span className="font-medium">Name:</span> {order.customerName}</p>
                                                <p><span className="font-medium">Email:</span> {order.customerEmail}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
