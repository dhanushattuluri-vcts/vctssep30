# Deploy the VCTS website and forms on GoDaddy cPanel

The website runs on GoDaddy's Apache/PHP hosting, saves enquiries in its MySQL
database, and processes notification and thank-you emails using a cPanel cron
job. Your computer, VS Code, Vite and `php artisan serve` can all be closed after
deployment. No Node.js process, Composer installation or persistent queue worker
is required on the hosting account.

## Updating the existing installation shown in the screenshots

The production account already has `public_html`, private `vcts-backend`, the
website database and a once-per-minute `enquiries:work` cron job. Reuse them.
Do not create a new database or delete existing tables.

The build now produces separate archives:

- `vcts-frontend-latest.zip`: contents go directly inside `public_html`, without
  another enclosing folder. Includes React assets and the API routing bridge.
- `vcts-backend-latest.zip`: contains `vcts-backend/`; extract in the account home
  (`/home/yk8cpp18tz31`), outside `public_html`.
- `vcts-godaddy.zip`: combined package; use only if deploying both together.

Back up current files and export the current website database first. The main
`public_html` contains other domains' directories; do not empty it or remove
those directories. Upload/extract only the updated application files. Preserve
any hosting-generated PHP handler in `.htaccess`.

The backend archives omit `.env`, all existing runtime storage contents,
databases, logs and caches. Preserve the deployed `.env` and `APP_KEY`; do not
replace them with `.env.example` or the local testing `.env`. Keep the deployed
`ENQUIRY_RECIPIENT` and SMTP/sender settings exactly as used by the live contact
form. Both contact and SOM notifications use that existing recipient; the local
test mailbox is not a production fallback. An obsolete
`DATASHEET_REQUEST_RECIPIENT` setting can be removed; it is no longer used.

After code upload, run the **temporary** `hosting-setup.php --refresh` cron
command described in the final section, confirm `Setup complete`, then remove
only that temporary job. Keep the existing permanent `enquiries:work` job;
there is no need for a second email worker.

SOM submissions save into the existing `enquiries` table, with a message prefix
`[VCT SOM-iMX8M-PLUS datasheet request]`. In production, each submission also
creates two persistent email jobs for the existing worker: a confirmation to
the visitor and a details email to `ENQUIRY_RECIPIENT`. No PDF is downloaded.
Existing enquiry records are preserved. In phpMyAdmin, select the current
website database and browse `enquiries`; do not use Empty, Drop or a reset SQL.

## 1. Build the upload package

The prepared archive is `dist/godaddy/vcts-godaddy.zip`. To rebuild it after code
changes, run from the repository root on your computer:

```bash
python3 scripts/build-godaddy.py
```

It contains the built website, production PHP dependencies, the backend and this
guide. It excludes local passwords, `.env`, SQLite databases, customer enquiries,
logs and development packages. Keep the ZIP outside the public website folder.

## 2. Select PHP and create the hosting database

In **Select PHP Version**, select PHP **8.3** (the application requires 8.2 or
newer). Enable `ctype`, `curl`, `dom`, `fileinfo`, `filter`, `hash`, `mbstring`,
`openssl`, `pcre`, `pdo`, `pdo_mysql`, `session`, `tokenizer` and `xml`; many are
already built in. The PHP CLI used by cron must also meet these requirements.

In **MySQL Database Wizard**, create a database and user, then add that user to
the database with **ALL PRIVILEGES**. Copy the full names displayed by cPanel,
including any account prefix. Use a dedicated database for this application.
Keep the database password for the private `.env` file in step 4.

## 3. Upload using File Manager

The screenshots show the account home as `/home/yk8cpp18tz31`. These instructions
assume the primary domain `vconnectechsystems.com` and its `public_html` document
root. Verify the target in **Domains** before replacing site files.
Enable **Force HTTPS Redirect** for that domain so form submissions use HTTPS.

