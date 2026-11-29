# 📚 MERN Book Store Application

A full-stack Book Store application built using the **MERN Stack (MongoDB, Express.js, React.js, and Node.js)**. This application allows users to register, log in, and manage books with complete CRUD functionality. It also includes JWT-based authentication and protected routes.

## 🚀 Live Demo - [Visit Book Store Application](https://mern-crud-bookstore-frontend.onrender.com)

**Link - (https://mern-crud-bookstore-frontend.onrender.com)**

## ✨ Features

- **User Authentication:** User registration and login.
- **JWT Authentication:** Secure authentication using JSON Web Tokens.
- **Protected Routes:** Restrict access to authorized users.
- **Create Books:** Add new books to the collection.
- **Read Books:** View the available books.
- **Update Books:** Edit existing book details.
- **Delete Books:** Remove books from the collection.
- **Password Encryption:** Secure password hashing using bcrypt.
- **Responsive UI:** User-friendly interface for different screen sizes.
- **RESTful APIs:** Backend APIs built using Express.js.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- React Hot Toast
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- CORS
- dotenv

### Deployment
- Render (Frontend & Backend)
- MongoDB Atlas (Database)

## 📂 Project Structure

```text
BookStore/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── .env
│
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd BookStore
```

### 3. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173
```

Start the backend server:

```bash
npm run dev
```

### 4. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:3000
```

Start the frontend development server:

```bash
npm run dev
```

### 5. Open the Application

Visit:

```text
http://localhost:5173
```

## 🔐 Authentication

The application uses JWT-based authentication to secure user sessions and protect restricted routes.

- Users can register and log in.
- Passwords are hashed using bcrypt.
- JWT tokens are used for authentication.
- Protected API routes verify the authentication token before allowing access.

## 🌐 Deployment

The application is deployed on Render.

- **Frontend:** React + Vite (Render Static Site)
- **Backend:** Node.js + Express.js (Render Web Service)
- **Database:** MongoDB Atlas

Environment variables are configured separately for production deployment.

## 👨‍💻 Author - MD WASIM ANSARI

Developed as a full-stack MERN project to demonstrate practical skills in frontend development, backend development, REST API integration, database management, CRUD operations, and authentication.

---

⭐ If you find this project useful, feel free to explore the live application!