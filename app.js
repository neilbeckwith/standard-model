// Standard Model data. Masses are PDG 2024 values.
// massEv: mass in eV (number) for the log-scale chart; null for massless particles.
// For neutrinos the value is the experimental upper limit; limit: true marks that.
const PARTICLES = [
  // ---- Quarks, generation 1 ----
  { id: "up", name: "Up quark", symbol: "u", family: "quark", generation: 1,
    mass: "2.16 MeV", massEv: 2.16e6, charge: "+2/3", spin: "1/2", colour: "Yes (red, green, or blue)",
    antiparticle: "Anti-up (ū)", discovered: "1968 — deep inelastic scattering at SLAC",
    forces: ["strong", "electromagnetic", "weak"],
    desc: "The lightest quark. Two up quarks plus one down quark make a proton, and one up quark plus two down quarks make a neutron. It is stable inside hadrons, and is a building block of all ordinary matter." },
  { id: "down", name: "Down quark", symbol: "d", family: "quark", generation: 1,
    mass: "4.67 MeV", massEv: 4.67e6, charge: "−1/3", spin: "1/2", colour: "Yes (red, green, or blue)",
    antiparticle: "Anti-down (d̄)", discovered: "1968 — deep inelastic scattering at SLAC",
    forces: ["strong", "electromagnetic", "weak"],
    desc: "The second-lightest quark. One down quark plus two up quarks make a proton; two down quarks plus one up quark make a neutron. A free neutron decays into a proton by turning a down quark into an up quark." },
  // ---- Quarks, generation 2 ----
  { id: "charm", name: "Charm quark", symbol: "c", family: "quark", generation: 2,
    mass: "1.27 GeV", massEv: 1.27e9, charge: "+2/3", spin: "1/2", colour: "Yes (red, green, or blue)",
    antiparticle: "Anti-charm (c̄)", discovered: "1974 — J/ψ particle at SLAC and Brookhaven",
    forces: ["strong", "electromagnetic", "weak"],
    desc: "A heavier copy of the up quark, predicted to complete the second generation. Its discovery, as the J/ψ meson, confirmed the quark model and the existence of a fourth quark." },
  { id: "strange", name: "Strange quark", symbol: "s", family: "quark", generation: 2,
    mass: "93.4 MeV", massEv: 93.4e6, charge: "−1/3", spin: "1/2", colour: "Yes (red, green, or blue)",
    antiparticle: "Anti-strange (s̄)", discovered: "1947 — kaons in cosmic rays",
    forces: ["strong", "electromagnetic", "weak"],
    desc: "A heavier copy of the down quark. Particles containing it were called “strange” because they were produced easily but decayed slowly, which the quark model explained: the strange quark can only decay via the weak force." },
  // ---- Quarks, generation 3 ----
  { id: "top", name: "Top quark", symbol: "t", family: "quark", generation: 3,
    mass: "172.57 GeV", massEv: 172.57e9, charge: "+2/3", spin: "1/2", colour: "Yes (red, green, or blue)",
    antiparticle: "Anti-top (t̄)", discovered: "1995 — Fermilab (CDF and DØ)",
    forces: ["strong", "electromagnetic", "weak"],
    desc: "The heaviest known fundamental particle, about as massive as a tungsten atom. It decays in about 5 × 10⁻²⁵ seconds, before it can form a hadron, so it is the only quark observed as a bare quark. It almost always decays to a W boson and a bottom quark." },
  { id: "bottom", name: "Bottom quark", symbol: "b", family: "quark", generation: 3,
    mass: "4.18 GeV", massEv: 4.18e9, charge: "−1/3", spin: "1/2", colour: "Yes (red, green, or blue)",
    antiparticle: "Anti-bottom (b̄)", discovered: "1977 — Upsilon particle at Fermilab",
    forces: ["strong", "electromagnetic", "weak"],
    desc: "A heavier copy of the down quark, discovered as the Upsilon meson. It is the partner of the top quark in the third generation, and the decay product of almost every top quark." },
  // ---- Charged leptons ----
  { id: "electron", name: "Electron", symbol: "e⁻", family: "lepton", generation: 1,
    mass: "0.511 MeV", massEv: 0.511e6, charge: "−1", spin: "1/2", colour: "No",
    antiparticle: "Positron (e⁺)", discovered: "1897 — J. J. Thomson, cathode rays",
    forces: ["electromagnetic", "weak"],
    desc: "The lightest charged lepton, and a building block of atoms: electrons orbit atomic nuclei and carry electric current. It is stable — the lightest charged particle, so it has nothing lighter to decay into." },
  { id: "muon", name: "Muon", symbol: "μ⁻", family: "lepton", generation: 2,
    mass: "105.66 MeV", massEv: 105.66e6, charge: "−1", spin: "1/2", colour: "No",
    antiparticle: "Anti-muon (μ⁺)", discovered: "1936 — Anderson and Neddermeyer, cosmic rays",
    forces: ["electromagnetic", "weak"],
    desc: "A heavier copy of the electron, about 207 times its mass. It is unstable: in 2.2 microseconds on average it decays into an electron and two neutrinos. Muons rain down from cosmic rays and pass through matter easily." },
  { id: "tau", name: "Tau", symbol: "τ⁻", family: "lepton", generation: 3,
    mass: "1776.86 MeV", massEv: 1776.86e6, charge: "−1", spin: "1/2", colour: "No",
    antiparticle: "Anti-tau (τ⁺)", discovered: "1975 — Martin Perl, SLAC",
    forces: ["electromagnetic", "weak"],
    desc: "The heaviest lepton, about 3,477 times the electron's mass. It is unstable, living about 0.29 picoseconds before decaying into lighter leptons or hadrons. Its discovery completed the third generation of leptons." },
  // ---- Neutrinos ----
  { id: "electron-neutrino", name: "Electron neutrino", symbol: "νₑ", family: "lepton", generation: 1,
    mass: "< 0.45 eV", massEv: 0.45, limit: true, charge: "0", spin: "1/2", colour: "No",
    antiparticle: "Electron antineutrino (ν̄ₑ)", discovered: "1956 — Cowan and Reines, Savannah River",
    forces: ["weak"],
    desc: "A nearly massless, electrically neutral particle produced in nuclear reactions, including the fusion that powers the Sun. It interacts only via the weak force, so it passes through the Earth almost undisturbed. Its mass is known only as an upper limit." },
  { id: "muon-neutrino", name: "Muon neutrino", symbol: "ν_μ", family: "lepton", generation: 2,
    mass: "< 0.19 MeV", massEv: 0.19e6, limit: true, charge: "0", spin: "1/2", colour: "No",
    antiparticle: "Muon antineutrino (ν̄_μ)", discovered: "1962 — Lederman, Schwartz, and Steinberger, Brookhaven",
    forces: ["weak"],
    desc: "The neutrino partner of the muon. Its discovery showed that the muon neutrino is a different particle from the electron neutrino, establishing that each charged lepton has its own neutrino. Its mass is known only as an upper limit." },
  { id: "tau-neutrino", name: "Tau neutrino", symbol: "ν_τ", family: "lepton", generation: 3,
    mass: "< 18.2 MeV", massEv: 18.2e6, limit: true, charge: "0", spin: "1/2", colour: "No",
    antiparticle: "Tau antineutrino (ν̄_τ)", discovered: "2000 — DONUT experiment, Fermilab",
    forces: ["weak"],
    desc: "The neutrino partner of the tau, and the last Standard Model fermion to be directly observed. It is produced in tau decays and in high-energy collisions. Its mass is known only as an upper limit." },
  // ---- Bosons ----
  { id: "photon", name: "Photon", symbol: "γ", family: "boson", generation: 0,
    mass: "0 (massless)", massEv: null, charge: "0", spin: "1", colour: "No",
    antiparticle: "Itself", discovered: "1905 — Einstein's explanation of the photoelectric effect",
    forces: [],
    desc: "The particle of light, and the carrier of the electromagnetic force. It is massless, travels at the speed of light, and is its own antiparticle. It carries no electric charge, so it feels none of the three forces itself — it is the carrier, not a participant." },
  { id: "gluon", name: "Gluon", symbol: "g", family: "boson", generation: 0,
    mass: "0 (massless)", massEv: null, charge: "0", spin: "1", colour: "Yes (colour–anticolour)",
    antiparticle: "Itself", discovered: "1979 — three-jet events at PETRA, DESY",
    forces: ["strong"],
    desc: "The carrier of the strong force. Unlike the photon, the gluon itself carries colour charge, so gluons interact with each other. That self-interaction is what confines quarks inside hadrons and makes the strong force grow with distance." },
  { id: "w-boson", name: "W boson", symbol: "W±", family: "boson", generation: 0,
    mass: "80.377 GeV", massEv: 80.377e9, charge: "±1", spin: "1", colour: "No",
    antiparticle: "W∓ (the oppositely charged W)", discovered: "1983 — CERN (UA1 and UA2)",
    forces: ["electromagnetic", "weak"],
    desc: "A carrier of the weak force, and the only force carrier with electric charge. It changes the flavour of quarks and leptons, which is what makes radioactive beta decay and muon decay possible. The W⁺ and W⁻ are each other's antiparticles." },
  { id: "z-boson", name: "Z boson", symbol: "Z", family: "boson", generation: 0,
    mass: "91.1876 GeV", massEv: 91.1876e9, charge: "0", spin: "1", colour: "No",
    antiparticle: "Itself", discovered: "1983 — CERN (UA1 and UA2)",
    forces: ["weak"],
    desc: "A carrier of the weak force, and the neutral partner of the W boson. It mediates weak interactions that do not change flavour, such as neutrino scattering. It is electrically neutral and its own antiparticle." },
  { id: "higgs", name: "Higgs boson", symbol: "H", family: "boson", generation: 0,
    mass: "125.20 GeV", massEv: 125.20e9, charge: "0", spin: "0", colour: "No",
    antiparticle: "Itself", discovered: "2012 — CERN LHC (ATLAS and CMS)",
    forces: ["weak"],
    desc: "The only spin-0 particle in the Standard Model, and the quantum of the Higgs field. Particles gain mass by interacting with the Higgs field; the stronger the interaction, the heavier the particle. Its discovery completed the Standard Model." },
];

