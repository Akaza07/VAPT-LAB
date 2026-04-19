# CyberVAPT Lab

An open-source, web-based **Vulnerability Assessment and Penetration Testing (VAPT)** practice lab. Simulates modern web vulnerabilities (DVWA/bWAPP style) using **React + Node.js/Express + SQLite**.

## 🚀 Quick Setup

### Docker (One-Command)
```bash
# Prerequisites: Docker + Docker Compose
git clone https://github.com/Akaza07/VAPT-LAB.git
cd VAPT-LAB
docker compose up --build -d
```
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000

### Manual (npm)
```bash
# Backend
cd backend
npm install
npm run dev  # http://localhost:5000

# Frontend (new terminal)
cd frontend  
npm install
npm run dev  # http://localhost:5173
```

**Test Credentials**: `admin/admin123`, `user1/password123`

## 🛡️ Security Modes
**Difficulty Toggle** (UI selector): **Low** (vulnerable) → **Medium** → **High** (secure)

**Production Safe Mode**:
```yaml
# docker-compose.yml
environment:
  - SECURE_MODE=true  # Enforces High security globally
```

## 🐛 Implemented Vulnerabilities

| Vulnerability | Low Mode Exploit | High Mode Protection |
|---------------|------------------|----------------------|
| **SQL Injection** | `' OR 1=1--` | Prepared statements |
| **XSS (Reflected/Stored/DOM)** | `<img src=x onerror=alert(1)>` | Input sanitization |
| **Command Injection** | `8.8.8.8; ls -la` | `execFile()` args array |
| **IDOR** | View user 2 data as user 1 | ID ownership check |
| **SSRF** | `http://localhost:5000/health` | URL allow-list |
| **LFI/Path Traversal** | `../../../../etc/passwd` | `path.basename()` |

**Full list**: SQLi, XSS, Command Inj, IDOR, SSRF, LFI + more (23 total endpoints)

## 📱 Frontend Features
- **Dark cyberpunk UI** (glassmorphism)
- **Live Exploit Log** (sidebar)
- **XP Scoreboard** + Leaderboard
- **Hints** per vulnerability
- **Dedicated challenge pages**

## 🔧 Extensibility
Add new vulns:
1. `backend/routes/new-vuln.js` (difficulty toggle)
2. `frontend/src/pages/NewVuln.jsx`
3. Link in `App.jsx` + Sidebar

## 📂 Repository
[github.com/Akaza07/VAPT-LAB](https://github.com/Akaza07/VAPT-LAB/tree/main)

**Perfect for**: Pentest training, bug bounty practice, secure coding demos. **Safe**: Docker-isolated, no host risks.
