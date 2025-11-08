import React from 'react'
import { Link } from 'react-router-dom'

export default function CartModal() {
    return (
        <>
            <div className="fixed bottom-8 right-8 z-40 hidden md:block">
                <Link
                    to="/cart"
                    className="flex items-center gap-2 bg-[#229799] text-white px-6 py-3 rounded-full shadow-lg hover:bg-[#1a7678] transition-colors"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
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
                    <span className="font-semibold">View Cart</span>
                </Link>
            </div>
        </>
    )
}
