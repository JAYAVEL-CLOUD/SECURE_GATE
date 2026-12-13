
const initSqlJs = require("sql.js");
const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "users.sqlite");

async function initializeDatabase() {
    const SQL = await initSqlJs({
        locateFile: (file) =>
            path.join(
                __dirname,
                "..",
                "node_modules",
                "sql.js",
                "dist",
                file
            )
    });

    const db = fs.existsSync(dbPath)
        ? new SQL.Database(fs.readFileSync(dbPath))
        : new SQL.Database();

    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            created_at TEXT DEFAULT CURRENT_TIMESTAMP
        )
    `);

    function saveDatabase() {
        const data = db.export();
        fs.writeFileSync(dbPath, Buffer.from(data));
    }

    saveDatabase();

    console.log("Database initialized successfully!");

    return { db, saveDatabase };
}

module.exports = { initializeDatabase };
