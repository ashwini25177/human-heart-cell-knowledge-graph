/**
 * Complete literature-verified concordance for all 48 Harmonized Cell Types
 * (`Harmonized_cell_type_annotation`, plus NA for 1,675 unannotated cells) and
 * the 124 original `$cell_type` labels across the 1,332,765-cell Harmony atlas
 * (`Mesoderm_Heart_data.rds`).
 */

export type HarmonizedCompartment =
  | 'Cardiomyocyte & Conduction'
  | 'Cardiogenic Mesoderm'
  | 'Endothelial & Valve'
  | 'Epicardial, Mural & Stromal'
  | 'Hematopoietic & Immune'
  | 'Co-Embedded Extracardiac Embryo'
  | 'Descartes Multi-Organ / QC Flag';

export type InclusionPolicy =
  | 'Core Cardiac'
  | 'Cardiac Vascular / Stromal'
  | 'Cardiac Immune / Blood'
  | 'Duplicate Bin (Recommended Merge)'
  | 'Extracardiac / Non-Cardiac Co-Embedding'
  | 'Ambiguous / Ambient QC Flag';

export interface HarmonizedCellTypeRecord {
  index: number;
  label: string;
  compartment: HarmonizedCompartment;
  policy: InclusionPolicy;
  originalLabels: string[];
  variantSpellings?: string[];
  markers: string[];
  sourceCohorts: string[];
  literatureNote: string;
  citationIds: string[];
}

/**
 * Exact 99 non-blood original `$cell_type` labels logged from `Mesoderm_Heart_data.rds`
 * alongside their harmonized bin and Descartes/GSE157329/GSE155121 cohort context.
 */
export const ORIGINAL_NON_BLOOD_LABELS: readonly string[] = [
  'Atrial Cardiomyocyte',
  'Cardiomyocyte',
  'Cardiomyocytes',
  'Cardiac Myocyte',
  'Ventricular Cardiomyocyte',
  'lateral plate mesoderm - splanchnic LPM - heart - atria cardiomyocyte',
  'lateral plate mesoderm - splanchnic LPM - heart - cardiomyocyte',
  'lateral plate mesoderm - splanchnic LPM - heart - ventricle cardiomyocyte',
  'lateral plate mesoderm - splanchnic LPM - heart - sinoatrial node (SAN)',
  'lateral plate mesoderm - splanchnic LPM - heart - atrioventricular canal',
  'lateral plate mesoderm - splanchnic LPM - heart - Second heart field (SHF)',
  'Endocardial cells',
  'Endocardium',
  'endothelium - endocardial derived cell',
  'endothelium - endocardium',
  'Endothelial cell',
  'Endothelium',
  'endothelium - arterial endothelium',
  'endothelium - liver sinusoids endothelial cell',
  'endothelium - vascular endothelium',
  'endothelium - endothelium undefined',
  'Vascular endothelial cells',
  'Epicardial fat cells',
  'Epicardium',
  'lateral plate mesoderm - splanchnic LPM - heart - epicardium',
  'lateral plate mesoderm - splanchnic LPM - heart - epicardial derived cell',
  'Fibroblast',
  'Fibroblasts',
  'Stromal cells',
  'Mural cell',
  'Pericytes',
  'lateral plate mesoderm - splanchnic LPM - heart - pericyte (myocardium)',
  'Smooth',
  'Smooth muscle',
  'Smooth muscle cells',
  'Adipocyte',
  'Adipocytes',
  'Mesenchyme',
  'Mesothelial cell',
  'IM - renal epithelium (mesenchyme)',
  'LPM1',
  'LPM2',
  'LPM3',
  'Lateral plate Mesoderm 1',
  'Lateral plate Mesoderm 2',
  'lateral plate mesoderm - anterior somatic LPM',
  'lateral plate mesoderm - CS12 forelimb',
  'lateral plate mesoderm - CS12 hindlimb',
  'lateral plate mesoderm - CS13-14 forelimb',
  'lateral plate mesoderm - CS13-14 hindlimb',
  'lateral plate mesoderm - CS15-16 forelimb',
  'lateral plate mesoderm - CS15-16 hindlimb',
  'lateral plate mesoderm - splanchnic LPM - hepatic stellate cell',
  'lateral plate mesoderm - splanchnic LPM - pharyngeal mesoderm',
  'lateral plate mesoderm - splanchnic LPM - respiratory mesenchyme',
  'lateral plate mesoderm - splanchnic LPM - splanchnic LPM-undefined',
  'lateral plate mesoderm - splanchnic LPM - stomach mesenchyme',
  'ProMeso 1',
  'ProMeso 2',
  'ProMeso 3',
  'ProMeso 4',
  'ProMeso 5',
  'ProMeso 6',
  'ProMeso 7',
  'ProMeso 8',
  'ProMeso 9',
  'Myoblast 1',
  'Myoblast 2',
  'Myoblast 3',
  'Myoblast 4',
  'Myoblast 5',
  'Myoblast 6',
  'Myoblast 7',
  'Myocyte Progenitor',
  'Chondroblast 1',
  'Chondroblast 2',
  'Chondroblast 3',
  'Chondroblast 4',
  'Chondroblast 5',
  'Osteoblast 1',
  'Osteoblast 2',
  'Paraxial mesoderm',
  'paraxial mesoderm - head mesenchyme',
  'paraxial mesoderm - somite',
  'Presomitic Mesoderm',
  'Somite',
  'NMP',
  'Notochord',
  'Endoderm',
  'Epithelium',
  'Intermediate Mesoderm',
  'Immune Cell',
  'Immune',
  'Cycling',
  'CLC_IL5RA positive cells',
  'DLX5_AGBL2 positive cells',
  'SATB2_LRRC1 positive cells',
  'Mast',
  'Intestine'
];

