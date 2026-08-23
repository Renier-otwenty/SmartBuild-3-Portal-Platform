# CLAUDE.md

Guidance for Claude Code (and other AI assistants) working in this repository.

## ⚠️ Current state of this repository: empty scaffold

As of the latest commit, this repository contains **only `README.md`**. There is
no application code, no `package.json`, no build system, no tests, no CI
configuration, and no directory structure yet.

```
.
├── README.md
└── CLAUDE.md   (this file)
```

**What this means for you:**

- Do **not** infer a tech stack, framework, or command set from this file — none
  has been chosen yet. Anything below marked `TBD` is genuinely undecided.
- Do **not** run `npm install`, `pnpm build`, `pytest`, etc. and report that
  something is broken. There is nothing to install or run.
- Before writing code, either read the decisions recorded in this file (once
  they exist) or **ask the user** which stack and structure to use.
- The first substantive PR should establish the stack, the directory layout, and
  the command set — and update this file in the same PR.

## Project purpose

From `README.md`:

> SmartBuild Internal OS | Client Portal | Partner Portal and Marketing Website

The platform is intended to cover four distinct surfaces. These are the units of
work to plan around:

| Surface | Audience | Purpose |
| --- | --- | --- |
| **Internal OS** | SmartBuild staff | Internal operations, admin, back office |
| **Client Portal** | Clients | Authenticated client-facing workspace |
| **Partner Portal** | Partners | Authenticated partner-facing workspace |
| **Marketing Website** | Public | Public, unauthenticated marketing surface |

Each surface has a different trust boundary. Treat authorization between them as
a first-class concern from the first line of code: internal, client, and partner
data must not leak across surfaces, and the marketing site must not hold
privileged credentials.

## Architecture — TBD

Record these decisions here as they are made, and keep the record current:

- **Repo shape**: monorepo (one workspace per surface) vs. polyrepo — TBD
- **Frontend framework / rendering model** — TBD
- **Backend / API layer** — TBD
- **Database and migration tooling** — TBD
- **Auth provider and session model** (must cover three distinct role families:
  internal, client, partner) — TBD
- **Hosting / deploy target** — TBD

When a decision is made, replace the `TBD` with the answer and a one-line
rationale. This file is the durable record; chat history is not.

## Development workflow — TBD

Once tooling exists, document the exact commands here so they can be run without
guessing:

- Install: TBD
- Run locally (per surface): TBD
- Test: TBD
- Lint / format: TBD
- Typecheck: TBD
- Build: TBD

Until then, verify changes by whatever means the change itself allows, and say
plainly in your summary that no automated checks exist yet.

## Git and branching conventions

- Default branch: `main`.
- Do all work on a feature branch; never commit directly to `main`.
- Push with `git push -u origin <branch-name>`.
- Open a pull request for every branch. Open it as a draft unless told otherwise.
- Write commit messages in the imperative mood, describing the change and why.
- There is no PR template in the repo yet. If one is added under
  `.github/`, follow its structure.

## Conventions for AI assistants

1. **Do not fabricate.** If a command, file, or convention does not exist, say
   so rather than inventing a plausible one. This repository is a greenfield —
   the risk of confidently describing code that isn't there is high.
2. **Keep this file honest.** Whenever you add a build system, a directory
   structure, a test runner, or a deployment path, update the matching section
   here in the same change. A stale `CLAUDE.md` is worse than a short one.
3. **Prefer the smallest change that satisfies the request.** Don't scaffold an
   entire framework because a small task touched one file.
4. **Respect the four-surface split.** Put code under the surface it belongs to;
   share code only through an explicit shared module, not by reaching across
   surfaces.
5. **Never commit secrets.** No API keys, tokens, database URLs, or credentials
   in the repository. Use environment variables and document the *names* of
   required variables (never their values) once a config story exists.
6. **Ask before large architectural commitments.** Choosing the framework, the
   database, or the auth provider is the user's call, not yours.

## Maintaining this file

Re-read this file at the start of a session. If what it says no longer matches
the repository, correct it as part of your work — the header at the top ("empty
scaffold") should be the first thing deleted once real code lands.
