# Drive Transfer App — Pre-Code Specification

Date: 2026-12-19
Origin: wedding-photo folder stuck on photographer's Drive; user wants no manual download/re-upload chore.

## Product promise
Paste/select a shared Drive folder, choose destination, walk away. Or drop a local folder and upload resumably with structure preserved. Clear progress, duplicates skipped, partial failures retryable.

## Workflows
1. Drive-to-Drive migration (server-side cloud copy)
   - Destination user signs in with Google OAuth.
   - Source selection via Google Picker (preferred) or shared-folder URL parsing + metadata check.
   - Recursive inventory: folders/files, size, mime, md5Checksum when available, modifiedTime, owners/permissions capability flags.
   - Create destination folder tree, then files.copy per file into destination parent. No bytes through our server when Google allows copy.
   - If copy blocked (viewer download/copy restriction, owner policy, Google Workspace docs export issues, shortcut/shared-drive constraints), mark item blocked with reason; fallback only with explicit consent: download/export + resumable upload through worker/client, clearly labelled egress path.
   - Cross-account: destination token can copy files shared to destination user if permissions allow. If source is only link-shared, Picker/access check decides; otherwise invite source owner to share to destination account or connect source account as second OAuth identity. Never ask for passwords.
2. Local-to-Drive sync (client-side upload)
   - Drag/drop folder via File System Access API where available; fallback webkitdirectory input.
   - Browser uploads directly to Google resumable upload sessions; our server creates/renews sessions and records state, bytes do not transit our server by default.
   - Chunked resumable PUTs, pause/resume/cancel, per-file and aggregate progress, speed/ETA, retry with jitter.
   - Preserve relative paths; create folders once, cache path->folderId.

## Target stack
- Frontend: React + TypeScript + Vite, premium dark CloudAge style; PWA shell optional.
- Edge API: Cloudflare Workers (TypeScript), Hono or itty-router.
- State: Cloudflare D1 for jobs/items/audit; KV for ephemeral OAuth state/session cache; Queues for copy jobs; Durable Objects for per-job coordination/rate limiting if scale requires.
- Auth: Google OAuth 2.0 authorization code + PKCE; Picker API for source selection.
- Hosting: Cloudflare Workers/Pages; GitHub repo; portfolio card after MVP.
- Observability: structured logs with job/item IDs, no file names in logs by default (hash), metrics for quota units, retries, failures by reason.

## OAuth scopes
Start least-privilege:
- openid email profile for identity.
- https://www.googleapis.com/auth/drive.file for app-created destination files/folders and Picker-selected files where sufficient.
Reality check: recursive migration of arbitrary shared folders and duplicate checks across existing destination folders may require broader Drive access. Options:
A. Picker-first MVP: drive.file + Picker grants; best verification/security posture, some folders may need explicit selection.
B. Full migration: https://www.googleapis.com/auth/drive.readonly for source inventory + drive.file for destination writes; restricted scope, Google verification + possible security assessment for public launch.
C. Full drive scope only if delete/move/permission management becomes core; avoid initially.
Incremental authorization: request broader scope only when user starts Drive-to-Drive migration and explain why.

## Quota/pricing constraints checked 2026-12-19
Google Drive API standard use currently no additional cost; future overage charges planned, recheck before launch.
- 1,000,000 quota units/min/project; 325,000/min/user/project.
- Method costs: read 5, list 100/page, edit/copy/create 50, download/export 200.
- Daily billing threshold 400,000,000 units/project; egress threshold 1 TB/day/project (enforcement timing per Google docs).
- Workspace user upload/copy cap 750 GB/day; max upload file 5 TB; max copy file 750 GB.
- Destination storage quota is user's Google One/Workspace storage; preflight about.storageQuota and estimate required bytes, duplicates excluded.
Design budgets: inventory pages of 1000, copy concurrency adaptive 4-16, token bucket per user/project, exponential backoff on 403 rateLimitExceeded/userRateLimitExceeded and 429/5xx, honor Retry-After, circuit breaker per job.

## Duplicate detection
- Primary: destination folder + normalized name + size + md5Checksum (when available).
- Secondary: name + size + modifiedTime; Google Docs native files use export mime + modifiedTime/version.
- Modes: Skip duplicates (default), Keep both (suffix), Replace only app-created/explicitly selected files (never silent overwrite).
- Idempotency key: jobId + sourceFileId + destinationParentId; store destinationFileId after copy/create to resume safely.

## Partial failure/retry
Item states: queued, inventory, copying/uploading, verifying, done, skipped_duplicate, blocked_permission, failed_retryable, failed_final, cancelled.
Retry only failed_retryable/blocked after user fixes sharing; verification via files.get size/checksum; job report export CSV/JSON.

## Security model
- No passwords, no API keys in client. OAuth client secret only in Worker secrets.
- Refresh tokens encrypted at rest (AES-GCM with Worker secret/KMS), scoped per user, revocable; short-lived access tokens in memory/KV with TTL.
- CSRF state + PKCE, strict redirect URIs, secure HttpOnly SameSite cookies, CSP, frame deny, nosniff.
- Least privilege scopes, incremental consent, disconnect/revoke button, delete job metadata.
- File bytes: cloud copy stays inside Google; local upload goes browser->Google. Optional fallback relay is explicit, streamed, no disk persistence.
- Abuse controls: per-user job/item/byte quotas, Turnstile on signup/job creation if public, rate limits, audit log, no public unauthenticated transfer endpoints.
- Privacy: metadata minimization, retention policy for job records, export/delete my data.

## MVP scope
1. Google sign-in, destination folder picker/create.
2. Shared folder URL/Picker source, inventory preview with counts/size/duplicates/storage preflight.
3. Server-side copy job with progress, pause/cancel/retry failed.
4. Local folder upload with resumable chunks and structure preservation.
5. Job history/report.
Out of MVP: delete source, permission cloning, shared-drive admin migration, desktop sync daemon, non-Google clouds.

## Launch gates
- Google OAuth verification for restricted scopes if used; privacy policy, terms, homepage, demo video.
- Quota/billing alerts in Google Cloud; Cloudflare rate limits.
- Test matrix: 10k small files, 50 GB video, duplicates, restricted viewer folder, shortcuts, Google Docs/Sheets, shared drives, expired token, quota 403, browser close/resume.
