<?php

use Illuminate\Foundation\Application;
use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

// Default layout: /home/CPANEL_USER/{public_html,vcts-backend}.
// For a different document root, set this to the absolute private backend path.
$backend = dirname(__DIR__).'/vcts-backend';

if (! is_file($backend.'/vendor/autoload.php') || ! is_file($backend.'/.env')) {
    http_response_code(503);
    header('Content-Type: application/json');
    echo json_encode(['message' => 'The contact service is temporarily unavailable. Please try again later.']);
    exit;
}

if (file_exists($maintenance = $backend.'/storage/framework/maintenance.php')) {
    require $maintenance;
}

require $backend.'/vendor/autoload.php';

/** @var Application $app */
$app = require_once $backend.'/bootstrap/app.php';
$app->usePublicPath(__DIR__);
$app->handleRequest(Request::capture());
