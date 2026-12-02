/**
 * Literature-curated cell-type registry closing every temporal & lineage gap from
 * human fertilization (Day 0) -> gastrulation -> heart fields -> fetal -> infant -> adult,
 * alongside cardiac conduction, coronary, lymphatic, neural crest, and hematopoietic states
 * omitted from the 48-type Harmony table.
 */

export type LifecycleEpochId =
  | 'preimplantation'
  | 'gastrulation_cs7'
  | 'heart_fields_fetal'
  | 'conduction_vascular_nc'
  | 'postnatal_maturation'
  | 'hematopoietic_immune';

export interface DevelopmentalEpoch {
  id: LifecycleEpochId;
  order: number;
  title: string;
  window: string;
  datasetCoverage: 'Curated Gap Fill (Not in Local 6-Cohort RDS)' | 'Partial Overlap (W3+ / Postnatal)' | 'Well Covered Locally';
  sourceSummary: string;
  accentColor: string;
  citationIds: string[];
}

export interface CuratedMissingCellType {
  id: string;
  label: string;
  epochId: LifecycleEpochId;
  stageWindow: string;
  gapReason:
    | 'Temporal Gap (Day 0–7 Pre-implantation)'
    | 'Temporal Gap (CS7 Day 16–19 Gastrula & Crescent)'
    | 'Temporal Gap (W26–Infant Postnatal Transition)'
    | 'Missing Subtype Resolution in 48-Type Harmony Bin'
    | 'Unprinted Hematopoietic / Blood Subtype Reference';
  canonicalMarkers: string[];
  biologicalRole: string;
  referenceCohort: string;
  citationIds: string[];
}

export const GLOBAL_DEVELOPMENTAL_EPOCHS: DevelopmentalEpoch[] = [
  {
    id: 'preimplantation',
    order: 1,
    title: 'Fertilization & Blastocyst',
    window: 'Day 0 – Day 7 (E1–E7)',
    datasetCoverage: 'Curated Gap Fill (Not in Local 6-Cohort RDS)',
    sourceSummary: 'Petropoulos et al., 2016 (E-MTAB-3929, 1,529 cells): Morula, E5.mid intermediate, EPI, PrE, TE',
    accentColor: '#38bdf8',
    citationIds: ['Petropoulos2016']
  },
  {
    id: 'gastrulation_cs7',
    order: 2,
    title: 'CS7 Gastrula & Heart Crescent',
    window: 'Day 14 – Day 25 (W2–W3.5)',
    datasetCoverage: 'Partial Overlap (W3+ / Postnatal)',
    sourceSummary: 'Tyser et al., 2021 (E-MTAB-9388, 1,195 CS7 cells) + GSE155121 W3 ProMeso',
    accentColor: '#818cf8',
    citationIds: ['Tyser2021', 'Zeng2023', 'Asp2019']
  },
  {
    id: 'heart_fields_fetal',
    order: 3,
    title: 'Heart Tube, Chambers & Valves',
    window: 'W4 – W25 (CS12–T2)',
    datasetCoverage: 'Well Covered Locally',
    sourceSummary: 'GSE157329 (CS12–16) + GSE106118 (5W–25W RNA velocity) + GSE156793 (Descartes)',
    accentColor: '#f43f5e',
    citationIds: ['Xu2023Organogenesis', 'Cui2019', 'Cao2020', 'Farah2024', 'Lazar2025']
  },
  {
    id: 'conduction_vascular_nc',
    order: 4,
    title: 'Conduction, Lymphatics & Neural Crest',
    window: 'W5 – Adult',
    datasetCoverage: 'Partial Overlap (W3+ / Postnatal)',
    sourceSummary: 'AVN, His-Purkinje, Lymphatic EC, Venous/Capillary EC, Schwann & Autonomic Neurons',
    accentColor: '#10b981',
    citationIds: ['Kanemaru2023', 'Litvinukova2020', 'Farah2024', 'Lazar2025']
  },
  {
    id: 'postnatal_maturation',
    order: 5,
    title: 'Neonatal, Pediatric & Adult Switch',
    window: 'W26 – Birth – Adult / DCM',
    datasetCoverage: 'Partial Overlap (W3+ / Postnatal)',
    sourceSummary: 'Sim et al., 2021 (Circulation postnatal PGR switch) + GSE183852 (27 donor + 18 DCM)',
    accentColor: '#f59e0b',
    citationIds: ['Sim2021', 'Koenig2022', 'Litvinukova2020']
  },
  {
    id: 'hematopoietic_immune',
    order: 6,
    title: 'Two-Wave Hematopoietic & Immune Pool',
    window: 'W4 – Adult (25-Label Blood Set)',
    datasetCoverage: 'Partial Overlap (W3+ / Postnatal)',
    sourceSummary: 'Popescu et al., 2019 (fetal liver HSC/MPP) + CellTypist (Dominguez Conde 2022)',
    accentColor: '#a855f7',
    citationIds: ['Popescu2019', 'DominguezConde2022', 'Kanemaru2023']
  }
];

