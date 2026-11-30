<?php

use App\Mail\DatasheetRequestMail;
use App\Models\Enquiry;
use Illuminate\Contracts\Console\Kernel;

// Render a standalone example without saving an enquiry or sending mail.
if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}

$root = dirname(__DIR__);
require $root.'/backend-laravel/vendor/autoload.php';
$app = require $root.'/backend-laravel/bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();

$enquiry = new Enquiry([
    'full_name' => 'Dhanush Attuluri',
    'company_name' => 'VConnecTech Systems',
    'work_email' => 'sample@example.com',
    'message' => 'We would like to evaluate the VCT SOM-iMX8M-PLUS.',
]);
$enquiry->created_at = now();
$html = (new DatasheetRequestMail($enquiry, confirmation: true))->render();
$logo = 'data:image/png;base64,'.base64_encode(file_get_contents(resource_path('mail/vconnectech-logo.png')));
$html = preg_replace('/src="cid:[^"]+"/', 'src="'.$logo.'"', $html);
$destination = $root.'/output/previews';
if (! is_dir($destination)) {
    mkdir($destination, 0755, true);
}
file_put_contents($destination.'/som-confirmation-email.html', $html);
echo "Sample saved to output/previews/som-confirmation-email.html. No email was sent.\n";
