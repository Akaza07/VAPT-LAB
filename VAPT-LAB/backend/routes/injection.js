import express from 'express';
import database from '../database.js';

const router = express.Router();

// Route: SQL Injection (Login simulation, Search simulation)
// Difficulty: Low (Concatenation) -> High (Parameterized)
router.post('/sqli/login', (req, res) => {
    const { username, password } = req.body;
    const db = database.getDB();
    const isSecure = req.difficulty === 'High';

    if (!isSecure) {
        // [VULNERABLE] String concatenation
        const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
        db.get(query, (err, row) => {
            if (err) return res.status(500).json({ error: err.message, query }); // Information leakage!
            if (row) return res.json({ success: true, message: `Welcome ${row.username}!`, data: row, query });
            return res.status(401).json({ success: false, message: 'Invalid credentials', query });
        });
    } else {
        // [SECURE] Parameterized query
        const query = `SELECT * FROM users WHERE username = ? AND password = ?`;
        db.get(query, [username, password], (err, row) => {
            if (err) return res.status(500).json({ error: 'Database error' });
            if (row) return res.json({ success: true, message: `Welcome ${row.username}!` });
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        });
    }
});

router.get('/sqli/search', (req, res) => {
    const { q } = req.query;
    const db = database.getDB();
    const isSecure = req.difficulty === 'High';

    if (!isSecure) {
        // [VULNERABLE]
        const query = `SELECT * FROM users WHERE username LIKE '%${q}%'`;
        db.all(query, (err, rows) => {
            if (err) return res.status(500).json({ error: err.message, query });
            return res.json({ data: rows, query });
        });
    } else {
        // [SECURE]
        const query = `SELECT * FROM users WHERE username LIKE ?`;
        db.all(query, [`%${q}%`], (err, rows) => {
            if (err) return res.status(500).json({ error: 'Database error' });
            return res.json({ data: rows });
        });
    }
});


// Route: Command Injection
import { exec, execFile } from 'child_process';

router.post('/command', (req, res) => {
    const { ip } = req.body; // e.g., simulating a ping tool
    const isSecure = req.difficulty === 'High';

    if (!ip) {
        return res.status(400).json({ error: 'IP address required' });
    }

    if (!isSecure) {
        // [VULNERABLE] Passed directly to shell
        // Exploit example: 8.8.8.8; ls -la
        exec(`ping -c 1 ${ip}`, (error, stdout, stderr) => {
            res.json({ output: stdout || stderr, commandExecuted: `ping -c 1 ${ip}` });
        });
    } else {
        // [SECURE] No shell used, arguments passed as array
        execFile('ping', ['-c', '1', ip], (error, stdout, stderr) => {
             res.json({ output: stdout || stderr, secure: true });
        });
    }
});

// Route: XSS (Stored)
router.get('/xss/comments', (req, res) => {
    const db = database.getDB();
    db.all(`SELECT * FROM comments`, (err, rows) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        res.json({ data: rows });
    });
});

router.post('/xss/comments', (req, res) => {
    const { content, author } = req.body;
    const db = database.getDB();
    const isSecure = req.difficulty === 'High';

    let cleanContent = content;
    
    if (isSecure) {
        // [SECURE] Basic HTML sanitization simulation for the backend
        cleanContent = content.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    } 
    // [VULNERABLE] In Low mode, we just insert the raw content. The frontend will also dangerouslySetInnerHTML it.

    const stmt = db.prepare(`INSERT INTO comments (content, author) VALUES (?, ?)`);
    stmt.run(cleanContent, author, function(err) {
        if (err) return res.status(500).json({ error: 'Could not post comment' });
        res.json({ success: true, message: 'Comment posted', id: this.lastID });
    });
    stmt.finalize();
});


export default router;
