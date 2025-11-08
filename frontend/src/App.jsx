import { Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import { Route, Routes, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import ProtectedRoute from "./routes/ProtectedRoutes"
import Login from './pages/Auth/login'
import Register from './pages/Auth/register';
import NavBar from './components/navbar/NavBar';
import Homepage from './pages/Homepage';
import Profile from './pages/dashboard/profile';
import Products from './pages/shop/Products';
import Cart from './pages/shop/Cart';
import Checkout from './pages/shop/Checkout';
import OrderSuccess from './pages/shop/OrderSuccess';
import Orders from './pages/shop/Orders';
import PrivacyPolicy from './pages/footer/privacyPolicy';
import TermsConditions from './pages/footer/termsConditions';
import RefundPolicy from './pages/footer/refundPolicy';
import PageNotFound from './components/pageNotFount';
import Contact from './pages/footer/contact';

export default function App() {

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <NavBar />
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        pauseOnHover
        draggable
      />
      <Routes>
        <Route path="/" element={<Homepage />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/products" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/order-success" element={<OrderSuccess />} />

        <Route element={<ProtectedRoute> <Outlet /> </ProtectedRoute>}>
          <Route path="/profile" element={<Profile />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
        </Route>

        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-condition" element={<TermsConditions />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/contact" element={<Contact />} />

        {/* Catch-all route for 404 */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  )
}