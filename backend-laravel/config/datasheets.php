<?php

return [
    // Production reuses the existing enquiries:work cron; local testing stays synchronous.
    'queued' => env('DATASHEET_MAIL_QUEUED', env('APP_ENV') === 'production'),
];
