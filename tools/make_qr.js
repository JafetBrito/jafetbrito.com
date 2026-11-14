// Genera img/contacto-qr.svg a partir de jafet-brito.vcf usando el codificador de QR JB (proyecto propio).
// Uso: node tools/make_qr.js "<carpeta de QR JB>"
const fs = require('fs');
const path = require('path');

const qrjb = process.argv[2];
const E = require(path.join(qrjb, 'js', 'qr-encoder.js'));
const D = require(path.join(qrjb, 'js', 'qr-decoder.js'));
const root = path.join(__dirname, '..');

const vcard = fs.readFileSync(path.join(root, 'jafet-brito.vcf'), 'utf8').replace(/\r?\n/g, '\r\n').trim();
const qr = E.encode(vcard, { ecl: 'M' });

// Comprobación: se vuelve a leer la matriz y debe dar exactamente el mismo texto
const back = D.decodeMatrix(qr.modules);
if (!back || back.text !== vcard) throw new Error('El QR generado no se lee igual que la tarjeta');

const n = qr.size, q = 4, dim = n + 2 * q;
let d = '';
qr.modules.forEach((row, y) => row.forEach((on, x) => { if (on) d += `M${x} ${y}h1v1h-1Z`; }));
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="${dim * 10}" height="${dim * 10}" shape-rendering="crispEdges"><path d="M0 0H${dim}V${dim}H0V0Z" fill="#ffffff"/><g transform="translate(${q} ${q})"><path d="${d}" fill="#000000"/></g></svg>\n`;
fs.writeFileSync(path.join(root, 'img', 'contacto-qr.svg'), svg);
console.log(`QR versión ${qr.version}, ${n}x${n} módulos, verificado`);
