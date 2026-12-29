#!/usr/bin/env node
/**
 * Zero-dependency UK Loft Permitted Development & Volume Feasibility CLI
 * Checks dormer/hip-to-gable m3 volume against 40m3/50m3 GPDO caps,
 * checks 2.2m minimum ridge height, and optionally queries live UK
 * postcodes.io + planning.data.gov.uk Conservation Area polygons.
 *
 * Usage:
 *   node scripts/check-loft-pd.mjs --property semi --type dormer --width 5.8 --depth 3.6 --height 2.3 --ridge 2.4 --postcode "CH43 5TH"
 */

const args = process.argv.slice(2);
const getArg = (name, fallback = '') => {
  const idx = args.indexOf(`--${name}`);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
};

const property = getArg('property', 'semi').toLowerCase(); // terraced | semi | detached | flat
const type = getArg('type', 'dormer').toLowerCase(); // velux | dormer | hip
const width = Number(getArg('width', '5.5'));
const depth = Number(getArg('depth', '3.5'));
const height = Number(getArg('height', '2.3'));
const ridge = Number(getArg('ridge', '2.4'));
const postcode = getArg('postcode', '').trim().toUpperCase().replace(/\s+/g, '');

const volumeCap = property === 'flat' ? 0 : property === 'terraced' ? 40 : 50;
const addedVolumeM3 =
  type === 'velux'
    ? 0
    : type === 'hip'
      ? Number(((width * depth * height) / 6).toFixed(2))
      : Number(((width * depth * height) / 2).toFixed(2));

const result = {
  input: { property, type, width, depth, height, ridge, postcode: postcode || null },
  ridgeFeasible: ridge >= 2.2,
  ridgeNote:
    ridge >= 2.2
      ? `Meets 2.2m minimum practical ridge height (${ridge}m).`
      : `Below 2.2m minimum (${ridge}m); may require ceiling lowering or full-planning roof lift.`,
  addedVolumeM3,
  volumeCapM3: volumeCap,
  withinVolumeCap: property !== 'flat' && addedVolumeM3 <= volumeCap,
  postcodeLookup: null,
};

if (postcode) {
  const pcRes = await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(postcode)}`);
  if (pcRes.ok) {
    const { result: p } = await pcRes.json();
    const country = p.country === 'Wales' ? 'Wales' : 'England';
    let conservationAreas = [];
    if (country === 'England') {
      const caRes = await fetch(
        `https://www.planning.data.gov.uk/entity.json?dataset=conservation-area&longitude=${p.longitude}&latitude=${p.latitude}&limit=5`,
      );
      if (caRes.ok) {
        const ca = await caRes.json();
        conservationAreas = (ca.entities || []).map((e) => ({ name: e.name, reference: e.reference }));
      }
    }
    result.postcodeLookup = {
      postcode: p.postcode,
      country,
      council: p.admin_district,
      inConservationAreaEngland: conservationAreas.length > 0,
      conservationAreas,
      ldcFee2026GBP: country === 'Wales' ? 292.5 : 287.5,
      clause:
        country === 'Wales'
          ? 'Welsh GPDO applies: 10.5m side-highway exclusion and zero dormer PD in Welsh Conservation Areas (verify via DataMapWales).'
          : conservationAreas.length > 0
            ? 'GPDO 2015 Schedule 2 Part 1 Class B.1(f): all Class B roof enlargements excluded from PD on Conservation Area land.'
            : 'Outside digital England Conservation Area polygon; verify Article 4 status directly with local council.',
    };
  }
}

console.log(JSON.stringify(result, null, 2));
