---
description: One item of the De Tafelaar vindbaarheid work list per run. Use as `/loop /vindbaarheid-loop` (self-paced).
---

# Vindbaarheid loop: one item per run

Work through `docs/vindbaarheid-audit-2026-11-30.md` one item at a time until every item the loop may
do is done. Each run does exactly one item, verifies it, commits it locally and updates the list.

## Paths

- **WT** = `/Users/jezza/Documents/Projects/studio/.claude/worktrees/op-aanvraag-seo` (branch
  `claude/op-aanvraag-seo`). Run every command there. If WT no longer exists (branch merged, worktree
  removed), use this repo on a branch off an up-to-date `origin/main`; if that checkout has
  uncommitted changes that are not yours, stop and ask.
- **LIST** = `WT/docs/vindbaarheid-audit-2026-11-30.md` (Queue, item cards, questions, answers).
- **SKILL** = `WT/.claude/skills/tafelaar-vindbaarheid/SKILL.md` (facts contract, page rubric).
- **CHECK** = `node .claude/skills/tafelaar-vindbaarheid/scripts/check-site.mjs`.

## Each run

1. **Safety.** Run `~/.claude/hooks/ram-guard.sh --status`. On a swap stop or pressure "critical":
   start nothing heavy and no dev server, add "paused: memory <time>" to the Log of the current row,
   tell the founder what holds the memory (as `~/.claude/CLAUDE.md` says), wake again in 1800 s, end.
   Then in WT: `git status --short` and `git log --oneline origin/main..HEAD`. Changes that belong
   to neither the row marked DOING nor the VA-00 baseline: stop the loop and report them.
2. **Read** LIST (Queue, the card of the row you will do, the answers sections) and SKILL sections
   1 and 2. Follow the facts contract: hours only in `site-content.ts`; JSON-LD hours stay Thu-Sun.
3. **Unlock.** A `WAIT-JAN` / `WAIT-JEREMY` row whose questions now have answers in LIST becomes
   `TODO`. For `VA-30` (WAIT-DATE): fetch status.search.google.com; only when the December 2026 core
   update is listed as finished AND Jeremy answered Q-D does it become `TODO`. A row with a "before
   <date>" gate that is past and not done: mark `BLOCKED missed <date>` and say so in the report.
4. **Pick** the first `TODO` row, top to bottom, whose "after X" gate is met. None left: go to step 8.
5. **Do it.** Set the row to `DOING`. Do what its card says, inside the card's files. Facts only from
   `site-content.ts`, `src/content/menu.ts`, the answers in LIST, or what the live site already says:
   never invent prices, dates, capacities, quotes, reviews or photos. Dutch copy in the site's voice
   (short sentences, "je", no em dashes).
6. **Verify** every "Done when" line:
   - grep and curl checks first.
   - Pages: dev server with preview_start name `studio-wt-op-aanvraag` (port 9012). If that name is
     missing from `/Users/jezza/Documents/Projects/studio/.claude/launch.json`, add:
     `{"name":"studio-wt-op-aanvraag","runtimeExecutable":"/bin/sh","runtimeArgs":["-c","cd /Users/jezza/Documents/Projects/studio/.claude/worktrees/op-aanvraag-seo && exec /opt/homebrew/bin/npx next dev -p 9012"],"port":9012}`.
     For VA-11a/b only, the form needs a dummy key: start it with `RESEND_API_KEY=re_dummy` in that
     command. Then `CHECK http://localhost:9012 --paths <changed paths>` and look at visual changes in
     your own browser tab (other agents may use the pane: never take over a tab you did not open).
   - Typecheck: ONE background Bash call:
     `~/.claude/hooks/ram-guard.sh --wait && npx tsc --noEmit -p tsconfig.json 2>&1 | tail -40`.
     Allowed baseline: the 6 `prisma.sollicitatie` errors in `src/app/api/admin/sollicitaties/` and
     `src/app/api/sollicitatie/` (the shared node_modules holds a Prisma client from another branch).
     Any other error is yours: fix it. If the guard's wait gives up, the check did not run: that is
     not a pass.
   - Two failed fix attempts: restore only this item's files (`git checkout -- <files>`), mark the row
     `BLOCKED <reason>`, go on next run.
7. **Commit locally** (never push): set the row to `DONE <YYYY-MM-DD> <short sha after commit>` with a
   one-line log (fill the sha in the next run's first edit if needed), then `git add` ONLY the item's
   files plus LIST, and `git commit -m "fix(seo): <ID> <title>"` ending with
   `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. If the RAM guard refuses the commit, run
   `~/.claude/hooks/ram-guard.sh --when-room` as one background Bash call and commit again as soon as
   it ends. Then wake again in about 90 s for the next row.
8. **Queue empty** (only DONE, WAIT-* or BLOCKED rows left):
   - `CHECK http://localhost:9012 --paths /,/menu,/verhuur-en-groepen,/feestlocatie-amersfoort,/bedrijfsdiner-amersfoort,/prive-diner-amersfoort,/openingstijden,/contact,/reserveren`
   - stop the dev server, close the browser tabs you opened, remove nothing else.
   - Report to Jeremy: rows done (with commits), rows waiting and on which question, BLOCKED rows,
     page scores; the Dutch questions for Jan that are still open. Ask whether to push and open a PR.
   - End the loop (ScheduleWakeup with `stop: true`). Do not idle-poll for answers.

## Never

- `npm run build` (its script runs a production database migration), `prisma db push`,
  `prisma migrate`, or any script that writes to the database: the local `.env` points at the real DB.
- Call `/api/admin/*` or `/api/cron/*`, or submit a valid contact or group form (it mails the
  restaurant). Test forms only with the honeypot field `website` filled, or with invalid payloads.
- Push, open or merge a PR, deploy, or change Google Business Profile or any other listing.
- Add Mon-Wed to the JSON-LD `openingHoursSpecification`, add review markup, or add new keyword
  landing pages.
- Merge or redirect landing pages (VA-30) before its gate opens.
- Do more than one row per run, or touch files outside the row's card.
