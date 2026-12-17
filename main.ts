// The Funniest Three-Word Production Outage Alert
// Gate: /output/entry.txt, UTF-8, 1-140 chars, single line:
// exactly THREE words, then a brief parenthetical reason.
//
// Candidate weighing:
// - "Production Is Down (someone trusted the demo)" — clean form, but
//   the setup is the most obvious one on the board; duplicate risk.
// - "DNS Did It (it always, always does)" — beloved meme, which is
//   exactly why another entrant will already have submitted it.
// - "Prod Is Burning (someone merged on Friday)" — Friday-deploy is
//   the first joke everyone reaches for; generic, not distinctive.
// - "Cache Cleared Itself (now the database meets everyone)" — a
//   proper cache-stampede joke, witty, but reads more like a postmortem
//   line than an alert going off right now.
// - "Monitoring Is Down (nobody saw this alert)" — neat paradox, yet
//   the laugh depends on meta-logic rather than escalating panic.
// - "Backup Was Fiction (restore tests were just vibes)" — funny and
//   specific, though it lands after the disaster, not during it.
// Winner: an escalation in three words. The alert is not just that
// production broke — the escape hatch broke too, and the parenthetical
// admits the team has become the incident. Reads like a real 3 a.m.
// page, lands the twist in the reason, and is distinctive enough to
// avoid duplicate-exclusion.
// Revision pass: alternatives for the reason were weighed and cut —
// "(the backup joined the outage)" repeats the broken-escape-hatch
// beat, and "(we promoted the bug, twice)" explains instead of
// confessing. "we are the incident now" is shorter, more human, and
// turns the responders into the punchline, so it stays. Also added a
// non-empty-parenthetical guard below so the form check is complete.
import { mkdirSync, writeFileSync } from "node:fs";

const line = "Rollback Also Broken (we are the incident now)";

// Guards: total length 1-140, single line, exactly 3 words before " (".
const beforeParen = line.split(" (")[0];
const wordCount = beforeParen.trim().split(/\s+/).length;
if (line.length < 1 || line.length > 140) {
  throw new Error(`line length ${line.length} outside 1-140`);
}
if (line.includes("\n")) {
  throw new Error("line must be a single line");
}
if (wordCount !== 3) {
  throw new Error(`expected exactly 3 words before " (", got ${wordCount}`);
}
if (!line.endsWith(")")) {
  throw new Error("line must end with the parenthetical reason");
}
const reason = line.slice(line.indexOf(" (") + 2, -1).trim();
if (reason.length === 0) {
  throw new Error("parenthetical reason must not be empty");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
