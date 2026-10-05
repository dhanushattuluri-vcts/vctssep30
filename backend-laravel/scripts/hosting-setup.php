<?php

use Illuminate\Contracts\Console\Kernel;
use Illuminate\Support\Facades\DB;

// Run with PHP CLI through cPanel Cron Jobs or SSH; never expose an installer URL.
if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}

function failSetup(string $message): never
{
    fwrite(STDERR, $message.PHP_EOL);
    exit(1);
}

if (PHP_VERSION_ID < 80200) {
    failSetup('Use PHP CLI 8.2 or newer for this setup and the email cron job.');
}

foreach (['ctype', 'curl', 'dom', 'fileinfo', 'filter', 'hash', 'mbstring', 'openssl', 'pcre', 'pdo', 'pdo_mysql', 'session', 'tokenizer', 'xml'] as $extension) {
    if (! extension_loaded($extension)) {
        failSetup('Enable the PHP extension: '.$extension);
    }
}

$base = dirname(__DIR__);
chdir($base);

if (! is_file($base.'/.env')) {
    failSetup('Copy .env.example to .env in vcts-backend and enter your hosting settings first.');
}

if (! is_file($base.'/vendor/autoload.php')) {
    failSetup('Upload the complete vcts-backend directory, including vendor.');
}

foreach (['bootstrap/cache', 'storage/app/private', 'storage/framework/cache/data', 'storage/framework/sessions', 'storage/framework/views', 'storage/logs'] as $directory) {
    if (! is_dir($base.'/'.$directory) || ! is_writable($base.'/'.$directory)) {
        failSetup('The hosting PHP user needs a writable directory: '.$directory);
    }
}

$lock = fopen($base.'/storage/framework/hosting-setup.lock', 'c');
if ($lock === false || ! flock($lock, LOCK_EX | LOCK_NB)) {
    failSetup('Setup is already running or cannot lock storage/framework.');
}

$marker = $base.'/storage/app/private/hosting-installed';
$refresh = in_array('--refresh', $argv, true);
if (is_file($marker) && ! $refresh) {
    echo "Setup is already complete. Remove the temporary setup cron job. Use --refresh after changing .env or updating the application.\n";
    exit(0);
}

// Read the edited .env instead of an old deployment's cached configuration.
$cache = $base.'/bootstrap/cache/config.php';
if (is_file($cache) && ! unlink($cache)) {
    failSetup('Unable to clear bootstrap/cache/config.php. Check its permissions.');
}

require $base.'/vendor/autoload.php';
$app = require $base.'/bootstrap/app.php';
$kernel = $app->make(Kernel::class);
$kernel->bootstrap();

try {
    if (! $app->environment('production') || config('app.debug')) {
        failSetup('Set APP_ENV=production and APP_DEBUG=false in .env.');
    }

    if (! str_starts_with((string) config('app.url'), 'https://')) {
        failSetup('Set APP_URL to the HTTPS address of your hosted website.');
    }

    if (config('database.default') !== 'mysql' || config('queue.default') !== 'database'
        || config('cache.default') !== 'file' || config('session.driver') !== 'file') {
        failSetup('Use DB_CONNECTION=mysql, QUEUE_CONNECTION=database, CACHE_STORE=file and SESSION_DRIVER=file.');
    }

    if (config('queue.connections.database.connection') !== null
        && config('queue.connections.database.connection') !== config('database.default')) {
        failSetup('Remove DB_QUEUE_CONNECTION so enquiries and email jobs use the same database.');
    }

    if (config('mail.default') !== 'smtp') {
        failSetup('Set MAIL_MAILER=smtp and configure your hosting mail transport.');
    }

    foreach (['mail.from.address', 'enquiries.recipient'] as $setting) {
        if (! filter_var(config($setting), FILTER_VALIDATE_EMAIL)) {
            failSetup('Enter a valid email address for '.$setting.'.');
        }
    }

    // Check credentials before creating a key or changing the database schema.
    DB::connection()->getPdo();

    $commands = [];
    if (! config('app.key')) {
        $commands[] = ['key:generate', ['--force' => true]];
    }
    $commands[] = ['migrate', [
        '--force' => true,
        '--path' => [
            'database/migrations/0001_01_01_000002_create_jobs_table.php',
            'database/migrations/2026_09_16_000000_create_enquiries_table.php',
        ],
    ]];
    $commands[] = ['config:cache', []];
    $commands[] = ['view:cache', []];

    foreach ($commands as [$command, $arguments]) {
        $status = $kernel->call($command, $arguments + ['--no-interaction' => true]);
        echo $kernel->output();
        if ($status !== 0) {
            failSetup('Setup stopped at '.$command.'. Fix the error and run setup again.');
        }
    }

    if (file_put_contents($marker, gmdate('c').PHP_EOL) === false) {
        failSetup('Unable to write the installation marker. Check storage/app/private permissions.');
    }
    echo "Setup complete. Remove the setup cron job and add the enquiries:work cron job.\n";
} catch (Throwable $exception) {
    report($exception);
    failSetup('Setup failed. Review the private storage/logs/laravel log and check the database settings in .env.');
} finally {
    flock($lock, LOCK_UN);
    fclose($lock);
}
