#!/usr/bin/env python3
"""Exercise the local built site using temporary data and no real email."""

import json
import os
from pathlib import Path
import re
import socket
import sqlite3
import subprocess
import tempfile
import time
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parents[1]
BACKEND = ROOT / "backend-laravel"
PUBLIC = ROOT / "frontend-react/dist"


def main():
    if not (PUBLIC / "index.html").is_file():
        raise SystemExit("Build the frontend first.")
    with tempfile.TemporaryDirectory(prefix="vcts-local-test-") as directory:
        temporary = Path(directory)
        database = temporary / "test.sqlite"
        database.touch()
        env = dict(os.environ, APP_ENV="testing", APP_DEBUG="false", DB_CONNECTION="sqlite",
                   DB_DATABASE=str(database), DB_URL="", QUEUE_CONNECTION="database",
                   DB_QUEUE_CONNECTION="sqlite", MAIL_MAILER="array", CACHE_STORE="array",
                   SESSION_DRIVER="array", ENQUIRY_RECIPIENT="enquiries@example.com",
                   APP_CONFIG_CACHE=str(temporary / "config.php"))

        def artisan(*arguments):
            subprocess.run(["php", "artisan", *arguments], cwd=BACKEND, env=env, check=True,
                           stdout=subprocess.DEVNULL)

        artisan("migrate", "--force", "--no-interaction")
        with socket.socket() as listener:
            listener.bind(("127.0.0.1", 0))
            port = listener.getsockname()[1]
        origin = f"http://127.0.0.1:{port}"

        def request(path, payload=None):
            headers = {"Accept": "application/json"} if path.startswith("/api/") else {}
            body = None
            if payload is not None:
                body = json.dumps(payload).encode()
                headers["Content-Type"] = "application/json"
            try:
                response = urlopen(Request(origin + path, data=body, headers=headers), timeout=3)
            except HTTPError as error:
                response = error
            with response:
                return response.status, response.headers, response.read()

        with (temporary / "server.log").open("w+") as log:
            server = subprocess.Popen(["php", "-S", f"127.0.0.1:{port}", "-t", str(PUBLIC),
                                       str(ROOT / "deploy/local/router.php")], cwd=BACKEND,
                                      env=env, stdin=subprocess.DEVNULL, stdout=log, stderr=log)
            try:
                for attempt in range(40):
                    try:
                        assert request("/up")[0] == 200
                        break
                    except (URLError, OSError):
                        if server.poll() is not None or attempt == 39:
                            log.seek(0)
                            raise RuntimeError(log.read())
                        time.sleep(0.1)

                page = request("/contact")
                assert page[0] == 200 and b'<div id="root">' in page[2]
                assert request("/")[2] == page[2]
                asset = re.search(rb'src="(/assets/[^\"]+\.js)"', page[2]).group(1).decode()
                status, headers, body = request(asset)
                assert status == 200 and "javascript" in headers["Content-Type"] and body
                assert request("/brochures/system-solutions.pdf")[2].startswith(b"%PDF")
                for path in ("/.env", "/%2eenv", "/backend-laravel/.env", "/database/database.sqlite",
                             "/assets/missing.js", "/brochures/missing.pdf", "/index.php",
                             "/%2e%2e/backend-laravel/.env", "/assets/%00bad.js"):
                    assert request(path)[0] == 404, path
                assert request("/api/missing")[0] == 404
                assert request("/contact", {})[0] == 405
                assert request("/api/enquiries", {})[0] == 422
                status, _, body = request("/api/enquiries", {
                    "full_name": "Local service test", "work_email": "visitor@example.com",
                    "message": "An isolated form submission without real email.",
                })
                assert status == 201, (status, body)
                with sqlite3.connect(database) as connection:
                    assert connection.execute("SELECT COUNT(*) FROM enquiries").fetchone()[0] == 1
                    assert connection.execute("SELECT COUNT(*) FROM jobs").fetchone()[0] == 2
                # Exercise the same long-running worker options, bounded for this test.
                artisan("queue:work", "database", "--queue=enquiries", "--stop-when-empty",
                        "--tries=3", "--timeout=60", "--sleep=1")
                with sqlite3.connect(database) as connection:
                    assert connection.execute("SELECT COUNT(*) FROM jobs").fetchone()[0] == 0
                    assert connection.execute("SELECT COUNT(*) FROM failed_jobs").fetchone()[0] == 0
                print("PASS: pages, assets, private-path protection, API validation, saved enquiry and both email jobs.")
            finally:
                server.terminate()
                try:
                    server.wait(timeout=5)
                except subprocess.TimeoutExpired:
                    server.kill()
                    server.wait()


if __name__ == "__main__":
    main()
