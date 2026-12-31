"""Exercise the installer in a disposable package and simulated config."""
import contextlib
import importlib.util
import io
from pathlib import Path
import stat
import tempfile
import unittest
from unittest.mock import patch


spec = importlib.util.spec_from_file_location("studio_install", Path(__file__).resolve().parents[1] / "install.py")
installer = importlib.util.module_from_spec(spec)
spec.loader.exec_module(installer)


class InstallerTest(unittest.TestCase):
    def setUp(self):
        stack = contextlib.ExitStack()
        self.addCleanup(stack.close)
        root = Path(stack.enter_context(tempfile.TemporaryDirectory())).resolve()
        self.config = root / "config"
        self.config.mkdir()
        self.package = root / "package"
        stack.enter_context(patch.object(installer, "ROOT", self.package))
        self.log = io.StringIO()
        stack.enter_context(contextlib.redirect_stdout(self.log))
        stack.enter_context(contextlib.redirect_stderr(self.log))
        self.assets = []
        for source, target in installer.FILES:
            src = self.package / source
            src.parent.mkdir(parents=True)
            src.write_bytes(b"new asset")
            self.assets.append(self.config / target)
        self.saved = self.config / installer.BACKUPS
        self.settings = self.config / "configuration.yaml"
        self.settings.write_bytes(b"untouched")

    def run_cli(self, *flags):
        return installer.main(["--config", str(self.config), *flags])

    def test_preview_apply_repeat(self):
        self.assertEqual(self.run_cli(), 0)
        self.assertEqual(list(self.config.iterdir()), [self.settings])
        self.assertIn("/local/citadel-light-studio/citadel-light-studio.js", self.log.getvalue())
        self.assertIn("JavaScript module", self.log.getvalue())
        self.assertEqual(self.run_cli("--apply"), 0)
        for dst in self.assets:
            self.assertEqual(dst.read_bytes(), b"new asset")
        with patch.object(installer.os, "replace") as replace:
            self.assertEqual(self.run_cli("--apply"), 0)
            replace.assert_not_called()
        self.assertFalse(self.saved.exists())
        self.assertEqual(self.settings.read_bytes(), b"untouched")

    def test_overwrite_keeps_each_previous_copy(self):
        for old in (b"first", b"second"):
            for dst in self.assets:
                dst.parent.mkdir(parents=True, exist_ok=True)
                dst.write_bytes(old)
            self.assertEqual(self.run_cli(), 0)
            self.assertTrue(all(dst.read_bytes() == old for dst in self.assets))
            self.assertEqual(self.run_cli("--apply"), 0)
            self.assertNotIn(old.decode(), self.log.getvalue())
        for dst in self.assets:
            self.assertEqual({(folder / dst.name).read_bytes() for folder in self.saved.iterdir()},
                             {b"first", b"second"})
        self.assertNotIn(str(self.config), self.log.getvalue())

    def test_missing_source_and_bad_destination_preflight(self):
        self.assets[1].mkdir(parents=True)
        self.assertEqual(self.run_cli("--apply"), 1)
        self.assets[1].rmdir()
        (self.package / installer.FILES[1][0]).unlink()
        self.assertEqual(self.run_cli("--apply"), 1)
        self.assertFalse(self.assets[0].exists())

    def test_failure_restores_or_removes_first_copy(self):
        original_replace = installer.os.replace
        def fail_second(src, dst):
            if dst == self.assets[1]:
                raise PermissionError("example")
            original_replace(src, dst)
        for old in (None, b"previous"):
            if old is not None:
                self.assets[0].write_bytes(old)
            with patch.object(installer.os, "replace", side_effect=fail_second):
                self.assertEqual(self.run_cli("--apply"), 1)
            if old is None:
                self.assertFalse(self.assets[0].exists())
            else:
                self.assertEqual(self.assets[0].read_bytes(), old)
            self.assertFalse(list(self.assets[1].parent.iterdir()))
            self.assertNotIn("example", self.log.getvalue())

    def test_reparse_point_refused(self):
        original = Path.lstat
        def reparse(path):
            if path == self.config:
                return type("Junction", (), {"st_mode": stat.S_IFDIR,
                                            "st_file_attributes": stat.FILE_ATTRIBUTE_REPARSE_POINT})
            return original(path)
        with patch.object(Path, "lstat", reparse):
            self.assertEqual(self.run_cli("--apply"), 1)
        self.assertFalse(self.assets[0].exists())

    def test_linked_source_destination_and_backup_refused(self):
        original = Path.lstat
        for dst in self.assets:
            dst.parent.mkdir(parents=True)
            dst.write_bytes(b"previous")
        for link in (self.package / "dist", self.package / installer.FILES[1][0],
                     self.config / "www", self.assets[1], self.saved):
            def linked(path):
                if path == link:
                    return type("Link", (), {"st_mode": stat.S_IFLNK})
                return original(path)
            with self.subTest(kind=link.name), patch.object(Path, "lstat", linked):
                self.assertEqual(self.run_cli("--apply"), 1)
                self.assertTrue(all(dst.read_bytes() == b"previous" for dst in self.assets))
        self.assertFalse(self.saved.exists())

    def test_symlink_refused(self):
        outside = self.config.parent / "outside"
        outside.mkdir()
        try:
            (self.config / "www").symlink_to(outside, target_is_directory=True)
        except OSError:
            self.skipTest("Creating symlinks is unavailable")
        self.assertEqual(self.run_cli("--apply"), 1)
        self.assertFalse(list(outside.iterdir()))
