<?php
/*
 * Guardián de jafetbrito.com — vigila public_html y te avisa por correo si algo cambia.
 *
 * Qué hace (cada vez que lo corre el cron):
 *   - Calcula la huella (SHA-256) de cada archivo de public_html.
 *   - La compara con la última versión aprobada (baseline.json, guardado FUERA de public_html).
 *   - Si hay archivos nuevos, modificados o borrados, te manda un correo con la lista.
 *   - Marca como PELIGROSO cualquier archivo ejecutable (.php, .phtml, .phar, .cgi, .sh, .py, .pl...):
 *     el sitio es 100 % estático, así que nunca debería existir uno.
 *   - Busca código típico de virus en .js/.html/.htaccess (eval(atob, base64_decode, iframes ocultos...).
 *   - NO borra ni cambia nada: solo avisa. Tú decides qué hacer.
 *
 * Instalación en Hostinger (ver LEEME.txt):
 *   1. Sube esta carpeta a  /home/<usuario>/domains/jafetbrito.com/guard/   (al lado de public_html, NO dentro).
 *   2. hPanel → Avanzado → Cron Jobs → cada hora:
 *        /usr/bin/php /home/<usuario>/domains/jafetbrito.com/guard/guard.php
 *   3. La primera vez guarda la versión actual como "aprobada" y te manda un correo de confirmación.
 *
 * Después de subir una versión nueva del sitio, apruébala para que no te avise de esos cambios:
 *   en Cron Jobs ejecuta una vez:  /usr/bin/php .../guard/guard.php --aprobar
 *   (o borra baseline.json y se vuelve a crear en la siguiente corrida).
 */

// ---------------------------------------------------------------- Configuración
const ALERT_EMAIL = 'jafetbrito@rubicsdigitalsolutions.ca';   // a dónde llegan los avisos
const FROM_EMAIL  = 'guardian@jafetbrito.com';                 // remitente (dominio propio = menos spam)
$WEBROOT  = dirname(__DIR__) . '/public_html';                 // carpeta que se vigila
$BASELINE = __DIR__ . '/baseline.json';                         // versión aprobada
$LOG      = __DIR__ . '/guard.log';

// Extensiones que jamás deberían existir en un sitio estático
const DANGEROUS_EXT = ['php', 'php3', 'php4', 'php5', 'php7', 'php8', 'phtml', 'phar', 'pht', 'phps', 'cgi', 'pl', 'py', 'sh', 'asp', 'aspx', 'jsp', 'exe', 'dll', 'so'];
// Código típico de inyecciones en archivos de texto
const SUSPICIOUS = [
    '/eval\s*\(\s*(atob|unescape|base64_decode|gzinflate|str_rot13)/i',
    '/base64_decode\s*\(/i',
    '/document\.write\s*\(\s*unescape/i',
    '/String\.fromCharCode\s*\((\s*\d+\s*,){20,}/i',
    '/<iframe[^>]+(width|height)\s*=\s*["\']?0/i',
    '/<script[^>]+src=["\']https?:\/\/(?!(pagead2\.googlesyndication\.com|cdn\.tailwindcss\.com|app\.cal\.com|fonts\.googleapis\.com|www\.googletagmanager\.com))[^"\']+/i',
    '/(auto_prepend_file|auto_append_file|php_value|AddHandler|SetHandler)/i',
    '/RewriteCond\s+%\{HTTP_(USER_AGENT|REFERER)\}.*(google|bing|yahoo)/i',
];
const TEXT_EXT = ['html', 'htm', 'js', 'css', 'txt', 'xml', 'json', 'svg', 'htaccess', 'vcf'];

// ---------------------------------------------------------------- Solo por línea de comandos (cron)
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }

function log_line($msg) { global $LOG; file_put_contents($LOG, date('c') . "  $msg\n", FILE_APPEND); }

function scan($root) {
    $files = [];
    $it = new RecursiveIteratorIterator(new RecursiveDirectoryIterator($root, FilesystemIterator::SKIP_DOTS));
    foreach ($it as $f) {
        if (!$f->isFile()) continue;
        $rel = substr($f->getPathname(), strlen($root) + 1);
        $files[str_replace('\\', '/', $rel)] = hash_file('sha256', $f->getPathname());
    }
    ksort($files);
    return $files;
}

function ext_of($path) {
    $base = strtolower(basename($path));
    if ($base === '.htaccess' || $base === '.user.ini' || $base === 'php.ini') return $base === '.htaccess' ? 'htaccess' : 'php';
    // detecta trucos como "foto.jpg.php" o "x.php.jpg"
    $parts = explode('.', $base);
    foreach (array_slice($parts, 1) as $p) if (in_array($p, DANGEROUS_EXT, true)) return $p;
    return end($parts);
}

