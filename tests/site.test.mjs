import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const base = "https://afleck18.github.io/andrew-fleck-portfolio";
const pages = [
  ["out/index.html", `${base}/`],
  ["out/research/index.html", `${base}/research/`],
  ["out/research/projects/robust-estimation/index.html", `${base}/research/projects/robust-estimation/`],
  ["out/research/projects/latent-dynamics/index.html", `${base}/research/projects/latent-dynamics/`],
  ["out/publications/index.html", `${base}/publications/`],
  ["out/publications/geometry-induced-observers/index.html", `${base}/publications/geometry-induced-observers/`],
  ["out/publications/when-corruption-looks-normal/index.html", `${base}/publications/when-corruption-looks-normal/`],
  ["out/publications/observer-dynamics-robotic-state-estimation/index.html", `${base}/publications/observer-dynamics-robotic-state-estimation/`],
  ["out/about/index.html", `${base}/about/`],
];

function projectContextWordCount(html) {
  const section = html.match(/<h2>Project context<\/h2>([\s\S]*?)<\/section>/)?.[1] || "";
  const text = section.replace(/<[^>]+>/g, " ").replace(/&(?:apos|#x27);/g, "'").replace(/\s+/g, " ").trim();
  return text ? text.split(" ").length : 0;
}

test("static export contains complete navigation, privacy metadata, and canonical URLs", async () => {
  for (const [page, url] of pages) {
    const html = await readFile(page, "utf8");
    assert.match(html, /Andrew Fleck/);
    assert.match(html, /mailto:afleck18@gmail\.com/);
    assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
    assert.ok(html.includes(`<meta property="og:url" content="${url}"`));
    assert.match(html, />Research<\/a>.*>Publications<\/a>.*>About<\/a>.*>Résumé<\/a>/);
    assert.doesNotMatch(html, /lorem ipsum|codex-preview/i);
  }
});

test("homepage uses the requested opening and foregrounds the accepted CDC paper", async () => {
  const html = await readFile("out/index.html", "utf8");
  const main = html.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1] || "";
  assert.match(html, /<title>Andrew Fleck — Dynamical Systems &amp; Estimation<\/title>/);
  assert.match(html, /Andrew Fleck · Dynamical Systems &amp; Estimation/);
  assert.match(html, /Measurement geometry\. Observer dynamics\. Estimation reliability\./);
  assert.match(html, /Research on how sensing conditions shape state estimation and the reliability of downstream assessments/);
  assert.match(html, /Accepted · IEEE CDC 2026/);
  assert.match(html, /cdc-geometry-contraction-rmse/);
  assert.match(html, /arxiv\.org\/abs\/2608\.14925/);
  assert.match(html, /Observer Reliability Under Corrupted Sensing/);
  assert.match(html, /Observer Dynamics in Robotic State Estimation/);
  assert.match(html, /Accepted · IEEE\/SICE SII 2027/);
  assert.match(html, /Submitted · ACC 2027/);
  assert.match(html, /Manuscript updates/);
  assert.match(html, /research\/projects\/robust-estimation\//);
  assert.match(html, /research\/projects\/latent-dynamics\//);
  assert.match(html, /02 \/ Selected projects/);
  assert.match(html, /<h2>Selected projects<\/h2>/);
  assert.doesNotMatch(main, /Public projects/);
  assert.doesNotMatch(main, /When Corruption Looks Normal: Identical Inputs|The Ghost in the Observer|research\/projects\/(?:vision-tracking|ecg-reconstruction)\//);
  assert.doesNotMatch(html, /Research interests and approach|Research interests<\/span>/);
});

test("publication groups contain accepted and submitted work without duplicate status wording", async () => {
  const html = await readFile("out/publications/index.html", "utf8");
  const accepted = html.indexOf("Accepted papers");
  const submitted = html.indexOf("Submitted manuscripts");
  assert.ok(accepted >= 0 && submitted > accepted);
  assert.match(html, /Proceedings publication forthcoming/);
  assert.match(html, /When Corruption Looks Normal: Identical Inputs, Incompatible Observer Actions/);
  assert.match(html, /The Ghost in the Observer: Silent Propagation and Re-Exposure of Historical Actions/);
  assert.match(html, /American Control Conference \(ACC 2027\)/);
  assert.match(html, /publications\/observer-dynamics-robotic-state-estimation\//);
  assert.doesNotMatch(html, /Work in progress|State Estimation in Non-Stationary Geophysical Systems under Forcing and Sparse Sensing|Operator-Based Stability Certification for Partially Observed, Forced Geophysical Systems|Submitted to/);
  assert.match(html, /Derives the observer error operator induced by learned measurement geometry/);
  assert.doesNotMatch(html, /Paper ID|1246|Under review|Published|IEEE Xplore/);
});

test("CDC detail preserves the accepted-paper abstract and public resources", async () => {
  const html = await readFile("out/publications/geometry-induced-observers/index.html", "utf8");
  assert.match(html, /Accepted paper · CDC 2026/);
  assert.match(html, /Aditi Acharya and Andrew Fleck/);
  assert.match(html, /arxiv\.org\/abs\/2608\.14925/);
  assert.match(html, /arxiv\.org\/pdf\/2608\.14925/);
  assert.match(html, /arXiv DOI/);
});

test("SII page has distinct framing, compact status, and a disclosure-safe context visual", async () => {
  const html = await readFile("out/publications/when-corruption-looks-normal/index.html", "utf8");
  assert.match(html, /Observer Reliability Under Corrupted Sensing/);
  assert.match(html, /When Corruption Looks Normal: Identical Inputs, Incompatible Observer Actions/);
  assert.match(html, /Aditi Acharya and Andrew Fleck/);
  assert.match(html, /2027 IEEE\/SICE International Symposium on System Integration \(SII 2027\)/);
  assert.match(html, /<dt>Venue<\/dt>.*<dt>Status<\/dt><dd>Accepted<\/dd>/);
  assert.match(html, /Physical sensing.*Measurement interpretation.*Observer dynamics.*Reliability assessment/);
  assert.match(html, /structured corruption/);
  assert.match(html, /publications\/observer-dynamics-robotic-state-estimation/);
  assert.ok(projectContextWordCount(html) >= 180 && projectContextWordCount(html) <= 240);
  assert.match(html, /General context diagram; no unpublished result data are shown/);
  assert.doesNotMatch(html, /<h2>Abstract<\/h2>|DOI|arXiv|Paper ↗|bounded, diagnostically nominal|coherent corruption/);
});

test("ACC page has a distinct robotic implementation identity without private detail", async () => {
  const html = await readFile("out/publications/observer-dynamics-robotic-state-estimation/index.html", "utf8");
  assert.match(html, /Observer Dynamics in Robotic State Estimation/);
  assert.match(html, /The Ghost in the Observer: Silent Propagation and Re-Exposure of Historical Actions/);
  assert.match(html, /Aditi Acharya and Andrew Fleck/);
  assert.match(html, /<dt>Venue<\/dt><dd>ACC 2027<\/dd>.*<dt>Status<\/dt><dd>Submitted<\/dd>/);
  assert.match(html, /Astrobee.*native estimator.*recorded flight data/);
  assert.match(html, /observer interventions/);
  assert.match(html, /publications\/when-corruption-looks-normal/);
  assert.ok(projectContextWordCount(html) >= 180 && projectContextWordCount(html) <= 240);
  assert.match(html, /General context diagram; no unpublished result data are shown/);
  assert.doesNotMatch(html, /historical calibration|matched-action chronology|differential silence|Paper ↗|Code ↗/i);
});

test("research index links every substantive card to a real detail page", async () => {
  const html = await readFile("out/research/index.html", "utf8");
  for (const route of [
    "publications/geometry-induced-observers/",
    "publications/when-corruption-looks-normal/",
    "publications/observer-dynamics-robotic-state-estimation/",
    "research/projects/robust-estimation/",
    "research/projects/latent-dynamics/",
  ]) assert.ok(html.includes(route), `missing ${route}`);
  assert.match(html, /Future directions/);
  assert.match(html, /Geophysical State Estimation and Stability Under Forcing and Sparse Sensing/);
  assert.match(html, /This direction combines physics-structured reconstruction of non-stationary geophysical states from sparse observations under external forcing with stability assessment of the reconstructed dynamics/);
  assert.match(html, /Accepted · SII 2027/);
  assert.match(html, /Submitted · ACC 2027/);
  assert.match(html, /Observer Reliability Across Sensing Conditions/);
  assert.match(html, /NONLINEAR OBSERVERS · LEARNED MEASUREMENT GEOMETRY · CORRUPTED SENSING/);
  assert.match(html, /How do sensing conditions and observer corrections shape the reliability of state estimates\?/);
  assert.doesNotMatch(html, /Measurement Geometry and Observer Decisions|Information constraints/);
  assert.doesNotMatch(html, /Submitted manuscript/);
  assert.doesNotMatch(html, /Vision-Based State Estimation|ECG Waveform Reconstruction|research\/projects\/(?:vision-tracking|ecg-reconstruction)\/|Non-Stationary Geophysical Systems|Operator-Based Stability Certification|historical calibration|matched-action chronology|differential silence/);
});

test("public engineering project pages preserve existing technical facts and resources", async () => {
  const estimation = await readFile("out/research/projects/robust-estimation/index.html", "utf8");
  assert.match(estimation, /Technical question/);
  assert.match(estimation, /state-dependent and intermittent information loss/);
  assert.match(estimation, /adaptive-sensing-robustness/);
  assert.match(estimation, /robust-estimation-system-diagram/);
  const dynamics = await readFile("out/research/projects/latent-dynamics/index.html", "utf8");
  assert.match(dynamics, /latent-dynamics-stability/);
  assert.match(dynamics, /vision-stability/);
});

test("about page restores the fuller experience, education, capabilities, dates, and résumé", async () => {
  const html = await readFile("out/about/index.html", "utf8");
  assert.match(html, /December 2025 — Present/);
  assert.match(html, /October 2023 — December 2025/);
  assert.match(html, /December 2022 — July 2023/);
  assert.match(html, /vision-based sensing and probabilistic tracking pipelines for RGB and thermal video/);
  assert.match(html, /estimate pig trajectories and quantify drinking, eating, and sleeping activity/);
  assert.match(html, /audio filtering to isolate aggression periods/);
  assert.match(html, /model predicting PM2\.5 from local measurements/);
  assert.match(html, /ECG waveform reconstruction from scanned images as an inverse imaging problem/);
  assert.match(html, /Dynamics and control/);
  assert.match(html, /Learning and sensing/);
  assert.match(html, /Signal processing and reconstruction/);
  assert.match(html, /YOLO-based detection and tracking/);
  assert.match(html, /supervised machine learning \(Random Forest, XGBoost\)/);
  assert.match(html, /Python \(NumPy, SciPy, OpenCV\), MATLAB, C/);
  assert.match(html, /Additional languages: R, SQL, JavaScript/);
  assert.match(html, /Engineering systems/);
  assert.doesNotMatch(html, /unsupervised learning/i);
  assert.match(html, /andrew-fleck-resume\.pdf/);
  const pdf = await readFile("out/andrew-fleck-resume.pdf");
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
});

test("removed project routes are absent from the export and sitemap", async () => {
  const sitemap = await readFile("out/sitemap.xml", "utf8");
  assert.doesNotMatch(sitemap, /vision-tracking|ecg-reconstruction/);
  const home = await readFile("out/index.html", "utf8");
  const research = await readFile("out/research/index.html", "utf8");
  assert.doesNotMatch(home + research, /research\/projects\/(?:vision-tracking|ecg-reconstruction)\//);
  await assert.rejects(readFile("out/research/projects/vision-tracking/index.html", "utf8"), { code: "ENOENT" });
  await assert.rejects(readFile("out/research/projects/ecg-reconstruction/index.html", "utf8"), { code: "ENOENT" });
});

test("mobile CSS keeps navigation and context visuals responsive", async () => {
  const css = await readFile("app/globals.css", "utf8");
  assert.doesNotMatch(css, /nav a:nth-child\(3\)|nav-disabled\{display:none/);
  assert.match(css, /nav\{flex-wrap:wrap;justify-content:flex-end\}/);
  assert.match(css, /\.context-stages\{grid-template-columns:1fr 1fr\}/);
});
