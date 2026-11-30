#!/usr/bin/env python3
"""Build a cPanel upload archive without local credentials or customer data."""

import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import zipfile


ROOT = Path(__file__).resolve().parents[1]
BACKEND = ROOT / "backend-laravel"
FRONTEND = ROOT / "frontend-react"
DEPLOY = ROOT / "deploy/godaddy"
OUTPUT = ROOT / "dist/godaddy"


def run(command, cwd, env=None):
    subprocess.run(command, cwd=cwd, env=env, check=True)


def main():
    for executable in ("php", "composer", "node", "npm"):
        if not shutil.which(executable):
            raise SystemExit(f"Install {executable} on the build computer first.")
    if not (FRONTEND / "node_modules").is_dir():
        raise SystemExit("Run npm ci in frontend-react first.")

    run(["npm", "run", "build"], FRONTEND)
    OUTPUT.mkdir(parents=True, exist_ok=True)

    with tempfile.TemporaryDirectory(prefix="vcts-godaddy-") as temporary:
        stage = Path(temporary)
        package = stage / "package"
        backend = package / "vcts-backend"
        backend.mkdir(parents=True)

        # Use an allowlist: never copy .env, SQLite databases, logs or caches.
        for directory in ("app", "config", "routes", "resources/views", "resources/mail", "database/migrations"):
            shutil.copytree(BACKEND / directory, backend / directory)
        for name in ("artisan", "composer.json", "composer.lock", "bootstrap/app.php", "bootstrap/providers.php", "scripts/hosting-setup.php"):
            destination = backend / name
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(BACKEND / name, destination)
        for directory in ("bootstrap/cache", "storage/app/private", "storage/app/public", "storage/framework/cache/data", "storage/framework/sessions", "storage/framework/views", "storage/logs", "public"):
            (backend / directory).mkdir(parents=True, exist_ok=True)

        shutil.copy2(DEPLOY / ".env.example", backend / ".env.example")
        # Composer prunes development packages in the temporary copy only.
        # Existing vendor files allow rebuilding without downloading them again.
        if (BACKEND / "vendor").is_dir():
            shutil.copytree(BACKEND / "vendor", backend / "vendor")
        composer_env = dict(os.environ, COMPOSER_CACHE_DIR=str(stage / "composer-cache"))
        run(["composer", "install", "--no-dev", "--prefer-dist", "--optimize-autoloader", "--no-interaction", "--no-scripts"], backend, composer_env)
        run(["composer", "check-platform-reqs", "--no-dev"], backend, composer_env)

        public = package / "public_html"
        shutil.copytree(FRONTEND / "dist", public)
        for name in (".htaccess", "index.php"):
            shutil.copy2(DEPLOY / "public" / name, public / name)
        shutil.copy2(DEPLOY / "README.md", package / "UPLOAD-INSTRUCTIONS.md")

        # Empty writable directories must survive ZIP extraction in File Manager.
        archive = OUTPUT / "vcts-godaddy.zip"
        with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED) as bundle:
            for path in sorted(package.rglob("*")):
                path.chmod(0o755 if path.is_dir() else 0o644)
                relative = path.relative_to(package)
                if path.name == ".env" or path.suffix in (".sqlite", ".log"):
                    raise RuntimeError(f"Refusing to package private runtime file: {relative}")
                bundle.write(path, relative)
        shutil.copy2(DEPLOY / "README.md", OUTPUT / "UPLOAD-INSTRUCTIONS.md")
        # Separate archives support updating the existing cPanel folders without
        # nesting another public_html directory inside the document root.
        frontend_archive = OUTPUT / "vcts-frontend-latest.zip"
        with zipfile.ZipFile(frontend_archive, "w", zipfile.ZIP_DEFLATED) as bundle:
            for path in sorted(public.rglob("*")):
                bundle.write(path, path.relative_to(public))
        backend_archive = OUTPUT / "vcts-backend-latest.zip"
        with zipfile.ZipFile(backend_archive, "w", zipfile.ZIP_DEFLATED) as bundle:
            for path in sorted(backend.rglob("*")):
                bundle.write(path, path.relative_to(package))
        print(f"\nReady to upload: {archive} ({archive.stat().st_size / 1024 / 1024:.1f} MiB)")
        print(f"Frontend only (extract in public_html): {frontend_archive}")
        print(f"Backend only (extract in account home): {backend_archive}")
        print("Hosting database and mail settings still need to be entered in the server's .env.")


if __name__ == "__main__":
    main()
