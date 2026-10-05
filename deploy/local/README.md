# Run locally after closing VS Code

Open **http://127.0.0.1:8080/contact** after installation. Linux runs the built
website, Laravel API and enquiry email worker as user services. You can close
VS Code and its terminals. The services restart after a crash and start again
when you log into Linux. No Vite or Node.js process is needed while serving.

Keep this computer switched on, awake and logged in. Locking the screen is fine;
suspending, shutting down or logging out stops availability. Internet access is
needed for SMTP email delivery, but the form can save enquiries to SQLite while
offline. Failed email attempts retry up to three times; after an extended outage,
inspect `php artisan queue:failed` and retry the affected jobs once online.

The address is local to this computer. Use the
[GoDaddy hosting setup](../godaddy/README.md) to make the form public and
independent of your computer.

## Install on this Linux computer

Requirements: a systemd user session, PHP CLI 8.2+ with SQLite and the Laravel
extensions, Python 3, and the existing Composer/npm dependencies. Node/npm is
only needed when building. The local `backend-laravel/.env` uses SQLite,
`QUEUE_CONNECTION=database`, `CACHE_STORE=file`, `SESSION_DRIVER=file`, and your
existing SMTP settings. Preserve the SQLite database and `.env`.

From the repository root:

```bash
python3 scripts/local-site.py prepare
python3 scripts/local-site.py install
```

`prepare` builds the frontend, clears cached backend configuration, applies only
missing enquiry/queue migrations, and writes reviewable service files under
`dist/local/systemd`. It preserves existing enquiries. `install` copies those
files into your user systemd configuration (normally `~/.config/systemd/user`),
enables and starts both services, and checks the website and Laravel health URL.
It does not need `sudo`. Port 8080 must be free.

Services use absolute paths to this checkout and the PHP executable. Keep this
folder in place. If you move it, rerun both installation commands from the new
location. Credentials remain in the ignored backend `.env`; service files
contain no passwords. The two services are `vcts-web` and `vcts-enquiries`.

## Everyday commands

Run from the repository root:

```bash
python3 scripts/local-site.py status
python3 scripts/local-site.py logs
python3 scripts/local-site.py restart
python3 scripts/local-site.py stop
python3 scripts/local-site.py start
```

After editing the website, PHP code or `.env`, rebuild and restart:

```bash
python3 scripts/local-site.py update
```

To stop the services and prevent automatic startup at your next login:

```bash
python3 scripts/local-site.py disable
```

The existing `npm run dev` command remains available for live editing. Its URL
and processes are separate from this built local site on port 8080.

## Checks and hosting

```bash
cd backend-laravel
php artisan test
```

From the repository root, `python3 scripts/test-local-site.py` exercises the
built website and router, submits a form into a temporary SQLite database, and
processes its two emails with an in-memory mail transport. It does not send real
email or modify customer enquiries.

Rebuild the production upload archive with:

```bash
python3 scripts/build-godaddy.py
```

The local systemd setup stays on this computer; the GoDaddy package uses Apache,
PHP, MySQL and a cron worker. Complete the hosting guide's database, mail, HTTPS
and cron configuration after upload. The local PHP server binds only to
`127.0.0.1`; [PHP documents it as a development server](https://www.php.net/manual/en/features.commandline.webserver.php).
The public deployment keeps the backend outside the document root, following
[Laravel's deployment guidance](https://laravel.com/docs/12.x/deployment).
