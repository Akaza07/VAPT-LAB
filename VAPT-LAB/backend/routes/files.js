import express from 'express';
import fs from 'fs';
import path from 'path';

const router = express.Router();

// Helper to determine the intended base directory for file operations
const FILES_DIR = path.join(process.cwd(), 'public_files');
if (!fs.existsSync(FILES_DIR)){
    fs.mkdirSync(FILES_DIR, { recursive: true });
    // Create a dummy file for LFI payload
    fs.writeFileSync(path.join(FILES_DIR, 'hello.txt'), 'Hello from the safe directory!');
}

// Route: Local File Inclusion / Path Traversal
router.get('/read', (req, res) => {
    const fileParam = req.query.file;
    const isSecure = req.difficulty === 'High';

    if (!fileParam) return res.status(400).json({ error: 'File parameter is missing (?file=...)' });

    if (!isSecure) {
        // [VULNERABLE] Path Traversal / LFI
        // Payload: ?file=../../../../etc/passwd (or equivalent on host OS)
        const filePath = path.join(FILES_DIR, fileParam);
        
        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) return res.status(500).json({ error: `Could not read file: ${filePath}` });
            res.send(data);
        });
    } else {
        // [SECURE] Preventing traverse by extracting only the base name
        const secureFileName = path.basename(fileParam);
        const filePath = path.join(FILES_DIR, secureFileName);

        // Additionally ensure the resolved path stays within the base directory (against symlinks)
        if (!filePath.startsWith(FILES_DIR)) {
             return res.status(403).json({ error: 'Path Traversal detected and blocked.' });
        }

        fs.readFile(filePath, 'utf8', (err, data) => {
            if (err) return res.status(500).json({ error: 'Could not read file' });
            res.send(data);
        });
    }
});

// Route: SSRF (Server-Side Request Forgery)
router.post('/ssrf/fetch', async (req, res) => {
    const { url } = req.body;
    const isSecure = req.difficulty === 'High';

    if (!url) return res.status(400).json({ error: 'URL is required' });

    if (!isSecure) {
        // [VULNERABLE] Fetching any URL requested by the user, including internal network (localhost, 169.254.169.254, etc.)
        try {
            const response = await fetch(url);
            const data = await response.text();
            res.send(data);
        } catch (error) {
            res.status(500).json({ error: 'Fetch failed', details: error.message });
        }
    } else {
        // [SECURE] Allow-list approach
        const validDomains = ['api.github.com', 'jsonplaceholder.typicode.com'];
        try {
            const parsedUrl = new URL(url);
            if (!validDomains.includes(parsedUrl.hostname)) {
                 return res.status(403).json({ error: 'SSRF blocked: Domain not in allow-list.' });
            }

            const response = await fetch(url);
             const data = await response.text();
            res.send(data);
        } catch (error) {
             res.status(500).json({ error: 'Fetch failed or invalid URL format' });
        }
    }
});


export default router;