export const CURATED_MISSING_CELL_TYPES: CuratedMissingCellType[] = [
  // Epoch 1: Pre-implantation (Day 0–7)
  {
    id: 'miss-zygote-morula',
    label: 'Zygote, Cleavage Blastomere & Morula (E1–E4)',
    epochId: 'preimplantation',
    stageWindow: 'Day 1 – Day 4 (Pre-compaction)',
    gapReason: 'Temporal Gap (Day 0–7 Pre-implantation)',
    canonicalMarkers: ['ARGFX', 'POU5F1', 'NANOG', 'KLF4', 'KLF17', 'PRDM14'],
    biologicalRole: 'Embryonic genome activation (EGA) and totipotent/pre-lineage blastomeres prior to blastocyst cavitation.',
    referenceCohort: 'E-MTAB-3929 (Petropoulos et al., 2016)',
    citationIds: ['Petropoulos2016']
  },
  {
    id: 'miss-e5-prelineage',
    label: 'E5.mid Co-Expression Intermediate Blastocyst',
    epochId: 'preimplantation',
    stageWindow: 'Day 5 (Mid-Blastocyst)',
    gapReason: 'Temporal Gap (Day 0–7 Pre-implantation)',
    canonicalMarkers: ['POU5F1', 'SOX2', 'CDX2', 'TBX3', 'GATA3'],
    biologicalRole: 'Human-specific transient pre-lineage state simultaneously expressing ICM and trophectoderm factors before bifurcation.',
    referenceCohort: 'E-MTAB-3929 (Petropoulos et al., 2016)',
    citationIds: ['Petropoulos2016']
  },
  {
    id: 'miss-icm-epi-pre',
    label: 'Pre-implantation Epiblast (EPI)',
    epochId: 'preimplantation',
    stageWindow: 'Day 5.late – Day 7',
    gapReason: 'Temporal Gap (Day 0–7 Pre-implantation)',
    canonicalMarkers: ['NANOG', 'SOX2', 'POU5F1', 'ARGFX', 'DNMT3L', 'ZFP42'],
    biologicalRole: 'Naive pluripotent core giving rise to the entire embryo proper including anterior primitive streak and cardiogenic mesoderm.',
    referenceCohort: 'E-MTAB-3929 (Petropoulos et al., 2016)',
    citationIds: ['Petropoulos2016']
  },
  {
    id: 'miss-hypoblast-pre',
    label: 'Primitive Endoderm / Hypoblast (PrE)',
    epochId: 'preimplantation',
    stageWindow: 'Day 5.late – Day 7',
    gapReason: 'Temporal Gap (Day 0–7 Pre-implantation)',
    canonicalMarkers: ['GATA4', 'GATA6', 'SOX17', 'PDGFRA', 'COL4A1', 'LAMB1'],
    biologicalRole: 'Extraembryonic hypoblast/yolk-sac endoderm; secretes NODAL/BMP antagonism required later to induce anterior heart fields.',
    referenceCohort: 'E-MTAB-3929 (Petropoulos et al., 2016)',
    citationIds: ['Petropoulos2016']
  },
  {
    id: 'miss-trophectoderm',
    label: 'Trophectoderm (TE — Extraembryonic Scaffold)',
    epochId: 'preimplantation',
    stageWindow: 'Day 5.late – Day 7',
    gapReason: 'Temporal Gap (Day 0–7 Pre-implantation)',
    canonicalMarkers: ['CDX2', 'GATA2', 'GATA3', 'TEAD4', 'KRT18', 'DAB2'],
    biologicalRole: 'Outer blastocyst epithelium forming placental cytotrophoblast/syncytiotrophoblast (extraembryonic exclusion root).',
    referenceCohort: 'E-MTAB-3929 (Petropoulos et al., 2016)',
    citationIds: ['Petropoulos2016']
  },

  // Epoch 2: CS7 Gastrulation & First Heart Field
  {
    id: 'miss-cs7-epiblast-ps',
    label: 'CS7 Epiblast & Primitive Streak (PS)',
    epochId: 'gastrulation_cs7',
    stageWindow: 'Day 14 – Day 19 (CS7)',
    gapReason: 'Temporal Gap (CS7 Day 16–19 Gastrula & Crescent)',
    canonicalMarkers: ['POU5F1', 'NANOG', 'TBXT', 'EOMES', 'MIXL1', 'NODAL', 'FST'],
    biologicalRole: 'Post-implantation primed epiblast undergoing EMT through the anterior primitive streak to initiate mesoderm.',
    referenceCohort: 'E-MTAB-9388 (Tyser et al., 2021)',
    citationIds: ['Tyser2021']
  },
  {
    id: 'miss-cs7-emergent-meso',
    label: 'Nascent, Emergent & Advanced Cardiogenic Mesoderm',
    epochId: 'gastrulation_cs7',
    stageWindow: 'Day 16 – Day 20 (CS7–CS8)',
    gapReason: 'Temporal Gap (CS7 Day 16–19 Gastrula & Crescent)',
    canonicalMarkers: ['MESP1', 'EOMES', 'MIXL1', 'KDR', 'PDGFRA', 'APLNR'],
    biologicalRole: 'Sequential ingression states from Primitive Streak -> Nascent/Emergent -> Advanced lateral mesoderm seeding the cardiac crescent.',
    referenceCohort: 'E-MTAB-9388 (Tyser et al., 2021)',
    citationIds: ['Tyser2021', 'Asp2019']
  },
  {
    id: 'miss-cs7-hep',
    label: 'Hemato-Endothelial Progenitor (HEP, CS7)',
    epochId: 'gastrulation_cs7',
    stageWindow: 'Day 16 – Day 22 (CS7–CS9)',
    gapReason: 'Temporal Gap (CS7 Day 16–19 Gastrula & Crescent)',
    canonicalMarkers: ['KDR', 'ETV2', 'TAL1', 'CDH5', 'CD34', 'ERG'],
    biologicalRole: 'Bipotent angioblast/hematopoietic trunk seeding both primitive yolk-sac EMPs and early endocardial cords.',
    referenceCohort: 'E-MTAB-9388 (Tyser et al., 2021)',
    citationIds: ['Tyser2021', 'Popescu2019']
  },
  {
    id: 'miss-fhf-crescent',
    label: 'First Heart Field (FHF) / Linear Heart Tube Progenitor',
    epochId: 'gastrulation_cs7',
    stageWindow: 'Day 18 – Day 26 (CS8–CS11)',
    gapReason: 'Missing Subtype Resolution in 48-Type Harmony Bin',
    canonicalMarkers: ['TBX5', 'HAND1', 'NKX2-5', 'GATA4', 'HCN4'],
    biologicalRole: 'Missing as a distinct bin alongside SHF in the 48-type Harmony taxonomy; builds the LV, parts of atria, and early tube.',
    referenceCohort: 'Asp et al., 2019; Tyser et al., 2021; Xu et al., 2023',
    citationIds: ['Asp2019', 'Tyser2021', 'Xu2023Organogenesis']
  },

  // Epoch 4: Specialized Conduction, Chamber, Vascular & Neural Crest
  {
    id: 'miss-avn-pcell',
    label: 'Atrioventricular Node (AVN) & His-Bundle P-Cell',
    epochId: 'conduction_vascular_nc',
    stageWindow: 'W6 – Adult',
    gapReason: 'Missing Subtype Resolution in 48-Type Harmony Bin',
    canonicalMarkers: ['TBX3', 'HCN4', 'CACNA1G', 'BMP2', 'GJD3'],
    biologicalRole: 'Central conduction pacemaker distinct from SAN (SHOX2-low vs SAN SHOX2+ TBX18+); separated via Kanemaru et al. (2023).',
    referenceCohort: 'Human Cardiac Niches Atlas (Kanemaru et al., 2023)',
    citationIds: ['Kanemaru2023', 'Lazar2025']
  },
  {
    id: 'miss-purkinje',
    label: 'Ventricular Purkinje Fiber Conduction CM',
    epochId: 'conduction_vascular_nc',
    stageWindow: 'W8 – Adult',
    gapReason: 'Missing Subtype Resolution in 48-Type Harmony Bin',
    canonicalMarkers: ['CNTN2', 'IRX3', 'IRX5', 'GJA5', 'SCN5A', 'KCNH7'],
    biologicalRole: 'Sub-endocardial rapid-conduction cardiomyocytes activating ventricular apex-to-base contraction.',
    referenceCohort: 'Kanemaru et al., 2023; GSE106118 (KCNH7 #13)',
    citationIds: ['Kanemaru2023', 'Lazar2025', 'Cui2019']
  },
  {
    id: 'miss-compact-trabecular',
    label: 'Compact (HEY2+) vs Trabecular (IRX3+ NPPA+) Ventricular CM',
    epochId: 'heart_fields_fetal',
    stageWindow: 'W5 – Adult',
    gapReason: 'Missing Subtype Resolution in 48-Type Harmony Bin',
    canonicalMarkers: ['HEY2', 'MYCN', 'MYL2', 'IRX3', 'NPPA', 'BMP10'],
    biologicalRole: 'Resolves outer compact myocardial wall thickening (HEY2+ MYCN+) from inner trabeculated endocardial-signaled ridges.',
    referenceCohort: 'Asp et al., 2019; Farah et al., 2024',
    citationIds: ['Asp2019', 'Farah2024']
  },
  {
    id: 'miss-lymphatic-ec',
    label: 'Cardiac Lymphatic Endothelial Cell (PROX1+ FLT4+)',
    epochId: 'conduction_vascular_nc',
    stageWindow: 'W6.5 – Adult',
    gapReason: 'Missing Subtype Resolution in 48-Type Harmony Bin',
    canonicalMarkers: ['PROX1', 'FLT4', 'PDPN', 'CCL21', 'LYVE1', 'NRP2'],
    biologicalRole: 'Absorbed into generic Endothelial cell in 48-type bin; emerges from venous/paracardiac sprouting (~W6–7+).',
    referenceCohort: 'Litviňuková et al., 2020; Kanemaru et al., 2023',
    citationIds: ['Litvinukova2020', 'Kanemaru2023']
  },
  {
    id: 'miss-capillary-venous-ec',
    label: 'Coronary Capillary (RGCC+ CA4+) & Venous (ACKR1+) EC',
    epochId: 'conduction_vascular_nc',
    stageWindow: 'W5 – Adult',
    gapReason: 'Missing Subtype Resolution in 48-Type Harmony Bin',
    canonicalMarkers: ['RGCC', 'CA4', 'APLNR', 'ACKR1', 'EPHB4', 'NR2F2'],
    biologicalRole: 'Paired microvascular exchange & venular beds complementary to Arterial endothelium in the 48-type Harmony table.',
    referenceCohort: 'Litviňuková et al., 2020; Kanemaru et al., 2023',
    citationIds: ['Litvinukova2020', 'Kanemaru2023']
  },
  {
    id: 'miss-nc-schwann-neuron',
    label: 'Cardiac Neural Crest Schwann / Glia & Autonomic Neuron',
    epochId: 'conduction_vascular_nc',
    stageWindow: 'W4 – Adult',
    gapReason: 'Missing Subtype Resolution in 48-Type Harmony Bin',
    canonicalMarkers: ['SOX10', 'PLP1', 'CDH19', 'MPZ', 'TUBB3', 'PHOX2B', 'TH'],
    biologicalRole: 'Absent as an explicit cluster in the 48-type list yet recovered cleanly in 80-state sub-clustering & GSE106118 (CDH19 #92); ectodermal neural crest lineage.',
    referenceCohort: 'Farah et al., 2024; Lázár et al., 2025; Cui et al., 2019',
    citationIds: ['Farah2024', 'Lazar2025', 'Cui2019']
  },

  // Epoch 5: Postnatal / Pediatric Maturation (W26 -> Infant -> Adult)
  {
    id: 'miss-postnatal-maturing-cm',
    label: 'Neonatal / Pediatric Maturing CM & Fibroblast (PGR Switch)',
    epochId: 'postnatal_maturation',
    stageWindow: 'Birth (0 yr) – 18 yr',
    gapReason: 'Temporal Gap (W26–Infant Postnatal Transition)',
    canonicalMarkers: ['TNNI3', 'TCAP', 'PPARA', 'CPT1B', 'CKMT2', 'PGR'],
    biologicalRole: 'Executes perinatal fetal-to-adult isoform replacement (TNNI1->TNNI3), oxidative fatty-acid switch, binucleation, and progesterone-mediated maturation.',
    referenceCohort: 'Sim et al., 2021 (Circulation, PMID 33682422)',
    citationIds: ['Sim2021', 'Litvinukova2020', 'Koenig2022']
  },

  // Epoch 6: Remaining 18+ Missing Hematopoietic / Blood Subtype References
  {
    id: 'miss-blood-hsc-emp',
    label: 'Yolk-Sac EMP & Fetal Liver HSC / MPP (CD34+ HLF+)',
    epochId: 'hematopoietic_immune',
    stageWindow: 'W4 – W20 (Blood Pool)',
    gapReason: 'Unprinted Hematopoietic / Blood Subtype Reference',
    canonicalMarkers: ['CD34', 'SPINK2', 'HLF', 'MLLT3', 'KIT'],
    biologicalRole: 'Multipotent intravascular progenitors seeded from fetal liver circulation inside embryonic cardiac chambers.',
    referenceCohort: 'Popescu et al., 2019 (Nature, PMID 31597962)',
    citationIds: ['Popescu2019']
  },
  {
    id: 'miss-blood-tlf-vs-ccr2',
    label: 'TLF+ Resident Macrophage vs CCR2+ Inflammatory Monocyte',
    epochId: 'hematopoietic_immune',
    stageWindow: 'W5 – Adult (Blood Pool)',
    gapReason: 'Unprinted Hematopoietic / Blood Subtype Reference',
    canonicalMarkers: ['TIMD4', 'LYVE1', 'FOLR2', 'MRC1', 'CCR2', 'CD14', 'S100A8'],
    biologicalRole: 'Separates Wave 1 self-renewing conduction-niche macrophages (TLF+) from Wave 2 bone-marrow monocyte/macrophages (CCR2+).',
    referenceCohort: 'Farah et al., 2024; Kanemaru et al., 2023; Popescu et al., 2019',
    citationIds: ['Farah2024', 'Kanemaru2023', 'Popescu2019']
  },
  {
    id: 'miss-blood-dcs-neutrophil',
    label: 'cDC1 (CLEC9A+), cDC2 (CD1C+), pDC (LILRA4+) & Neutrophil',
    epochId: 'hematopoietic_immune',
    stageWindow: 'W7 – Adult (Blood Pool)',
    gapReason: 'Unprinted Hematopoietic / Blood Subtype Reference',
    canonicalMarkers: ['CLEC9A', 'XCR1', 'CD1C', 'FCER1A', 'LILRA4', 'ELANE', 'CSF3R'],
    biologicalRole: 'Granulocytic & antigen-presenting myeloid branches curated from CellTypist & fetal hematopoiesis atlases.',
    referenceCohort: 'Domínguez Conde et al., 2022; Popescu et al., 2019',
    citationIds: ['DominguezConde2022', 'Popescu2019']
  },
  {
    id: 'miss-blood-lymphoid-subtypes',
    label: 'CD4+ T, CD8+ T, Treg (FOXP3+), NK, ILC, B (MS4A1+) & Plasma',
    epochId: 'hematopoietic_immune',
    stageWindow: 'W8 – Adult (Blood Pool)',
    gapReason: 'Unprinted Hematopoietic / Blood Subtype Reference',
    canonicalMarkers: ['CD3D', 'CD4', 'CD8A', 'FOXP3', 'NKG7', 'GNLY', 'MS4A1', 'MZB1'],
    biologicalRole: 'Full CLP lymphoid sub-hierarchy reconciling Immune / Immune Cell / Lymphoid / NK/T-Cells in the 25-label blood pool.',
    referenceCohort: 'Domínguez Conde et al., 2022; Litviňuková et al., 2020; Popescu et al., 2019',
    citationIds: ['DominguezConde2022', 'Litvinukova2020', 'Popescu2019']
  }
];
