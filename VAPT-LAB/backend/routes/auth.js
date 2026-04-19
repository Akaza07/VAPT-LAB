import express from 'express';
import jwt from 'jsonwebtoken';

const router = express.Router();
const JWT_SECRET = 'supersecret_vapt_key_change_me';

// Route: Set Difficulty
router.post('/set-difficulty', (req, res) => {
    const { difficulty } = req.body;
    if (['Low', 'Medium', 'High'].includes(difficulty)) {
        req.session.difficulty = difficulty;
        return res.json({ success: true, message: `Difficulty set to ${difficulty}` });
    }
    return res.status(400).json({ error: 'Invalid difficulty' });
});

// Route: Login (JWT Generation)
router.post('/login', (req, res) => {
    const { username } = req.body;
    const isSecure = req.difficulty === 'High';

    if (!username) {
         return res.status(400).json({ error: 'Username required' });
    }

    // In a real scenario we'd check DB. For JWT test, we'll just sign whatever username.
    const payload = { username, role: username === 'admin' ? 'admin' : 'user' };

    let token;
    if (!isSecure) {
        // [VULNERABLE] JWT None Algorithm Simulation or weak secret
        token = jwt.sign(payload, JWT_SECRET, { noTimestamp: true }); 
        // Note: Actual 'none' alg signing by jsonwebtoken library is deprecated/harder to do natively now without tricks,
        // but we can make a custom vulnerability checker below.
    } else {
        // [SECURE] Firm algorithm, expiration set
        token = jwt.sign(payload, JWT_SECRET, { algorithm: 'HS256', expiresIn: '1h' });
    }

    res.json({ success: true, token });
});

// Route: Protect endpoint showcasing JWT vulnerabilities
router.get('/profile', (req, res) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    const isSecure = req.difficulty === 'High';

    if (!token) return res.status(401).json({ error: 'No token provided' });

    if (!isSecure) {
        // [VULNERABLE] Custom weak verification that accepts 'none' alg
        try {
            const decodedBase64 = Buffer.from(token.split('.')[1], 'base64').toString();
            const decoded = JSON.parse(decodedBase64);
            const headerBase64 = Buffer.from(token.split('.')[0], 'base64').toString();
            const header = JSON.parse(headerBase64);

            if (header.alg === 'none') {
                return res.json({ success: true, message: 'Bypassed with None Alg!', user: decoded });
            }

            jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] }, (err, user) => {
                if (err) return res.status(403).json({ error: 'Invalid token' });
                return res.json({ success: true, user });
            });
        } catch (e) {
            return res.status(403).json({ error: 'Malformed token' });
        }
    } else {
        // [SECURE] Strict verification
        jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] }, (err, user) => {
            if (err) return res.status(403).json({ error: 'Invalid token' });
            res.json({ success: true, user });
        });
    }
});


// Route: IDOR Simulation
import database from '../database.js';

router.get('/user/:id', (req, res) => {
    const userId = req.params.id;
    const db = database.getDB();
    const isSecure = req.difficulty === 'High';
    
    // Assume req.session.userId holds the actual logged-in user if we had full session state.
    // For VAPT demo, we'll just assume they provide an auth header, and we check IDOR based on security level.

    db.get(`SELECT * FROM secrets WHERE user_id = ?`, [userId], (err, row) => {
        if (err) return res.status(500).json({ error: 'DB Error' });
        if (!row) return res.status(404).json({ error: 'User secret not found' });

        if (!isSecure) {
            // [VULNERABLE] Insecure Direct Object Reference - returns data no matter who asks
            res.json({ data: row });
        } else {
            // [SECURE] Must verify if the requester is actually the user_id (Mocked check)
            const requesterId = req.headers['x-user-id']; // Simulate auth check
            if (requesterId != userId) {
                return res.status(403).json({ error: 'Unauthorized: You can only view your own secrets.' });
            }
            res.json({ data: row });
        }
    });

});

export default router;
