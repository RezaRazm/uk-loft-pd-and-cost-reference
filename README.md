# UK Loft Permitted Development, 270mm Insulation & 2026 Cost Reference

Open-source (MIT) structured datasets and a zero-dependency Node.js CLI covering **UK Loft Permitted Development rules (England vs Wales)**, **270mm raised loft boarding insulation physics**, and **2026 North West England & North Wales regional cost benchmarks**.

Maintained by **Hand On Web Ltd** as an open data companion to [NW Lofts](https://nwlofts.co.uk/) and its free browser-based [NW Lofts Dual Cost & UK Postcode Permission Calculator](https://nwlofts.co.uk/loft-cost-calculator/).

---


- **Permanent Figshare DOI:** [10.6084/m9.figshare.35510947](https://doi.org/10.6084/m9.figshare.35510947)
- **Interactive Tableau Public Cost Chart:** [North West England & North Wales Loft Costs 2026](https://public.tableau.com/app/profile/nw.lofts/viz/NorthWestLoftBoardingandConversionCosts2026/Sheet1)

## Included Open Datasets & Tools

| File | Contents | Companion Guide |
|---|---|---|
| [`data/gpdo-england-vs-wales-2026.json`](data/gpdo-england-vs-wales-2026.json) | England GPDO 2015 Class B & C (incl. Class B.1(f) Conservation Area exclusion) vs Wales GPDO (`10.5m` side-highway rule), `40m³`/`50m³` caps, Dec 2026 LDC fees (`£287.50` England / `£292.50` Wales), Building Regs Parts A/B/K/L | [NW Lofts Planning & Building Regs Guide](https://nwlofts.co.uk/planning-building-regs/) |
| [`data/nw-loft-costs-2026.json`](data/nw-loft-costs-2026.json) | 2026 regional supply-and-fit guide ranges across Wirral, Cheshire, Warrington, Chester, Wrexham, Crewe, Northwich, Ellesmere Port, Flintshire & Tarporley | [Loft Boarding Guide](https://nwlofts.co.uk/loft-boarding/) · [Loft Conversions Guide](https://nwlofts.co.uk/loft-conversions/) |
| [`data/loft-insulation-270mm-spec.json`](data/loft-insulation-270mm-spec.json) | 270mm mineral wool depth vs 100mm ceiling joist compression (`6.11 → 3.09 m²K/W` NPL benchmark), airflow gap, and post-1960 W-trussed rafter / NHBC load guidelines | [Raised Loft Boarding Specification](https://nwlofts.co.uk/loft-boarding/) |
| [`scripts/check-loft-pd.mjs`](scripts/check-loft-pd.mjs) | Zero-dependency Node.js CLI checking `m³` dormer/hip-to-gable volume, `2.2m` minimum ridge height, and live England Conservation Area polygons via `postcodes.io` + `planning.data.gov.uk` | [Interactive Postcode & Cost Calculator](https://nwlofts.co.uk/loft-cost-calculator/) |

---

## Quick CLI Usage (Node 18+)

```bash
# Check a rear dormer volume, 2.2m ridge height, and live England Conservation Area polygon
node scripts/check-loft-pd.mjs \
  --property semi \
  --type dormer \
  --width 5.8 \
  --depth 3.6 \
  --height 2.3 \
  --ridge 2.4 \
  --postcode "CH43 5TH"
```

Example output:
- Calculates added dormer volume (`width × depth × height ÷ 2 = 24.01 m³`) against the `50 m³` semi-detached GPDO allowance (`40 m³` terraced/end-terrace; `0 m³` flats/maisonettes).
- Checks the `2.2 m` practical minimum ridge-to-joist headroom.
- Queries `api.postcodes.io` and `www.planning.data.gov.uk` to flag Conservation Area intersections (`Oxton Village Conservation Area (CH7)`) under **GPDO 2015 Schedule 2 Part 1 Class B.1(f)** and reports the current **£287.50** England / **£292.50** Wales proposed Lawful Development Certificate fee.

---

## Key 2026 Technical Summary

### 1. England vs Wales Permitted Development Rules
| Rule | England (GPDO 2015) | Wales (Welsh GPDO) |
|---|---|---|
| Cumulative volume allowance | `40 m³` terraced (incl. end-terrace) / `50 m³` semi & detached | `40 m³` terraced / `50 m³` semi & detached |
| Flats & maisonettes | `0 m³` (full planning required) | `0 m³` (full planning required) |
| Conservation Area dormers (Class B) | **Excluded from PD** under Class B.1(f) on Article 2(3) land | **Excluded from PD** inside Welsh Conservation Areas |
| Side roof extension near highway | Permitted if not principal elevation facing highway | **Excluded from PD if within `10.5 m` of a highway** |
| Proposed LDC application fee (2026) | **£287.50** (from 8 Dec 2026; half of £575 householder fee) | **£292.50** (half of £585 Welsh householder fee) |

### 2. Why Raised Loft Boarding Matters Over 270mm Insulation
Standard UK ceiling joists are typically **100 mm** deep while modern energy guidance specifies **270 mm** of mineral wool. Laying chipboard directly onto joists compresses 270 mm wool down to 100 mm — National Physical Laboratory (NPL) testing measured thermal resistance dropping from **6.11 to 3.09 m²K/W** (~49% loss) while sealing off the ventilation air gap above the insulation, driving condensation onto cold roofing felt and timbers. Engineered raised loft legs or sub-frames preserve the full 270 mm wool depth, maintain a `25–50 mm` airflow gap, and protect post-1960 W-trussed rafters under NHBC guidance.

### 3. 2026 North West England & North Wales Regional Cost Benchmarks
- **Raised loft boarding (supply & fit on structural legs):** £80 to £100 / m² (£1,200 to £2,200 typical 15–20 m² semi package with ladder & LED light; full breakdown on the [NW Lofts Loft Boarding Guide](https://nwlofts.co.uk/loft-boarding/)).
- **Full loft conversions (regional North West rates):** Velux rooflight £18,000 to £30,000 · Rear dormer £35,000 to £52,000 · Hip-to-gable £42,000 to £60,000 · L-shaped dormer £45,000 to £65,000 · Mansard £52,000 to £78,000+ (full breakdown on the [NW Lofts Loft Conversions Guide](https://nwlofts.co.uk/loft-conversions/)).

---

## Disclaimer & Maintainer

All planning rules and cost datasets are published under the **MIT License** for informational and estimation purposes only; they do not replace an on-site structural survey or formal Local Planning Authority / Building Control decision.

Maintained by **Hand On Web Ltd**, operator of [NW Lofts](https://nwlofts.co.uk/) (`outreach@nwlofts.co.uk`).
