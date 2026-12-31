"""Copy Citadel Light Studio assets into a trusted, local Home Assistant config directory."""
import argparse
import os
from pathlib import Path
import stat
import sys
import tempfile


ROOT = Path(__file__).absolute().parent
JS = "citadel-light-studio.js"
THEME = "citadel-light-studio.yaml"
FILES = (("dist/" + JS, "www/citadel-light-studio/" + JS),
         ("themes/" + THEME, "themes/" + THEME))
BACKUPS = ".citadel-light-studio-backups"
RESOURCE = "/local/citadel-light-studio/" + JS


def check(path, *, directory=False, optional=False):
    """Inspect each component before descending, including Windows reparse points."""
    if ".." in path.parts or not path.is_absolute():
        raise ValueError("Use an absolute or relative path without parent traversal.")
    for part in (*reversed(path.parents), path):
        try:
            info = part.lstat()
        except FileNotFoundError:
            if optional:
                return False
            raise ValueError("Missing config directory or package asset.") from None
        if stat.S_ISLNK(info.st_mode) or getattr(info, "st_file_attributes", 0) & stat.FILE_ATTRIBUTE_REPARSE_POINT:
            raise ValueError("Use physical paths without symlinks or junctions.")
        expected = stat.S_ISDIR if directory or part != path else stat.S_ISREG
        if not expected(info.st_mode):
            raise ValueError("Unexpected file or directory type.")
    return True


def replace(path, data):
    # Stage on the same volume so readers never see a partial file.
    check(path, optional=True)
    stream = tempfile.NamedTemporaryFile(dir=path.parent, delete=False)
    temp = Path(stream.name)
    try:
        with stream:
            stream.write(data)
        temp.chmod(0o644)
        check(path, optional=True)
        os.replace(temp, path)
    finally:
        temp.unlink(missing_ok=True)


def install(config, apply=False):
    config = Path(config).absolute()
    check(config, directory=True)
    changes = []
    for source, relative in FILES:
        src, dst = ROOT / source, config / relative
        check(src)
        data = src.read_bytes()
        if not data:
            raise ValueError("Package contains an empty asset.")
        previous = dst.read_bytes() if check(dst, optional=True) else None
        state = "unchanged" if previous == data else "create" if previous is None else "back up and replace"
        print(f"{relative}  {state}")
        if previous != data:
            changes.append((dst, previous, data))
    backups = config / BACKUPS
    overwrite = any(previous is not None for _, previous, _ in changes)
    if overwrite:
        check(backups, directory=True, optional=True)
    if not apply:
        print("Dry run. Add --apply to write the listed changes.")
        return
    if overwrite:
        backups.mkdir(mode=0o700, exist_ok=True)
        check(backups, directory=True)
        saved = Path(tempfile.mkdtemp(dir=backups, prefix="before-"))
        print(f"Backups under config/{BACKUPS}/{saved.name}/")
        for dst, previous, _ in changes:
            if previous is not None:
                with (saved / dst.name).open("xb") as stream:
                    stream.write(previous)
    completed = []
    try:
        for dst, previous, data in changes:
            current = dst.read_bytes() if check(dst, optional=True) else None
            if current != previous:
                raise ValueError("Destination changed during installation. Review before retrying.")
            dst.parent.mkdir(parents=True, exist_ok=True)
            replace(dst, data)
            completed.append((dst, previous, data))
    except (OSError, ValueError, KeyboardInterrupt):
        rollback(completed)
        raise


def rollback(completed):
    for dst, previous, data in reversed(completed):
        check(dst)
        if dst.read_bytes() != data:
            raise ValueError("File changed during recovery. Review the installation manually.")
        if previous is None:
            dst.unlink()
        else:
            replace(dst, previous)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--config", required=True, type=Path, help="Existing Home Assistant config directory")
    parser.add_argument("--apply", action="store_true", help="Write assets after backing up changed files")
    args = parser.parse_args(argv)
    try:
        install(args.config, args.apply)
    except ValueError as exc:
        print(f"Installation stopped. {exc}", file=sys.stderr)
        return 1
    except OSError:
        print("Installation stopped. Check permissions, free space and any backups.", file=sys.stderr)
        return 1
    print("After installation, restart Home Assistant if www was newly created.")
    print("In Settings > Dashboards > Resources, add or update one JavaScript module (type module).")
    print(RESOURCE)
    print("Reload the dashboard. If themes are already included, run frontend.reload_themes.")
    print("Otherwise configure the themes include manually under frontend and restart Home Assistant.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