const COMPOSITES = [
  { name: "Proton", symbol: "p", content: "uud", mass: "938.27 MeV", charge: "+1", spin: "1/2",
    note: "Stable. The nucleus of a hydrogen atom; the most common baryon in the universe. Discovered as the hydrogen nucleus by Rutherford in 1917." },
  { name: "Neutron", symbol: "n", content: "udd", mass: "939.57 MeV", charge: "0", spin: "1/2",
    note: "Stable inside a nucleus; a free neutron decays in about 15 minutes into a proton, an electron, and an electron antineutrino. Discovered by Chadwick in 1932." },
  { name: "Pion (π⁺)", symbol: "π⁺", content: "u d̄", mass: "139.57 MeV", charge: "+1", spin: "0",
    note: "The lightest meson, predicted by Yukawa in 1935 as the carrier of the nuclear force and found in cosmic rays by Powell in 1947." },
  { name: "Kaon (K⁺)", symbol: "K⁺", content: "u s̄", mass: "493.68 MeV", charge: "+1", spin: "0",
    note: "The lightest strange meson. Its discovery in cosmic rays in 1947 revealed the strange quark, and its decays showed that CP symmetry is violated." },
  { name: "J/ψ", symbol: "J/ψ", content: "c c̄", mass: "3096.9 MeV", charge: "0", spin: "1",
    note: "A charm–anticharm meson whose discovery in 1974 at SLAC and Brookhaven revealed the charm quark and confirmed the quark model." },
];

