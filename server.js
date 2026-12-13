
// Load environment variables
require("dotenv").config();

// Import required packages
const express = require("express");
const bcrypt = require("bcrypt");
const Joi = require("joi");
const helmet = require("helmet");
const session = require("express-session");
const rateLimit = require("express-rate-limit");
const path = require("path");

// Import database and authentication middleware
const { initializeDatabase } = require("./database/db");
const { requireAuth } = require("./middleware/auth");

// Create the Express application
const app = express();

// Set the server port
const PORT = process.env.PORT || 3000;

// Configure security headers
app.use(helmet());

// Parse JSON data sent by the browser
app.use(express.json());

// Parse form data
app.use(express.urlencoded({ extended: false }));

// Configure login sessions
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 1000 * 60 * 30
        }
    })
);

// Limit repeated login attempts
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    message: {
        message: "Too many login attempts. Please try again later."
    },
    standardHeaders: true,
    legacyHeaders: false
});

// Limit repeated registration attempts
const registerLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    message: {
        message: "Too many registration attempts. Please try again later."
    },
    standardHeaders: true,
    legacyHeaders: false
});

// Registration input validation
const registerSchema = Joi.object({
    name: Joi.string().trim().min(2).max(50).required(),
    email: Joi.string().trim().email().max(254).required(),
    password: Joi.string().min(8).required()
});

// Login input validation
const loginSchema = Joi.object({
    email: Joi.string().trim().email().max(254).required(),
    password: Joi.string().min(8).required()
});

// Database references
let db;
let saveDatabase;

// User registration API
app.post("/api/register", registerLimiter, async (req, res) => {
    // Validate registration details
    const { error, value } = registerSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            message: error.details[0].message
        });
    }

    const { name, email, password } = value;

    // bcrypt supports passwords up to 72 bytes
    if (Buffer.byteLength(password, "utf8") > 72) {
        return res.status(400).json({
            message: "Password is too long."
        });
    }

    try {
        // Hash the password
        const passwordHash = await bcrypt.hash(password, 12);

        // Insert user details using a parameterized query
        db.run(
            `INSERT INTO users (name, email, password_hash)
             VALUES (?, ?, ?)`,
            [name, email.toLowerCase(), passwordHash]
        );

        // Save changes to the database file
        saveDatabase();

        return res.status(201).json({
            message: "Registration successful!"
        });

    } catch (error) {
        // Check for duplicate email
        if (error.message.includes("UNIQUE constraint failed")) {
            return res.status(409).json({
                message: "An account with this email already exists."
            });
        }

        console.error("Registration error:", error);

        return res.status(500).json({
            message: "Something went wrong. Please try again."
        });
    }
});

// User login API
app.post("/api/login", loginLimiter, async (req, res) => {
    // Validate login details
    const { error, value } = loginSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            message: "Invalid email or password."
        });
    }

    const { email, password } = value;

    try {
        // Find the user using a parameterized query
        const statement = db.prepare(
            "SELECT id, name, email, password_hash FROM users WHERE email = ?"
        );

        statement.bind([email.toLowerCase()]);

        const user = statement.step()
            ? statement.getAsObject()
            : null;

        statement.free();

        // Compare the entered password with the stored hash
        const passwordMatches = user
            ? await bcrypt.compare(password, user.password_hash)
            : false;

        if (!passwordMatches) {
            return res.status(401).json({
                message: "Invalid email or password."
            });
        }

        // Regenerate session after successful login
        req.session.regenerate((err) => {
            if (err) {
                return res.status(500).json({
                    message: "Unable to create login session."
                });
            }

            req.session.user = {
                id: user.id,
                name: user.name,
                email: user.email
            };

            req.session.save((err) => {
                if (err) {
                    return res.status(500).json({
                        message: "Unable to save login session."
                    });
                }

                return res.json({
                    message: "Login successful!",
                    redirect: "/dashboard.html"
                });
            });
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Something went wrong. Please try again."
        });
    }
});

// User logout API
app.post("/api/logout", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error("Logout error:", err);

            return res.status(500).json({
                message: "Unable to log out. Please try again."
            });
        }

        res.clearCookie("connect.sid");

        return res.json({
            message: "Logout successful!",
            redirect: "/"
        });
    });
});

// Check whether the user is logged in
app.get("/api/me", requireAuth, (req, res) => {
    return res.json({
        authenticated: true,
        user: req.session.user
    });
});

// Protect the dashboard page
app.get("/dashboard.html", requireAuth, (req, res) => {
    res.sendFile(path.join(__dirname, "public", "dashboard.html"));
});

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));


// Initialize database and start the server
async function startServer() {
    try {
        const database = await initializeDatabase();

        db = database.db;
        saveDatabase = database.saveDatabase;

        app.listen(PORT, () => {
            console.log(`Secure Login System running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Failed to start server:", error);
        process.exit(1);
    }
}

startServer();
