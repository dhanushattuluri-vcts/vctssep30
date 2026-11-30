@extends('mail.layouts.datasheet')

@section('preheader')A new VCT SOM-iMX8M-PLUS datasheet enquiry has been submitted.@endsection

@section('content')
    <h1 style="margin:0 0 12px;color:#071b46;font-size:22px;line-height:1.3;">New SOM datasheet request</h1>
    <p style="margin:0 0 20px;">A visitor submitted the VCT SOM-iMX8M-PLUS datasheet form.</p>
    <table width="100%" cellpadding="10" cellspacing="0" style="border-collapse:collapse;text-align:left;font-size:14px;line-height:1.6;">
        <tr><th scope="row" style="border-bottom:1px solid #e5edf6;">Name</th><td style="border-bottom:1px solid #e5edf6;">{{ $enquiry->full_name }}</td></tr>
        <tr><th scope="row" style="border-bottom:1px solid #e5edf6;">Organization name</th><td style="border-bottom:1px solid #e5edf6;">{{ $enquiry->company_name }}</td></tr>
        <tr><th scope="row" style="border-bottom:1px solid #e5edf6;">Email</th><td style="border-bottom:1px solid #e5edf6;">{{ $enquiry->work_email }}</td></tr>
        <tr><th scope="row">Submitted (UTC)</th><td>{{ $enquiry->created_at->utc()->format('Y-m-d H:i:s') }}</td></tr>
    </table>
    <h2 style="margin:24px 0 8px;color:#071b46;font-size:16px;">Message</h2>
    <p style="margin:0;white-space:pre-wrap;">{{ $enquiry->message }}</p>
@endsection
