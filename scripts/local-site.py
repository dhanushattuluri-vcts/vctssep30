#!/usr/bin/env python3
"""Prepare and manage the local website with Linux user services."""

import argparse
import os
from pathlib import Path
import shutil
import subprocess
import time
from urllib.error import URLError
from urllib.request import urlopen


ROOT = Path(__file__).resolve().parents[1]
BACKEND = ROOT / "backend-laravel"
FRONTEND = ROOT / "frontend-react"
PREPARED = ROOT / "dist/local/systemd"
UNITS = ("vcts-web.service", "vcts-enquiries.service")
URL = "http://127.0.0.1:8080"
MARKER = "# Managed by VCTS scripts/local-site.py"


def run(command, cwd=ROOT):
    subprocess.run(command, cwd=cwd, check=True)


def systemctl(*arguments):
    run(["systemctl", "--user", *arguments])


def quote(value, command=False):
    """Escape systemd strings (ExecStart also expands dollar signs)."""
    value = str(value)
    if "\n" in value or "\r" in value:
        raise SystemExit("Project paths must not contain newlines.")
    value = value.replace("\\", "\\\\").replace('"', '\\"').replace("%", "%%")
    if command:
        value = value.replace("$", "$$")
    return f'"{value}"'


def unit_contents():
    php = shutil.which("php")
    if not php:
        raise SystemExit("Install PHP CLI 8.2+ first.")
    php = str(Path(php).resolve())
    commands = (
        ("VCTS local website and contact API", [php, "-S", "127.0.0.1:8080", "-t",
         str(FRONTEND / "dist"), str(ROOT / "deploy/local/router.php")]),
        ("VCTS enquiry email worker", [php, str(BACKEND / "artisan"), "queue:work",
         "database", "--queue=enquiries", "--sleep=1", "--tries=3", "--timeout=60",
         "--max-time=3600"]),
    )
    return {
        name: f"""{MARKER}
[Unit]
Description={description}

[Service]
Type=simple
WorkingDirectory={str(BACKEND).replace('%', '%%')}
Environment=APP_URL={URL}
Environment=APP_DEBUG=false
ExecStart={' '.join(quote(argument, command=True) for argument in command)}
Restart=always
RestartSec=3
TimeoutStopSec=75
UMask=0077

[Install]
WantedBy=default.target
"""
        for name, (description, command) in zip(UNITS, commands)
    }


def prepare():
    for path in (BACKEND / ".env", BACKEND / "vendor/autoload.php", FRONTEND / "node_modules"):
        if not path.exists():
            raise SystemExit(f"Missing {path}. Install project dependencies and configure .env first.")
    run(["npm", "run", "build", "--", "--logLevel", "warn"], FRONTEND)
    run(["php", "artisan", "config:clear"], BACKEND)
    # Only apply the form's additive migrations; preserve all existing records.
    run(["php", "artisan", "migrate", "--no-interaction",
         "--path=database/migrations/0001_01_01_000002_create_jobs_table.php",
         "--path=database/migrations/2026_09_16_000000_create_enquiries_table.php"], BACKEND)
    PREPARED.mkdir(parents=True, exist_ok=True)
    for name, content in unit_contents().items():
        (PREPARED / name).write_text(content)
    run(["systemd-analyze", "--user", "verify", *(str(PREPARED / name) for name in UNITS)])
    print(f"Prepared service files in {PREPARED}", flush=True)
    print("Run: python3 scripts/local-site.py install", flush=True)


def check_health():
    for attempt in range(20):
        try:
            for path in ("/up", "/contact"):
                with urlopen(URL + path, timeout=2) as response:
                    if response.status != 200:
                        raise URLError(f"Unexpected status for {path}")
            systemctl("is-active", *UNITS)
            print(f"Website ready: {URL}/contact", flush=True)
            return
        except (URLError, OSError, subprocess.CalledProcessError):
            if attempt == 19:
                raise SystemExit("Services did not become healthy. Run python3 scripts/local-site.py logs")
            time.sleep(0.25)


def install():
    expected = unit_contents()
    for name, content in expected.items():
        path = PREPARED / name
        if not path.is_file() or path.read_text() != content:
            raise SystemExit("Run python3 scripts/local-site.py prepare before installing.")
    if not (FRONTEND / "dist/index.html").is_file():
        raise SystemExit("The built website is missing. Run the prepare command first.")
    config = Path(os.environ.get("XDG_CONFIG_HOME") or Path.home() / ".config")
    target = config / "systemd/user"
    for name in UNITS:
        path = target / name
        if path.is_symlink() or (path.exists() and not path.read_text().startswith(MARKER)):
            raise SystemExit(f"Refusing to overwrite an unrelated service: {path}")
    target.mkdir(parents=True, exist_ok=True)
    for name, content in expected.items():
        (target / name).write_text(content)
    systemctl("daemon-reload")
    systemctl("enable", *UNITS)
    systemctl("restart", *UNITS)
    check_health()
    print("Enabled at login; runs independently of VS Code. Keep the computer awake.", flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("command", choices=("prepare", "install", "update", "start", "stop",
                                           "restart", "status", "logs", "disable"))
    command = parser.parse_args().command
    if command == "prepare":
        prepare()
    elif command == "install":
        install()
    elif command == "update":
        prepare()
        install()
    elif command == "logs":
        run(["journalctl", "--user", "-u", UNITS[0], "-u", UNITS[1], "-n", "80", "--no-pager"])
    elif command == "status":
        systemctl("status", *UNITS, "--no-pager")
    elif command == "disable":
        systemctl("disable", "--now", *UNITS)
    else:
        systemctl(command, *UNITS)
        if command != "stop":
            check_health()


if __name__ == "__main__":
    try:
        main()
    except subprocess.CalledProcessError as error:
        raise SystemExit(error.returncode) from error
