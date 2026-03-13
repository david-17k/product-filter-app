# Product Filtering & Listing App (React + Vite)

A responsive product listing website that fetches products from a mock API and allows users to filter, sort, and persist filter state using URL query params and localStorage.

---

## ✨ Features

✅ Product Grid UI (Image, Name, Price, Description, Category)  
✅ Data fetched from Mock API (json-server)  
✅ Category Filter (checkboxes)  
✅ Price Range Filter (min/max)  
✅ Sorting:
- Price: Low → High
- Price: High → Low
- Name: A → Z
- Name: Z → A

✅ Loading state while fetching  
✅ Error handling for API failures  
✅ Empty state when no products match  
✅ Responsive layout (Mobile / Tablet / Desktop)  
✅ Accessibility (keyboard friendly + form labels)  
✅ URL Query Sync for filters and sorting  
✅ localStorage persistence for filters and sorting  
✅ Unit Tests (Vitest) for filtering/sorting logic  
✅ Docker + Docker Compose support

---

## 🧰 Tech Stack

- React + Vite
- Tailwind CSS
- json-server (Mock API)
- Vitest (Unit Testing)
- Docker + Docker Compose

---

## 📁 Project Structure

```txt
product-filter-app/
├── src/
│   ├── components/
│   │   ├── FilterSidebar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── SortDropdown.jsx
│   ├── data/
│   │   └── products.json
│   ├── utils/
│   │   ├── productUtils.js
│   │   └── productUtils.test.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── screenshots/
│   ├── 1-home.png
│   ├── 2-category-filter.png
│   ├── 3-sorting-url.png
│   └── 4-mobile-view.png
├── .env.example
├── Dockerfile
├── docker-compose.yml
├── package.json
└── README.md

🚀 Run Locally (Without Docker)
1- Install dependencies
npm install

2- Start Mock API (json-server)
npm run api


API runs on:

http://localhost:3001/products

3- Start Frontend
npm run dev


Frontend runs on:

http://localhost:5173/

🔎 URL Query Sync Example

Filters and sorting are stored in the URL, so refreshing the page keeps the same state.

Example:

http://localhost:5173/?category=Electronics&minPrice=0&maxPrice=5000&sortBy=price_asc

💾 localStorage Persistence

Filters and sorting preferences are stored in localStorage, so user selections remain even after browser refresh.

🧪 Run Unit Tests

This project includes 3 unit tests for filtering and sorting logic.

Run:

npm test

🐳 Run Using Docker (Recommended)
1-Start with Docker Compose
docker compose up --build

2- Open in browser

Frontend:

http://localhost:5173/

API:

http://localhost:3001/products

📸 Screenshots
1- Home Page

2- Category Filter Applied

3- Price Filter + Sorting + URL Query Params

4- Mobile Responsive View

♿ Accessibility Notes

All filter inputs are keyboard accessible

Inputs use labels and clear UI focus

Sorting dropdown is accessible using keyboard navigation