1. Back up the existing target site's files, including `.htaccess`, using File
   Manager's Compress/Download tools. Back up any existing database separately.
2. Upload the ZIP to `/home/yk8cpp18tz31`, **outside `public_html`**.
3. Extract it into a temporary folder under your home directory. Move
   `vcts-backend` to `/home/yk8cpp18tz31/vcts-backend` and copy the **contents** of
   the packaged `public_html` into the target site's document root.
4. Enable **Settings → Show Hidden Files** and include the packaged `.htaccess`.
   If the old `.htaccess` has a cPanel-generated PHP handler, retain that handler
   block alongside the supplied routing rules. Old WordPress or SPA rewrite rules
   must not take priority over the supplied `/api` routing.
5. The final layout must be:

```text
/home/yk8cpp18tz31/
  vcts-backend/
    .env.example
    artisan
    app/
    bootstrap/
    config/
    database/migrations/
    resources/views/
    routes/
    scripts/hosting-setup.php
    storage/
    vendor/
  public_html/
    .htaccess
    index.html
    index.php
    assets/
    brochures/
```

For an addon domain or a document root deeper than `public_html`, upload only the
public files into that domain's document root, and edit `$backend` in its
`index.php` to `'/home/yk8cpp18tz31/vcts-backend'`. Keep the backend private. The
frontend is built to run at the domain root, not a URL subdirectory.

## 4. Enter production settings

In the private `vcts-backend` folder, copy `.env.example` to `.env`, then edit:

- `APP_URL`: the actual HTTPS website address.
- `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`: the hosting database credentials.
  `DB_HOST=localhost` is the normal same-account configuration.
- `MAIL_FROM_ADDRESS`: a sender mailbox on a domain you control.
- `ENQUIRY_RECIPIENT`: the inbox for enquiry notifications; the existing recipient
  `admin@vconnectech.in` is preserved.

Leave `APP_KEY` blank for the first installation; setup generates it on the server.
Keep `APP_ENV=production`, `APP_DEBUG=false`, `QUEUE_CONNECTION=database`,
`SESSION_DRIVER=file` and `CACHE_STORE=file`. Keep the `.env` readable only by your
hosting user (normally permissions `600`). PHP must be able to write to
`storage` and `bootstrap/cache`; normal user-owned `755` directories usually work.

### Sending email from this hosting account

The production template uses GoDaddy cPanel's local relay: `localhost`, port `25`,
no SMTP authentication and no TLS. `MAIL_AUTO_TLS=false` applies only to this
local relay. The suggested From address is `forms@vconnectechsystems.com`;
create/confirm that mailbox in **Email Accounts** before using it, or replace it
with your actual sender mailbox.

