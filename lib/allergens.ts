// current data source for identifying allergens, can be replaced or edited.
// Wasnt sure how to correctly identify an allergen got the most common allergens from fragrances and found in skincare

type AllergenEntry = { name: string; aliases?: string[] };

const fragranceAllergens: AllergenEntry[] = [
  { name: 'Amyl Cinnamal' },
  { name: 'Amylcinnamyl Alcohol' },
  { name: 'Anise Alcohol' },
  { name: 'Benzyl Alcohol' },
  { name: 'Benzyl Benzoate' },
  { name: 'Benzyl Cinnamate' },
  { name: 'Benzyl Salicylate' },
  { name: 'Cinnamal', aliases: ['Cinnamaldehyde'] },
  { name: 'Cinnamyl Alcohol' },
  { name: 'Citral' },
  { name: 'Citronellol' },
  { name: 'Coumarin' },
  { name: 'Eugenol' },
  { name: 'Farnesol' },
  { name: 'Geraniol' },
  { name: 'Hexyl Cinnamal' },
  { name: 'Hydroxycitronellal' },
  { name: 'Isoeugenol' },
  { name: 'Limonene', aliases: ['d-Limonene', 'Citrus Limon'] },
  { name: 'Linalool' },
  { name: 'Methyl 2-Octynoate' },
  { name: 'Alpha-Isomethyl Ionone' },
  { name: 'Butylphenyl Methylpropional', aliases: ['Lilial'] },
  { name: 'Evernia Prunastri', aliases: ['Oakmoss'] },
  { name: 'Evernia Furfuracea', aliases: ['Treemoss'] },
  { name: 'Hydroxyisohexyl 3-Cyclohexene Carboxaldehyde', aliases: ['Lyral'] },
  { name: 'Menthol' },
  { name: 'Camphor' },
  { name: 'Vanillin' },
  { name: 'Carvone' },
  { name: 'Anethole' },
  { name: 'Terpineol' },
  { name: 'Citronellal' },
  { name: 'Linalyl Acetate' },
  { name: 'Eucalyptol', aliases: ['Cineole', '1,8-Cineole'] },
];

const genericFragrance: AllergenEntry[] = [
  { name: 'Fragrance', aliases: ['Parfum', 'Aroma', 'Perfume'] },
];

const preservatives: AllergenEntry[] = [
  { name: 'Methylisothiazolinone' },
  { name: 'Methylchloroisothiazolinone', aliases: ['Kathon'] },
  { name: 'Formaldehyde' },
  { name: 'Quaternium-15' },
  { name: 'DMDM Hydantoin' },
  { name: 'Imidazolidinyl Urea' },
  { name: 'Diazolidinyl Urea' },
  { name: 'Bronopol', aliases: ['2-Bromo-2-Nitropropane-1,3-Diol'] },
  { name: 'Sodium Hydroxymethylglycinate' },
  { name: 'Methylparaben' },
  { name: 'Ethylparaben' },
  { name: 'Propylparaben' },
  { name: 'Butylparaben' },
  { name: 'Isobutylparaben' },
  { name: 'Methyldibromo Glutaronitrile' },
  { name: 'Iodopropynyl Butylcarbamate' },
  { name: 'Phenoxyethanol' },
  { name: 'Chlorphenesin' },
  { name: 'Triclosan' },
  { name: 'Benzalkonium Chloride' },
  { name: 'Sodium Benzoate' },
  { name: 'Potassium Sorbate' },
  { name: 'Dehydroacetic Acid' },
];

const otherContactAllergens: AllergenEntry[] = [
  { name: 'Lanolin', aliases: ['Wool Alcohols', 'Lanolin Alcohol'] },
  { name: 'Propylene Glycol' },
  { name: 'Cocamidopropyl Betaine' },
  { name: 'Colophonium', aliases: ['Rosin', 'Colophony'] },
  { name: 'p-Phenylenediamine', aliases: ['Phenylenediamine'] },
  { name: 'Toluene-2,5-Diamine' },
  { name: 'Benzophenone-3', aliases: ['Oxybenzone'] },
  { name: 'Octocrylene' },
  { name: 'Propolis' },
  { name: 'Melaleuca Alternifolia', aliases: ['Tea Tree Oil'] },
];

const ALLERGEN_DATABASE: AllergenEntry[] = [
  ...fragranceAllergens,
  ...genericFragrance,
  ...preservatives,
  ...otherContactAllergens,
];

function normalize(s: string): string {
  return s.toLowerCase().replace(/\s+/g, ' ').replace(/[.,;]+$/, '').trim();
}

export function findAllergens(ingredients: string[]): string[] {
  const normalized = ingredients.map(normalize);
  const found = new Set<string>();

  for (const entry of ALLERGEN_DATABASE) {
    const aliases = [entry.name, ...(entry.aliases ?? [])].map(normalize);
    const hit = normalized.some((ing) =>
      aliases.some((alias) => ing === alias || ing.includes(alias))
    );
    if (hit) found.add(entry.name);
  }

  return Array.from(found);
}