<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

class WorkEnquiries extends Command
{
    protected $signature = 'enquiries:work';

    protected $description = 'Process queued enquiry emails for one bounded cPanel cron run';

    public function handle(): int
    {
        if (config('queue.default') !== 'database') {
            $this->error('Set QUEUE_CONNECTION=database before running the enquiry worker.');

            return self::FAILURE;
        }

        // A file lock also works on shared hosting without Redis or shell utilities.
        // The operating system releases it if cron terminates the PHP process.
        $lock = fopen(storage_path('framework/enquiries-worker.lock'), 'c');

        if ($lock === false) {
            $this->error('The enquiry worker needs a writable storage/framework directory.');

            return self::FAILURE;
        }

        if (! flock($lock, LOCK_EX | LOCK_NB)) {
            fclose($lock);

            return self::SUCCESS;
        }

        try {
            return $this->call('queue:work', [
                'connection' => 'database',
                '--queue' => 'enquiries',
                '--stop-when-empty' => true,
                '--max-time' => 50,
                '--max-jobs' => 50,
                '--tries' => 3,
                '--timeout' => 60,
                '--sleep' => 1,
            ]);
        } finally {
            flock($lock, LOCK_UN);
            fclose($lock);
        }
    }
}