Authorize GoDaddy's relay in the sender domain's existing SPF record by adding
`include:secureserver.net`. Preserve existing sender authorizations and use a
single SPF record. Configure DNS at the domain's authoritative DNS provider.
These settings follow [GoDaddy's cPanel relay guidance](https://www.godaddy.com/en/help/send-form-mail-using-an-smtp-relay-server-953).

If you use the existing authenticated sender instead, configure its SMTP host,
port, username, password and matching From address. For the existing Gmail SMTP
configuration, use `smtp.gmail.com`, port `587`, `MAIL_SCHEME=smtp` and
`MAIL_AUTO_TLS=true`, with the account's app password. Confirm that your GoDaddy
plan permits that outbound SMTP connection. Local relay delivery does not use
your Gmail credentials. No SMTP password is included in the ZIP.

## 5. Run setup once using Cron Jobs

This works with File Manager and **Cron Jobs** even without an interactive SSH
terminal. In Cron Jobs choose **Once Per Minute** (`* * * * *`) and temporarily
add this command:

```text
/usr/local/bin/php /home/yk8cpp18tz31/vcts-backend/scripts/hosting-setup.php >> /home/yk8cpp18tz31/vcts-backend/storage/logs/hosting-setup.log 2>&1
```

`/usr/local/bin/php` must be the hosting PHP **CLI** 8.2+ binary. If the log reports
an older version or missing extensions, use the matching PHP Selector CLI path
provided by your account, commonly `/opt/alt/php83/usr/bin/php` for CloudLinux
PHP 8.3 or `/opt/cpanel/ea-php83/root/usr/bin/php` for EasyApache. The screenshots
do not establish the installed CLI path. Use the same working binary in both cron
commands. [cPanel documents selecting the binary for cron](https://support.cpanel.net/hc/en-us/articles/1500000025801-How-to-execute-a-file-in-Cron).

Wait a minute and open `vcts-backend/storage/logs/hosting-setup.log` in File
Manager. It must say **Setup complete**. Setup generates the application key,
migrates the enquiry/queue tables and caches production settings and email views.
It preserves existing enquiry records; use this app's dedicated database.

**Delete the temporary setup cron job after success.** A private marker also
prevents accidentally running setup repeatedly. No public installer is created.
If setup fails, fix the reported settings and retry. Laravel's detailed logs are
private files under `storage/logs`.

## 6. Add the permanent email cron job

Add a new cron job scheduled **Once Per Minute** (`* * * * *`) with:

```text
/usr/local/bin/php /home/yk8cpp18tz31/vcts-backend/artisan enquiries:work --quiet >> /home/yk8cpp18tz31/vcts-backend/storage/logs/enquiries-cron.log 2>&1
```

The command processes the `enquiries` database queue and exits when empty, after
50 jobs, or after roughly 50 seconds between jobs. An in-flight email can finish
after that time. A process lock prevents overlapping cron runs. SMTP failures
retry after 60 and 300 seconds, up to three attempts; exhausted jobs remain in
`failed_jobs` for inspection. The form's success message confirms database
storage and queuing; inbox delivery still depends on working mail settings.

You do not need `npm run dev`, `php artisan serve`, Supervisor or an open SSH
session on GoDaddy. Do not schedule the development server as a cron job.

## 7. Check the hosted form

1. Open `https://YOUR-DOMAIN/up`; HTTP 200 confirms Laravel starts, but does not
   verify the database, cron or email delivery.
2. Open `/contact` directly and refresh it. The React page should still load.
3. Submit the form with an email address you control. It should show success.
4. In **phpMyAdmin**, confirm the new row in `enquiries`. The two `jobs` rows should
   disappear after a cron run if SMTP accepts both messages.
5. Check the enquiry recipient's inbox and the visitor's inbox (including spam).
   Typical delivery begins on the next cron run; retries or provider delays take longer.
6. Close VS Code and submit again from another device. Repeat the database and
   inbox checks to confirm the hosted system works independently.

If the API returns HTML, recheck `.htaccess` and its `/api` rule. If it returns
503, check setup, the private logs and database credentials. If enquiries save
but mail does not arrive, inspect `jobs`, `failed_jobs`, the cron logs, sender
DNS and cPanel **Track Delivery**. Do not resubmit saved enquiries just to retry
email; after fixing SMTP, use `php artisan queue:retry UUID` via SSH or a temporary
cron command and remove that temporary command afterward.

## Updating a deployed installation

Back up first. Preserve the server's `.env`, its `APP_KEY`, its database and
`storage`; replace application code, production `vendor`, and public website
files from a fresh package. Do not overwrite `.env` with the template. After
editing `.env` or updating code, temporarily run `scripts/hosting-setup.php
--refresh` through the same PHP CLI (as in step 5), confirm success, then remove
that setup cron. It refreshes configuration/templates and applies missing
migrations without replacing the application key or deleting enquiries.

The existing local SQLite data is not copied into production. If those enquiries
need migrating, export/import them separately before launch. The upload alone
cannot configure the hosting database, sender DNS or cron jobs; finish the steps
above before relying on the live form.
