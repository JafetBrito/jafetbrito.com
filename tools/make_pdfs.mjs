// Genera los PDF de las hojas de vida imprimiendo cada página con Chrome (usa el estilo @media print de cv.css).
// Lo llama tools/build.py:  node tools/make_pdfs.mjs <raíz-del-sitio> <trabajos.json>
//   trabajos.json = [{ "path": "/es/cv/", "out": "es/cv/Jafet_Brito_CV.pdf", "phone": "..." }, ...]
// El teléfono solo se agrega dentro del PDF; no aparece en el HTML publicado.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, existsSync, statSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, extname } from 'node:path';

const [root, jobsFile] = process.argv.slice(2);
const jobs = JSON.parse(readFileSync(jobsFile, 'utf8'));
const CHROME = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].find(p => existsSync(p));
if (!CHROME) { console.error('No se encontró Chrome ni Edge para generar los PDF.'); process.exit(1); }

// Servidor estático mínimo para que las rutas absolutas (/assets/...) funcionen
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json' };
const server = createServer((req, res) => {
    let file = join(root, decodeURIComponent(req.url.split('?')[0]));
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(readFileSync(file));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const port = 9800 + Math.floor(Math.random() * 150);
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'pdf-'))}`, 'about:blank']);
const sleep = ms => new Promise(r => setTimeout(r, ms));
let target;
for (let i = 0; i < 75 && !target; i++) {
    await sleep(200);
    try { target = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t => t.type === 'page'); } catch { /* aún arrancando */ }
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let id = 0; const pending = new Map();
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });

await send('Page.enable');
for (const job of jobs) {
    await send('Page.navigate', { url: base + job.path });
    await sleep(1800);
    const phone = JSON.stringify(job.phone || '');
    await send('Runtime.evaluate', { expression: `(() => {
        const meta = document.querySelector('.cv-meta');
        if (meta && ${phone}) meta.textContent += ' · ' + ${phone};
        return document.fonts ? document.fonts.ready.then(() => true) : true;
    })()`, awaitPromise: true });
    const { data } = await send('Page.printToPDF', { preferCSSPageSize: true, printBackground: false });
    writeFileSync(join(root, job.out), Buffer.from(data, 'base64'));
    console.log('PDF', job.out);
}
ws.close(); chrome.kill(); server.close();
process.exit(0);
