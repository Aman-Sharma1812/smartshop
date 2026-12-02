# 🛒 SmartShop – Full-Stack E-Commerce Platform

**SmartShop** is a full-stack e-commerce web application developed to provide a complete online shopping experience. It allows customers to browse products, search and filter catalogues, manage shopping carts, place orders, and track their purchases. It also includes an admin dashboard for managing products and customer orders.

The project was built using **EJS, CSS, JavaScript, Node.js, Express.js, and MongoDB**, demonstrating practical implementation of full-stack web development, database management, authentication, session handling, and CRUD operations.

## 🚀 Features

### 🛍️ Customer Features
- Responsive homepage and product storefront.
- Browse products and product categories.
- Search products by name.
- Filter products by category.
- Sort products by price.
- View detailed product information.
- Discover related products.
- Add products to the shopping cart.
- Update product quantities and remove cart items.
- Customer registration and login.
- Secure customer authentication.
- Customer profile management.
- Checkout with Cash on Delivery (COD).
- View order history.
- Track order details and status.


### 🗄️ Database & Backend
- MongoDB database integration.
- Mongoose ODM for database operations.
- Session-based shopping cart.
- Customer and admin authentication.
- Server-side application routing.
- RESTful-style backend operations.
- Dynamic EJS page rendering.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Template Engine | EJS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | Session-based authentication |
| Deployment | Render |
| Version Control | Git & GitHub |

## 🏗️ Application Architecture

The application follows a full-stack architecture:

1. **Frontend:** EJS templates, CSS, and JavaScript provide the user interface.
2. **Backend:** Node.js and Express.js handle application logic, authentication, routing, and business operations.
3. **Database:** MongoDB stores customer accounts, products, and order information.
4. **Deployment:** The application is hosted on Render.

## 🌐 Live Demo

**Live Application:** https://smartshop-w0cm.onrender.com/

Explore the application and experience its customer and admin functionalities.

## 💻 Installation & Setup

### Prerequisites
- Node.js 18 or higher.
- MongoDB local installation or MongoDB Atlas account.
- Git.
- Visual Studio Code (recommended).

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

### 2. Navigate to the Project Directory

```bash
cd SmartShop
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory and configure:

```env
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_long_random_session_secret

ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_secure_admin_password

NODE_ENV=development
```

### 5. Create Admin Account

```bash
npm run seed:admin
```

### 6. Start the Development Server

```bash
npm run dev
```

### 7. Open the Application

```text
http://localhost:5000
```

## 📌 Project Limitations & Future Improvements

Potential future enhancements include:

- Razorpay payment gateway integration.
- Email verification and password recovery.
- Persistent shopping carts across devices.
- Product image upload and cloud storage.
- Product reviews and ratings.
- Wishlist functionality.
- Advanced inventory management.
- Order cancellation and refund management.
- Automated testing and additional security enhancements.

## 👥 Team & Contributors

SmartShop was developed by a collaborative team of five members, led by **Aman Sharma**, who founded the project and guided its development.

### Project Leadership

**Aman Sharma — Founder & Project Lead**
- Project concept, planning, and overall direction.
- Technical leadership and development coordination.
- Full-stack development and system integration.
- Project deployment and management.

### Development Team

- **Member 2** — Core Development Contributor
- **Member 3** — Frontend Development Contributor
- **Member 4** — Backend & Database Contributor
- **Member 5** — Development & Testing Contributor

*All team members contributed to the development and completion of SmartShop through collaboration and teamwork.*

---

## 🎯 Project Objective

The primary objective of SmartShop was to develop a functional e-commerce platform while gaining practical experience in frontend development, backend engineering, database integration, authentication, application deployment, and collaborative software development.

---

**Built with ❤️ by Team SmartShop**

*Learn. Build. Collaborate. Innovate.*