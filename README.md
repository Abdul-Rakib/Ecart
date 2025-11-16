# 🛒 E-Cart - Modern E-Commerce Platform

A full-stack e-commerce application built with the MERN stack (MongoDB, Express.js, React, Node.js) featuring a modern, minimal design with smooth animations and mobile-responsive UI.

**🌐 Live Demo:** [ecart.gammerce.in](https://ecart.gammerce.in)

---

## 📹 Demo Video

<!-- Replace with your actual demo video link -->
[Watch Demo Video on YouTube](YOUR_YOUTUBE_LINK_HERE)

> 1-2 minute walkthrough demonstrating the complete application functionality

---

## 📸 Screenshots

### Homepage
<!-- Add your homepage screenshot here -->
![Homepage](./screenshots/homepage.png)

### Cart Page
<!-- Add your cart page screenshot here -->
![Cart Page](./screenshots/cart-page.png)

### Authentication Page
<!-- Add your authentication page screenshot here -->
![Authentication Page](./screenshots/auth-page.png)

---

## ✨ Features

### 🔐 Authentication & Authorization
- User registration with Google Auth & OTP verification
- Secure login with JWT tokens
- Protected routes for authenticated users

### 🛍️ Shopping Experience
- Browse products with category filtering
- Featured products showcase on homepage
- Integrated quantity selector in "Add to Cart" button
- Real-time cart updates without page refresh

### 🛒 Shopping Cart
- Add/remove products with instant UI updates

### 💳 Checkout & Orders
- Simple checkout form with customer details
- Order confirmation with unique Order ID
- Order success/failure pages
- Order history page for users

### 🎨 UI/UX Features
- **Mobile Responsive:** Optimized for all screen sizes
- **Accessibility:** Clear navigation and user-friendly forms

---

## 🛠️ Tech Stack

### Frontend
- **React 18+** - UI library
- **Tailwind CSS** - Utility-first styling
- **Vite** - Build tool and dev server

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database

---

## 📁 Project Structure

```
E-Cart/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middlewares/
│   ├── utils/
│   ├── data/
│   ├── server.js            # Entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── routes/
│   │   ├── App.jsx          
│   │   ├── main.jsx         # Entry point
│   │   └── index.css       
│   ├── package.json
│   └── vite.config.js

```

---

## 🚀 Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/Abdul-Rakib/Ecart.git
cd Ecart
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file
touch .env
```

**Add the following environment variables to `.env`:**
```env
EXAMPLES
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
NODE_ENV=development
```

```bash
# Start the backend server
npm start
# Server runs on http://localhost:5000
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from root)
cd ../frontend

# Install dependencies
npm install

# Create .env file
touch .env
```

**Add the following environment variables to `.env`:**
```env
VITE_API_URL=http://localhost:5000
```

```bash
# Start the development server
npm run dev
# App runs on http://localhost:5173
```

### 4. Database Seeding (Optional)

To populate the database with sample products:

```bash
# From backend directory
node data/seedProducts.js
```

---

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/send-otp` - Send OTP to phone
- `POST /api/auth/verify-otp` - Verify OTP
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Verify JWT token

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:itemId` - Update cart item quantity
- `DELETE /api/cart/:itemId` - Remove item from cart
- `DELETE /api/cart` - Clear cart

### Checkout & Orders
- `POST /api/cart/checkout` - Place order
- `GET /api/cart/orders/all` - Get user orders
- `GET /api/cart/orders/:orderId` - Get order by ID

### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile

---

## 🎨 Design Decisions

### Minimal Aesthetic
- Clean white cards with subtle borders
- Reduced padding and margins for compact layout
- Smaller, readable font sizes
- Subtle hover effects without transform animations

### Mobile Optimization
- Responsive grid layouts (1/2/4 columns)
- Fixed bottom checkout bar on mobile
- Collapsible order details
- Touch-friendly button sizes
- Stacked forms on small screens

### Animation Philosophy
- Smooth fade-in/fade-out (0.3-0.4s ease)
- No bouncy or "shocky" effects
- Subtle hover transitions
- Infinite scrolling feature banners

---

## 🔒 Security Features

- JWT-based authentication
- OTP verification for registration
- Input validation on frontend and backend
- CORS configuration

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📝 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Abdul Rakib**

- GitHub: [@Abdul-Rakib](https://github.com/Abdul-Rakib)
- Live Demo: [ecart.gammerce.in](https://ecart.gammerce.in)

---

**⭐ If you found this project helpful, please give it a star!**
