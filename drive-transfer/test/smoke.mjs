import fs from 'node:fs';import assert from 'node:assert';
const app=fs.readFileSync('src/App.tsx','utf8'),engine=fs.readFileSync('src/lib/engine.ts','utf8'),worker=fs.readFileSync('worker/index.ts','utf8');
for(const s of ['Drive to Drive','Upload from computer','Duplicates skipped','Retry failed','Demo mode','Wedding Photos'])assert(app.includes(s),s);
for(const s of ['parseDriveFolderId','resumableUpload','withBackoff','TokenBucket','idempotencyKey'])assert(engine.includes(s),s);
for(const s of ['/api/health','drive.file','drive.readonly','code_challenge_method','files.copy'])assert(worker.includes(s),s);
assert(!/AIza[0-9A-Za-z_-]{20,}/.test(app+engine+worker),'no api key');
console.log('smoke ok');
