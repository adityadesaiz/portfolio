import { ScrollReveal } from '@/components/ScrollReveal';

interface CapabilityCardProps {
  title: string;
  context: string;
  description: string;
  proof: string;
  tags: string[];
  gradient: string;
}

function CapabilityCard({ title, context, description, proof, tags, gradient }: CapabilityCardProps) {
  return (
    <article className="card-surface card-surface-hover overflow-hidden h-full" data-cursor-hover>
      <div className="relative h-44 overflow-hidden" style={{ background: gradient }} aria-hidden="true">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(rgba(58,58,58,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(58,58,58,0.3) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />
      </div>
      <div className="p-6 md:p-8">
        <h3 className="font-archivo font-semibold text-2xl text-text-white tracking-[-0.02em]">{title}</h3>
        <p className="font-mono text-[0.75rem] tracking-[0.08em] uppercase text-muted-grey mt-2">{context}</p>
        <p className="text-muted-grey text-sm mt-3 leading-relaxed">{description}</p>
        <p className="font-archivo font-semibold text-xl text-amber mt-4">{proof}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {tags.map((tag) => (
            <span key={tag} className="tag-pill">{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

const experience = [
  {
    organisation: 'MMFSL',
    context: 'Current role',
    detail: 'AVP – AI, Data & Cloud Architect & CARO.',
  },
  {
    organisation: 'Kotak Mahindra Bank',
    context: 'Previous employer',
    detail: 'Experience prior to the current MMFSL role.',
  },
  {
    organisation: 'CloudAge Global Services',
    context: 'Previous employer',
    detail: 'Experience prior to the current MMFSL role.',
  },
];

const credentials = [
  {
    credential: 'Databricks Certified Platform Architect',
    context: 'Verified certification',
  },
  {
    credential: '2025 Visionary Award',
    context: 'Award recipient',
  },
];

export function ImpactSection() {
  return (
    <section id="impact" className="w-full py-[12vw] px-6 md:px-10" aria-labelledby="experience-heading">
      <div className="content-container">
        <ScrollReveal className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-12">
          <h2 id="experience-heading" className="section-headline">Experience</h2>
          <p className="section-label mt-2 md:mt-0">( CAPABILITY &amp; CREDENTIALS )</p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <CapabilityCard
            title="FinOps & Cloud Cost Governance"
            context="Capability area"
            description="Architecture and governance approaches that connect cloud decisions to cost visibility and accountability."
            proof="FinOps"
            tags={['FinOps', 'Cloud architecture', 'Governance']}
            gradient="linear-gradient(135deg, #1A1A1A, #2A2A2A)"
          />
          <CapabilityCard
            title="GenAI & Agentic AI Architecture"
            context="Capability area"
            description="Enterprise AI architecture with attention to controls, compliance and sustainable operation in financial services."
            proof="GenAI / Agentic AI"
            tags={['GenAI', 'Agentic AI', 'AI architecture']}
            gradient="linear-gradient(135deg, #1A1A1A, #252525)"
          />
          <CapabilityCard
            title="Data Estate Architecture"
            context="Verified scale"
            description="Data architecture across an approximately 2.5 PB estate, informed by Databricks platform architecture certification."
            proof="~2.5 PB estate"
            tags={['Data architecture', 'Databricks', 'Governance']}
            gradient="linear-gradient(135deg, #1A1A1A, #252520)"
          />
        </div>

        <div className="mt-24">
          <ScrollReveal>
            <p className="section-label mb-6">( EXPERIENCE CONTEXT )</p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {experience.map((item) => (
              <article key={item.organisation} className="card-surface card-surface-hover p-6 md:p-8" data-cursor-hover>
                <p className="section-label text-amber mb-3">{item.context}</p>
                <h3 className="font-archivo font-semibold text-2xl text-text-white tracking-[-0.02em]">{item.organisation}</h3>
                <p className="text-muted-grey text-sm mt-3 leading-relaxed">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-24">
          <ScrollReveal>
            <p className="section-label mb-6">( CREDENTIAL &amp; RECOGNITION )</p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {credentials.map((item) => (
              <article key={item.credential} className="card-surface card-surface-hover p-6 md:p-8" data-cursor-hover>
                <p className="section-label text-amber mb-3">{item.context}</p>
                <h3 className="font-archivo font-semibold text-2xl text-text-white tracking-[-0.02em]">{item.credential}</h3>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
