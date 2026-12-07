#!/usr/bin/env python3
"""Generate per-collection year and month archive pages for GitHub Pages."""

from __future__ import annotations

import argparse
import re
from datetime import datetime
from pathlib import Path

COLLECTIONS = ("briefings", "writings")
MARKER = "generated_by: scripts/generate_indexes.py"
ROOT = Path(__file__).resolve().parents[1]


def front_matter(path: Path) -> dict[str, str]:
    text = path.read_text(encoding="utf-8-sig")
    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        return {}

    values: dict[str, str] = {}
    for line in lines[1:]:
        if line.strip() == "---":
            return values
        match = re.match(r"^([A-Za-z_][\w-]*):\s*(.*?)\s*$", line)
        if match:
            value = match.group(2)
            if len(value) >= 2 and value[0] == value[-1] and value[0] in "'\"":
                value = value[1:-1]
            values[match.group(1)] = value
    return {}


def documents(root: Path, collection: str) -> list[dict[str, str]]:
    result = []
    for path in sorted((root / f"_{collection}").glob("*.md")):
        metadata = front_matter(path)
        if metadata.get("published", "true").lower() == "false":
            continue
        date = re.match(r"^(\d{4})-(\d{2})-(\d{2})", metadata.get("date", ""))
        if not date:
            raise ValueError(f"{path} needs a date in YYYY-MM-DD form")
        datetime.strptime(date.group(0), "%Y-%m-%d")
        result.append(metadata)
    return result


def render_page(fields: list[tuple[str, str]]) -> str:
    lines = ["---"]
    lines.extend(f"{key}: {value}" for key, value in fields)
    lines.extend([MARKER, "---", ""])
    return "\n".join(lines)


def write_page(root: Path, relative: str, fields: list[tuple[str, str]]) -> Path:
    path = root / relative
    path.parent.mkdir(parents=True, exist_ok=True)
    content = render_page(fields)
    if not path.exists() or path.read_text(encoding="utf-8") != content:
        path.write_text(content, encoding="utf-8")
    return path


def remove_stale(root: Path, expected: set[Path]) -> None:
    bases = [root / "archive"]
    bases.extend(root / collection / "archive" for collection in COLLECTIONS)
    bases.extend(root / collection / "page" for collection in COLLECTIONS)
    for base in bases:
        if not base.exists():
            continue
        for path in base.rglob("*.md"):
            if path not in expected and MARKER in path.read_text(encoding="utf-8"):
                path.unlink()
        directories = (path for path in base.rglob("*") if path.is_dir())
        for directory in sorted(directories, key=lambda path: len(path.parts), reverse=True):
            try:
                directory.rmdir()
            except OSError:
                pass


def generate(root: Path) -> int:
    expected: set[Path] = set()
    archive_count = 0

    for collection in COLLECTIONS:
        notes = documents(root, collection)
        dates = {(note["date"][0:4], note["date"][5:7]) for note in notes}
        years = sorted({year for year, _ in dates}, reverse=True)

        for year in years:
            year_path = f"{collection}/archive/{year}/index.md"
            year_fields = [
                ("layout", "page"),
                ("title", '"Archive"'),
                ("section", collection),
                ("tool", "archive"),
                ("archive_year", f'"{year}"'),
                ("comments", "false"),
                ("permalink", f"/{collection}/archive/{year}/"),
            ]
            expected.add(write_page(root, year_path, year_fields))
            archive_count += 1

            months = sorted((month for item_year, month in dates if item_year == year), reverse=True)
            for month in months:
                month_path = f"{collection}/archive/{year}/{month}/index.md"
                month_fields = [
                    ("layout", "page"),
                    ("title", '"Archive"'),
                    ("section", collection),
                    ("tool", "archive"),
                    ("archive_year", f'"{year}"'),
                    ("archive_month", f'"{month}"'),
                    ("comments", "false"),
                    ("permalink", f"/{collection}/archive/{year}/{month}/"),
                ]
                expected.add(write_page(root, month_path, month_fields))
                archive_count += 1

    remove_stale(root, expected)
    return archive_count


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT, help=argparse.SUPPRESS)
    args = parser.parse_args()
    archives = generate(args.root)
    print(f"Generated {archives} archive pages.")


if __name__ == "__main__":
    main()
