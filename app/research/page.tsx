import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { ResearchEntry } from "@/components/research/ResearchEntry";
import { FieldPhotographs } from "@/components/research/FieldPhotographs";
import { MechanismFigure } from "@/components/research/MechanismFigure";
import { createPageMetadata, indexedPages } from "@/config/seo";
import { abstract } from "@/data/organizedVariation";
import { researchProjects } from "@/data/researchProjects";

export const metadata: Metadata = createPageMetadata(indexedPages[1]);

export default function ResearchPage() {
  const [featured, ...others] = researchProjects;
  return (
    <PageShell>
      <header className="page-hero page-hero--academic">
        <h1>Research</h1>
        <p>I study how people make culture together, in bars, newsrooms, and other places where people organize creative work.</p>
        <nav className="research-contents" aria-label="Research sections">
          <a href="#organized-variation">Featured study</a>
          <a href="#field-heading">Field photographs</a>
          <a href="#other-research">Other projects</a>
        </nav>
      </header>
      <article className="featured-study section-pad" id={featured.id} aria-labelledby="study-title">
        <div className="study-overview">
          <div className="study-lead">
            <header className="study-intro">
              <p className="field-place">Independent research · Beijing and Guangzhou</p>
              <h2 id="study-title">{featured.title}</h2>
              <p>What can a bar chain repeat when its customers make each night different? At Drunk N’ Jump (跳海), participation is organized across outlets, while relationships and experiences continue to vary.</p>
              <p className="study-credit">Yunmoxiao Tian · {featured.dates}<br />Supervised by {featured.supervisor}</p>
            </header>
            <aside className="study-conference" aria-labelledby="conference-title">
              <p className="conference-label">Conference presentation</p>
              <p className="conference-status">Accepted · Oral Presentation</p>
              <h3 id="conference-title">XXI ISA World Congress of Sociology</h3>
              <p>Gwangju, South Korea</p>
              <p><time dateTime="2027-07-04">4</time>–<time dateTime="2027-07-10">10 July 2027</time></p>
              <p className="conference-paper"><cite>Same Format, Changing Relationships: Organizational Replication in a Chinese Bar Chain</cite></p>
              <p>RC17 · Sociology of Organizations</p>
            </aside>
          </div>
          <details className="study-abstract">
            <summary>Abstract</summary>
            <p>{abstract}</p>
          </details>
        </div>
        <MechanismFigure />
        <FieldPhotographs />
      </article>
      <section className="research-page other-projects section-pad" aria-labelledby="other-research">
        <h2 id="other-research">Other research projects</h2>
        {others.map((project, index) => <ResearchEntry key={project.id} project={project} index={index} />)}
      </section>
    </PageShell>
  );
}