export const HARMONIZED_UNANNOTATED_SUMMARY = {
  naCellCount: 1_675,
  totalIntegratedCells: 1_332_765,
  annotatedEvaluatedCells: 1_331_090,
  totalHarmonizedLabels: 48,
  totalOriginalLoggedLabels: 124,
  nonBloodOriginalCount: 99,
  bloodOriginalTotalCount: 25,
  loggedBloodExamples: [
    'NK/T-Cells',
    'Lymphoid',
    'Myeloid',
    'Erythroid',
    'Blood',
    'Mast cell',
    'Megakaryocytes'
  ],
  descartesDisambiguation: [
    {
      harmonized: 'ELF3_AGBL2 positive cells',
      plotVariant: 'DLX5_AGBL2 positive cells',
      verdict:
        'Verified against MSigDB C8 / Descartes (DESCARTES_FETAL_HEART_ELF3_AGBL2_POSITIVE_CELLS, Cao et al., 2020): exact R label is ELF3_AGBL2 (co-expresses cardiac PLN/MYL2/MYH7 with epithelial ELF3/AGBL2/SFTPB trace).'
    },
    {
      harmonized: 'SATB2_LRRC7 positive cells',
      plotVariant: 'SATB2_LRRC1 positive cells',
      verdict:
        'Verified against MSigDB C8 / Descartes (DESCARTES_FETAL_HEART_SATB2_LRRC7_POSITIVE_CELLS, Cao et al., 2020): official gene symbol in fetal heart atlas is LRRC7 (Densin-180) alongside neural FOXG1/NEUROD2/GRIN2B signatures.'
    }
  ]
};

