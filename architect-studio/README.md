# Architect Studio

Private, browser-first AI, data and cloud micro-apps by **Aditya Shashikant Desai**, AVP – AI, Data & Cloud Architect & CARO at MMFSL.

## Applications

- **PII Redactor** — mask emails, phones, cards, PAN, Aadhaar-like IDs, IFSC, IPs and secrets locally.
- **CSV Data Quality Profiler** — rows, nulls, duplicates, cardinality and numeric ranges.
- **LLM Cost & Model Router** — editable model prices, quality/latency thresholds and monthly cost comparison.
- **FinOps Savings Planner** — idle, rightsizing and commitment scenarios with overlap adjustment.
- **AI Governance Readiness Checker** — privacy/DPDP, security/VAPT, oversight and audit controls.

Most tools run entirely in the browser. Optional Gemini insights are proxied through the Cloudflare Worker so the Google AI Studio API key is never exposed to visitors.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Cloudflare Workers

```bash
npx wrangler login
npx wrangler secret put GEMINI_API_KEY
npm run deploy
```

`GEMINI_API_KEY` must be created in Google AI Studio and stored only as a Cloudflare Worker secret. Do not commit it.

## Links

[Portfolio](https://adityadesaiz.github.io/portfolio/) · [Résumé](https://adityadesaiz.github.io/resume/) · [Architect Studio](https://architect-studio.cloudage.workers.dev) · [CloudAge](https://www.cloudage.workers.dev) · [LinkedIn](https://www.linkedin.com/in/adityadesaiz/) · [Email](mailto:aditya.desai.ai@gmail.com)

Live app: https://architect-studio.cloudage.workers.dev
