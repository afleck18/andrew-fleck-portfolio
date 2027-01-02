import type { Metadata } from "next";
import Link from "next/link";
import { publications } from "../../data";
import { Eyebrow, Shell } from "../../components";

const sii = publications[1];
const pageTitle = "Observer Reliability Under Corrupted Sensing";
const manuscriptTitle = sii.title;
const description = sii.summary;
const base = process.env.NEXT_PUBLIC_SITE_URL || "https://afleck18.github.io/andrew-fleck-portfolio";
const url = `${base}/publications/when-corruption-looks-normal/`;

export const metadata: Metadata = { title: pageTitle, description, alternates: { canonical: url }, openGraph: { title: pageTitle, description, url, type: "article" }, twitter: { card: "summary", title: pageTitle, description } };

export default function WhenCorruptionLooksNormal() {
  return <Shell><article className="paper-detail project-detail">
    <header className="paper-header">
      <Eyebrow>Paper</Eyebrow>
      <h1>{manuscriptTitle}</h1>
      <p className="project-manuscript-title">{pageTitle}</p>
      <p className="paper-authors">Aditi Acharya and Andrew Fleck</p>
      <div className="home-card-actions">
        <a href={sii.paper!}>arXiv:2612.45293 ↗</a>
        <a href={sii.pdf!}>Download PDF ↗</a>
        <a href={sii.experiments}>Experiments and figures ↗</a>
      </div>
    </header>

    <section className="paper-layout">
      <aside><dl><div><dt>Venue</dt><dd>2027 IEEE/SICE International Symposium on System Integration (SII 2027)</dd></div><div><dt>Status</dt><dd>Accepted</dd></div><div><dt>Focus</dt><dd>Observer reliability</dd></div></dl></aside>
      <div className="paper-body">
        <section><h2>When can a correction go wrong?</h2>
          <p>A radar return can look credible even when it comes from the wrong physical boundary. If the observer follows that return, its predictions can agree with the measurements while the estimated depth drifts away from the true depth.</p>
          <p>The gain scheduler determines how strongly each measurement corrects the estimate. The paper asks whether the inputs it receives preserve enough information to choose a gain that works for every physical situation consistent with those inputs.</p>
        </section>
        <section><h2>Experimental evidence</h2>
          <p><strong>Europa simulation.</strong> In a controlled radar benchmark, the observer followed an internal reflector instead of the ocean boundary for 51.2 km. The depth error reached 748 m without a persistent alarm.</p>
          <p>In a separate comparison, two cases gave the scheduler identical inputs. One required a gain at or below 0.193 and the other at or above 0.999 on the tested grid. No single gain met both requirements.</p>
          <p><strong>Operation IceBridge.</strong> Replays of recorded radar data traced how earlier corrections affected later predictions, even after the gains and measurements matched again.</p>
          <a className="text-link" href={sii.experiments}>Read Section VI on arXiv ↗</a>
        </section>
        <div className="paper-detail-links"><Link className="text-link" href="/publications">← All publications</Link><Link className="text-link" href="/publications/observer-dynamics-robotic-state-estimation">Related ACC manuscript →</Link><Link className="text-link" href="/research/#observer-reliability">Related research theme →</Link></div>
      </div>
    </section>
  </article></Shell>;
}