// Classic Standard Model table layout: rows of fermion types, bosons in a side column.
const GRID = [
  { label: "Up-type quarks", cells: ["up", "charm", "top"] },
  { label: "Down-type quarks", cells: ["down", "strange", "bottom"] },
  { label: "Charged leptons", cells: ["electron", "muon", "tau"] },
  { label: "Neutrinos", cells: ["electron-neutrino", "muon-neutrino", "tau-neutrino"] },
];
const BOSONS = ["photon", "gluon", "w-boson", "z-boson", "higgs"];

const FORCE_LABELS = { strong: "Strong", electromagnetic: "Electromagnetic", weak: "Weak" };
const FAMILY_LABELS = { quark: "Quark", lepton: "Lepton", boson: "Boson" };

const state = { family: "all", generation: "all", force: "all", search: "" };
let selectedId = null;

const gridEl = document.getElementById("sm-grid");
const detailEl = document.getElementById("detail");
const compositeEl = document.getElementById("composite-grid");

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text !== undefined) n.textContent = text;
  return n;
}

function buildGrid() {
  gridEl.innerHTML = "";
  GRID.forEach((row) => {
    const rowLabel = el("div", "row-label", row.label);
    gridEl.appendChild(rowLabel);
    row.cells.forEach((id, i) => {
      const p = PARTICLES.find((x) => x.id === id);
      const btn = el("button", "particle family-" + p.family);
      btn.type = "button";
      btn.dataset.id = p.id;
      btn.dataset.family = p.family;
      btn.dataset.generation = String(p.generation);
      btn.dataset.forces = p.forces.join(" ");
      btn.dataset.searchText = (p.name + " " + p.symbol).toLowerCase();
      btn.setAttribute("role", "listitem");
      btn.setAttribute("aria-label", p.name + ", " + FAMILY_LABELS[p.family] + ", generation " + p.generation + ", mass " + p.mass);
      const sym = el("span", "p-symbol", p.symbol);
      const nm = el("span", "p-name", p.name);
      const ms = el("span", "p-mass", p.mass);
      btn.append(sym, nm, ms);
      btn.addEventListener("click", () => selectParticle(p.id));
      gridEl.appendChild(btn);
    });
  });
  // Boson column: one label + the five bosons stacked in the side column.
  const bosonLabel = el("div", "row-label boson-label", "Force carriers");
  gridEl.appendChild(bosonLabel);
  const bosonCol = el("div", "boson-col");
  BOSONS.forEach((id) => {
    const p = PARTICLES.find((x) => x.id === id);
    const btn = el("button", "particle family-" + p.family);
    btn.type = "button";
    btn.dataset.id = p.id;
    btn.dataset.family = p.family;
    btn.dataset.generation = String(p.generation);
    btn.dataset.forces = p.forces.join(" ");
    btn.dataset.searchText = (p.name + " " + p.symbol).toLowerCase();
    btn.setAttribute("role", "listitem");
    btn.setAttribute("aria-label", p.name + ", " + FAMILY_LABELS[p.family] + ", mass " + p.mass);
    btn.append(el("span", "p-symbol", p.symbol), el("span", "p-name", p.name), el("span", "p-mass", p.mass));
    btn.addEventListener("click", () => selectParticle(p.id));
    bosonCol.appendChild(btn);
  });
  gridEl.appendChild(bosonCol);
}

