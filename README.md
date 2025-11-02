# 🧭 Mini E-Commerce Dashboard

A simple **Product & Order Management Dashboard** built with **Next.js**, **ShadCN UI**, and **Tailwind CSS**.

---

## 🚀 Tech Stack
- **Framework:** Next.js 14+
- **UI:** ShadCN UI + Tailwind CSS
- **Forms & Validation:** React Hook Form + Zod
- **Data Fetching:** TanStack Query (React Query)
- **Tables:** TanStack Table v8
- **Icons:** Lucide React
- **Charts:** Recharts or Chart.js
- **Mock Data:** MockAPI.io / local JSON

---

## 📦 Features

### 🧩 Dashboard Layout
- Sidebar navigation (Products / Orders)
- Topbar with avatar + dark mode toggle
- Fully responsive

### 🛍️ Product Management
**Create Product Page**
- Fields: Name, SKU, Category, Price, Stock, Description, Image, Status  
- Validation using Zod  
- Success toast + redirect to Product List

**Product List Page**
- Table built with TanStack Table  
- Supports pagination, sorting, filtering, and column visibility  
- Edit/Delete actions  
- Stock and status indicators

### 📦 Order Management
**Create Order Page**
- Auto-generated Order ID (`oId-xxxxx`)
- Multi-product selection  
- Auto-calculated total  
- Client & delivery details form  
- Form validation + summary card

**Order List Page**
- Table showing all orders  
- Columns: Order ID, Client, Status, Total, Date, Actions  
- Pagination + sorting + filtering

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repo
```bash
git clone https://github.com/your-username/ecommerce-dashboard.git
cd ecommerce-dashboard
```

### 2️⃣ Install Dependencies
```bash
bun install
# or
npm install
```

### 3️⃣ Run the App
```bash
npm run dev
#or
bun dev
```


