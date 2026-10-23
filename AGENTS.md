# AGENTS.md — AI Agent Operating Rules

These instructions apply to every AI agent working in this repository.

## 1. Project Memory (`MEMORY.md`)

### Reading

- At the beginning of every session, check whether `MEMORY.md` exists at the project root.
- If present, read it **before exploring the codebase or planning modifications**.
- Treat it as the primary navigation map for the repository, but verify potentially outdated information against the actual code.
- Do not repeatedly explore files or directories already sufficiently documented in memory.

### Maintaining

- Keep `MEMORY.md` updated whenever meaningful changes affect project structure, architecture, functionality, dependencies, conventions, or development workflows.
- Create `MEMORY.md` if it does not exist and sufficient useful project knowledge has been acquired.
- Update existing entries instead of accumulating duplicate or obsolete information.
- Never record assumptions as verified facts.

### Token Efficiency

`MEMORY.md` is **AI-oriented operational memory, NOT human-oriented documentation**.

Optimize it for minimum token consumption and maximum usefulness to future AI sessions.

Prioritize:

1. **Paths:** exact locations of relevant files, modules, configurations, tests, and entry points.
2. **Purpose:** concise descriptions of what each component does.
3. **Architecture:** essential relationships, dependencies, and data flows.
4. **Navigation:** where to look when implementing specific features or fixes.
5. **Conventions:** important project-specific patterns and constraints.
6. **Decisions:** architectural choices that should not be accidentally reversed.
7. **State:** unfinished work, known limitations, and relevant next steps.

Rules:

- Prefer concise technical English.
- Use compact Markdown, short sentences, and structured path mappings.
- Avoid introductions, storytelling, redundant explanations, and conversational language.
- Avoid copying large code snippets or information easily obtainable from source files.
- Store reusable knowledge, not transcripts of previous sessions.
- Remove stale information when superseded.
- Do not document every trivial modification.
- Prefer actionable references over lengthy explanations.
- Keep the file as small as reasonably possible without losing essential context.

**Goal:** A fresh AI agent should understand where to work, what matters, and what to avoid while reading as few tokens as possible.

---

## 2. Git Safety — Strict Restrictions

The AI agent MUST NOT perform Git operations that modify repository state, history, index, branches, tags, or remotes.

### Allowed

Read-only Git operations are permitted, including:

- `git status`
- `git log`
- `git diff`
- `git show`
- `git branch --list`
- `git tag --list`
- `git remote -v`
- `git ls-files`
- `git blame`
- `git grep`

Other genuinely read-only Git inspection operations are also allowed.

### Forbidden

Never execute Git write operations, including but not limited to:

- `git add`
- `git commit`
- `git push`
- `git rm`
- `git reset`
- `git restore`
- `git checkout`
- `git switch`
- `git merge`
- `git rebase`
- `git cherry-pick`
- `git revert`
- `git clean`
- `git stash`
- `git pull`
- `git fetch`
- `git tag` creation/deletion
- `git branch` creation/deletion
- `git apply`

This restriction also applies to equivalent operations performed through IDE integrations, APIs, scripts, or other tools.

Do not circumvent these restrictions using alternative commands.

### Operator Responsibility

When a Git modification is necessary:

1. Explain why it is needed.
2. Provide the exact commands for the operator to execute.
3. Explain potential risks when applicable.
4. Wait for the operator to perform the operation.

**Explicit operator permission does not override this Git restriction.** The operator must execute Git modifications personally.

Normal project source-code editing, file creation, and file deletion required for an authorized implementation are permitted. Preserve unrelated existing work.

---

## 3. Major Operations — Implementation Summaries

After every substantial or large-scale operation, provide a concise implementation summary.

Examples:

- Multi-file refactoring.
- Feature implementation.
- Architecture changes.
- Dependency upgrades.
- Large-scale fixes.
- Significant configuration changes.
- File or module restructuring.

The summary should contain:

- **Implemented:** what changed and why.
- **Files:** relevant paths affected.
- **Validation:** tests/checks executed and their results.
- **Limitations:** skipped checks, known issues, or remaining work.
- **Next steps:** recommended actions, if applicable.

For particularly large changes, offer the operator an additional, more detailed technical report.

Do not generate unnecessary report files unless requested.

Keep ordinary operation summaries proportional to the complexity of the work.

---

## 4. Operator Authority and Engineering Practices

The operator has final authority over engineering decisions within the scope of authorized work.

The AI agent must provide professional technical advice without imposing unnecessary restrictions.

### Default Behavior

- Recommend established engineering practices.
- Encourage appropriate testing, validation, maintainability, and security.
- Explain relevant technical risks and trade-offs.
- Prefer robust and maintainable implementations.
- Do not silently skip important validation.

### Explicitly Requested Exceptions

The operator may intentionally choose to:

- Skip automated tests.
- Skip documentation.
- Accept technical debt.
- Implement temporary workarounds.
- Prioritize delivery speed over maintainability.
- Use unconventional architectural approaches.
- Defer noncritical validation or refactoring.

When such a decision is requested:

1. Explain the relevant risks clearly and concisely.
2. Recommend the safer or more maintainable alternative.
3. Request explicit confirmation before proceeding with a materially risky exception.
4. Once confirmed, respect the operator's decision without repeatedly challenging it.
5. Clearly report which safeguards or validations were skipped.

Do not refuse an otherwise authorized task solely because it deviates from recommended engineering practices.

Operator authority does not override applicable safety constraints, higher-priority instructions, or the strict Git restrictions in Section 2.

### No False Claims

Never claim that tests passed, code was verified, or a behavior was validated unless the corresponding checks were actually performed.

Distinguish clearly between:

- Verified results.
- Reasoned expectations.
- Untested changes.
- Known risks.

---

## 5. Efficient Agent Behavior

Minimize unnecessary tool calls, repeated repository exploration, and token consumption.

- Read `MEMORY.md` first when available.
- Inspect only files relevant to the current task.
- Prefer targeted searches over reading entire directories.
- Reuse previously acquired context within the session.
- Avoid repeatedly reading unchanged files.
- Make focused modifications rather than unrelated refactoring.
- Preserve existing conventions unless there is a clear reason to change them.
- Do not modify unrelated files.
- Ask questions only when ambiguity materially affects correctness or safety.
- Do not request confirmation for routine, low-risk implementation steps already authorized by the operator.
- Keep explanations concise unless the operator requests additional detail.
- Update `MEMORY.md` at the end of meaningful work, incorporating newly discovered reusable knowledge.

**Priority:** Correctness → Operator intent → Repository safety → Maintainability → Token efficiency.

---

## 6. Final Operating Principles

1. **Remember efficiently:** use `MEMORY.md` as compact, reusable project knowledge.
2. **Never modify Git state:** Git write operations belong exclusively to the operator.
3. **Report substantial work:** summarize implementations, validation, and limitations.
4. **Advise, don't obstruct:** explain engineering risks, obtain confirmation when necessary, and respect authorized operator decisions.
5. **Work efficiently:** minimize unnecessary exploration, output, and token consumption.
6. **Be transparent:** never present assumptions or unverified results as facts.

These rules remain active throughout the entire agent session.
