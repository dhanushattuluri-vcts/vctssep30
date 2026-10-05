<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Mail\Transport\ArrayTransport;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;
use Symfony\Component\Mailer\Exception\TransportException;
use Symfony\Component\Mailer\SentMessage;
use Symfony\Component\Mailer\Transport\AbstractTransport;
use Tests\TestCase;

class EnquiryWorkerTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        config([
            'queue.default' => 'database',
            'mail.default' => 'array',
            'enquiries.recipient' => 'enquiries@example.com',
        ]);
    }

    private function submitEnquiry(): void
    {
        $this->postJson('/api/enquiries', [
            'full_name' => 'Hosting Test',
            'work_email' => 'visitor@example.com',
            'message' => 'A submission handled by the hosting cron worker.',
        ])->assertCreated();
    }

    public function test_one_cron_run_sends_both_emails_and_exits_when_empty(): void
    {
        $this->submitEnquiry();

        $this->assertSame(0, Artisan::call('enquiries:work'));

        $this->assertDatabaseCount('jobs', 0);
        $this->assertDatabaseCount('enquiries', 1);
        $messages = Mail::mailer()->getSymfonyTransport()->messages();
        $this->assertCount(2, $messages);
        $this->assertSame('enquiries@example.com', $messages[0]->getOriginalMessage()->getTo()[0]->getAddress());
        $this->assertSame('visitor@example.com', $messages[1]->getOriginalMessage()->getTo()[0]->getAddress());
        $this->assertSame(0, Artisan::call('enquiries:work'));
        $this->assertCount(2, Mail::mailer()->getSymfonyTransport()->messages());
    }

    public function test_overlapping_cron_run_skips_jobs_until_the_lock_is_released(): void
    {
        $this->submitEnquiry();
        $lock = fopen(storage_path('framework/enquiries-worker.lock'), 'c');
        $this->assertTrue(flock($lock, LOCK_EX | LOCK_NB));

        try {
            $this->assertSame(0, Artisan::call('enquiries:work'));
            $this->assertDatabaseCount('jobs', 2);
            $this->assertCount(0, Mail::mailer()->getSymfonyTransport()->messages());
        } finally {
            flock($lock, LOCK_UN);
            fclose($lock);
        }

        $this->assertSame(0, Artisan::call('enquiries:work'));
        $this->assertDatabaseCount('jobs', 0);
    }

    public function test_smtp_failure_keeps_the_enquiry_and_retries_on_a_later_cron_run(): void
    {
        $this->submitEnquiry();
        Mail::mailer()->setSymfonyTransport(new class extends AbstractTransport
        {
            protected function doSend(SentMessage $message): void
            {
                throw new TransportException('Temporary SMTP outage');
            }

            public function __toString(): string
            {
                return 'unavailable-test-transport';
            }
        });

        $this->assertSame(0, Artisan::call('enquiries:work'));
        $this->assertDatabaseCount('enquiries', 1);
        $this->assertDatabaseCount('jobs', 2);
        $this->assertDatabaseCount('failed_jobs', 0);
        $this->assertSame(1, DB::table('jobs')->first()->attempts);

        Mail::mailer()->setSymfonyTransport(new ArrayTransport);
        $this->travel(61)->seconds();
        $this->assertSame(0, Artisan::call('enquiries:work'));
        $this->assertDatabaseCount('jobs', 0);
        $this->assertCount(2, Mail::mailer()->getSymfonyTransport()->messages());
    }

    public function test_worker_rejects_non_persistent_queue_configuration(): void
    {
        config(['queue.default' => 'sync']);

        $this->artisan('enquiries:work')->assertFailed();
    }
}
