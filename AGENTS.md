# Content workflow

- The Obsidian vault is the source of truth for all site content, including the homepage and blog.
- The local vault content folder is `/Users/itsjoeoui/src/JYUHQ/TIL/`.
- Create, edit, rename, and delete notes and content assets in that folder first. Do not edit `content/` directly; it is the synced copy published by Quartz.
- From this repository, run `just sync /Users/itsjoeoui/src/JYUHQ/TIL/` after content changes.
- The recipe mirrors the vault into `content/` with `rsync --delete`, formats the site copy with Prettier, then copies the formatted content back into the vault. There is no homepage exclusion or special blog export step.
- Before syncing, inspect Git status and check for site-only content changes. If any exist, reconcile them into the vault without overwriting newer vault edits. Otherwise the import can overwrite or delete them.
- If the vault is unavailable, report that rather than treating `content/` as an independent source of truth.
- Quartz configuration, styles, code, and repository documentation are edited in this repository, not in the vault.

# Preview and validation

- Do not run a separate build into `public/` while a Quartz preview server is using it. Concurrent builds can remove CSS and JavaScript assets from the preview.
- Let the preview watcher rebuild content, or validate with a separate output directory (for example, `npm run build -- --output /tmp/jyu-dev-build`).
- Before pushing, check formatting and the build, and verify the vault and `content/` agree with `rsync -rcni --delete /Users/itsjoeoui/src/JYUHQ/TIL/ content/` (no output means they match).
