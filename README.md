# SME Loan Pre-Screen Application

A complete **SME Loan Pre-Screening system** consisting of a **backend API** and a **frontend web interface**.  
This tool helps evaluate whether a small or medium enterprise qualifies for a loan based on predefined criteria.

---

## 📌 Overview

This project allows users to:
- Enter SME business and financial details
- Run eligibility rules programmatically
- Get instant loan approval / rejection responses
- Manage all logic through a clean backend API and modern frontend

The application is organized into two parts:
- **backend/** → Node.js API logic  
- **frontend/** → Vite-based modern UI

---

## 🗂️ Project Structure

sme-loan-pre-screen-submission/
│
├── backend/
│ ├── data/ # Static or sample data used for processing
│ ├── node_modules/
│ ├── routes/ # API route handlers
│ ├── services/ # Business logic (loan calculations, validation)
│ ├── utils/ # Helper functions
│ ├── .env.example # Example environment config
│ ├── index.js # Entry point for backend server
│ ├── package.json
│ └── package-lock.json
│
└── frontend/
├── node_modules/
├── public/ # Static assets
├── src/ # UI components & pages
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js


---

## 🛠️ Tech Stack

### **Backend**
- Node.js
- Express.js
- Custom eligibility services & utilities

### **Frontend**
- HTML / CSS / JavaScript
- Vite (Fast frontend tooling)
- Fetch API for backend communication

---

## ⚙️ Installation & Setup

### **1️⃣ Clone the repository**

```bash
git clone https://github.com/BikashBangthai/sme-loan-pre-screen-submission.git
cd sme-loan-pre-screen-submission

🚀 Backend Setup
2️⃣ Install backend dependencies
cd backend
npm install4️⃣ Start backend server
npm start


Backend will run on:

http://localhost:5000  (or the PORT set in .env)

🌐 Frontend Setup
5️⃣ Install frontend dependencies
cd ../frontend
npm install

6️⃣ Start the frontend
npm run dev


Frontend runs on:

http://localhost:5173 (default Vite port)

🔄 How the System Works

User opens frontend and enters business details

Frontend sends data to backend API (/routes/...)

Services inside /services folder process the loan request

Backend returns result:

Eligible

Not Eligible

Additional Information Needed

Frontend displays result in a clean UI





👤 Author

Bikash Bangthai
GitHub: https://github.com/BikashBangthai


---

