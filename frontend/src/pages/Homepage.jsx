// Homepage.jsx
import { Link } from 'react-router-dom'
import { FiShoppingBag, FiTruck, FiShield, FiArrowRight, FiStar } from 'react-icons/fi'
import Footer from './footer/footer'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/products/ProductCard'
import CartModal from '../components/cart/cartModal'
import Feature from '../components/Feature'

export default function Homepage() {
  const { products, loading } = useProducts();

  // Get first 8 products for homepage
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="min-h-screen via-gray-900 to-black text-white">
      {/* Hero Section */}
      <div className="flex-grow py-2">
        <div className="mx-auto">
          {/* Hero Section */}
          <div className="text-center max-w-4xl mx-auto py-4">

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 sm:mb-6 leading-tight">
              <span className="bg-gradient-to-r from-[#229799] to-[#3abfc3] bg-clip-text text-transparent">
                Shop Smart,
              </span>
              <br />
              <span className="text-gray-800">Live Better</span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 mb-2 sm:mb-8 px-4 sm:px-0">
              Discover premium products at unbeatable prices
            </p>
          </div>

          {/* Featured Products Section */}
          <div className="max-w-7xl mx-auto px-4 py-2">
            <div className="text-center mb-12">
              <p className="text-gray-400 text-lg">Check out our best selling items</p>
            </div>

            {loading ? (
              <div className="flex justify-center items-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#229799]"></div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                  {featuredProducts.map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))}
                </div>

                {/* View All Products Button */}
                <div className="text-center">
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-[#229799] hover:bg-[#1a7678] text-white rounded-lg font-semibold text-lg transition-colors shadow-lg"
                  >
                    View All Products
                    <FiArrowRight />
                  </Link>
                </div>
              </>
            )}
          </div>
          <Feature />
        </div>
      </div>
      <CartModal />
      <Footer />
    </div>
  )
}