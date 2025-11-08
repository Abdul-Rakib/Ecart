import React from 'react'
import { FiTruck, FiShield, FiStar, FiHeadphones, FiPackage, FiRefreshCw, FiAward, FiPercent } from 'react-icons/fi'

export default function Feature() {
    const topRowFeatures = [
        {
            icon: <FiTruck />,
            title: "Free Shipping",
            description: "On orders above ₹999"
        },
        {
            icon: <FiStar />,
            title: "Premium Quality",
            description: "100% authentic products"
        },
        {
            icon: <FiShield />,
            title: "Secure Payments",
            description: "Safe & encrypted checkout"
        },
        {
            icon: <FiHeadphones />,
            title: "24/7 Support",
            description: "Always here to help"
        }
    ]

    const bottomRowFeatures = [
        {
            icon: <FiPackage />,
            title: "Easy Returns",
            description: "7-day return policy"
        },
        {
            icon: <FiRefreshCw />,
            title: "Quick Exchange",
            description: "Hassle-free exchange"
        },
        {
            icon: <FiAward />,
            title: "Best Prices",
            description: "Competitive pricing guaranteed"
        },
        {
            icon: <FiPercent />,
            title: "Great Deals",
            description: "Exclusive offers & discounts"
        }
    ]

    return (
        <div className="w-full py-12 overflow-hidden">
            {/* Top Row - Scroll Right */}
            <div className="mb-6 overflow-hidden">
                <div className="animate-scroll-right flex gap-6">
                    {[...topRowFeatures, ...topRowFeatures].map((feature, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 w-72 group bg-white rounded-lg p-4 border border-gray-100 hover:border-[#229799] hover:shadow-md transition-all duration-300"
                        >
                            <div className="flex items-start gap-3">
                                <div className="flex-shrink-0 w-10 h-10 bg-[#229799] bg-opacity-10 rounded-lg flex items-center justify-center text-white text-xl group-hover:bg-[#229799] group-hover:text-white transition-colors">
                                    {feature.icon}
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-sm font-semibold text-gray-800 mb-1">
                                        {feature.title}
                                    </h3>
                                    <p className="text-xs text-gray-500 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Row - Scroll Left */}
            <div className="overflow-hidden">
                <div className="animate-scroll-left flex gap-6">
                    {[...bottomRowFeatures, ...bottomRowFeatures].map((feature, index) => (
                        <div
                            key={index}
                            className="flex-shrink-0 w-72 group bg-white rounded-lg p-4 border border-gray-100 hover:border-[#229799] hover:shadow-md transition-all duration-300"
                        >
                            <div className="flex items-start gap-3">
                                <div className="flex-shrink-0 w-10 h-10 bg-[#229799] bg-opacity-10 rounded-lg flex items-center justify-center text-white text-xl group-hover:bg-[#229799] group-hover:text-white transition-colors">
                                    {feature.icon}
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-sm font-semibold text-gray-800 mb-1">
                                        {feature.title}
                                    </h3>
                                    <p className="text-xs text-gray-500 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
