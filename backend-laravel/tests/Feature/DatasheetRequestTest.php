<?php

namespace Tests\Feature;

use App\Mail\DatasheetRequestMail;
use App\Models\Enquiry;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use RuntimeException;
use Tests\TestCase;

class DatasheetRequestTest extends TestCase
{
    use RefreshDatabase;

    private function payload(): array
    {
        return [
            'full_name' => 'Alex Taylor',
            'company_name' => 'Example Company',
            'email' => 'visitor@example.com',
            'message' => 'We would like to evaluate this module.',
        ];
    }

    public function test_it_sends_both_emails_immediately_even_with_a_database_queue(): void
    {
        Mail::fake();
        config(['queue.default' => 'database', 'datasheets.queued' => false, 'enquiries.recipient' => 'production-inbox@example.com']);

        $this->postJson('/api/datasheet-requests', $this->payload())->assertCreated();

        Mail::assertSent(DatasheetRequestMail::class, fn ($mail) => ! $mail->confirmation
            && $mail->hasTo('production-inbox@example.com')
            && $mail->enquiry->company_name === 'Example Company'
            && str_contains($mail->enquiry->message, $this->payload()['message'])
            && $mail->envelope()->replyTo[0]->address === 'visitor@example.com');
        Mail::assertSent(DatasheetRequestMail::class, fn ($mail) => $mail->confirmation
            && $mail->hasTo('visitor@example.com')
            && $mail->envelope()->replyTo[0]->address === 'production-inbox@example.com');
        Mail::assertSentCount(2);
        Mail::assertNothingQueued();
        $this->assertDatabaseHas('enquiries', [
            'full_name' => 'Alex Taylor', 'company_name' => 'Example Company', 'work_email' => 'visitor@example.com',
        ]);
    }

    public function test_production_queues_both_emails_to_the_existing_recipient(): void
    {
        Mail::fake();
        config(['datasheets.queued' => true, 'enquiries.recipient' => 'live-inbox@example.com']);
        $this->postJson('/api/datasheet-requests', $this->payload())->assertCreated();
        Mail::assertQueued(DatasheetRequestMail::class, fn ($mail) => ! $mail->confirmation
            && $mail->hasTo('live-inbox@example.com') && $mail->queue === 'enquiries');
        Mail::assertQueued(DatasheetRequestMail::class, fn ($mail) => $mail->confirmation
            && $mail->hasTo('visitor@example.com') && $mail->queue === 'enquiries');
        Mail::assertQueuedCount(2);
        Mail::assertNothingSent();
        $this->assertDatabaseHas('enquiries', ['company_name' => 'Example Company']);
    }

    public function test_production_persists_both_jobs_atomically_with_the_enquiry(): void
    {
        config(['datasheets.queued' => true, 'queue.default' => 'database']);
        $this->postJson('/api/datasheet-requests', $this->payload())->assertCreated();
        $this->assertDatabaseCount('enquiries', 1);
        $this->assertDatabaseCount('jobs', 2);
        $this->assertDatabaseHas('jobs', ['queue' => 'enquiries']);
    }

    public function test_queue_failure_rolls_back_the_enquiry(): void
    {
        config(['datasheets.queued' => true, 'queue.default' => 'database']);
        \Illuminate\Support\Facades\Schema::drop('jobs');
        $this->postJson('/api/datasheet-requests', $this->payload())->assertStatus(503);
        $this->assertDatabaseCount('enquiries', 0);
    }

    public function test_invalid_or_missing_fields_do_not_send_email(): void
    {
        Mail::fake();
        $this->postJson('/api/datasheet-requests', [
            'company_name' => '  ', 'email' => 'invalid', 'message' => '',
        ])->assertUnprocessable()->assertJsonValidationErrors(['full_name', 'company_name', 'email', 'message']);
        Mail::assertNothingSent();
        Mail::assertNothingQueued();
        $this->assertDatabaseCount('enquiries', 0);
    }

    public function test_name_is_required_and_must_fit_the_existing_column(): void
    {
        Mail::fake();
        foreach (['', '   ', str_repeat('a', 151)] as $name) {
            $this->postJson('/api/datasheet-requests', array_replace($this->payload(), ['full_name' => $name]))
                ->assertUnprocessable()->assertJsonValidationErrors(['full_name']);
        }
        Mail::assertNothingSent();
        Mail::assertNothingQueued();
        $this->assertDatabaseCount('enquiries', 0);
    }

    public function test_transport_failure_does_not_claim_success(): void
    {
        Mail::shouldReceive('to')->once()->andThrow(new RuntimeException('Test mail transport failure'));
        $this->postJson('/api/datasheet-requests', $this->payload())
            ->assertStatus(503)->assertJsonStructure(['message']);
    }

    public function test_email_templates_render_the_details_and_escape_visitor_content(): void
    {
        $enquiry = new Enquiry([
            'full_name' => 'Alex Taylor', 'company_name' => 'Example Company',
            'work_email' => 'visitor@example.com', 'message' => '<script>alert(1)</script>',
        ]);
        $enquiry->created_at = now();
        $notification = new DatasheetRequestMail($enquiry);
        $notification->assertSeeInHtml('Example Company');
        $notification->assertSeeInHtml('visitor@example.com');
        $notification->assertSeeInHtml('&lt;script&gt;', escape: false);
        $notification->assertDontSeeInHtml('<script>', escape: false);
        $confirmation = new DatasheetRequestMail($enquiry, confirmation: true);
        $confirmation->assertSeeInHtml('Hello Alex Taylor,');
        $confirmation->assertSeeInHtml('Our team will review your requirements');
        $confirmation->assertSeeInHtml('VConnecTech Systems');
        $confirmation->assertDontSeeInHtml('Thank you for contacting us');
        $confirmation->assertDontSeeInHtml('reply to this email');
    }
}
