<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>VConnecTech Systems</title>
</head>
<body style="margin:0;padding:0;background-color:#f2f6fc;color:#142b45;font-family:Arial,Helvetica,sans-serif;-webkit-text-size-adjust:100%;">
    <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">@yield('preheader')</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f2f6fc">
        <tr><td align="center" style="padding:32px 16px;">
            <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="width:100%;max-width:600px;border:1px solid #dce6f2;border-radius:14px;">
                <tr><td style="padding:28px 28px 24px;border-bottom:1px solid #e5edf6;">
                    <img src="{{ $message->embed(resource_path('mail/vconnectech-logo.png')) }}" alt="VConnecTech Systems" width="240" style="display:block;width:240px;max-width:100%;height:auto;border:0;">
                </td></tr>
                <tr><td style="padding:28px;font-size:15px;line-height:1.75;word-wrap:break-word;overflow-wrap:anywhere;">
                    @yield('content')
                </td></tr>
                <tr><td style="padding:16px 28px;border-top:1px solid #e5edf6;color:#57708b;font-size:12px;line-height:1.6;">
                    VConnecTech Systems &nbsp;·&nbsp; Product enquiries
                </td></tr>
            </table>
        </td></tr>
    </table>
</body>
</html>
