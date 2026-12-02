# SmartShop

A full-stack e-commerce starter built with **EJS, CSS, JavaScript, Node.js, Express.js and MongoDB**.

## Features
- Responsive storefront and product catalogue
- Product search, category filter and price sorting
- Product detail pages and related products
- Session-based shopping cart (add, update, remove)
- Customer registration, login, logout and profile
- Checkout with cash-on-delivery demo flow
- Customer order history and order detail
- Admin dashboard, product CRUD and order status management
- MongoDB persistence with Mongoose

## Requirements
- Node.js 18+
- MongoDB local installation or MongoDB Atlas database

## Setup
1. Extract the ZIP and open the `SmartShop` folder in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and configure `MONGODB_URI` and `SESSION_SECRET`.
4. Start MongoDB if using a local database.
5. Create the admin account:
   ```bash
   npm run seed:admin
   ```
   Credentials are read from `.env` (`ADMIN_EMAIL`, `ADMIN_PASSWORD`). Change the sample password.
6. Start the app:
   ```bash
   npm run dev
   ```
7. visit: https://smartshop-w0cm.onrender.com/

## Admin
Sign in using the configured admin credentials, then open `/admin`. Add products and manage orders there.

## Important production notes
This is a runnable educational/project starter, not a payment-certified production store. Before public launch:
- Replace the development session secret with a long random secret.
- Use HTTPS and secure cookies; set `NODE_ENV=production`.
- Add CSRF protection and rate limiting to authentication and state-changing routes.
- Add email verification, password reset and stronger account recovery.
- Integrate a real payment gateway (for example Razorpay) and verify payment webhooks server-side.
- Add image upload/storage with validation (Cloudinary or equivalent).
- Add transaction-safe stock reservation/order creation and order cancellation/restocking.
- Review privacy, tax, shipping, refund and consumer-protection requirements.
- Configure MongoDB backups, monitoring and error logging.
- Add automated tests and security review.

## Notes
- The cart is stored in the Express session; it is not a persistent cross-device cart.
- Payment is **cash on delivery only** in this starter. No real card/UPI payment is processed.
- Product images use external image URLs. Use trusted HTTPS image sources.
