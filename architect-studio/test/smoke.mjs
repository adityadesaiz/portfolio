import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";

const html = await readFile(new URL("../public/index.html", import.meta.url), "utf8");
const worker = await readFile(new URL("../src/worker.js", import.meta.url), "utf8");

for (const required of [
  "PII Redactor",
  "CSV Data Quality Profiler",
  "LLM Cost &amp; Model Router",
  "FinOps Savings Planner",
  "AI Governance Readiness Checker",
  "aditya.desai.ai@gmail.com",
  "https://github.com/adityadesaiz/portfolio/tree/main/architect-studio",
]) assert.ok(html.includes(required), `Missing ${required}`);

assert.ok(!html.includes("aditya.desai@email.com"), "Placeholder email must not ship");
assert.ok(!/AIza[0-9A-Za-z_-]{20,}/.test(html + worker), "Google API key must not be committed");
assert.ok(worker.includes("env.GEMINI_API_KEY"), "Worker must read Gemini key from secret");
console.log("Architect Studio smoke checks passed");
