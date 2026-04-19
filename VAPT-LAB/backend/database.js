import sqlite3 from 'sqlite3';
import fs from 'fs';

const DB_PATH = './vaptlab.db';

const initDB = () => {
    return new Promise((resolve, reject) => {
        const db = new (sqlite3.verbose()).Database(DB_PATH, (err) => {
            if (err) {
                console.error('Error connecting to database', err);
                return reject(err);
            }
            console.log('Connected to SQLite DB');
        });

        db.serialize(() => {
            // Drop existing tables for fresh start
            db.run(`DROP TABLE IF EXISTS users`);
            db.run(`DROP TABLE IF EXISTS comments`);
            db.run(`DROP TABLE IF EXISTS secrets`);

            // Create users table
            db.run(`
                CREATE TABLE users (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    username TEXT UNIQUE,
                    password TEXT,
                    role TEXT
                )
            `);

            // Create comments table (for XSS and SQLi)
            db.run(`
                CREATE TABLE comments (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    content TEXT,
                    author TEXT
                )
            `);

            // Create secrets table (for IDOR and SQLi)
            db.run(`
                CREATE TABLE secrets (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    user_id INTEGER,
                    secret_data TEXT
                )
            `);

            // Seed User Data
            const userStmt = db.prepare(`INSERT INTO users (username, password, role) VALUES (?, ?, ?)`);
            userStmt.run('admin', 'admin123', 'admin'); // Weak creds
            userStmt.run('user', 'password', 'user');
            userStmt.run('neo', 'matrix', 'user');
            userStmt.finalize();

            // Seed Secrets Data
            const secretStmt = db.prepare(`INSERT INTO secrets (user_id, secret_data) VALUES (?, ?)`);
            secretStmt.run(1, 'Admin super secret API key: AKIA-FAKE-ADMIN-KEY');
            secretStmt.run(2, 'Users bank account number: 1234-5678-9012');
            secretStmt.finalize();
            
            // Seed Comments Data
            const commentStmt = db.prepare(`INSERT INTO comments (content, author) VALUES (?, ?)`);
            commentStmt.run('Welcome to the VAPT Lab!', 'admin');
            commentStmt.finalize();

            resolve(db);
        });
    });
};

const getDB = () => {
    return new (sqlite3.verbose()).Database(DB_PATH);
};

export default { initDB, getDB };
