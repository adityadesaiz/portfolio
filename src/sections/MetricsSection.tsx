import { MarqueeBand } from '@/components/MarqueeBand';
import { ScrollReveal } from '@/components/ScrollReveal';
import { SectionVisual } from '@/components/SectionVisual';

interface ProofCardProps {
  visual: string;
  value: string;
  label: string;
  description: string;
  tag: string;
  marginTop: string;
}

function ProofCard({ visual, value, label, description, tag, marginTop }: ProofCardProps) {
  return (
    <article
      className="card-surface card-surface-hover p-6 md:p-8"
      style={{ marginTop }}
      data-cursor-hover
    >
      <div className="h-28 -mx-6 -mt-6 md:-mx-8 md:-mt-8 mb-6 overflow-hidden" aria-hidden="true">
        <SectionVisual kind={visual} label="" />
      </div>
      <p className="font-archivo font-extrabold text-[clamp(2.75rem,6vw,4.5rem)] leading-[0.95] tracking-[-0.02em] text-text-white">
        {value}
      </p>
      <h3 className="section-label mt-4 text-amber">{label}</h3>
      <p className="text-muted-grey text-sm mt-3 leading-relaxed">{description}</p>
      <span className="tag-pill mt-4 inline-block">{tag}</span>
    </article>
  );
}

export function MetricsSection() {
  return (
    <section id="metrics" className="w-full py-[12vw] px-6 md:px-10" aria-labelledby="proof-heading">
      <div className="content-container">
        <ScrollReveal>
          <p className="section-label mb-4">( VERIFIED PROOF POINTS )</p>
          <h2 id="proof-heading" className="section-headline mb-12">
            Proof, Not<br />Placeholders
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ProofCard
            visual="layers"
            value="~2.5 PB"
            label="DATA ESTATE"
            description="Architecture scope spanning an approximately 2.5 petabyte estate."
            tag="Data architecture"
            marginTop="0px"
          />
          <ProofCard
            visual="award"
            value="2025"
            label="VISIONARY AWARD"
            description="Recipient of the 2025 Visionary Award."
            tag="Recognition"
            marginTop="40px"
          />
          <ProofCard
            visual="shield"
            value="Certified"
            label="DATABRICKS PLATFORM ARCHITECT"
            description="Databricks Certified Platform Architect."
            tag="Credential"
            marginTop="80px"
          />
          <ProofCard
            visual="gauge"
            value="Regulated"
            label="COMPLIANCE CONTEXT"
            description="Architecture aligned to RBI, VAPT and DPDP Act 2023 compliance requirements."
            tag="Financial services"
            marginTop="120px"
          />
        </div>

        <div className="mt-24" aria-hidden="true">
          <MarqueeBand
            content="SINGAPORE \u2022 DUBAI \u2022 CANADA \u2022 POLAND \u2022 SPONSORSHIP REQUIRED OUTSIDE INDIA \u2022"
            direction="ltr"
            speed={20}
          />
        </div>
      </div>
    </section>
  );
}
