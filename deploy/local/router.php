<?php

// Router for the loopback-only PHP server managed by scripts/local-site.py.
// Production hosting uses deploy/godaddy/public/.htaccess and index.php.
if (PHP_SAPI !== 'cli-server') {
    http_response_code(404);
    exit;
}

$root = dirname(__DIR__, 2);
$public = realpath($root.'/frontend-react/dist');
$path = rawurldecode(parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?: '/');

// Never serve hidden/private files, even if accidentally copied into the build.
if (str_contains($path, "\0") || str_contains($path, '\\')
    || preg_match('~(?:^|/)\.|\.(?:php|sqlite|sql|log|zip)$~i', $path)
    || preg_match('~^/(?:backend-laravel|vcts-backend|vendor|storage|bootstrap|config|database|routes)(?:/|$)~i', $path)) {
    http_response_code(404);
    exit;
}

if ($path === '/api' || str_starts_with($path, '/api/') || rtrim($path, '/') === '/up') {
    // Match a normal Laravel front controller, including its script metadata.
    $_SERVER['SCRIPT_NAME'] = '/index.php';
    $_SERVER['SCRIPT_FILENAME'] = $root.'/backend-laravel/public/index.php';
    chdir($root.'/backend-laravel');
    require $root.'/backend-laravel/public/index.php';

    return;
}

if (! $public || ! is_file($public.'/index.html')) {
    http_response_code(503);
    echo 'Build the website with python3 scripts/local-site.py prepare first.';

    return;
}

$file = realpath($public.$path);
if ($file && str_starts_with($file, $public.DIRECTORY_SEPARATOR) && is_file($file)) {
    return false; // PHP serves public assets using its normal MIME handling.
}

if (str_starts_with($path, '/assets/') || str_starts_with($path, '/brochures/')
    || pathinfo($path, PATHINFO_EXTENSION) !== '') {
    http_response_code(404);

    return;
}

if (! in_array($_SERVER['REQUEST_METHOD'], ['GET', 'HEAD'], true)) {
    http_response_code(405);
    header('Allow: GET, HEAD');

    return;
}

header('Content-Type: text/html; charset=UTF-8');
header('Cache-Control: no-cache');
readfile($public.'/index.html');
