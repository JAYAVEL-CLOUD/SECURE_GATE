# 🛡️ SecureGate — Secure Authentication System

### Building a stronger first line of defense against unauthorized access.

**SecureGate** is a cybersecurity-focused web application designed to demonstrate how secure authentication mechanisms help protect user accounts and sensitive information.

Unlike a basic login application, this project focuses on the security behind authentication — password protection, input validation, SQL injection prevention, session security, and login abuse prevention.

---

## 🔐 The Security Mission

Authentication is one of the most important entry points of any web application. Poorly implemented login systems can expose users to attacks such as:

- Password theft through insecure storage.
- SQL injection through unvalidated input.
- Unauthorized access to protected pages.
- Brute-force attempts through repeated login requests.
- Session-related security weaknesses.

**SecureGate was developed to demonstrate practical defenses against these common web application security risks.**

---

## ⚙️ Security Features & Implementation

| Security Layer | Implementation |
|---|---|
| Password Protection | bcrypt hashing with 12 salt rounds |
| Input Validation | Joi validation for registration and login |
| SQL Injection Prevention | Parameterized SQL queries |
| Authentication | Session-based authentication |
| Access Control | Protected dashboard routes |
| Brute-Force Mitigation | Login rate limiting |
| Security Headers | Helmet middleware |
| Secret Management | Environment variables using dotenv |
| Account Protection | Password comparison using bcrypt |

## 🧠 How SecureGate Works

```text
          USER
           |
           v
    Registration / Login
           |
           v
     Input Validation
           |
           v
    Authentication Layer
           |
       +---+---+
       |       |
       v       v
    Invalid  Valid
       |       |
       v       v
    Reject   Session Created
               |
               v
        Protected Dashboard
               |
               v
             Logout
```

---

## 🛠️ Technology Stack

**Backend**
- Node.js
- Express.js

**Frontend**
- HTML5
- CSS3
- JavaScript

**Database**
- SQLite (sql.js)

**Security Libraries**
- bcrypt
- Joi
- Helmet
- express-rate-limit
- express-session
- dotenv

---

## 📂 Project Architecture

```text
SecureGate/
│
├── database/
│   └── db.js
│
├── middleware/
│   └── auth.js
│
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   ├── index.html
│   ├── register.html
│   └── dashboard.html
│
├── server.js
├── .env
├── .gitignore
├── package.json
└── package-lock.json
```

---

## 🚀 Installation & Execution

### Prerequisites
- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Enter the project directory

```bash
cd secure-login-system
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory:

```env
PORT=3000
SESSION_SECRET=your_long_random_secret
NODE_ENV=development
```

Never upload your `.env` file or expose your session secret publicly.

### 5. Launch SecureGate

```bash
node server.js
```

### 6. Access the application

Open your browser and visit:

```text
http://localhost:3000
```

---

## 🧪 Security Testing

The application was tested for its core authentication and access-control behavior:

- Successful user registration.
- Successful login with valid credentials.
- Rejection of duplicate email registration.
- Password hash verification in the database.
- Successful logout.
- Prevention of unauthenticated dashboard access.
- Login rate-limiting behavior.

---

## 🎯 Project Objective

The primary objective of SecureGate is to understand and implement essential cybersecurity principles in a real web application.

This project demonstrates how multiple security mechanisms work together to strengthen an application's authentication process.

## 🔭 Future Enhancements

- Two-Factor Authentication (2FA).
- CSRF protection.
- Persistent production-ready session storage.
- Security event monitoring and logging.
- HTTPS deployment.
- Password reset and account recovery.

---

## 👨‍💻 Project Category

**Cybersecurity | Web Application Security | Secure Authentication**

*Developed as a hands-on cybersecurity project to explore secure coding practices and practical application-level defenses.*

---

**SecureGate — Security starts at the login.**