export const HARMONIZED_CELL_TYPES: HarmonizedCellTypeRecord[] = [
  // 1. Cardiomyocyte & Conduction
  {
    index: 1,
    label: 'Cardiomyocyte',
    compartment: 'Cardiomyocyte & Conduction',
    policy: 'Core Cardiac',
    originalLabels: [
      'Cardiomyocyte',
      'Cardiomyocytes',
      'Cardiac Myocyte',
      'lateral plate mesoderm - splanchnic LPM - heart - cardiomyocyte'
    ],
    markers: ['TNNT2', 'ACTC1', 'TTN', 'NKX2-5', 'GATA4', 'TNNI1'],
    sourceCohorts: ['GSE106118', 'GSE156793', 'GSE157329', 'GSE183852'],
    literatureNote:
      'Pan-cardiomyocyte parent bucket aggregating unspecified chamber CMs across fetal and adult datasets; resolve into Atrial vs Ventricular via MYH6/NPPA vs MYL2/IRX4/HEY2.',
    citationIds: ['Cui2019', 'Cao2020', 'Xu2023Organogenesis', 'Koenig2022', 'Asp2019']
  },
  {
    index: 2,
    label: 'Atrial Cardiomyocyte',
    compartment: 'Cardiomyocyte & Conduction',
    policy: 'Core Cardiac',
    originalLabels: [
      'Atrial Cardiomyocyte',
      'lateral plate mesoderm - splanchnic LPM - heart - atria cardiomyocyte'
    ],
    markers: ['MYH6', 'NPPA', 'MYL7', 'MYL4', 'NR2F2', 'PAM', 'KCNJ3'],
    sourceCohorts: ['GSE157329', 'GSE183852', 'GSE106118 (verified)'],
    literatureNote:
      'In humans MYH6 (alpha-MHC) and PAM strongly enrich in atrial CMs whereas MYH7 dominates ventricles — opposite of postnatal mouse.',
    citationIds: ['Litvinukova2020', 'Kanemaru2023', 'Xu2023Organogenesis', 'Cui2019']
  },
  {
    index: 3,
    label: 'Ventricular Cardiomyocyte',
    compartment: 'Cardiomyocyte & Conduction',
    policy: 'Core Cardiac',
    originalLabels: [
      'Ventricular Cardiomyocyte',
      'lateral plate mesoderm - splanchnic LPM - heart - ventricle cardiomyocyte'
    ],
    markers: ['MYL2', 'MYH7', 'IRX4', 'HEY2', 'TNNI3', 'RYR2', 'MYBPC3', 'TCAP'],
    sourceCohorts: ['GSE157329', 'GSE183852', 'GSE106118 (verified)'],
    literatureNote:
      'Contractile ventricular myocardium spanning fetal TNNI1+ trabecular states to adult TNNI3+ compact (HEY2+) ventricular myocytes.',
    citationIds: ['Asp2019', 'Farah2024', 'Litvinukova2020', 'Koenig2022']
  },
  {
    index: 4,
    label: 'Sinoatrial node (SAN)',
    compartment: 'Cardiomyocyte & Conduction',
    policy: 'Core Cardiac',
    originalLabels: ['lateral plate mesoderm - splanchnic LPM - heart - sinoatrial node (SAN)'],
    markers: ['SHOX2', 'TBX3', 'TBX18', 'HCN4', 'ISL1', 'CACNA1D'],
    sourceCohorts: ['GSE157329 (Xu 2023)', 'Human SAN spatial atlases'],
    literatureNote:
      'Primary cardiac pacemaker (SHOX2+ TBX18+ HCN4+ NKX2-5-low); note HCN4 also transiently marks early FHF crescent before SAN restriction.',
    citationIds: ['Xu2023Organogenesis', 'Kanemaru2023', 'Lazar2025']
  },
  {
    index: 5,
    label: 'Atrioventricular canal',
    compartment: 'Cardiomyocyte & Conduction',
    policy: 'Core Cardiac',
    originalLabels: ['lateral plate mesoderm - splanchnic LPM - heart - atrioventricular canal'],
    markers: ['BMP2', 'TBX2', 'TBX3', 'MSX2', 'RSPO3', 'GJA5'],
    sourceCohorts: ['GSE157329 (Xu 2023)'],
    literatureNote:
      'Slow-conducting AV canal myocardium orchestrating atrioventricular delay, central conduction node seeding, and adjacent valve cushion signaling.',
    citationIds: ['Xu2023Organogenesis', 'Asp2019', 'Kanemaru2023', 'Lazar2025']
  },
  {
    index: 6,
    label: 'Cycling cells',
    compartment: 'Cardiomyocyte & Conduction',
    policy: 'Core Cardiac',
    originalLabels: ['Cycling'],
    markers: ['TOP2A', 'MKI67', 'CDK1', 'BIRC5', 'PCNA'],
    sourceCohorts: ['GSE106118', 'GSE155121', 'GSE157329'],
    literatureNote:
      'Proliferative S/G2M phase state driven by cell-cycle variance; inspect co-expressed lineage transcripts (e.g., TNNT2 vs PTPRC vs COL1A1) before assigning fate.',
    citationIds: ['Cui2019', 'Litvinukova2020']
  },

  // 2. Cardiogenic & Lateral Plate Mesoderm
  {
    index: 7,
    label: 'Pro-mesoderm (ProMeso)',
    compartment: 'Cardiogenic Mesoderm',
    policy: 'Core Cardiac',
    originalLabels: [
      'ProMeso 1',
      'ProMeso 2',
      'ProMeso 3',
      'ProMeso 4',
      'ProMeso 5',
      'ProMeso 6',
      'ProMeso 7',
      'ProMeso 8',
      'ProMeso 9'
    ],
    markers: ['EOMES', 'TBXT', 'MIXL1', 'MESP1', 'FGF8'],
    sourceCohorts: ['GSE155121 (Zeng 2023)'],
    literatureNote:
      'Gastrulation primitive-streak / nascent mesoderm states (ProMeso 1–9). Anterior/EOMES-high streak transitions into KDR+ PDGFRA+ cardiogenic LPM.',
    citationIds: ['Zeng2023', 'Asp2019']
  },
  {
    index: 8,
    label: 'Lateral plate mesoderm (LPM)',
    compartment: 'Cardiogenic Mesoderm',
    policy: 'Core Cardiac',
    originalLabels: [
      'LPM1',
      'LPM2',
      'LPM3',
      'Lateral plate Mesoderm 1',
      'Lateral plate Mesoderm 2',
      'lateral plate mesoderm - anterior somatic LPM',
      'lateral plate mesoderm - splanchnic LPM - splanchnic LPM-undefined'
    ],
    markers: ['HAND1', 'HAND2', 'FOXF1', 'BMP4', 'KDR', 'PDGFRA'],
    sourceCohorts: ['GSE155121 (Zeng 2023)', 'GSE157329 (Xu 2023)'],
    literatureNote:
      'Visceral/splanchnic LPM generates heart fields, coronary stroma, and gut mesenchyme; anterior somatic LPM contributes body-wall & limb structures.',
    citationIds: ['Zeng2023', 'Xu2023Organogenesis']
  },
  {
    index: 9,
    label: 'Pharyngeal mesoderm',
    compartment: 'Cardiogenic Mesoderm',
    policy: 'Core Cardiac',
    originalLabels: ['lateral plate mesoderm - splanchnic LPM - pharyngeal mesoderm'],
    markers: ['TBX1', 'ISL1', 'NKX2-5', 'LHX2', 'FOXC1'],
    sourceCohorts: ['GSE157329 (Xu 2023)'],
    literatureNote:
      'Cardiopharyngeal field bridging branchiomeric craniofacial progenitors and Anterior Second Heart Field outflow/RV progenitors.',
    citationIds: ['Xu2023Organogenesis', 'Farah2024', 'Lazar2025']
  },
  {
    index: 10,
    label: 'Second heart field (SHF)',
    compartment: 'Cardiogenic Mesoderm',
    policy: 'Core Cardiac',
    originalLabels: ['lateral plate mesoderm - splanchnic LPM - heart - Second heart field (SHF)'],
    markers: ['ISL1', 'TBX1', 'MEF2C', 'HAND2', 'FGF8', 'FGF10'],
    sourceCohorts: ['GSE157329 (Xu 2023)'],
    literatureNote:
      'Multipotent cardiac progenitor pool adding Right Ventricle & Outflow Tract myocardium (aSHF) and Atria/Inflow/SAN (pSHF).',
    citationIds: ['Xu2023Organogenesis', 'Farah2024', 'Asp2019']
  },

  // 3. Endothelial & Valve Lineages
  {
    index: 11,
    label: 'Endocardium',
    compartment: 'Endothelial & Valve',
    policy: 'Cardiac Vascular / Stromal',
    originalLabels: ['Endocardium', 'Endocardial cells', 'endothelium - endocardium'],
    markers: ['NPR3', 'NFATC1', 'EMCN', 'PECAM1', 'CDH5'],
    sourceCohorts: ['GSE156793', 'GSE157329', 'GSE183852', 'GSE106118'],
    literatureNote:
      'Innermost chamber endothelial sheet emerging ~CS9; exclude leaky CM NPPA ambient counts and place upstream of EndoMT valve cushions.',
    citationIds: ['Asp2019', 'Cui2019', 'Cao2020', 'Xu2023Organogenesis', 'Farah2024']
  },
  {
    index: 12,
    label: 'Endocardial-derived cell',
    compartment: 'Endothelial & Valve',
    policy: 'Cardiac Vascular / Stromal',
    originalLabels: ['endothelium - endocardial derived cell'],
    markers: ['POSTN', 'SOX9', 'NFATC1', 'SNAI1', 'TWIST1', 'HAPLN1'],
    sourceCohorts: ['GSE157329 (Xu 2023)'],
    literatureNote:
      'Endocardial-to-mesenchymal transition (EndoMT) progeny populating AV/semilunar valve cushions and intramyocardial coronary endothelia.',
    citationIds: ['Xu2023Organogenesis', 'Farah2024', 'Cui2019']
  },
  {
    index: 13,
    label: 'Endothelial cell',
    compartment: 'Endothelial & Valve',
    policy: 'Cardiac Vascular / Stromal',
    originalLabels: [
      'Endothelial cell',
      'Endothelium',
      'Vascular endothelial cells',
      'endothelium - vascular endothelium',
      'endothelium - endothelium undefined',
      'endothelium - liver sinusoids endothelial cell'
    ],
    markers: ['PECAM1', 'CDH5', 'KDR', 'VWF', 'EMCN', 'RGCC', 'CA4'],
    sourceCohorts: ['GSE106118', 'GSE156793', 'GSE157329', 'GSE183852'],
    literatureNote:
      'Warning: also absorbs "endothelium - liver sinusoids endothelial cell" (CLEC4G+ STAB2+ from GSE157329); filter out liver sinusoid ECs in pure coronary analyses.',
    citationIds: ['Cui2019', 'Cao2020', 'Xu2023Organogenesis', 'Litvinukova2020', 'Kanemaru2023']
  },
  {
    index: 14,
    label: 'Arterial endothelium',
    compartment: 'Endothelial & Valve',
    policy: 'Cardiac Vascular / Stromal',
    originalLabels: ['endothelium - arterial endothelium'],
    markers: ['GJA5', 'EFNB2', 'SOX17', 'DLL4', 'HEY1', 'SEMA3G'],
    sourceCohorts: ['GSE157329 (Xu 2023)'],
    literatureNote:
      'High-flow arterial & coronary artery specification marked by GJA5 (Cx40) and Notch-pathway ligands DLL4/HEY1/EFNB2.',
    citationIds: ['Xu2023Organogenesis', 'Kanemaru2023', 'Litvinukova2020']
  },

  // 4. Epicardial, Mural & Stromal Lineages
  {
    index: 15,
    label: 'Epicardium',
    compartment: 'Epicardial, Mural & Stromal',
    policy: 'Cardiac Vascular / Stromal',
    originalLabels: ['Epicardium', 'lateral plate mesoderm - splanchnic LPM - heart - epicardium'],
    markers: ['WT1', 'UPK3B', 'MSLN', 'TBX18', 'ALDH1A2', 'KRT19'],
    sourceCohorts: ['GSE157329', 'GSE183852', 'GSE216019', 'GSE106118'],
    literatureNote:
      'Outer mesothelial covering undergoing epicardial EMT (use UPK3B/MSLN/WT1/TBX18 rather than early mesodermal TMEM88).',
    citationIds: ['KnightSchrijver2022', 'Xu2023Organogenesis', 'Cui2019']
  },
  {
    index: 16,
    label: 'Epicardial-derived cell',
    compartment: 'Epicardial, Mural & Stromal',
    policy: 'Cardiac Vascular / Stromal',
    originalLabels: ['lateral plate mesoderm - splanchnic LPM - heart - epicardial derived cell'],
    markers: ['TCF21', 'WT1', 'TBX18', 'PDGFRA', 'DCN', 'COL1A1'],
    sourceCohorts: ['GSE157329 (Xu 2023)'],
    literatureNote:
      'Post-EMT EPDC progenitor branching into TCF21+ cardiac fibroblasts, coronary pericytes/vSMCs, and epicardial fat.',
    citationIds: ['Xu2023Organogenesis', 'KnightSchrijver2022']
  },
  {
    index: 17,
    label: 'Epicardial fat cell',
    compartment: 'Epicardial, Mural & Stromal',
    policy: 'Cardiac Vascular / Stromal',
    originalLabels: ['Epicardial fat cells'],
    markers: ['PPARG', 'ADIPOQ', 'PLIN1', 'FABP4', 'GPD1'],
    sourceCohorts: ['GSE156793 (Cao 2020)', 'Adult epicardial adipose cohorts'],
    literatureNote:
      'Sub-epicardial metabolic adipocytes derived from epicardial/mesenchymal progenitors (NOT downstream of neural crest Schwann/neurons).',
    citationIds: ['Cao2020', 'Litvinukova2020', 'KnightSchrijver2022']
  },
  {
    index: 18,
    label: 'Adipocyte',
    compartment: 'Epicardial, Mural & Stromal',
    policy: 'Cardiac Vascular / Stromal',
    originalLabels: ['Adipocyte', 'Adipocytes'],
    markers: ['ADIPOQ', 'PLIN1', 'PPARG', 'FABP4', 'GPAM'],
    sourceCohorts: ['GSE183852', 'GSE156793'],
    literatureNote:
      'Mature lipid-laden cardiac adipocytes; exclude Schwann-Adipocyte doublets (Neural/adipocyte mixed) during trajectory construction.',
    citationIds: ['Koenig2022', 'Litvinukova2020', 'Cao2020']
  },
  {
    index: 19,
    label: 'Fibroblast',
    compartment: 'Epicardial, Mural & Stromal',
    policy: 'Cardiac Vascular / Stromal',
    originalLabels: ['Fibroblast', 'Fibroblasts'],
    markers: ['DCN', 'LUM', 'COL1A1', 'COL1A2', 'COL3A1', 'PDGFRA', 'TCF21', 'PI16', 'COL15A1'],
    sourceCohorts: ['GSE106118', 'GSE183852'],
    literatureNote:
      'Canonical cardiac interstitial & adventitial (PI16+ COL15A1+) fibroblasts; strictly exclude CM genes ATP2A2/COX6A2/CKMT2.',
    citationIds: ['Cui2019', 'Koenig2022', 'Litvinukova2020', 'Hu2023']
  },
  {
    index: 20,
    label: 'Stromal cell',
    compartment: 'Epicardial, Mural & Stromal',
    policy: 'Cardiac Vascular / Stromal',
    originalLabels: ['Stromal cells'],
    markers: ['COL1A1', 'COL1A2', 'DCN', 'FN1', 'PDGFRA', 'POSTN'],
    sourceCohorts: ['GSE156793 (Cao 2020 Descartes)'],
    literatureNote:
      'Descartes fetal broad mesenchymal/fibroblastic annotation corresponding to fetal cardiac fibroblasts and valve/cushion stroma.',
    citationIds: ['Cao2020', 'Farah2024']
  },
  {
    index: 21,
    label: 'Mesothelial cell',
    compartment: 'Epicardial, Mural & Stromal',
    policy: 'Cardiac Vascular / Stromal',
    originalLabels: ['Mesothelial cell'],
    markers: ['MSLN', 'UPK3B', 'WT1', 'KRT8', 'KRT19'],
    sourceCohorts: ['GSE156793 / Serosal cohorts'],
    literatureNote:
      'Coelomic serosal lining closely transcriptionally allied with cardiac Epicardium (UPK3B+ MSLN+ WT1+).',
    citationIds: ['KnightSchrijver2022', 'Cao2020']
  },
  {
    index: 22,
    label: 'Mesenchyme',
    compartment: 'Epicardial, Mural & Stromal',
    policy: 'Cardiac Vascular / Stromal',
    originalLabels: [
      'Mesenchyme',
      'lateral plate mesoderm - splanchnic LPM - respiratory mesenchyme',
      'lateral plate mesoderm - splanchnic LPM - stomach mesenchyme'
    ],
    markers: ['PRRX1', 'PDGFRA', 'COL3A1', 'VIM', 'FOXF1', 'NKX2-1 (lung)', 'BARX1 (gut)'],
    sourceCohorts: ['GSE157329 (Xu 2023)'],
    literatureNote:
      'Caution: merges cardiac stroma with foregut/respiratory/stomach splanchnic mesenchyme (FOXF1+); split out organ-specific NKX2-1+/BARX1+ foregut subsets.',
    citationIds: ['Xu2023Organogenesis']
  },
  {
    index: 23,
    label: 'Mural cell',
    compartment: 'Epicardial, Mural & Stromal',
    policy: 'Cardiac Vascular / Stromal',
    originalLabels: ['Mural cell'],
    markers: ['PDGFRB', 'RGS5', 'ACTA2', 'TAGLN', 'MCAM'],
    sourceCohorts: ['Cardiac & embryo vascular atlases'],
    literatureNote:
      'Shared perivascular smooth-muscle / pericyte intermediate progenitor bucket before terminal KCNJ8+ vs MYH11+ divergence.',
    citationIds: ['Litvinukova2020', 'Kanemaru2023']
  },
  {
    index: 24,
    label: 'Pericyte',
    compartment: 'Epicardial, Mural & Stromal',
    policy: 'Cardiac Vascular / Stromal',
    originalLabels: ['Pericytes', 'lateral plate mesoderm - splanchnic LPM - heart - pericyte (myocardium)'],
    markers: ['KCNJ8', 'ABCC9', 'RGS5', 'PDGFRB', 'CSPG4', 'MCAM'],
    sourceCohorts: ['GSE157329', 'GSE183852', 'Adult heart atlases'],
    literatureNote:
      'Microvascular capillary mural cells marked cleanly in humans by KCNJ8+ ABCC9+ RGS5+ PDGFRB+.',
    citationIds: ['Litvinukova2020', 'Kanemaru2023', 'Xu2023Organogenesis', 'Koenig2022']
  },
  {
    index: 25,
    label: 'Smooth muscle cell',
    compartment: 'Epicardial, Mural & Stromal',
    policy: 'Cardiac Vascular / Stromal',
    originalLabels: ['Smooth', 'Smooth muscle', 'Smooth muscle cells'],
    markers: ['MYH11', 'CNN1', 'SMTN', 'ACTA2', 'TAGLN', 'LMOD1'],
    sourceCohorts: ['GSE106118', 'GSE156793', 'GSE183852'],
    literatureNote:
      'Contractile vascular SMC of coronary arteries and great-vessel walls (MYH11+ CNN1+ distinguish vSMCs from ACTA2+ myofibroblasts).',
    citationIds: ['Cui2019', 'Cao2020', 'Koenig2022', 'Litvinukova2020']
  },

  // 5. Hematopoietic & Immune (including unmerged duplicates + Descartes CLC_IL5RA)
  {
    index: 26,
    label: 'Immune',
    compartment: 'Hematopoietic & Immune',
    policy: 'Duplicate Bin (Recommended Merge)',
    originalLabels: ['Immune'],
    markers: ['PTPRC', 'AIF1', 'LAPTM5', 'CD74', 'CD68'],
    sourceCohorts: ['GSE106118', 'GSE183852'],
    literatureNote:
      'Unmerged duplicate label alongside "Immune Cell" in the 48-type taxonomy; recommend merging Immune + Immune Cell and resolving Myeloid vs Lymphoid.',
    citationIds: ['Cui2019', 'Koenig2022']
  },
  {
    index: 27,
    label: 'Immune Cell',
    compartment: 'Hematopoietic & Immune',
    policy: 'Duplicate Bin (Recommended Merge)',
    originalLabels: ['Immune Cell'],
    markers: ['PTPRC', 'LAPTM5', 'CD74', 'TYROBP'],
    sourceCohorts: ['Integrated immune compartment'],
    literatureNote:
      'Case-variant duplicate of "Immune" (#26) preserved verbatim from Harmony legend; merge programmatically before publication counts.',
    citationIds: ['DominguezConde2022', 'Xu2023CellHint']
  },
  {
    index: 28,
    label: 'Myeloid',
    compartment: 'Hematopoietic & Immune',
    policy: 'Cardiac Immune / Blood',
    originalLabels: ['Myeloid', '(plus myeloid subset of 25 Blood labels)'],
    markers: ['AIF1', 'CD68', 'CD14', 'C1QA', 'LYVE1', 'FOLR2', 'TIMD4', 'CCR2', 'CD74'],
    sourceCohorts: ['GSE156793', 'GSE183852', 'Cardiac immune cohorts'],
    literatureNote:
      'Includes Wave 1 embryo-seeded TLF+ (TIMD4+ LYVE1+ FOLR2+) resident macrophages and Wave 2 CCR2+ monocyte/DC subsets.',
    citationIds: ['Cao2020', 'Kanemaru2023', 'Farah2024', 'DominguezConde2022']
  },
  {
    index: 29,
    label: 'Lymphoid',
    compartment: 'Hematopoietic & Immune',
    policy: 'Cardiac Immune / Blood',
    originalLabels: ['Lymphoid', 'NK/T-Cells'],
    markers: ['PTPRC', 'NKG7', 'GNLY', 'CD3D', 'CD8A', 'MS4A1', 'IL7R'],
    sourceCohorts: ['GSE156793', 'GSE183852'],
    literatureNote:
      'Parallel common lymphoid progenitor (CLP) branch containing NK, T, and B cells — never place downstream of Inflammatory Macrophages.',
    citationIds: ['Cao2020', 'Koenig2022', 'DominguezConde2022', 'Xu2023CellHint']
  },
  {
    index: 30,
    label: 'Mast',
    compartment: 'Hematopoietic & Immune',
    policy: 'Duplicate Bin (Recommended Merge)',
    originalLabels: ['Mast'],
    markers: ['TPSAB1', 'CPA3', 'KIT', 'HDC', 'MS4A2'],
    sourceCohorts: ['Adult/fetal immune cohorts'],
    literatureNote:
      'Unmerged duplicate label alongside "Mast cell" (#31); merge Mast + Mast cell.',
    citationIds: ['Litvinukova2020', 'DominguezConde2022']
  },
  {
    index: 31,
    label: 'Mast cell',
    compartment: 'Hematopoietic & Immune',
    policy: 'Duplicate Bin (Recommended Merge)',
    originalLabels: ['Mast cell'],
    markers: ['TPSAB1', 'CPA3', 'KIT', 'CMA1'],
    sourceCohorts: ['Immune hematopoiesis / blood compartment'],
    literatureNote:
      'Duplicate label of "Mast" (#30) arising from spelling variance between constituent datasets.',
    citationIds: ['DominguezConde2022', 'Xu2023CellHint']
  },
  {
    index: 32,
    label: 'Blood',
    compartment: 'Hematopoietic & Immune',
    policy: 'Cardiac Immune / Blood',
    originalLabels: ['Blood', '(plus remaining unprinted hematopoietic labels from 25-label blood pool)'],
    markers: ['PTPRC', 'HBA1', 'HBB', 'PF4', 'CD34'],
    sourceCohorts: ['GSE157329 / Blood modules'],
    literatureNote:
      'Coarse intravascular blood compartment aggregating circulating hematopoietic lineages inside non-perfused embryonic heart cavities.',
    citationIds: ['Xu2023Organogenesis', 'Cao2020']
  },
  {
    index: 33,
    label: 'Erythroid',
    compartment: 'Hematopoietic & Immune',
    policy: 'Ambiguous / Ambient QC Flag',
    originalLabels: ['Erythroid'],
    markers: ['HBB', 'HBA1', 'HBA2', 'KLF1', 'ALAS2', 'SPTA1', 'GYPB'],
    sourceCohorts: ['GSE156793', 'GSE106118'],
    literatureNote:
      'Circulating embryonic/fetal erythroblasts and reticulocytes; primary source of ambient hemoglobin mRNA leaking into empty droplets or CM doublets.',
    citationIds: ['Cui2019', 'Cao2020']
  },
  {
    index: 34,
    label: 'Megakaryocytes',
    compartment: 'Hematopoietic & Immune',
    policy: 'Ambiguous / Ambient QC Flag',
    originalLabels: ['Megakaryocytes'],
    markers: ['PF4', 'PPBP', 'ITGA2B', 'GP9', 'TUBB1'],
    sourceCohorts: ['GSE156793', 'Blood compartment'],
    literatureNote:
      'Intravascular platelet/megakaryocyte signal — retain as hematologic flag rather than structural cardiac tissue.',
    citationIds: ['Cao2020', 'Xu2023CellHint']
  },
  {
    index: 35,
    label: 'CLC_IL5RA positive cells',
    compartment: 'Descartes Multi-Organ / QC Flag',
    policy: 'Ambiguous / Ambient QC Flag',
    originalLabels: ['CLC_IL5RA positive cells'],
    markers: ['CLC', 'IL5RA', 'MS4A3', 'TNNT2 (co-detected)', 'MYL3 (co-detected)'],
    sourceCohorts: ['GSE156793 (Cao 2020 Descartes)'],
    literatureNote:
      'Verbatim DESCARTES_FETAL_HEART_CLC_IL5RA_POSITIVE_CELLS signature co-detecting granulocyte/eosinophil-basophil markers (CLC/IL5RA/MS4A3) with cardiac TNNT2/MYL3 — quarantine as putative mixed/doublet population.',
    citationIds: ['Cao2020']
  },

  // 6. Co-Embedded Extracardiac Embryo Lineages (GSE155121 + GSE157329)
  {
    index: 36,
    label: 'Neuromesodermal progenitor (NMP)',
    compartment: 'Co-Embedded Extracardiac Embryo',
    policy: 'Extracardiac / Non-Cardiac Co-Embedding',
    originalLabels: ['NMP'],
    markers: ['TBXT', 'SOX2', 'CDX2', 'WNT3A', 'NKX1-2'],
    sourceCohorts: ['GSE155121 (Zeng 2023)'],
    literatureNote:
      'Caudal bipotent progenitor of spinal cord & somites — NOT the parent of LPM/heart fields (UMAP neighbor artefact in whole-embryo W3-1 embedding).',
    citationIds: ['Zeng2023', 'Rayon2021']
  },
  {
    index: 37,
    label: 'Paraxial mesoderm / Somite',
    compartment: 'Co-Embedded Extracardiac Embryo',
    policy: 'Extracardiac / Non-Cardiac Co-Embedding',
    originalLabels: [
      'Paraxial mesoderm',
      'paraxial mesoderm - head mesenchyme',
      'paraxial mesoderm - somite',
      'Presomitic Mesoderm',
      'Somite'
    ],
    markers: ['TBX6', 'MSGN1', 'MEOX1', 'TCF15', 'FOXC2'],
    sourceCohorts: ['GSE155121 (Zeng 2023)', 'GSE157329 (Xu 2023)'],
    literatureNote:
      'Co-embedded somitogenesis axis forming skeletal muscle, dermis, and axial skeleton — excluded from splanchnic cardiogenic trajectories.',
    citationIds: ['Zeng2023', 'Xu2023Organogenesis']
  },
  {
    index: 38,
    label: 'Intermediate mesoderm',
    compartment: 'Co-Embedded Extracardiac Embryo',
    policy: 'Extracardiac / Non-Cardiac Co-Embedding',
    originalLabels: ['Intermediate Mesoderm', 'IM - renal epithelium (mesenchyme)'],
    markers: ['OSR1', 'PAX2', 'LHX1', 'PAX8', 'WT1'],
    sourceCohorts: ['GSE155121', 'GSE157329'],
    literatureNote:
      'Urogenital/nephrogenic mesoderm sharing WT1 with epicardium — verify PAX2/PAX8 negativity to avoid nephric-epicardial mis-clustering.',
    citationIds: ['Zeng2023', 'Xu2023Organogenesis']
  },
  {
    index: 39,
    label: 'Limb bud mesoderm',
    compartment: 'Co-Embedded Extracardiac Embryo',
    policy: 'Extracardiac / Non-Cardiac Co-Embedding',
    originalLabels: [
      'lateral plate mesoderm - CS12 forelimb',
      'lateral plate mesoderm - CS12 hindlimb',
      'lateral plate mesoderm - CS13-14 forelimb',
      'lateral plate mesoderm - CS13-14 hindlimb',
      'lateral plate mesoderm - CS15-16 forelimb',
      'lateral plate mesoderm - CS15-16 hindlimb'
    ],
    markers: ['PRRX1', 'PRRX2', 'MSX1', 'TBX5 (forelimb)', 'TBX4 (hindlimb)', 'FGF10'],
    sourceCohorts: ['GSE157329 (Xu 2023)'],
    literatureNote:
      'Somatic LPM appendicular limb bud lineage sharing TBX5/FGF10 expression with cardiac FHF/SHF in low-dimensional embeddings.',
    citationIds: ['Xu2023Organogenesis']
  },
  {
    index: 40,
    label: 'Notochord',
    compartment: 'Co-Embedded Extracardiac Embryo',
    policy: 'Extracardiac / Non-Cardiac Co-Embedding',
    originalLabels: ['Notochord'],
    markers: ['TBXT', 'NOTO', 'FOXA2', 'SHH', 'CHRD', 'KRT8'],
    sourceCohorts: ['GSE155121', 'GSE157329'],
    literatureNote:
      'Axial chordamesoderm organizer signaling embryo left-right and dorsoventral patterning; strictly non-cardiac.',
    citationIds: ['Zeng2023', 'Xu2023Organogenesis']
  },
  {
    index: 41,
    label: 'Myoblast / Muscle progenitor',
    compartment: 'Co-Embedded Extracardiac Embryo',
    policy: 'Extracardiac / Non-Cardiac Co-Embedding',
    originalLabels: [
      'Myoblast 1',
      'Myoblast 2',
      'Myoblast 3',
      'Myoblast 4',
      'Myoblast 5',
      'Myoblast 6',
      'Myoblast 7',
      'Myocyte Progenitor'
    ],
    markers: ['PAX3', 'PAX7', 'MYOD1', 'MYF5', 'MYOG', 'DES'],
    sourceCohorts: ['Embryonic mesoderm / skeletal myogenesis reference'],
    literatureNote:
      'Paraxial/somitic & pharyngeal skeletal muscle lineage co-embedded near CMs via shared contractile sarcomere (ACTA1/DES/TTN) programs.',
    citationIds: ['Xu2023Organogenesis', 'Zeng2023']
  },
  {
    index: 42,
    label: 'Chondroblast',
    compartment: 'Co-Embedded Extracardiac Embryo',
    policy: 'Extracardiac / Non-Cardiac Co-Embedding',
    originalLabels: [
      'Chondroblast 1',
      'Chondroblast 2',
      'Chondroblast 3',
      'Chondroblast 4',
      'Chondroblast 5'
    ],
    markers: ['SOX9', 'SOX5', 'SOX6', 'COL2A1', 'ACAN', 'MATN3'],
    sourceCohorts: ['Skeletal / mesoderm reference'],
    literatureNote:
      'Cartilage progenitors sharing SOX9 with cardiac valve VICs, cleanly distinguished from heart valves by high COL2A1 + ACAN expression.',
    citationIds: ['Xu2023Organogenesis', 'Hu2023']
  },
  {
    index: 43,
    label: 'Osteoblast',
    compartment: 'Co-Embedded Extracardiac Embryo',
    policy: 'Extracardiac / Non-Cardiac Co-Embedding',
    originalLabels: ['Osteoblast 1', 'Osteoblast 2'],
    markers: ['RUNX2', 'SP7', 'BGLAP', 'SPP1', 'IBSP', 'ALPL'],
    sourceCohorts: ['Skeletal / mesoderm reference'],
    literatureNote:
      'Extracardiac ossifying skeletal progenitors co-embedded through shared fibrillar COL1A1/2 ECM gene variance.',
    citationIds: ['Xu2023Organogenesis', 'Hu2023']
  },
  {
    index: 44,
    label: 'Hepatic stellate cell',
    compartment: 'Co-Embedded Extracardiac Embryo',
    policy: 'Extracardiac / Non-Cardiac Co-Embedding',
    originalLabels: ['lateral plate mesoderm - splanchnic LPM - hepatic stellate cell'],
    markers: ['TBX3', 'FOXD1', 'RELN', 'DCN', 'COL1A1', 'PDGFRB', 'PDGFRA'],
    sourceCohorts: ['GSE157329 (Xu 2023)'],
    literatureNote:
      'Septum transversum-derived perisinusoidal liver mesenchyme; neighbors cardiac pericytes and fibroblasts inside splanchnic LPM space.',
    citationIds: ['Xu2023Organogenesis']
  },
  {
    index: 45,
    label: 'Endoderm / Gut',
    compartment: 'Co-Embedded Extracardiac Embryo',
    policy: 'Extracardiac / Non-Cardiac Co-Embedding',
    originalLabels: ['Endoderm', 'Intestine'],
    markers: ['FOXA2', 'SOX17', 'EPCAM', 'CDX2', 'CDH1'],
    sourceCohorts: ['GSE155121', 'GSE157329'],
    literatureNote:
      'Endodermal / intestinal lineage co-sampled in early whole-embryo preparations; remove from cardiac mesoderm trajectories.',
    citationIds: ['Zeng2023', 'Xu2023Organogenesis']
  },
  {
    index: 46,
    label: 'Epithelium',
    compartment: 'Co-Embedded Extracardiac Embryo',
    policy: 'Extracardiac / Non-Cardiac Co-Embedding',
    originalLabels: ['Epithelium'],
    markers: ['EPCAM', 'CDH1', 'KRT8', 'KRT18', 'CLDN4'],
    sourceCohorts: ['Whole-embryo / non-cardiac co-embeddings'],
    literatureNote:
      'General surface/mucosal epithelium (distinct from WT1+ UPK3B+ cardiac epicardium/mesothelium).',
    citationIds: ['Xu2023Organogenesis', 'Cao2020']
  },

  // 7. Remaining Descartes Multi-Organ / Cross-Tissue Clusters
  {
    index: 47,
    label: 'ELF3_AGBL2 positive cells',
    compartment: 'Descartes Multi-Organ / QC Flag',
    policy: 'Ambiguous / Ambient QC Flag',
    originalLabels: ['ELF3_AGBL2 positive cells'],
    variantSpellings: ['DLX5_AGBL2 positive cells'],
    markers: ['ELF3', 'AGBL2', 'PLN (co-detected)', 'MYL2 (co-detected)', 'SFTPB (ambient/epithelial)'],
    sourceCohorts: ['GSE156793 (Cao 2020 Descartes)'],
    literatureNote:
      'Confirmed official spelling in R & MSigDB C8 (DESCARTES_FETAL_HEART_ELF3_AGBL2_POSITIVE_CELLS, not DLX5_AGBL2). Co-expresses CM and pulmonary/epithelial signals — quarantine in QC mode.',
    citationIds: ['Cao2020']
  },
  {
    index: 48,
    label: 'SATB2_LRRC7 positive cells',
    compartment: 'Descartes Multi-Organ / QC Flag',
    policy: 'Ambiguous / Ambient QC Flag',
    originalLabels: ['SATB2_LRRC7 positive cells'],
    variantSpellings: ['SATB2_LRRC1 positive cells'],
    markers: ['SATB2', 'LRRC7', 'FOXG1', 'NEUROD2', 'GRIN2B'],
    sourceCohorts: ['GSE156793 (Cao 2020 Descartes)'],
    literatureNote:
      'Confirmed official Descartes marker pair is SATB2_LRRC7 (DESCARTES_FETAL_HEART_SATB2_LRRC7_POSITIVE_CELLS, not LRRC1). Enriched for neural-like transcripts (FOXG1/NEUROD2); quarantine from cardiac parenchymal lineages.',
    citationIds: ['Cao2020']
  }
];