function buildComposites() {
  COMPOSITES.forEach((c) => {
    const card = el("article", "composite-card");
    card.append(
      el("h3", null, c.name),
      el("p", "composite-symbol", c.symbol + "  =  " + c.content),
      el("p", null, "Mass " + c.mass + " · Charge " + c.charge + " · Spin " + c.spin),
      el("p", null, c.note),
    );
    compositeEl.appendChild(card);
  });
}

function selectParticle(id) {
  selectedId = id;
  const p = PARTICLES.find((x) => x.id === id);
  document.querySelectorAll(".particle").forEach((b) => {
    b.classList.toggle("selected", b.dataset.id === id);
    b.setAttribute("aria-pressed", b.dataset.id === id ? "true" : "false");
  });
  detailEl.innerHTML = "";
  const card = el("article", "detail-card");
  const head = el("div", "detail-head");
  head.append(el("h2", null, p.name + " (" + p.symbol + ")"));
  head.append(el("span", "detail-family family-" + p.family, FAMILY_LABELS[p.family] + (p.generation ? " · Generation " + p.generation : "")));
  card.appendChild(head);
  const dl = el("dl", "detail-props");
  const rows = [
    ["Mass", p.mass + (p.limit ? " (upper limit)" : "")],
    ["Electric charge", p.charge + " e"],
    ["Spin", p.spin],
    ["Colour charge", p.colour],
    ["Antiparticle", p.antiparticle],
    ["Discovered", p.discovered],
  ];
  rows.forEach(([k, v]) => {
    dl.append(el("dt", null, k), el("dd", null, v));
  });
  card.appendChild(dl);
  card.appendChild(el("p", "detail-forces", p.forces.length
    ? "Interacts via: " + p.forces.map((f) => FORCE_LABELS[f]).join(", ") + "."
    : "Interacts via: none — it carries the electromagnetic force but feels no force itself."));
  card.appendChild(el("p", null, p.desc));
  detailEl.appendChild(card);
  detailEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function matchesFilters(p) {
  if (state.family !== "all" && p.family !== state.family) return false;
  if (state.generation !== "all" && String(p.generation) !== state.generation) return false;
  if (state.force !== "all" && !p.forces.includes(state.force)) return false;
  if (state.search && !(p.name + " " + p.symbol).toLowerCase().includes(state.search)) return false;
  return true;
}

function applyFilters() {
  document.querySelectorAll(".particle").forEach((btn) => {
    const p = PARTICLES.find((x) => x.id === btn.dataset.id);
    btn.classList.toggle("hidden", !matchesFilters(p));
  });
  const visible = document.querySelectorAll(".particle:not(.hidden)").length;
  let note = document.getElementById("filter-note");
  if (!note) {
    note = el("p", null, "");
    note.id = "filter-note";
    gridEl.after(note);
  }
  note.textContent = visible === PARTICLES.length
    ? ""
    : visible + " of " + PARTICLES.length + " particles shown.";
}

function buildMassChart() {
  const chart = document.getElementById("mass-chart");
  const withMass = PARTICLES.filter((p) => p.massEv !== null)
    .sort((a, b) => a.massEv - b.massEv);
  const minLog = Math.floor(Math.log10(withMass[0].massEv));
  const maxLog = Math.ceil(Math.log10(withMass[withMass.length - 1].massEv));
  withMass.forEach((p) => {
    const log = Math.log10(p.massEv);
    const pct = ((log - minLog) / (maxLog - minLog)) * 100;
    const row = el("div", "mass-row");
    const label = el("span", "mass-label", (p.limit ? "< " : "") + p.name);
    const barWrap = el("div", "mass-bar-wrap");
    const bar = el("div", "mass-bar family-" + p.family);
    bar.style.width = Math.max(pct, 1.5) + "%";
    bar.title = p.name + ": " + p.mass;
    barWrap.appendChild(bar);
    const val = el("span", "mass-value", p.mass);
    row.append(label, barWrap, val);
    row.dataset.id = p.id;
    row.addEventListener("click", () => selectParticle(p.id));
    chart.appendChild(row);
  });
  const scale = el("p", "mass-scale",
    "Scale: log₁₀(mass in eV), from 10" + minLog + " eV to 10" + maxLog + " eV.");
  chart.appendChild(scale);
}

// Filter buttons
document.querySelectorAll("[data-filter]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const kind = btn.dataset.filter;
    state[kind] = btn.dataset.value;
    document.querySelectorAll('[data-filter="' + kind + '"]').forEach((b) => {
      const on = b === btn;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    applyFilters();
  });
});

