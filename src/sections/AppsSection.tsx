import { ScrollReveal } from '@/components/ScrollReveal';
import { SectionVisual } from '@/components/SectionVisual';

const apps = [
  {
    num: '01',
    title: 'Architect Studio',
    description:
      'Five private, browser-first tools: PII Redactor, CSV Data Quality Profiler, LLM Cost & Model Router, FinOps Savings Planner, and AI Governance Readiness Checker.',
    tags: ['Live app', 'Privacy-first', 'Cloudflare Workers'],
    href: 'https://architect-studio.cloudage.workers.dev',
    cta: 'Open Architect Studio',
    visual: 'gauge',
  },
  {
    num: '02',
    title: 'RAG Quality Lab',
    description:
      'Local-first retrieval evaluation studio: tune chunking, overlap and top-k, inspect citations, score faithfulness, surface failures, and export evaluation reports.',
    tags: ['RAG evaluation', 'Local-first', 'Cloudflare Workers'],
    href: 'https://rag-quality-lab.cloudage.workers.dev',
    cta: 'Open RAG Quality Lab',
    visual: 'doc',
  },
  {
    num: '03',
    title: 'Agent Flight Recorder',
    description:
      'Replay and govern multi-agent runs: timeline debugging, tool-call inspection, failure injection, PII/DPDP policy checks, blast-radius scoring and incident export.',
    tags: ['Agentic AI', 'AI governance', 'Cloudflare Workers'],
    href: 'https://agent-flight-recorder.cloudage.workers.dev',
    cta: 'Open Agent Flight Recorder',
    visual: 'loop',
  },
  {
    num: '04',
    title: 'Drive Transfer',
    description:
      'Move wedding photos and shared folders Drive-to-Drive without download-and-reupload loops, or upload local folders resumably with duplicates skipped and retry-failed recovery.',
    tags: ['Google Drive', 'OAuth', 'Cloudflare Workers'],
    href: 'https://drive-transfer.cloudage.workers.dev',
    cta: 'Open Drive Transfer',
    visual: 'cloud',
    sourceHref: 'https://github.com/adityadesaiz/portfolio/tree/main/drive-transfer',
    sourceCta: 'View Drive Transfer source',
  },
  {
    num: '05',
    title: 'ReelForge',
    description:
      'Open-source, browser-only reel studio with Pro presenter mode: script-density checks, Veo clip planning, verbatim dual-font captions, framework graphics, AI badge, end cards and export. No API keys, MIT licensed.',
    tags: ['Pro mode', 'Open source', 'Presenter reels'],
    href: 'https://reelforge.cloudage.workers.dev',
    cta: 'Open ReelForge',
    visual: 'film',
    sourceHref: 'https://github.com/adityadesaiz/reelforge',
    sourceCta: 'View ReelForge source',
  },
  {
    num: '06',
    title: 'CloudAge Hub',
    description:
      'Edge micro-app ecosystem built on Cloudflare Workers, bringing together fast, single-purpose utilities for daily workflows.',
    tags: ['Cloudflare Workers', 'Edge', 'Micro-apps'],
    href: 'https://www.cloudage.workers.dev',
    cta: 'Open CloudAge Hub',
    visual: 'nodes',
  },
  {
    num: '07',
    title: 'AudioScribe',
    description:
      'AI audio and video transcription experience with templates, diarisation and action-oriented outputs.',
    tags: ['AI transcription', 'Gemini', 'Productivity'],
    href: 'https://audiscribe.cloudage.workers.dev',
    cta: 'Open AudioScribe',
    visual: 'wave',
  },
  {
    num: '08',
    title: 'UnlockPDF & CloudTrim',
    description:
      'Browser-based document and media utilities designed around local processing, speed and privacy.',
    tags: ['PDF', 'Media', 'Browser-local'],
    href: 'https://unlockpdf.cloudage.workers.dev',
    cta: 'Open UnlockPDF',
    visual: 'doc',
  },
];

export function AppsSection() {
  return (
    <section id="apps" className="w-full py-[12vw] px-6 md:px-10">
      <div className="content-container">
        <ScrollReveal className="mb-12">
          <p className="section-label mb-4">( LIVE APPLICATIONS )</p>
          <h2 className="section-headline">Built, Hosted &amp; Usable</h2>
          <p className="text-muted-grey mt-6 max-w-3xl leading-relaxed">
            Architecture should be demonstrable. These live applications turn AI, data, cloud,
            FinOps and governance thinking into tools people can use immediately.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {apps.map((app) => (
            <article
              key={app.title}
              className="card-surface card-surface-hover p-6 md:p-8 relative overflow-hidden min-h-[280px] flex flex-col"
              data-cursor-hover
            >
              <div className="h-32 -mx-6 -mt-6 md:-mx-8 md:-mt-8 mb-5 overflow-hidden" aria-hidden="true">
                <SectionVisual kind={app.visual} label="" />
              </div>
              <span className="font-mono text-[0.75rem] tracking-[0.08em] uppercase text-amber mb-3">
                {app.num}
              </span>
              <h3 className="font-archivo font-semibold text-2xl text-text-white tracking-[-0.02em] mb-3">
                {app.title}
              </h3>
              <p className="text-muted-grey text-sm leading-relaxed flex-1">{app.description}</p>
              <div className="flex flex-wrap gap-2 mt-5">
                {app.tags.map((tag) => (
                  <span key={tag} className="tag-pill">{tag}</span>
                ))}
              </div>
              <a
                href={app.href}
                className="font-archivo font-semibold text-amber link-hover inline-flex items-center gap-2 mt-7"
                data-cursor-hover
              >
                {app.cta} <span aria-hidden="true">&rarr;</span>
              </a>
              {'sourceHref' in app && app.sourceHref ? (
                <a
                  href={app.sourceHref}
                  className="font-archivo font-semibold text-amber link-hover inline-flex items-center gap-2 mt-3"
                  data-cursor-hover
                >
                  {app.sourceCta} <span aria-hidden="true">&rarr;</span>
                </a>
              ) : null}
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-6">
          <a
            href="https://cloudtrim.cloudage.workers.dev"
            className="font-archivo font-semibold text-amber link-hover inline-flex items-center gap-2"
            data-cursor-hover
          >
            Open CloudTrim <span aria-hidden="true">&rarr;</span>
          </a>
          <a
            href="https://github.com/adityadesaiz/agent-flight-recorder"
            className="font-archivo font-semibold text-amber link-hover inline-flex items-center gap-2"
            data-cursor-hover
          >
            View Agent Flight Recorder source <span aria-hidden="true">&rarr;</span>
          </a>
          <a
            href="https://github.com/adityadesaiz/rag-quality-lab"
            className="font-archivo font-semibold text-amber link-hover inline-flex items-center gap-2"
            data-cursor-hover
          >
            View RAG Quality Lab source <span aria-hidden="true">&rarr;</span>
          </a>
          <a
            href="https://github.com/adityadesaiz/portfolio/tree/main/architect-studio"
            className="font-archivo font-semibold text-amber link-hover inline-flex items-center gap-2"
            data-cursor-hover
          >
            View Architect Studio source <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
