# RawMart Blog Application - Setup Guide

This project consists of a **Laravel (PHP) Backend API** and a **React Frontend**.

## Prerequisites
1.  **PHP 8.2+**
2.  **Composer** (PHP dependency manager)
3.  **Node.js & npm**
4.  **MySQL Server**

---

## Backend Setup (Laravel)
1.  Navigate to the `backend` directory:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    composer install
    ```
3.  Copy `.env.example` to `.env` and configure your database:
    ```bash
    cp .env.example .env
    ```
    *Update `DB_DATABASE`, `DB_USERNAME`, and `DB_PASSWORD` in `.env`.*
4.  Generate app key and JWT secret:
    ```bash
    php artisan key:generate
    php artisan jwt:secret
    ```
5.  Run migrations:
    ```bash
    php artisan migrate
    ```
6.  Start the server:
    ```bash
    php artisan serve
    ```
    *The API will be available at `http://localhost:8000`.*

---

## Frontend Setup (React)
1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
    *The app will be available at `http://localhost:5173`.*

---

## API Documentation
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| POST | `/api/signup` | Register a new user | No |
| POST | `/api/login` | Login and get JWT token | No |
| GET | `/api/me` | Get current user info | Yes |
| GET | `/api/posts` | List all posts | Yes |
| POST | `/api/posts` | Create a new post | Yes |
| GET | `/api/posts/{id}` | Get post details | Yes |
| PUT | `/api/posts/{id}` | Update your post | Yes |
| DELETE | `/api/posts/{id}` | Delete your post | Yes |
| POST | `/api/posts/{post}/comments` | Add a comment | Yes |

---

## Features
- **Auto-Deletion**: Posts are automatically deleted after 24 hours via a scheduled task.
- **JWT Auth**: Secure authentication using JSON Web Tokens.
- **Micro-animations**: Premium UI experience with smooth transitions.
- **Responsive Design**: Works on mobile and desktop.
