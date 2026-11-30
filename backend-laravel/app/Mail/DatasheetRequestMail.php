<?php

namespace App\Mail;

use App\Models\Enquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Queue\SerializesModels;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

class DatasheetRequestMail extends Mailable
{
    use Queueable, SerializesModels;

    public int $tries = 3;

    public array $backoff = [60, 300];

    public function __construct(public Enquiry $enquiry, public bool $confirmation = false)
    {
        $this->onQueue('enquiries');
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: $this->confirmation
                ? 'Your SOM datasheet request has been received'
                : 'New SOM datasheet request — '.$this->enquiry->company_name,
            replyTo: [$this->confirmation
                ? new Address(config('enquiries.recipient'), 'VConnecTech Systems')
                : new Address($this->enquiry->work_email, $this->enquiry->full_name)],
        );
    }

    public function content(): Content
    {
        return new Content(view: $this->confirmation ? 'mail.datasheet-thank-you' : 'mail.datasheet-request');
    }
}