function inspect($root, $path) {
    $warnings = [];
    $ext = ext_of($path);
    if (in_array($ext, DANGEROUS_EXT, true)) $warnings[] = "archivo ejecutable (.$ext) — el sitio no usa ninguno";
    if (in_array($ext, TEXT_EXT, true)) {
        $text = @file_get_contents("$root/$path", false, null, 0, 2000000);
        if ($text !== false) {
            if (preg_match('/<\?php|<\?=/i', $text)) $warnings[] = 'contiene código PHP';
            foreach (SUSPICIOUS as $re) if (preg_match($re, $text, $m)) $warnings[] = 'patrón sospechoso: ' . substr($m[0], 0, 90);
        }
    }
    return $warnings;
}

function send_mail($subject, $body) {
    $headers = 'From: Guardián jafetbrito.com <' . FROM_EMAIL . ">\r\nContent-Type: text/plain; charset=UTF-8";
    $ok = @mail(ALERT_EMAIL, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers);
    log_line(($ok ? 'correo enviado: ' : 'NO se pudo enviar el correo: ') . $subject);
}

// ---------------------------------------------------------------- Programa
if (!is_dir($WEBROOT)) { log_line("No existe $WEBROOT"); fwrite(STDERR, "No existe $WEBROOT\n"); exit(1); }
$current = scan($WEBROOT);
$approve = in_array('--aprobar', $argv, true) || in_array('--approve', $argv, true);

if ($approve || !file_exists($BASELINE)) {
    file_put_contents($BASELINE, json_encode(['fecha' => date('c'), 'archivos' => $current], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
    $danger = [];
    foreach ($current as $path => $_) if ($w = inspect($WEBROOT, $path)) $danger[] = "  ⚠ $path: " . implode('; ', $w);
    $body = "Se guardó la versión actual de public_html como aprobada (" . count($current) . " archivos).\n"
          . "A partir de ahora recibirás un correo si se agrega, cambia o borra cualquier archivo.\n";
    if ($danger) $body .= "\nATENCIÓN: estos archivos de la versión aprobada se ven peligrosos, revísalos:\n" . implode("\n", $danger) . "\n";
    send_mail(($danger ? '⚠ ' : '✅ ') . 'Guardián activado en jafetbrito.com', $body);
    echo $body;
    exit(0);
}

$base = json_decode(file_get_contents($BASELINE), true)['archivos'] ?? [];
$added = array_diff_key($current, $base);
$deleted = array_diff_key($base, $current);
$changed = [];
foreach (array_intersect_key($current, $base) as $path => $hash) if ($base[$path] !== $hash) $changed[$path] = $hash;

if (!$added && !$deleted && !$changed) { log_line('sin cambios (' . count($current) . ' archivos)'); exit(0); }

$lines = [];
$danger = false;
foreach (['NUEVOS' => $added, 'MODIFICADOS' => $changed] as $label => $set) {
    if (!$set) continue;
    $lines[] = "$label (" . count($set) . "):";
    foreach (array_keys($set) as $path) {
        $w = inspect($WEBROOT, $path);
        if ($w) $danger = true;
        $lines[] = ($w ? '  ⚠ ' : '  - ') . $path . ($w ? '  →  ' . implode('; ', $w) : '');
    }
}
if ($deleted) { $lines[] = 'BORRADOS (' . count($deleted) . '):'; foreach (array_keys($deleted) as $path) $lines[] = "  - $path"; }

$body = "Se detectaron cambios en public_html de jafetbrito.com (" . date('Y-m-d H:i T') . ").\n\n"
      . implode("\n", $lines) . "\n\n"
      . "¿Fuiste tú? Si subiste una versión nueva del sitio, apruébala ejecutando una vez:\n"
      . "  /usr/bin/php " . __FILE__ . " --aprobar\n\n"
      . "¿No fuiste tú? Entra a hPanel, cambia las contraseñas (hPanel, FTP, correo), borra los archivos marcados con ⚠\n"
      . "y vuelve a subir el sitio limpio desde el zip. Este aviso se repetirá en cada corrida hasta que lo resuelvas.\n";
$subject = ($danger ? '🚨 POSIBLE VIRUS en ' : '⚠ Cambios en ') . 'jafetbrito.com: '
         . count($added) . ' nuevos, ' . count($changed) . ' modificados, ' . count($deleted) . ' borrados';
send_mail($subject, $body);
echo $body;
exit($danger ? 2 : 1);
