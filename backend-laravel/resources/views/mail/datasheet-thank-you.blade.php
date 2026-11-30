@extends('mail.layouts.datasheet')

@section('preheader')Your SOM datasheet request has been received. Our team will be in touch soon.@endsection

@section('content')
    <p style="margin:0 0 18px;color:#0868e8;font-size:11px;font-weight:700;letter-spacing:1.5px;">REQUEST RECEIVED</p>
    <p style="margin:0 0 18px;color:#071b46;font-size:18px;font-weight:600;">Hello {{ $enquiry->full_name }},</p>
    <p style="margin:0 0 16px;">Thank you for your interest in the <strong style="color:#071b46;">VCT SOM-iMX8M-PLUS</strong>. We have received your datasheet request.</p>
    <p style="margin:0 0 24px;">Our team will review your requirements and contact you soon to assist with your enquiry.</p>
    <p style="margin:24px 0 0;">Best regards,<br><strong style="color:#071b46;">VConnecTech Systems</strong></p>
@endsection
