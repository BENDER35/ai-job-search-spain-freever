"""Contract tests for the opencode command wrappers in `.opencode/commands/`.

opencode does not read `.claude/commands/`, so this fork mirrors each canonical
workflow with a thin pointer there. These tests keep the mirror complete and
thin: every canonical command has a wrapper, no wrapper is orphaned, each one
points at its spec instead of restating it, and none pins a model (the whole
point is that any opencode model can drive the workflow).
"""

import re
import unittest
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
CANONICAL = REPO / ".claude" / "commands"
WRAPPERS = REPO / ".opencode" / "commands"

# Two workflows are skills, not command files, but are still invoked as
# `/scrape` and `/upskill`, so they get a wrapper too. The wrapper must name the
# skill to load and the spec it points at.
SKILL_WRAPPERS = {
    "scrape": (".claude/skills/job-scraper/SKILL.md", "`job-scraper` skill"),
    "upskill": (".claude/skills/upskill/SKILL.md", "`upskill` skill"),
}


def frontmatter(text: str) -> str:
    match = re.match(r"---\n(.*?)\n---", text, re.DOTALL)
    return match.group(1) if match else ""


class OpenCodeCommandWrappers(unittest.TestCase):
    def test_every_canonical_command_has_a_wrapper(self):
        for spec in sorted(CANONICAL.glob("*.md")):
            wrapper = WRAPPERS / spec.name
            with self.subTest(command=spec.stem):
                self.assertTrue(
                    wrapper.is_file(),
                    f"missing opencode wrapper {wrapper.relative_to(REPO)} for "
                    f"{spec.relative_to(REPO)}",
                )

    def test_no_orphan_wrappers(self):
        canonical = {spec.stem for spec in CANONICAL.glob("*.md")}
        allowed = canonical | set(SKILL_WRAPPERS)
        for wrapper in sorted(WRAPPERS.glob("*.md")):
            with self.subTest(command=wrapper.stem):
                self.assertIn(
                    wrapper.stem,
                    allowed,
                    f"{wrapper.relative_to(REPO)} has no canonical command or skill",
                )

    def test_wrappers_are_thin_pointers(self):
        for spec in sorted(CANONICAL.glob("*.md")):
            text = (WRAPPERS / spec.name).read_text(encoding="utf-8")
            with self.subTest(command=spec.stem):
                self.assertIn(f".claude/commands/{spec.name}", text)
                self.assertLess(
                    len(text.splitlines()),
                    10,
                    "a wrapper only points at the spec; do not restate its rules",
                )
                self.assertNotIn("allowed-tools", text)

    def test_skill_wrappers_point_at_their_skill(self):
        for name, (spec, skill_label) in SKILL_WRAPPERS.items():
            text = (WRAPPERS / f"{name}.md").read_text(encoding="utf-8")
            with self.subTest(command=name):
                self.assertIn(spec, text)
                self.assertIn(skill_label, text)

    def test_no_wrapper_pins_a_model(self):
        for wrapper in sorted(WRAPPERS.glob("*.md")):
            meta = frontmatter(wrapper.read_text(encoding="utf-8"))
            with self.subTest(command=wrapper.stem):
                self.assertNotRegex(
                    meta,
                    r"(?m)^model:",
                    "opencode wrappers must run on whatever model the user selected",
                )


if __name__ == "__main__":
    unittest.main()
