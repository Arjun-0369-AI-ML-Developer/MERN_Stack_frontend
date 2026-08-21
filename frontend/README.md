# 🍽️ Foodie Hub - Food Ordering App (Frontend)

A modern and responsive food ordering web app where users can explore restaurants, view detailed menus, add items to their cart, and checkout using Cash on Delivery or Razorpay for online payment.

🚀 **Live Demo**: [foodie-hub-sigma.vercel.app](https://mern-stack-frontend-iota.vercel.app/)

---

## 🛠️ Tech Stack

- **Frontend**: React.js, Tailwind CSS  
- **Routing**: React Router DOM  
- **State Management**: Redux Toolkit  
- **API Calls**: Axios  
- **UI Enhancements**: Swiper, React Icons  
- **Build Tool**: Vite  
- **Payment Gateway**: Razorpay  

---

## ✨ Features

- 🏠 **Home Page** – Browse restaurants with images, ratings, cuisine type, and location  
- 📋 **Restaurant Details** – View restaurant info, menu, and add items to cart  
- 🛒 **Cart Management** – Add/remove items, update quantity, and auto-calculate total  
- 💳 **Checkout Page**  
  - Auto-filled address via geolocation  
  - Cash on Delivery & Razorpay Online Payment  
- ✅ **Order Confirmation Page**  
- 📱 **Responsive UI** – Mobile-first and adaptive layout  
- 🔄 **Redux Integration** – Persistent cart and user flow  
- 🔐 **User Authentication** – Signup/Login with JWT
- 📝 **Order History** – Track past orders

---

🌟 Upcoming Features

👤 User Profile – Manage saved addresses, preferences

⭐ Ratings & Reviews – Rate restaurants and menu items

📊 Admin Dashboard – For restaurant owners to manage menu & orders

🔔 Push Notifications – Order status updates in real-time

🛎️ Table Booking – Reserve a table at restaurants

## 🚀 Getting Started

### 1. Clone the repository
```bash

```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

App will run at: [http://localhost:5173](http://localhost:5173)

---

## 📂 Project Structure

```
myRestro-frontend/
├── public/
├── src/
│   ├── components/       # Navbar, Footer, Cards, Home, RestaurantDetails, Cart etc Checkout
│   ├── utils/            # API Calls, Geolocation, Helpers  Cart Slice, Store Config
│   └── App.jsx           # Main Routing Component
├── package.json
└── README.md
```

---

## 💳 Razorpay Payment Integration

- Razorpay modal opens with total amount  
- On successful payment:
  - Order is created and stored
  - Cart is cleared
  - User is redirected to confirmation page

✅ Smooth, secure, and reliable payment flow.

---

## 📸 Screenshots

### 🏠 Homepage
![Home](public/screenshots/home.png)

### 🍽️ Restaurant Details
![Details](public/screenshots/details.png)

### 💳 Checkout
![Checkout](public/screenshots/checkout.png)

### 💳 Login
![Checkout](public/screenshots/loginimg.png)

### 💳 Signup
![Checkout](public/screenshots/signupimg.png)

---

## 🤝 Contributing

1. Fork the repository  
2. Create a branch: `git checkout -b feature-name`  
3. Make changes and commit: `git commit -m "Add feature"`  
4. Push to GitHub: `git push origin feature-name`  
5. Create a Pull Request  

---

## 🙋‍♂️ Author

**Arjun Kashyap**  
📧 [kashyaparjun083@@gmail.com](mailto:kashyaparjun083@gmail.com)  
🌐 [GitHub Profile](https://github.com/Arjun-0369-AI-ML-Developer)

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
