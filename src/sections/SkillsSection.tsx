import { ScrollReveal } from '@/components/ScrollReveal';
import { SectionVisual } from '@/components/SectionVisual';

interface SkillCardData {
  num: string;
  title: string;
  description: string;
  tags: string[];
  visual: string;
}

const skills: SkillCardData[] = [
  {
    num: '01',
    title: 'AI Architecture',
    description: 'Architecture for AI capabilities in regulated financial services, with governance and operability considered from the start.',
    tags: ['AI', 'Architecture'],
    visual: 'nodes',
  },
  {
    num: '02',
    title: 'GenAI & Agentic AI',
    description: 'GenAI and agentic AI architecture, framed as enterprise capability rather than isolated experimentation.',
    tags: ['GenAI', 'Agentic AI'],
    visual: 'loop',
  },
  {
    num: '03',
    title: 'Data Architecture',
    description: 'Data architecture across an approximately 2.5 PB estate, with clear ownership, controls and lifecycle thinking.',
    tags: ['Data', '~2.5 PB estate'],
    visual: 'layers',
  },
  {
    num: '04',
    title: 'Cloud Architecture',
    description: 'Cloud architecture decisions that balance resilience, security, cost and regulatory expectations.',
    tags: ['Cloud', 'Architecture'],
    visual: 'cloud',
  },
  {
    num: '05',
    title: 'FinOps',
    description: 'Cloud cost governance and architecture choices that make spend visible, attributable and intentional.',
    tags: ['FinOps', 'Cost governance'],
    visual: 'bars',
  },
  {
    num: '06',
    title: 'Databricks Platform Architecture',
    description: 'Databricks Certified Platform Architect, applying platform architecture discipline to enterprise data needs.',
    tags: ['Databricks', 'Certified'],
    visual: 'stack',
  },
  {
    num: '07',
    title: 'Regulatory Compliance',
    description: 'Architecture aligned to RBI, VAPT and DPDP Act 2023 compliance requirements.',
    tags: ['RBI', 'VAPT', 'DPDP Act 2023'],
    visual: 'shield',
  },
  {
    num: '08',
    title: 'Architecture Governance',
    description: 'Decision-making that connects technology choices to risk, cost, compliance and business outcomes.',
    tags: ['Governance', 'Regulated finance'],
    visual: 'gauge',
  },
];

function SkillCard({ skill }: { skill: SkillCardData }) {
  return (
    <article
      className="card-surface card-surface-hover p-6 md:p-8 relative overflow-hidden min-h-[240px] h-full flex flex-col"
      data-cursor-hover
    >
      <div className="h-24 -mx-6 -mt-6 md:-mx-8 md:-mt-8 mb-5 overflow-hidden" aria-hidden="true">
        <SectionVisual kind={skill.visual} label="" />
      </div>
      <span className="font-mono text-[0.75rem] tracking-[0.08em] uppercase text-amber mb-3">
        {skill.num}
      </span>
      <h3 className="font-archivo font-semibold text-2xl text-text-white tracking-[-0.02em] mb-3">
        {skill.title}
      </h3>
      <p className="text-muted-grey text-sm leading-relaxed flex-1">
        {skill.description}
      </p>
      <div className="flex flex-wrap gap-2 mt-4">
        {skill.tags.map((tag) => (
          <span key={tag} className="tag-pill">{tag}</span>
        ))}
      </div>
    </article>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="w-full py-[12vw] px-6 md:px-10" aria-labelledby="expertise-heading">
      <div className="content-container">
        <ScrollReveal>
          <p className="section-label mb-4">( EXPERTISE )</p>
          <h2 id="expertise-heading" className="section-headline mb-4">What I Build</h2>
          <p className="text-muted-grey mb-12 max-w-[52ch] leading-relaxed">
            Capability areas grounded in my current role and verified credentials.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-auto">
          <div className="md:col-span-2"><SkillCard skill={skills[0]} /></div>
          <div className="md:col-span-2"><SkillCard skill={skills[1]} /></div>
          <div className="md:col-span-1"><SkillCard skill={skills[2]} /></div>
          <div className="md:col-span-1"><SkillCard skill={skills[3]} /></div>
          <div className="md:col-span-1"><SkillCard skill={skills[4]} /></div>
          <div className="md:col-span-1"><SkillCard skill={skills[5]} /></div>
          <div className="md:col-span-2"><SkillCard skill={skills[6]} /></div>
          <div className="md:col-span-2"><SkillCard skill={skills[7]} /></div>
        </div>
      </div>
    </section>
  );
}
