# The Standard Model of Particle Physics — Interactive Visualization

A self-contained static website that visualizes the Standard Model of particle
physics: the 17 fundamental particles in the classic table layout, the forces
they feel, composite particles, decay examples, and a logarithmic mass
comparison.

**Live site:** [neilbeckwith.github.io/standard-model](https://neilbeckwith.github.io/standard-model/)

## Files

- `index.html` — page structure and content sections
- `app.js` — particle data (PDG 2024 values) and all interactivity
- `styles.css` — dark, responsive styling
- `quiz.html` — ten-question quiz on the Standard Model particles (same PDG 2024 values)
- `README.md` — this file

## Features

- **Particle table** — 3 generations of fermions (6 quarks, 6 leptons) plus the
  5 bosons (photon, gluon, W, Z, Higgs), in the classic layout.
- **Detail panel** — click any particle for its mass, electric charge, spin,
  colour charge, antiparticle, discovery year/context, the forces it feels,
  and a plain-language description.
- **Filters** — by family (quarks / leptons / bosons), by generation
  (1st / 2nd / 3rd), and by force (strong / electromagnetic / weak).
- **Mass comparison** — a logarithmic bar chart spanning from neutrinos
  (< 1 eV) to the top quark (173 GeV). Neutrino bars use the current
  experimental upper limits; the massless photon and gluon are excluded.
- **Search** — filter particles by name or symbol.
- **Keyboard navigation** — arrow keys move between particles, Enter opens one.
- **Composite particles** — proton (uud), neutron (udd), pion, kaon, J/ψ
  with quark content.
- **Decay examples** — muon decay (μ⁻ → e⁻ + ν̄ₑ + ν_μ) and top quark decay
  (t → W⁺ + b).

## Running locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/ in a browser. No build step, no external
dependencies — the site works offline and on GitHub Pages as-is.

## Sources

- Particle Data Group (PDG), *Review of Particle Physics*, Physical Review D
  110, 030001 (2024). Particle masses, charges, spins, and lifetimes:
  https://pdg.lbl.gov/
- CERN, *The Standard Model*:
  https://home.cern/science/physics/standard-model
- Neutrino mass limits: KATRIN Collaboration and PDG 2024 (electron neutrino
  < 0.45 eV; muon neutrino < 0.19 MeV; tau neutrino < 18.2 MeV).

Quark masses are the PDG MS-bar masses at 2 GeV for the light quarks, and the
running masses for charm (1.27 GeV) and bottom (4.18 GeV); the top quark mass
is the PDG direct-measurement value (172.57 GeV). Neutrino masses are
experimental upper limits, not measured values.
