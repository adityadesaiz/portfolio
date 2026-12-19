# Drive Transfer

Move shared Google Drive folders (wedding photos first) without download-and-reupload loops, or upload local folders with structure-preserving resumable transfers.

Live demo: https://drive-transfer.cloudage.workers.dev
Portfolio: https://adityadesaiz.github.io/portfolio/
By Aditya Shashikant Desai — AVP – AI, Data & Cloud Architect & CARO at MMFSL · aditya.desai.ai@gmail.com

## Why direct code, not AI Studio
OAuth, token handling, quota backoff and upload performance need precise control. AI Studio is great for prototypes; this product's trust boundary is Google account access.

## Run
```bash
npm install
npm run lint
npm test
npm run build
npm run dev
```

## Google Cloud OAuth setup (manual, Aditya)
1. Google Cloud Console → create/select project → enable Google Drive API and Google Picker API.
2. OAuth consent screen: External, app name Drive Transfer, support email aditya.desai.ai@gmail.com, homepage/privacy/terms URLs.
3. Scopes: openid, email, profile, drive.file first. Add drive.readonly only for Drive-to-Drive migration inventory; expect Google verification/security assessment before public launch.
4. Credentials → OAuth client ID → Web application.
5. Authorized JavaScript origins: https://drive-transfer.cloudage.workers.dev and http://localhost:3000
6. Authorized redirect URI: https://drive-transfer.cloudage.workers.dev/api/auth/google/callback
7. Browser env: VITE_GOOGLE_CLIENT_ID, VITE_GOOGLE_PICKER_API_KEY, VITE_GOOGLE_APP_ID.
8. Worker secrets only: GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI, SESSION_SECRET, TOKEN_ENCRYPTION_KEY. Never commit secrets.
9. Create D1 database, apply worker/schema.sql, bind as DB. Add Queue for copy jobs before scale.
10. Test with a photographer-style shared folder: viewer copy allowed, viewer copy blocked, duplicates, 10k files, large video, token expiry, quota 403.

## Architecture
- Drive-to-Drive: inventory → duplicate/storage preflight → folder tree → Google files.copy server-side → verify → retry failed only.
- Local upload: browser → Google resumable sessions directly, chunked PUTs, pause/resume, relative paths preserved.
- Quota: token bucket, method costs list 100/copy 50/read 5/download 200, exponential backoff + jitter, Retry-After honored.
- Security: PKCE + state, HttpOnly cookies, encrypted refresh tokens, least-privilege incremental scopes, CSP/frame deny, no file bytes through server by default.
