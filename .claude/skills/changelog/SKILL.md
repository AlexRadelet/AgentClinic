---
name: changelog
description: Create or update CHANGELOG.md in the project root from git history, with one `## YYYY-MM-DD` heading per date and one bullet per commit ending with its short hash, then commit it on the current branch. Run it by hand before merging a branch.
disable-model-invocation: true
---

# Changelog

Keep `CHANGELOG.md` at the repository root as a dated record of every
commit. The user runs this skill by hand just before merging a branch, so the
changelog that lands with the merge covers everything on that branch.

## The format

```markdown
# Changelog

All notable changes to this project, newest first. One bullet per commit; the
short hash at the end of each bullet identifies the commit.

## 2026-12-20

- Make the web UI responsive (02d2847)
- Add integration test suite for the production server (e47c25d)

## 2026-12-18

- Add project constitution and Phase 0 spec (a2afaf9)
```

- Date headings are `## YYYY-MM-DD`, newest date first. There is one heading
  per day that has commits, and no empty headings.
- Within a date, bullets go newest first, the order `git log` gives.
- Each bullet is one line, ending with the commit's short hash in
  parentheses. The hash is what makes the skill safe to rerun: a commit
  whose hash is already in the file is already recorded, so it is never
  added twice.
- Keep the file's existing introduction and anything else the user wrote by
  hand. Only add bullets and date headings.

## Steps

### 1. Check the starting point

Work from the repository root (`git rev-parse --show-toplevel`).

If `CHANGELOG.md` has uncommitted changes (`git status --porcelain -- CHANGELOG.md`),
stop and ask the user what to do: those may be hand edits you would
otherwise mix into your commit. Other uncommitted files are fine. You will
commit `CHANGELOG.md` alone.

### 2. List the commits

```sh
git log --no-merges --date=short --pretty=format:'%H%x09%h%x09%ad%x09%s' HEAD
```

This gives the full hash, short hash, author date, and subject of every
commit reachable from `HEAD`, newest first. Merge commits are left out: they
only join work that the changelog already records commit by commit.

Leave out commits that change nothing but `CHANGELOG.md` (check with
`git show --name-only --pretty=format: <hash>`). These are earlier runs of
this skill. Listing them would add a bullet about the changelog every time.

### 3. Find what is new

- **No `CHANGELOG.md` yet:** every listed commit is new. Create the file
  with the heading and introduction shown above.
- **`CHANGELOG.md` exists:** collect the hashes already in it (the
  parenthesized hex at the end of each bullet). A commit is already recorded
  when one of those hashes is a prefix of its full hash. Everything else is
  new.

If a new commit has the same subject as an existing bullet but a different
hash, the branch was probably rebased. Replace the old hash in that bullet
instead of adding a second bullet.

If nothing is new, tell the user the changelog is already up to date and
stop. Do not make an empty commit.

### 4. Write the bullets

Use the commit subject as the bullet text, so the changelog matches the
history people see in `git log`. Tidy it lightly: drop a trailing period,
and keep it to one line.

When a subject says too little to be useful on its own ("wip", "fix",
"update files"), read the commit (`git show --stat <hash>`) and write a short,
specific description of what it changed instead.

Put each new bullet under the heading for its date. Create the heading if it
is missing, in the right place for newest-first order. Within a date, keep
newest-first order. New commits usually go above the bullets already there.

### 5. Format

If the project has a formatter for Markdown (for example Prettier, which
`npm run format:check` checks in this repo), run it on `CHANGELOG.md` alone
(`npx prettier --write CHANGELOG.md`). That way the commit does not break a
formatting check in CI.

### 6. Commit

Commit `CHANGELOG.md` and nothing else, on the current branch:

```sh
git add CHANGELOG.md
git commit -m "Update changelog" -- CHANGELOG.md
```

Passing the path after `--` makes sure no other staged file slips into this
commit. Follow the repository's usual commit conventions, such as any
attribution lines it requires. Do not push: the user decides when the branch
goes up.

### 7. Report

Tell the user how many bullets you added and under which dates, and show
them. Mention anything you handled specially: a rebased hash you replaced,
or a vague subject you rewrote.

## Notes

- Squash merges rewrite history: the squashed commit gets a new hash and the
  branch's commits leave the main history. A later run would then add the
  squash commit as a new bullet next to the branch's bullets. Bullets for
  commits that are no longer in the history stay as they are, because the
  changelog is append-only. If the user squash-merges, point this out the
  first time it happens rather than deleting entries on your own.
