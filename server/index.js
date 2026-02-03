import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { createClient } from '@libsql/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

dotenv.config({ path: '../.env' });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Auth & Role Middleware
const authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'System access restricted' });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.status(401).json({ error: 'Protocol token expired or invalid' });
    }
};

const isAdmin = async (req, res, next) => {
    try {
        const result = await db.execute({
            sql: 'SELECT role FROM users WHERE id = ?',
            args: [req.user.id]
        });
        if (result.rows[0]?.role === 'admin') {
            next();
        } else {
            res.status(403).json({ error: 'Insufficient clearance level' });
        }
    } catch (err) {
        res.status(500).json({ error: 'Security clearance verification failure' });
    }
};

const db = createClient({
    url: process.env.VITE_TURSO_DATABASE_URL || "",
    authToken: process.env.VITE_TURSO_AUTH_TOKEN || "",
});

const JWT_SECRET = process.env.JWT_SECRET || 'aura_fallback_secret';

// Initialize Database
async function initDb() {
    try {
        await db.execute(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        username TEXT UNIQUE,
        password TEXT,
        role TEXT DEFAULT 'user',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

        // Migration: Add role column if it doesn't exist for legacy users
        try {
            await db.execute('ALTER TABLE users ADD COLUMN role TEXT DEFAULT "user"');
        } catch (e) {
            // Already exists or other error
        }

        await db.execute(`
      CREATE TABLE IF NOT EXISTS progress (
        user_id TEXT PRIMARY KEY,
        data TEXT,
        last_updated DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);

        // Seed Master Admin: DSA AURA
        const adminId = 'admin-master-001';
        const adminUsername = 'DSA AURA';
        const adminPassword = '12344321$$$!';
        const hashedAdminPassword = await bcrypt.hash(adminPassword, 10);

        await db.execute({
            sql: 'INSERT INTO users (id, username, password, role) VALUES (?, ?, ?, ?) ON CONFLICT(username) DO UPDATE SET role="admin", password=excluded.password',
            args: [adminId, adminUsername, hashedAdminPassword, 'admin']
        });

        console.log('Turso DB Initialized & Master Admin Synced');
    } catch (err) {
        console.error('DB Init Error:', err);
    }
}

initDb();

// Authentication Routes
app.post('/api/auth/signup', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ error: 'Missing credentials' });

    try {
        const id = Math.random().toString(36).substring(2, 11);
        const hashedPassword = await bcrypt.hash(password, 10);

        await db.execute({
            sql: 'INSERT INTO users (id, username, password) VALUES (?, ?, ?)',
            args: [id, username, hashedPassword]
        });

        const token = jwt.sign({ id, username, role: 'user' }, JWT_SECRET, { expiresIn: '7d' });
        res.json({ token, user: { id, username, role: 'user' } });
    } catch (err) {
        if (err.message.includes('UNIQUE')) {
            return res.status(400).json({ error: 'Identity already protocol-active' });
        }
        res.status(500).json({ error: 'Protocol violation during registration' });
    }
});

app.post('/api/auth/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        const result = await db.execute({
            sql: 'SELECT * FROM users WHERE username = ?',
            args: [username]
        });

        const user = result.rows[0];
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ error: 'Invalid security clearance' });
        }

        const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
        res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
    } catch (err) {
        res.status(500).json({ error: 'Authentication protocol failure' });
    }
});

// Progress Routes
app.get('/api/progress', authenticate, async (req, res) => {
    try {
        const result = await db.execute({
            sql: 'SELECT data FROM progress WHERE user_id = ?',
            args: [req.user.id]
        });

        if (result.rows.length > 0) {
            res.json(JSON.parse(result.rows[0].data));
        } else {
            res.json(null);
        }
    } catch (err) {
        res.status(500).json({ error: 'Failed to retrieve mission progress' });
    }
});

app.post('/api/progress', authenticate, async (req, res) => {
    try {
        const data = JSON.stringify(req.body);
        await db.execute({
            sql: 'INSERT INTO progress (user_id, data, last_updated) VALUES (?, ?, CURRENT_TIMESTAMP) ON CONFLICT(user_id) DO UPDATE SET data = excluded.data, last_updated = CURRENT_TIMESTAMP',
            args: [req.user.id, data]
        });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Failed to synchronize mission data' });
    }
});

// Admin Routing
app.get('/api/admin/users', authenticate, isAdmin, async (req, res) => {
    try {
        const result = await db.execute(`
      SELECT u.id, u.username, u.role, u.created_at, p.data as progress_data
      FROM users u
      LEFT JOIN progress p ON u.id = p.user_id
    `);

        const users = result.rows.map(row => ({
            id: row.id,
            username: row.username,
            role: row.role,
            created_at: row.created_at,
            progress: row.progress_data ? JSON.parse(row.progress_data) : null
        }));

        res.json(users);
    } catch (err) {
        res.status(500).json({ error: 'Failed to access operative intelligence' });
    }
});

app.delete('/api/admin/users/:id', authenticate, isAdmin, async (req, res) => {
    try {
        await db.execute({
            sql: 'DELETE FROM progress WHERE user_id = ?',
            args: [req.params.id]
        });
        await db.execute({
            sql: 'DELETE FROM users WHERE id = ?',
            args: [req.params.id]
        });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: 'Failed to purge operative identity' });
    }
});

// Start Server (Only in Dev or if not running as serverless)
if (process.env.NODE_ENV !== 'production') {
    app.listen(PORT, () => {
        console.log(`Aura Backend operational on port ${PORT}`);
        console.log(`Command Center: http://localhost:${PORT}`);
    });
}

export default app;
