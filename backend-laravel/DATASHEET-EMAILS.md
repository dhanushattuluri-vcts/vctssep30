# SOM form storage and email delivery

`POST /api/datasheet-requests` validates name, organization name, email and message and saves an enquiry to the existing `enquiries` table. It uses the same database configured in the deployed `.env`. phpMyAdmin is the interface for viewing that MySQL table, not a separate storage system.

## Existing production setup

Production (`APP_ENV=production`) queues both emails to the `enquiries` database queue by default. The existing `artisan enquiries:work` cron job handles them alongside contact-form emails. Keep `QUEUE_CONNECTION=database`. Both jobs and the enquiry are saved in one transaction. Mail failures retry through the worker without requiring another form submission.

The recipient and confirmation Reply-To come from the existing `ENQUIRY_RECIPIENT`. No test mailbox is hardcoded and `DATASHEET_REQUEST_RECIPIENT` is no longer used. Preserve the production `.env`, its `APP_KEY`, database settings, sender and SMTP credentials when updating. Do not copy the local testing `.env` to hosting.

Local development sends immediately by default. `DATASHEET_MAIL_QUEUED=true` or `false` explicitly selects queued or immediate delivery. After editing production settings or code, refresh configuration and views with the private hosting setup script.

## Viewing SOM submissions

Open the existing website database in phpMyAdmin and browse `enquiries`. SOM rows have a message beginning `[VCT SOM-iMX8M-PLUS datasheet request]`. `full_name`, `company_name`, `work_email`, `message` and `created_at` contain the person’s name, organization, email, message and date. Older submissions may contain an organization in `full_name`; their original data is preserved.

```sql
SELECT id, full_name, company_name, work_email, message, created_at
FROM enquiries
WHERE message LIKE '[VCT SOM-iMX8M-PLUS datasheet request]%'
ORDER BY id DESC;
```

The frontend shows the server's confirmation text, does not download a PDF and does not attach one to either email. In queued mode, success confirms storage and queueing, not inbox delivery.

Run `php artisan test` for storage, recipients, queue atomicity, synchronous local sends, validation, email rendering and worker retry tests. Tests do not send real email.

The confirmation greets the person by `full_name` and embeds the PNG logo from `resources/mail/vconnectech-logo.png` via a Content-ID, not a remote image URL. The deployment builder includes that private email asset. No schema migration is required for the new name field. Deploy the updated frontend and backend together.
