# CyberVAPT Lab
An open-source, web-based Vulnerability Assessment and Penetration Testing (VAPT) practice lab designed to simulate common web application vulnerabilities (like DVWA/bWAPP) in a modern tech stack (React + Node.js/Express + SQLite).

## 🚀 Quick Setup (One-Command Deployment)

Make sure you have Docker and Docker Compose installed.

1. Clone this repository.
2. Run the following command from the root directory:
   ```bash
   docker-compose up --build
   ```
3. Access the lab:
   - Frontend: `http://localhost:5173`
   - Backend API: `http://localhost:5000`

## 🛡️ Security Modes
The lab features dynamic difficulty toggles in the UI (Low, Medium, High) which modify the backend logic on a per-session basis.

**Secure Production Mode:** 
If you want to deploy this application on a public-facing network safely, you must edit the `docker-compose.yml` and set the backend environment variable `SECURE_MODE=true`. This globally enforces strict security headers (Helmet), Parameterized queries, sanitization, and overrides all session-based difficulty toggles to "High".

## 🐛 Implemented Vulnerabilities

### 1. SQL Injection (SQLi)
- **Difficulty Low:** Direct string concatenation. Use payloads like `admin' OR 1=1--` to bypass authentication.
- **Difficulty High:** Prepared Statements neutralize the attack.

### 2. Cross-Site Scripting (XSS)
- **Difficulty Low:** Raw user input is saved to the DB and rendered via `dangerouslySetInnerHTML` in React. Use payloads like `<img src=x onerror=alert(1)>`.
- **Difficulty High:** Backend sanitizes angle brackets.

### 3. Command Injection
- **Difficulty Low:** Uses `child_process.exec` allowing command chaining. Try payloads like `8.8.8.8; ls -la`.
- **Difficulty High:** Uses `child_process.execFile` and passes arguments as an array, neutralizing shell operators.

### 4. Insecure Direct Object References (IDOR)
- **Difficulty Low:** Backend queries data strictly based on user-supplied IDs. You can view user 2's data while authenticated as user 1.
- **Difficulty High:** Backend verifies the requested ID against the authenticated session token.

### 5. Server-Side Request Forgery (SSRF)
- **Difficulty Low:** Server blindly fetches requested URLs. Try hitting local metadata endpoints like `http://localhost:5000/api/health`.
- **Difficulty High:** Validates URLs against a strict allow-list.

### 6. Local File Inclusion (LFI) / Path Traversal
- **Difficulty Low:** Backend directly uses `path.join` with user input. Payload: `../../../../etc/passwd`
- **Difficulty High:** Uses `path.basename` to extract only the filename.

## 🤝 Extensibility
To add a new vulnerability:
1. Create a new route file in `backend/routes/`.
2. Add the dynamic security toggle check (`const isSecure = req.difficulty === 'High';`).
3. Build the corresponding UI component in `frontend/src/pages/`.
4. Link it in `frontend/src/App.jsx` and `Sidebar.jsx`.