// Search
document.getElementById("search").addEventListener("input", (e) => {
  state.search = e.target.value.trim().toLowerCase();
  applyFilters();
});

// View switch
const tableView = document.getElementById("table-view");
const massView = document.getElementById("mass-view");
const viewTableBtn = document.getElementById("view-table");
const viewMassBtn = document.getElementById("view-mass");
function setView(mass) {
  tableView.hidden = mass;
  massView.hidden = !mass;
  viewTableBtn.classList.toggle("active", !mass);
  viewTableBtn.setAttribute("aria-pressed", mass ? "false" : "true");
  viewMassBtn.classList.toggle("active", mass);
  viewMassBtn.setAttribute("aria-pressed", mass ? "true" : "false");
}
viewTableBtn.addEventListener("click", () => setView(false));
viewMassBtn.addEventListener("click", () => setView(true));

// Keyboard navigation: arrows move between visible particles, Enter opens.
gridEl.addEventListener("keydown", (e) => {
  const tiles = [...document.querySelectorAll(".particle:not(.hidden)")];
  const idx = tiles.indexOf(document.activeElement);
  if (idx === -1) return;
  let next = null;
  if (e.key === "ArrowRight") next = tiles[idx + 1];
  else if (e.key === "ArrowLeft") next = tiles[idx - 1];
  else if (e.key === "ArrowDown") next = tiles[idx + 3] || tiles[tiles.length - 1];
  else if (e.key === "ArrowUp") next = tiles[idx - 3] || tiles[0];
  else if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    selectParticle(document.activeElement.dataset.id);
    return;
  }
  if (next) {
    e.preventDefault();
    next.focus();
  }
});

buildGrid();
buildComposites();
buildMassChart();
applyFilters();
