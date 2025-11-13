# Frontend Assignment — React (Vite) JavaScript

## Overview
Responsive React app with Login, Register, and protected Dashboard. Uses Local Storage for auth and Recharts for charts.
# 🚀 Frontend Assignment — React Application

## Developed by: Sandhya R

This is a fully responsive React.js Frontend Application built as part of a frontend assignment.  
It includes user authentication, protected routes, and a dynamic dashboard with charts built using **Recharts**.

##  Features

### 🔐 Authentication
- **Register Page:** Allows new users to sign up using email and password.
- **Login Page:** Authenticates existing users.
- **Validation:** Prevents invalid email formats and mismatched passwords.
- **Local Storage:** Used for saving and validating user credentials.
- **Protected Routes:** Only logged-in users can access the Dashboard.

### 📊 Dashboard
- Displays three **interactive charts** using **Recharts**:
  - 📈 Line Chart — User Growth over months
  - 📊 Bar Chart — Monthly Sales by Category
  - 🥧 Pie Chart — Task Status Breakdown
- Charts are responsive and adjust automatically to different screen sizes.
- Includes a collapsible sidebar (Navbar) with:
  - Dashboard
  - Reports
  - Settings
  - Logout button
- Displays logged-in user’s email.

### 🖥️ Responsive Design
- Works perfectly on both **desktop** and **mobile screens**.
- Sidebar hides or shrinks on smaller devices.

## 🧠 Tech Stack

 Category -Technologies Used 

 Frontend Framework - React.js (Vite) 
 Routing - React Router DOM 
 Chart Library - Recharts 
 Styling - Plain CSS 
 Authentication -Local Storage (browser-based) 
 Deployment -Vercel / Netlify (recommended)

## Notes
- Users are stored in `localStorage` under `users` (an array of objects `{ email, password }`).
- Current logged-in user email saved as `auth` in `localStorage`.
