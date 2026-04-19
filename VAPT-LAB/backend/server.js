import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import session from 'express-session';
import cookieParser from 'cookie-parser';
import database from './database.js';

// Routes
import authRoutes from './routes/auth.js';
import injectionRoutes from './routes/injection.js';
import filesRoutes from './routes/files.js';

const app = express();
const PORT = process.env.PORT || 4000;

// Security Configuration Toggle
// In a real VAPT lab, we want an overarching "Secure Production Mode" switch.
// When false, the `difficulty` level is retrieved from user session.
const SECURE_MODE_FORCED = process.env.SECURE_MODE === 'true';

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan('dev'));

// Vulnerable Session Configuration (Difficulty toggles happen in routes)
app.use(session({
    secret: 'supersecret_vapt_key_change_me', // Weak secret
    resave: false,
    saveUninitialized: true,
    cookie: {
        secure: false, // Intentional: missing Secure flag
        httpOnly: false // Intentional: missing HttpOnly flag
    }
}));

// Mock Security Headers Middleware (Bypassable)
// Notice how helmet is configured intentionally weak if not forced to secure mode
app.use((req, res, next) => {
    if (SECURE_MODE_FORCED) {
        helmet()(req, res, next);
    } else {
        // intentionally avoiding helmet or applying weak headers
        res.setHeader('X-Powered-By', 'Express VAPT Lab 1.0');
        next();
    }
});

// Middleware to inject difficulty level
app.use((req, res, next) => {
    // If securely forced by server admin, override session difficulty
    if (SECURE_MODE_FORCED) {
        req.difficulty = 'High';
    } else {
        req.difficulty = req.session.difficulty || 'Low';
    }
    next();
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', secureMode: SECURE_MODE_FORCED, difficulty: req.difficulty });
});

// Route Mounts
app.use('/api/auth', authRoutes);
app.use('/api/injection', injectionRoutes);
app.use('/api/files', filesRoutes);

// Initialize DB and start server
database.initDB().then(() => {
    app.listen(PORT, () => {
        console.log(`[+] VAPT Lab Backend running on http://localhost:${PORT}`);
        console.log(`[-] Secure Mode Forced: ${SECURE_MODE_FORCED}`);
    });
});
