# 💰 Finance Dashboard UI

A clean and interactive finance dashboard built using React, Tailwind CSS, and Recharts.

---

## 🚀 Features

* 📊 Dashboard Overview (Balance, Income, Expense)
* 📈 Balance Trend (Line Chart with animations)
* 🥧 Spending Breakdown (Pie Chart with animations)
* 📋 Transactions Table

  * Add Transaction (Admin only)
  * Delete Transaction (Admin only)
  * Search & Filter
* 🔐 Role-Based UI (Viewer / Admin)
* 🌙 Dark Mode (saved using localStorage)
* 💡 Insights Section
* ✨ Animations & Transitions (Framer Motion)
* 📤 Export Functionality

  * Export transactions as CSV
  * Export transactions as JSON

---

## 🛠️ Tech Stack

* React (Vite)
* Tailwind CSS
* Recharts (Charts)
* Framer Motion (Animations)
* Context API (State Management)

---

## ⚙️ Setup & Installation

### 1️⃣ Create Project (Vite)

```bash
npm create vite@latest
```

Select:

* React
* JavaScript

---

### 2️⃣ Install Dependencies

```bash
npm install
```

---

### 3️⃣ Install Tailwind CSS

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

#### tailwind.config.js

```js
content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
```

#### index.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

### 4️⃣ Install Recharts

```bash
npm install recharts
```

---

### 5️⃣ Install Framer Motion

```bash
npm install framer-motion
```

---

## ▶️ Run Project

```bash
npm run dev
```

---

## 🧠 Approach

* Used Context API for managing global state (transactions, role, dark mode)
* Implemented reusable components (Charts, Transactions, Insights)
* Added animations using Framer Motion for better user experience
* Enabled data persistence using localStorage (theme + transactions)
* Built export functionality for real-world usability (CSV & JSON)
* Focused on clean UI, responsiveness, and user-friendly interactions

---

## 📱 Responsive Design

* Works across desktop and smaller screens
* Flexible layout using Tailwind Grid & Flex

---

## 🎯 Future Improvements

* API integration
* Advanced filtering & grouping
* More analytics & insights
* UI enhancements (glassmorphism / premium cards)

---

## 👨‍💻 Author

Saurav Kumar Singh
