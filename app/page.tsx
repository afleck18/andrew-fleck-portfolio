import Image, { type StaticImageData } from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "./components";
import { projects, publications } from "./data";
import cdcGeometryContraction from "../public/cdc-geometry-contraction-rmse.png";
import systemDiagram from "../public/robust-estimation-system-diagram.png";
import visionStability from "../public/vision-stability.png";

const base = process.env.NEXT_PUBLIC_SITE_URL || "https://afleck18.github.io/andrew-fleck-portfolio";
const homeTitle = "Andrew Fleck — Dynamical Systems & Estimation";
const homeDescription = "Research on how sensing conditions shape state estimation, observer dynamics, and the reliability of downstream assessments.";
export const metadata: Metadata = { title: { absolute: homeTitle }, description: homeDescription, alternates: { canonical: `${base}/` }, openGraph: { title: homeTitle, description: homeDescription, url: `${base}/`, type: "website" }, twitter: { card: "summary", title: homeTitle, description: homeDescription } };

function GainComparison() {
  return <svg viewBox="0 0 600 300" role="img" aria-label="Europa simulation, Figure 2D. For identical scheduler inputs, acceptable gains on the tested grid span 0 to 0.193 for the ocean and 0.999 to 1 for the internal reflector.">
    <text x="36" y="43" fontSize="20" fontWeight="700">Acceptable gains for identical inputs</text>
    <g stroke="#c8d4da" strokeWidth="2">
      <path d="M38 112H562 M38 192H562"/>
      {[0,1,2,3,4].map(i => <path key={i} d={`M${38+i*131} 100v105`} strokeDasharray="3 5"/>)}
    </g>
    <g fontSize="16" fontWeight="600">
      <text x="38" y="91">Ocean interface</text><text x="562" y="91" textAnchor="end">0 – 0.193</text>
      <text x="38" y="171">Internal reflector</text><text x="562" y="171" textAnchor="end">0.999 – 1</text>
    </g>
    <path stroke="#006f80" strokeWidth="10" d="M38 112h101.132"/>
    <path stroke="#b34c1e" strokeWidth="10" d="M561.476 192H562"/>
    <path stroke="#b34c1e" strokeWidth="3" d="M562 183v18"/>
    <g fontSize="15" textAnchor="middle" fill="#455c68">
      {[0,0.25,0.5,0.75,1].map(v => <text key={v} x={38+524*v} y="229">{v}</text>)}
      <text x="300" y="269">Tested gain · Europa simulation · Fig. 2D</text>
    </g>
  </svg>;
}

const projectVisuals: Record<string, { src: StaticImageData; alt: string }> = {
  "robust-estimation": {
    src: systemDiagram,
    alt: "Experimental framework for estimator reliability under degraded sensing",
  },
  "latent-dynamics": {
    src: visionStability,
    alt: "Effect of measurement quality on stability estimation",
  },
};

export default function Home() {
  const [cdc, sii, acc] = publications;

  return <Shell>
    <section className="engineering-hero">
      <div className="hero-copy">
        <p className="system-label">Andrew Fleck · Dynamical Systems &amp; Estimation</p>
        <h1>Measurement geometry. Observer dynamics. Estimation reliability.</h1>
        <p>Research on how sensing conditions shape state estimation and the reliability of downstream assessments. Mathematical analysis and computational experiments connect measurement geometry to observer contraction, estimation error, and uncertainty characterization.</p>
        <div className="actions"><Link className="button" href="/research">View research</Link><Link className="text-link" href="/publications">Publications <span aria-hidden="true">→</span></Link></div>
      </div>
    </section>
    <section className="featured-papers" aria-label="Accepted papers">
      {[sii, cdc].map(paper => <article className="featured-paper" key={paper.slug}>
        <div className="featured-paper-visual">{paper === sii ? <GainComparison /> :
          <Image src={cdcGeometryContraction} alt="Contraction certificate and observer RMSE as measurement sensitivity varies" unoptimized />}</div>
        <div className="featured-paper-body">
          <p className="publication-meta">{paper.status + " · " + (paper === sii ? "IEEE/SICE SII 2027" : "IEEE CDC 2026")}</p>
          <h2><Link href={`/publications/${paper.slug}`}>{paper.title}</Link></h2>
          <p className="featured-paper-authors">{paper.authors}</p>
          <p>{paper.summary}</p>
          <div className="home-card-actions">
            <Link href={`/publications/${paper.slug}`}>Paper details →</Link>
            <a href={paper.paper!}>arXiv ↗</a>
            <a href={paper.pdf!}>PDF ↗</a>
            {paper.experiments && <a href={paper.experiments}>Experiments ↗</a>}
          </div>
        </div>
      </article>)}
    </section>

    <section className="home-publications">
      <div className="home-section-heading"><p className="section-code">01 / Manuscript updates</p><h2>Submitted work</h2></div>
      <div className="home-publication-list">
        <article className="home-publication">
          <p className="publication-meta">{acc.status + " · ACC 2027"}</p>
          <h3><Link href={`/publications/${acc.slug}`}>Observer Dynamics in Robotic State Estimation</Link></h3>
          <p className="home-publication-authors">{acc.authors}</p>
          <p className="home-publication-summary">{acc.summary}</p>
        </article>
      </div>
      <Link className="text-link home-section-link" href="/publications">All publications <span aria-hidden="true">→</span></Link>
    </section>

    <section className="work-section">
      <div className="home-section-heading"><p className="section-code">02 / Selected projects</p><div><h2>Selected projects</h2><p>Two computational implementations focused on estimation reliability and dynamical inference.</p></div></div>
      <div className="selected-project-grid">{projects.map((project) => {
        const detailHref = `/research/projects/${project.slug}`;
        const visual = projectVisuals[project.slug];
        return <article className={`selected-project-card${visual ? " has-project-visual" : ""}`} key={project.slug}>
          {visual && <Link className="selected-project-visual" href={detailHref} aria-label={`View details for ${project.homeTitle}`}><Image src={visual.src} alt={visual.alt} sizes="(max-width: 700px) calc(100vw - 28px), 460px" unoptimized/></Link>}
          <div className="selected-project-body">
            <p className="project-meta">Project {project.number} · {project.area}</p>
            <h3><Link href={detailHref}>{project.homeTitle}</Link></h3>
            <p>{project.homeSummary}</p>
            <div className="home-card-actions"><Link href={detailHref}>Research summary →</Link>{project.repo && <a href={project.repo} target="_blank" rel="noopener noreferrer">Code ↗</a>}</div>
          </div>
        </article>;
      })}</div>
    </section>
  </Shell>;
}
