/**
 * Curated, peer-reviewed knowledge base for the Human Heart Development Single-Cell Atlas.
 *
 * Every biological lineage, cell state, anatomical compartment, pipeline step, and citation
 * is tallied against primary developmental/adult cardiac literature and workspace datasets.
 */

export interface Citation {
  id: string;
  shortLabel: string;
  authors: string;
  year: number;
  title: string;
  journal: string;
  doi: string;
  pmid?: string;
  geo?: string;
  role: string;
}

export const CITATIONS: Record<string, Citation> = {
  Cui2019: {
    id: 'Cui2019',
    shortLabel: 'Cui et al., 2019',
    authors: 'Cui Y, Zheng Y, Liu X, Yan L, Fan X, Yong J, Tang F, et al.',
    year: 2019,
    title: 'Single-Cell Transcriptional Landscape of the Developing Human Heart',
    journal: 'Cell Reports 26(7), 1934–1950.e5',
    doi: '10.1016/j.celrep.2019.01.079',
    pmid: '30759401',
    geo: 'GSE106118',
    role: 'Primary 5W–25W human fetal heart scRNA-seq cohort (98 STRT-seq plates, 13 anatomical regions)'
  },
  Zeng2023: {
    id: 'Zeng2023',
    shortLabel: 'Zeng et al., 2023',
    authors: 'Zeng B, Liu Z, Lu Y, Zhong S, Wu Q, Wang X, et al.',
    year: 2023,
    title: 'Transcriptomic profiling of human embryonic brain and early mesoderm development',
    journal: 'Cell Stem Cell 30(6), 850–866',
    doi: '10.1016/j.stem.2023.05.005',
    pmid: '37315579',
    geo: 'GSE155121',
    role: 'W3–W12 human gastrulation & early embryo reference (ProMeso, LPM, NMP)'
  },
  Rayon2021: {
    id: 'Rayon2021',
    shortLabel: 'Rayon et al., 2021',
    authors: 'Rayon T, Maizels RJ, Barrington C, Briscoe J',
    year: 2021,
    title: 'Single-cell transcriptome profiling of the human developing spinal cord',
    journal: 'Development 148(15), dev199711',
    doi: '10.1242/dev.199711',
    geo: 'GSE171892',
    role: 'Human developing spinal cord benchmark (corrected separation from GSE155121)'
  },
  Xu2023Organogenesis: {
    id: 'Xu2023Organogenesis',
    shortLabel: 'Xu et al., 2023 (Nat Cell Biol)',
    authors: 'Xu Y, Zhang T, Zhou Q, Hu M, Qi Y, Xue Y, Bao Z, Shi W',
    year: 2023,
    title: 'A single-cell transcriptome atlas profiles early organogenesis in human embryos',
    journal: 'Nature Cell Biology 25(4), 604–615',
    doi: '10.1038/s41556-023-01108-w',
    pmid: '36928764',
    geo: 'GSE157329',
    role: 'CS12–CS16 human organogenesis reference (splanchnic LPM, SHF, SAN, AVC, EPDC)'
  },
  Koenig2022: {
    id: 'Koenig2022',
    shortLabel: 'Koenig et al., 2022',
    authors: 'Koenig AL, Shchukina I, Amrute J, Artyomov MN, Lavine KJ, et al.',
    year: 2022,
    title: 'Single-cell transcriptomics reveals cell-type-specific diversification in human heart failure',
    journal: 'Nature Cardiovascular Research 1(3), 263–280',
    doi: '10.1038/s44161-022-00028-6',
    geo: 'GSE183852',
    role: '45 postnatal/adult human donor (n=27) & DCM (n=18) hearts (relabeled from fetal)'
  },
  Asp2019: {
    id: 'Asp2019',
    shortLabel: 'Asp et al., 2019',
    authors: 'Asp M, Giacomello S, Larsson L, Wu C, Lundeberg J, et al.',
    year: 2019,
    title: 'A Spatiotemporal Organ-Wide Gene Expression and Cell Atlas of the Developing Human Heart',
    journal: 'Cell 179(7), 1647–1660.e19',
    doi: '10.1016/j.cell.2019.11.025',
    role: 'First-trimester spatial + scRNA-seq map (4.5–9 PCW) validating NPR3+ endocardium & chamber domains'
  },
  Litvinukova2020: {
    id: 'Litvinukova2020',
    shortLabel: 'Litviňuková et al., 2020',
    authors: 'Litviňuková M, Talavera-López C, Maatz H, Reichart D, Teichmann SA, et al.',
    year: 2020,
    title: 'Cells of the adult human heart',
    journal: 'Nature 588, 466–472',
    doi: '10.1038/s41586-020-2797-4',
    role: 'Adult 6-region cardiac reference defining KCNJ8+ABCC9+ pericytes, PI16+ FBs & MYH6/MYH7 asymmetry'
  },
  KnightSchrijver2022: {
    id: 'KnightSchrijver2022',
    shortLabel: 'Knight-Schrijver et al., 2022',
    authors: 'Knight-Schrijver VR, Davaapil H, Bayraktar S, Sinha S, et al.',
    year: 2022,
    title: 'A single-cell comparison of adult and fetal human epicardium defines age-associated changes',
    journal: 'Nature Cardiovascular Research 1, 1215–1229',
    doi: '10.1038/s44161-022-00183-w',
    geo: 'GSE216019',
    role: 'Fetal vs adult UPK3B+MSLN+WT1+ epicardium and EPDC transition programs'
  },
  Kanemaru2023: {
    id: 'Kanemaru2023',
    shortLabel: 'Kanemaru et al., 2023',
    authors: 'Kanemaru K, Cranley J, Muraro D, Miranda AMA, Teichmann SA, et al.',
    year: 2023,
    title: 'Spatially resolved multiomics of human cardiac niches',
    journal: 'Nature 619, 801–810',
    doi: '10.1038/s41586-023-06311-1',
    role: 'Human cardiac conduction system (SAN/AVN) and spatially resolved immune/stromal niches'
  },
  Farah2024: {
    id: 'Farah2024',
    shortLabel: 'Farah et al., 2024',
    authors: 'Farah EN, Hu RK, Kern C, Zhang Q, Evans SM, Chi NC, Zhu Q, et al.',
    year: 2024,
    title: 'Spatially organized cellular communities form the developing human heart',
    journal: 'Nature 627, 854–864',
    doi: '10.1038/s41586-024-07171-z',
    role: 'Single-cell + MERFISH 9–16 PCW human fetal heart spatial organization & neural crest niches'
  },
  Lazar2025: {
    id: 'Lazar2025',
    shortLabel: 'Lázár et al., 2025',
    authors: 'Lázár E, et al.',
    year: 2025,
    title: 'Spatiotemporal dissection of human first-trimester heart development',
    journal: 'Nature Genetics',
    doi: '10.1038/s41588-025-02352-6',
    role: 'First-trimester chromaffin/neural crest, conduction and outflow tract differentiation trajectories'
  },
  Kaminow2021: {
    id: 'Kaminow2021',
    shortLabel: 'Kaminow et al., 2021',
    authors: 'Kaminow B, Yunusov D, Dobin A',
    year: 2021,
    title: 'STARsolo: accurate, fast and versatile single-cell RNA-seq data quantification',
    journal: 'bioRxiv',
    doi: '10.1101/2021.05.05.442755',
    role: 'Spliced/unspliced UMI quantification from 98 GSE106118 STRT-seq SRA runs (v2.7.11b)'
  },
  Bergen2020: {
    id: 'Bergen2020',
    shortLabel: 'Bergen et al., 2020',
    authors: 'Bergen V, Lange M, Peidli S, Wolf FA, Theis FJ',
    year: 2020,
    title: 'Generalizing RNA velocity to transient cell states through dynamical modeling',
    journal: 'Nature Biotechnology 38, 1408–1414',
    doi: '10.1038/s41587-020-0591-3',
    role: 'scVelo dynamical RNA velocity, likelihood scoring (top 100 drivers), and latent time'
  },
  LaManno2018: {
    id: 'LaManno2018',
    shortLabel: 'La Manno et al., 2018',
    authors: 'La Manno G, Soldatov R, Zeisel A, Linnarsson S, Kharchenko PV, et al.',
    year: 2018,
    title: 'RNA velocity of single cells',
    journal: 'Nature 560, 494–498',
    doi: '10.1038/s41586-018-0414-6',
    role: 'Foundational spliced/unspliced transcriptional dynamics formulation'
  },
  Hao2024: {
    id: 'Hao2024',
    shortLabel: 'Hao et al., 2024',
    authors: 'Hao Y, Stuart T, Kowalski MH, Choudhary S, Satija R, et al.',
    year: 2024,
    title: 'Dictionary learning for integrative, multimodal and scalable single-cell analysis (Seurat v5)',
    journal: 'Nature Biotechnology 42, 293–304',
    doi: '10.1038/s41587-023-01767-y',
    role: 'Single-cell object preprocessing, variable features, and normalization workflow'
  },
  Korsunsky2019: {
    id: 'Korsunsky2019',
    shortLabel: 'Korsunsky et al., 2019',
    authors: 'Korsunsky I, Millard N, Fan J, Slowikowski K, Raychaudhuri S, et al.',
    year: 2019,
    title: 'Fast, sensitive and accurate integration of single-cell data with Harmony',
    journal: 'Nature Methods 16, 1289–1296',
    doi: '10.1038/s41592-019-0619-0',
    role: '50D SVD batch integration across 1,332,765 cells and 6 cardiac datasets (max_iter=15)'
  },
  Becht2019: {
    id: 'Becht2019',
    shortLabel: 'Becht et al., 2019',
    authors: 'Becht E, McInnes L, Healy J, Ginhoux F, Newell EW, et al.',
    year: 2019,
    title: 'Dimensionality reduction for visualizing single-cell data using UMAP',
    journal: 'Nature Biotechnology 37, 38–44',
    doi: '10.1038/nbt.4314',
    role: 'Manifold embedding (uwot cosine distance, n_neighbors=30, min_dist=0.3)'
  },
  Cao2020: {
    id: 'Cao2020',
    shortLabel: 'Cao et al., 2020 (Science)',
    authors: 'Cao J, O’Day DR, Pliner HA, Trapnell C, Shendure J, et al.',
    year: 2020,
    title: 'A human cell atlas of fetal gene expression (DESCARTES)',
    journal: 'Science 370(6518), eaba7721',
    doi: '10.1126/science.aba7721',
    pmid: '33184181',
    geo: 'GSE156793',
    role: 'Human fetal sci-RNA-seq3 atlas contributing Descartes labels (CLC_IL5RA, ELF3_AGBL2, SATB2_LRRC7)'
  },
  Cao2019: {
    id: 'Cao2019',
    shortLabel: 'Cao et al., 2019',
    authors: 'Cao J, Spielmann M, Qiu X, Trapnell C, Shendure J, et al.',
    year: 2019,
    title: 'The single-cell transcriptional landscape of mammalian organogenesis (Monocle 3)',
    journal: 'Nature 566, 496–502',
    doi: '10.1038/s41586-019-0969-x',
    role: 'Principal graph trajectory learning (learn_graph) and pseudotime ordering (order_cells)'
  },
  Setty2019: {
    id: 'Setty2019',
    shortLabel: 'Setty et al., 2019',
    authors: 'Setty M, Kiseliovas V, Levine J, Gayoso A, Mazutis L, Pe’er D',
    year: 2019,
    title: 'Characterization of cell fate probabilities in single-cell data with Palantir',
    journal: 'Nature Biotechnology 37, 451–460',
    doi: '10.1038/s41587-019-0068-4',
    role: 'Pseudotime branch probability and differentiation entropy cross-validation'
  },
  Xu2023CellHint: {
    id: 'Xu2023CellHint',
    shortLabel: 'Xu et al., 2023 (Cell)',
    authors: 'Xu C, Prete M, Webb S, Jardine L, Meyer KB, Teichmann SA, et al.',
    year: 2023,
    title: 'Automatic cell-type harmonization and integration across Human Cell Atlas datasets (CellHint)',
    journal: 'Cell 186(26), 5876–5891.e20',
    doi: '10.1016/j.cell.2023.11.026',
    role: 'Cross-study predictive clustering tree harmonization into 48 unified heart labels'
  },
  DominguezConde2022: {
    id: 'DominguezConde2022',
    shortLabel: 'Domínguez Conde et al., 2022',
    authors: 'Domínguez Conde C, Xu C, Teichmann SA, et al.',
    year: 2022,
    title: 'Cross-tissue immune cell analysis reveals tissue-specific features in humans (CellTypist)',
    journal: 'Science 376(6594), eabl5197',
    doi: '10.1126/science.abl5197',
    role: 'Automated reference cell-type classification framework'
  },
  Hu2023: {
    id: 'Hu2023',
    shortLabel: 'Hu et al., 2023',
    authors: 'Hu C, Li T, Xu Y, Zhang X, Wang P, Zhang Y, et al.',
    year: 2023,
    title: 'CellMarker 2.0: manually curated cell markers in human/mouse scRNA-seq',
    journal: 'Nucleic Acids Research 51(D1), D870–D876',
    doi: '10.1093/nar/gkac947',
    role: 'Manually curated canonical marker verification reference'
  },
  Petropoulos2016: {
    id: 'Petropoulos2016',
    shortLabel: 'Petropoulos et al., 2016',
    authors: 'Petropoulos S, Edsgärd D, Reinius B, Linnarsson S, Sandberg R, Lanner F, et al.',
    year: 2016,
    title: 'Single-Cell RNA-Seq Reveals Lineage and X Chromosome Dynamics in Human Preimplantation Embryos',
    journal: 'Cell 165(4), 1012–1026',
    doi: '10.1016/j.cell.2016.03.023',
    geo: 'E-MTAB-3929',
    role: 'Day 3–7 pre-implantation bridge: Morula, E5.mid intermediate, Epiblast (EPI), Primitive Endoderm (PrE), Trophectoderm (TE)'
  },
  Tyser2021: {
    id: 'Tyser2021',
    shortLabel: 'Tyser et al., 2021',
    authors: 'Tyser RCV, Mahammadov E, Nakanoh S, Vallier L, Scialdone A, Srinivas S',
    year: 2021,
    title: 'Single-cell transcriptomic characterization of a gastrulating human embryo',
    journal: 'Nature 600, 285–289',
    doi: '10.1038/s41586-021-04158-y',
    pmid: '34789876',
    geo: 'E-MTAB-9388',
    role: 'Carnegie Stage 7 (Day 16–19) human gastrula: Epiblast, Primitive Streak, Nascent/Emergent/Advanced Mesoderm & HEPs'
  },
  Popescu2019: {
    id: 'Popescu2019',
    shortLabel: 'Popescu et al., 2019',
    authors: 'Popescu DM, Botting RA, Stephenson E, Jardine L, Polanski K, Teichmann SA, Haniffa M, et al.',
    year: 2019,
    title: 'Decoding human fetal liver haematopoiesis',
    journal: 'Nature 574, 365–371',
    doi: '10.1038/s41586-019-1652-y',
    pmid: '31597962',
    role: 'Human embryonic/fetal HSC/MPP, myeloid, cDC/pDC, lymphoid, NK/ILC, erythroid & megakaryocyte reference'
  },
  Sim2021: {
    id: 'Sim2021',
    shortLabel: 'Sim et al., 2021',
    authors: 'Sim CB, Phipson B, Ziemann M, Rafehi H, Porrello ER, et al.',
    year: 2021,
    title: 'Sex-Specific Control of Human Heart Maturation by the Progesterone Receptor',
    journal: 'Circulation 143(16), 1614–1628',
    doi: '10.1161/CIRCULATIONAHA.120.051921',
    pmid: '33682422',
    role: 'Fetal -> Infant/Pediatric -> Adult human cardiac postnatal maturation bridge (PGR, TNNI3, oxidative switch)'
  },
  vanDenBrink2017: {
    id: 'vanDenBrink2017',
    shortLabel: 'van den Brink et al., 2017',
    authors: 'van den Brink SC, Sage F, Vértesy Á, van Oudenaarden A, et al.',
    year: 2017,
    title: 'Single-cell sequencing reveals dissociation-induced gene expression in tissue subpopulations',
    journal: 'Nature Methods 14, 935–936',
    doi: '10.1038/nmeth.4437',
    role: 'Explains FOS/JUN/EGR1/DUSP1 immediate-early gene dissociation artefacts vs true developmental states'
  }
};

export interface PipelineStepRef {
  step: number;
  stage: string;
  implementation: string;
  keyMetrics: string;
  citationIds: string[];
}

export const PIPELINE_STEPS: PipelineStepRef[] = [
  {
    step: 1,
    stage: 'Early Embryo & Gastrulation Reference',
    implementation: 'GSE155121 (W3–W12 ProMeso, LPM, NMP) & GSE157329 (CS12–CS16 9 heart compartments)',
    keyMetrics: '20 audited lineage objects; Pro-mesoderm 1 -> FHF/SHF cardiac crescent root',
    citationIds: ['Zeng2023', 'Xu2023Organogenesis', 'Cao2019']
  },
  {
    step: 2,
    stage: 'Human Fetal Heart scRNA-seq Alignment',
    implementation: 'GSE106118 98 modified STRT-seq SRA runs (~1.4 TB) aligned with STARsolo v2.7.11b (8-bp CB + 8-bp UMI, GRCh38 GENCODE v44)',
    keyMetrics: '5,181 raw cells (5W–25W, 13 regions); 84.7% barcode match & 21% unspliced pre-mRNA on SRR6211733',
    citationIds: ['Cui2019', 'Kaminow2021']
  },
  {
    step: 3,
    stage: 'Dynamical RNA Velocity & Latent Time',
    implementation: 'scVelo dynamical model on spliced/unspliced counts + empirical marker-scored cluster verification (KMeans k=22)',
    keyMetrics: '4,289 QC-passed cells; top dynamical genes AIF1 (0.402), MYL4 (0.354), EMCN (0.344), FN1 (0.320)',
    citationIds: ['Bergen2020', 'LaManno2018', 'Cui2019']
  },
  {
    step: 4,
    stage: 'Multi-Cohort Harmonization & Batch Integration',
    implementation: '50D SVD over 1,131 GTEx cardiac anchor genes + Harmony (vars_use="dataset", max_iter=15) + CellHint taxonomy',
    keyMetrics: '1,332,765 integrated cells across 6 datasets harmonized into 48 unified cardiac cell types',
    citationIds: ['Korsunsky2019', 'Hao2024', 'Xu2023CellHint', 'DominguezConde2022', 'Koenig2022']
  },
  {
    step: 5,
    stage: 'Embedding, Multi-k Denoising & Purity QC',
    implementation: 'uwot UMAP (cosine, n_neighbors=30, min_dist=0.3) + MiniBatchKmeans (k=3k, 5k, 7k, 10k) + noise filtering (<=2 cells or <5%)',
    keyMetrics: '41,532 pure sub-clusters (Gini = 0.0); 15,966 pure sub-clusters / 1,288,111 cells (96.65% retention) at k=10k',
    citationIds: ['Becht2019', 'Asp2019', 'Litvinukova2020']
  },
  {
    step: 6,
    stage: 'Lineage Trajectory & Germ-Layer Auditing',
    implementation: 'Monocle3 + Palantir trajectory cross-validation with cross-germ-layer edge pruning and QC/stress separation',
    keyMetrics: '80 sub-cluster states audited across 6 biological developmental systems + separate Disease/Stress & QC layers',
    citationIds: ['Cao2019', 'Setty2019', 'Farah2024', 'Kanemaru2023', 'Lazar2025', 'KnightSchrijver2022', 'vanDenBrink2017']
  }
];

export interface CriticalCorrection {
  id: number;
  title: string;
  draftIssue: string;
  verifiedResolution: string;
  citationIds: string[];
}

export const CRITICAL_CORRECTIONS: CriticalCorrection[] = [
  {
    id: 1,
    title: 'GSE183852 Donor Age & Pathology Relabeling',
    draftIssue: 'Footers in uploaded Monocle3/Palantir trees tagged GSE183852 as "(fetal)".',
    verifiedResolution: 'GSE183852 profiles 45 postnatal/adult human donor hearts (27 non-failing + 18 dilated cardiomyopathy), not fetal. Stress/remodeling states are separated into an Adult/Disease overlay.',
    citationIds: ['Koenig2022']
  },
  {
    id: 2,
    title: 'GSE155121 vs GSE171892 Citation Disambiguation',
    draftIssue: 'Embryo lineage HTML attributed GSE155121 to Rayon et al. (2021).',
    verifiedResolution: 'GSE155121 corresponds to Zeng et al. (2023) (human gastrulation & early brain W3–W12); Rayon et al. (2021) corresponds to GSE171892 (developing human spinal cord).',
    citationIds: ['Zeng2023', 'Rayon2021']
  },
  {
    id: 3,
    title: 'Cardiomyocyte Sarcomere/Ca2+ Genes Removed from Fibroblast',
    draftIssue: 'Early fibroblast marker panel listed Atp2a2, Cox6a2, and Ckmt2 inside Mature cardiac FB.',
    verifiedResolution: 'Those are cardiomyocyte SERCA2a/mitochondrial genes; fibroblast markers are restricted to DCN, LUM, PDGFRA, TCF21, COL1A1/2, COL3A1, ELN, PI16, and COL15A1.',
    citationIds: ['Litvinukova2020', 'Hu2023']
  },
  {
    id: 4,
    title: 'Neural Crest Split Out of Epicardial / Mural Manifold',
    draftIssue: 'Unpartitioned Monocle3 linked Epicardial -> Pericyte -> SMC -> Schwann/Glia -> Neuron -> Adipocyte.',
    verifiedResolution: 'Schwann/glial cells (SOX10+ PLP1+ CDH19+) and cardiac autonomic neurons (TUBB3+ PHOX2B+ TH+) originate from ectodermal cardiac neural crest, not epicardial mesoderm.',
    citationIds: ['Farah2024', 'Lazar2025', 'KnightSchrijver2022']
  },
  {
    id: 5,
    title: 'Endocardial EC Origin Chronology Fixed',
    draftIssue: 'Palantir tree placed Capillary EC as root and Endocardial EC downstream of Lymphatic EC.',
    verifiedResolution: 'NPR3+ NFATC1+ Endocardium emerges earliest alongside the cardiac crescent and feeds EndoMT valve cushions + coronary angiogenesis, preceding PROX1+ FLT4+ lymphatics (~W6–7+).',
    citationIds: ['Asp2019', 'Farah2024', 'Kanemaru2023']
  },
  {
    id: 6,
    title: 'NMP vs Anterior Primitive Streak Cardiogenic Root',
    draftIssue: 'W3-1 whole-embryo UMAP tree labeled neuromesodermal progenitors (NMP) upstream of LPM/heart.',
    verifiedResolution: 'NMPs generate posterior neural tube & paraxial somites; heart fields originate from anterior/mid primitive streak EOMES+ MESP1+ KDR+ PDGFRA+ cardiogenic mesoderm.',
    citationIds: ['Zeng2023', 'Xu2023Organogenesis']
  },
  {
    id: 7,
    title: 'QC Artifacts & IEG Dissociation Stress Quarantined',
    draftIssue: 'Hb-signal, ambient CM-signal, Neural/adipocyte mixed doublets, and FOS/JUN IEG stress clusters appeared as terminal developmental leaves.',
    verifiedResolution: 'Erythroid (HBB/KLF1), platelet, doublet/ambient-RNA clusters, and FOS/JUN dissociation stress states are separated behind an explicit QC & Stress overlay toggle.',
    citationIds: ['vanDenBrink2017', 'Cui2019']
  },
  {
    id: 8,
    title: 'GSE106118 Source H5AD Barcode-Label Permutation Resolved',
    draftIssue: "Live inspection of GSE106118_heart_velocity_all98.h5ad showed obs['cell_type'] misaligned intra-plate across 96 STRT-seq barcodes (r=0.21 with seurat_nCount_RNA; MYL2/MYH7 cells labeled Endothelial).",
    verifiedResolution: 'Re-annotated all 4,289 cells via PCA+UMAP clustering (k=22) verified by canonical z-scores in scVelo Ms & log1p(CP10k) raw counts (raw labels preserved as cell_type_h5ad_raw for full provenance).',
    citationIds: ['Cui2019', 'Bergen2020']
  },
  {
    id: 9,
    title: 'Descartes Gene-Pair Clusters & Font Typos Verified (Cao et al., 2020)',
    draftIssue: 'Plots showed CSC/Descartes clusters as DLX5_AGBL2 or SATB2_LRRC1 alongside CLC_IL5RA positive cells.',
    verifiedResolution: 'Matched verbatim to Cao et al. (2020, Science, GSE156793) / MSigDB C8: ELF3_AGBL2 positive cells (PLN/MYL2 + epithelial trace), SATB2_LRRC7 positive cells (neural FOXG1/NEUROD2), and CLC_IL5RA positive cells (granulocyte/CM mixed) — all quarantined behind QC mode.',
    citationIds: ['Cao2020']
  },
  {
    id: 10,
    title: '48-Type Harmony Duplicate Bins & Extracardiac Embryo Co-Embeddings Audited',
    draftIssue: 'Mesoderm_Heart_data.rds (1.33M cells) retains unmerged Immune vs Immune Cell and Mast vs Mast cell pairs, liver sinusoid EC inside Endothelial cell, foregut mesenchyme inside Mesenchyme, and 11 whole-embryo non-cardiac lineages.',
    verifiedResolution: 'All 48 Harmonized_cell_type_annotation bins (+ 1,675 NA) and 124 original $cell_type labels are indexed explicitly with inclusion policies separating core heart from extracardiac mesoderm (Limb, Somite, Notochord, Chondroblast, Osteoblast, Renal/Hepatic, Gut).',
    citationIds: ['Xu2023Organogenesis', 'Zeng2023', 'Xu2023CellHint']
  }
];

export type NodeRole = 'root' | 'progenitor' | 'intermediate' | 'terminal' | 'qc' | 'disease';

export interface LineageNode {
  id: string;
  label: string;
  system: string;
  role: NodeRole;
  stageWindow: string;
  markers: string[];
  harmonizedLabels?: string[];
  originalAliases?: string[];
  atlasMatch?: string;
  subStates?: string[];
  dynamicalSupport?: string[];
  caution?: string;
  description: string;
  citationIds: string[];
  children?: LineageNode[];
}

export const LINEAGE_FOREST: LineageNode[] = [
  {
    id: 'root-fertilization',
    label: 'Fertilization, Pre-Implantation & CS7 Gastrula (Curated Gap Bridge)',
    system: 'Day 0 – CS7 Bridge',
    role: 'root',
    stageWindow: 'Day 0 – Day 19 (E1–E7 -> CS7)',
    markers: ['ARGFX', 'POU5F1', 'NANOG', 'SOX2', 'GATA6', 'CDX2', 'TBXT', 'EOMES'],
    atlasMatch: 'Literature Gap Fill (E-MTAB-3929 + E-MTAB-9388) upstream of W3 GSE155121',
    caution: 'Days 0–19 precede local GSE155121 (W3+); curated from Petropoulos et al. (2016) & Tyser et al. (2021) for complete Fertilization -> Adult continuity.',
    description: 'Bridges zygote/cleavage morula through blastocyst segregation (Epiblast vs Primitive Endoderm vs Trophectoderm) into CS7 Primitive Streak and Emergent Cardiogenic Mesoderm.',
    citationIds: ['Petropoulos2016', 'Tyser2021'],
    children: [
      {
        id: 'node-preimplant-morula',
        label: 'Zygote, Morula (E3–4) & E5.mid Co-Expression Blastocyst',
        system: 'Day 0 – CS7 Bridge',
        role: 'progenitor',
        stageWindow: 'Day 1 – Day 5',
        markers: ['ARGFX', 'POU5F1', 'KLF4', 'KLF17', 'PRDM14', 'CDX2'],
        description: 'Pre-compaction blastomeres and Day 5 human intermediate cells co-expressing ICM & TE markers before blastocyst bifurcation.',
        citationIds: ['Petropoulos2016']
      },
      {
        id: 'node-preimplant-epi-pre',
        label: 'Inner Cell Mass -> Pre-Implantation Epiblast vs Hypoblast / TE',
        system: 'Day 0 – CS7 Bridge',
        role: 'intermediate',
        stageWindow: 'Day 5.late – Day 7',
        markers: ['NANOG', 'SOX2', 'DNMT3L', 'GATA6', 'SOX17', 'GATA2'],
        caution: 'Only Epiblast (NANOG+ SOX2+) builds embryonic heart; Primitive Endoderm (GATA6+) forms yolk sac & supplies NODAL/BMP induction.',
        description: 'Blastocyst segregates pluripotent Epiblast (embryo proper) from extraembryonic Hypoblast (PrE) and Trophectoderm (TE).',
        citationIds: ['Petropoulos2016']
      },
      {
        id: 'node-cs7-gastrula',
        label: 'CS7 Primitive Streak -> Nascent / Emergent / Advanced Mesoderm & HEP',
        system: 'Day 0 – CS7 Bridge',
        role: 'progenitor',
        stageWindow: 'Day 16 – Day 19 (CS7)',
        markers: ['TBXT', 'EOMES', 'MIXL1', 'MESP1', 'KDR', 'ETV2'],
        description: 'Anterior/mid Primitive Streak ingresses into Nascent & Emergent Cardiogenic Mesoderm plus Hemato-Endothelial Progenitors (HEPs).',
        citationIds: ['Tyser2021', 'Zeng2023']
      }
    ]
  },
  {
    id: 'root-cardiogenic',
    label: 'Cardiogenic Mesoderm & Heart Fields',
    system: 'Early Mesoderm',
    role: 'root',
    stageWindow: 'W2.5–W5 (CS7–CS15)',
    markers: ['EOMES', 'TBXT', 'MESP1', 'KDR', 'PDGFRA'],
    atlasMatch: 'Pro-mesoderm 1 -> FHF & SHF (GSE155121 + GSE157329)',
    description: 'Anterior/mid primitive streak ingression specifies KDR+ PDGFRA+ cardiogenic mesoderm prior to looping.',
    citationIds: ['Zeng2023', 'Xu2023Organogenesis', 'Asp2019'],
    children: [
      {
        id: 'node-fhf',
        label: 'First Heart Field (FHF)',
        system: 'Early Mesoderm',
        role: 'progenitor',
        stageWindow: 'W3–W5 (CS9–CS13)',
        markers: ['TBX5', 'HAND1', 'NKX2-5', 'GATA4', 'HCN4'],
        caution: 'HCN4 marks early FHF crescent before restricting to SAN pacemaker; never annotate SAN by HCN4 alone.',
        description: 'Forms the early cardiac crescent, linear heart tube, left ventricle (LV), and major atrial myocardium.',
        citationIds: ['Asp2019', 'Xu2023Organogenesis']
      },
      {
        id: 'node-shf',
        label: 'Second Heart Field (Anterior & Posterior)',
        system: 'Early Mesoderm',
        role: 'progenitor',
        stageWindow: 'W3.5–W7 (CS10–CS17)',
        markers: ['ISL1', 'TBX1', 'MEF2C', 'HAND2', 'FGF8', 'FGF10'],
        description: 'aSHF (TBX1+ FGF8+) builds right ventricle (RV) & outflow tract; pSHF (ISL1+ TBX5+) supplies atria, venous pole & SAN.',
        citationIds: ['Xu2023Organogenesis', 'Farah2024', 'Lazar2025']
      },
      {
        id: 'node-nmp-ref',
        label: 'NMP (Paraxial / Neural Manifold Neighbor)',
        system: 'Early Mesoderm',
        role: 'qc',
        stageWindow: 'W3–W4 (Caudal Epiblast)',
        markers: ['TBXT', 'SOX2', 'CDX2', 'WNT3A', 'NKX1-2'],
        caution: 'Computational W3-1 UMAP neighbor only — gives rise to spinal cord & somitic mesoderm, NOT heart fields.',
        description: 'Explicitly separated from true anterior-streak cardiogenic lineages per Zeng et al. (2023).',
        citationIds: ['Zeng2023']
      }
    ]
  },
  {
    id: 'root-cm',
    label: 'Cardiomyocyte & Conduction System',
    system: 'Cardiomyocyte',
    role: 'root',
    stageWindow: 'W5–Adult',
    markers: ['TNNT2', 'ACTC1', 'NKX2-5', 'GATA4', 'TNNI1'],
    atlasMatch: 'Cardiomyocyte (1,571 GSE106118 verified cells; 115,313 cells / 19 sub-states in 5-lineage atlas)',
    dynamicalSupport: ['MYL4 (#3)', 'MYL3 (#6)', 'MYH7 (#9)', 'SLC8A1 (#14)', 'GATA4 (#34)', 'TTN (#39)'],
    description: 'Striated contractile myocardium progressing from proliferative fetal TNNI1+ myoblasts to mature TNNI3+ chamber & conduction subtypes.',
    citationIds: ['Cui2019', 'Asp2019', 'Farah2024'],
    children: [
      {
        id: 'node-early-cm',
        label: 'Early Embryonic & Cycling CM',
        system: 'Cardiomyocyte',
        role: 'progenitor',
        stageWindow: 'W5–W10',
        markers: ['TOP2A', 'MKI67', 'CDK1', 'TNNT2', 'TNNI1', 'MYL7'],
        subStates: ['Early Cardiomyocyte (5W)', 'Cycling Cardiomyocyte'],
        caution: 'True human adult CM proliferation is <1%; check adult cycling tags for fetal carryover or binucleate S-phase.',
        description: 'Proliferative developmental cardiomyocyte pool driving chamber ballooning before cell-cycle exit.',
        citationIds: ['Cui2019', 'Litvinukova2020']
      },
      {
        id: 'node-atrial-cm',
        label: 'Atrial Cardiomyocyte',
        system: 'Cardiomyocyte',
        role: 'terminal',
        stageWindow: 'W6–Adult (LA, RA)',
        markers: ['NPPA', 'MYH6', 'MYL7', 'MYL4', 'NR2F2', 'PAM', 'KCNJ3'],
        subStates: ['Atrial Cardiomyocyte (n=696 in GSE106118)'],
        caution: 'In human hearts MYH6 (alpha-MHC) is atrial-enriched while MYH7 dominates ventricle — opposite of adult mouse.',
        description: 'Left and right atrial contractile myocardium with endocrine NPPA/PAM secretory specialization.',
        citationIds: ['Cui2019', 'Litvinukova2020', 'Kanemaru2023']
      },
      {
        id: 'node-ventric-cm',
        label: 'Ventricular Cardiomyocyte (Compact & Trabecular)',
        system: 'Cardiomyocyte',
        role: 'terminal',
        stageWindow: 'W6–Adult (LV, RV, IS)',
        markers: ['MYL2', 'MYH7', 'IRX4', 'HEY2', 'TNNI3', 'RYR2', 'ATP2A2', 'TCAP', 'MYBPC3'],
        subStates: ['Ventricular Cardiomyocyte (n=597 in GSE106118)', 'HEY2+ Compact CM', 'IRX3+NPPA+ Trabecular CM'],
        dynamicalSupport: ['MYH7 (#9)', 'MYL2 (#60)', 'MYBPC3 (#82)', 'RYR2 (#87)', 'RBM20 (#99)'],
        description: 'Mature excitation-contraction coupled ventricular myocardium displaying fetal TNNI1 -> adult TNNI3 maturation.',
        citationIds: ['Cui2019', 'Asp2019', 'Farah2024', 'Litvinukova2020']
      },
      {
        id: 'node-conduction',
        label: 'SAN Pacemaker, AVN & His/Purkinje Conduction',
        system: 'Cardiomyocyte',
        role: 'terminal',
        stageWindow: 'W5–Adult',
        markers: ['SHOX2', 'TBX3', 'TBX18', 'HCN4', 'CACNA1G', 'BMP2', 'IRX3', 'GJA5', 'CNTN2', 'KCNH7'],
        harmonizedLabels: ['Sinoatrial node (SAN)', 'Atrioventricular canal'],
        originalAliases: [
          'lateral plate mesoderm - splanchnic LPM - heart - sinoatrial node (SAN)',
          'lateral plate mesoderm - splanchnic LPM - heart - atrioventricular canal'
        ],
        dynamicalSupport: ['KCNH7 (#13)'],
        description: 'SAN pacemaker (SHOX2+ TBX18+ HCN4+), compact AVN/AVC (TBX3+ BMP2+ CACNA1G+), and His-Purkinje fibers (IRX3+ GJA5+ CNTN2+).',
        citationIds: ['Kanemaru2023', 'Lazar2025', 'Xu2023Organogenesis']
      },
      {
        id: 'node-postnatal-maturation',
        label: 'Neonatal / Pediatric -> Adult Postnatal Maturing CM (Gap Bridge)',
        system: 'Cardiomyocyte',
        role: 'terminal',
        stageWindow: 'Birth – 18 yr -> Adult',
        markers: ['TNNI3', 'TCAP', 'PPARA', 'CPT1B', 'CKMT2', 'PGR', 'MYH7'],
        caution: 'Closes the W25 fetal to adult cohort gap via Sim et al. (2021); tracks fetal TNNI1->TNNI3, glycolysis->FAO metabolism, and PGR maturation.',
        description: 'Perinatal and pediatric cardiomyocyte maturation bridge connecting fetal GSE106118 (5W–25W) to adult GSE183852 donors.',
        citationIds: ['Sim2021', 'Litvinukova2020', 'Koenig2022']
      },
      {
        id: 'node-dcm-cm',
        label: 'Stress / Hypertrophic Remodeling CM (Adult/DCM)',
        system: 'Cardiomyocyte',
        role: 'disease',
        stageWindow: 'Postnatal / DCM (GSE183852)',
        markers: ['NPPB', 'NPPA', 'ACTA1', 'ANKRD1', 'XIRP2'],
        caution: 'Pathological fetal-gene reactivation from adult DCM (Koenig et al. 2022), NOT a normal developmental stage.',
        description: 'Isolated in Disease/Stress overlay to prevent conflating heart-failure remodeling with embryonic differentiation.',
        citationIds: ['Koenig2022']
      }
    ]
  },
  {
    id: 'root-endocardial',
    label: 'Endocardial, Coronary & Valve Cushion Lineages',
    system: 'Endothelial & Valve',
    role: 'root',
    stageWindow: 'W3.5–Adult',
    markers: ['PECAM1', 'CDH5', 'KDR', 'EMCN', 'ERG'],
    atlasMatch: 'Endothelial (696 GSE106118 cells) + Valve VIC (397 GSE106118 cells)',
    dynamicalSupport: ['EMCN (#4)', 'ENG (#8)', 'TIE1 (#35)', 'NPR3 (#49)', 'TEK (#77)', 'KDR (#78)'],
    description: 'Chronologically corrected vascular hierarchy starting with early NPR3+ endocardium before coronary angiogenesis & W6–7 lymphatics.',
    citationIds: ['Asp2019', 'Cui2019', 'Farah2024'],
    children: [
      {
        id: 'node-endocardium',
        label: 'Endocardial Endothelial (NPR3+ NFATC1+)',
        system: 'Endothelial & Valve',
        role: 'intermediate',
        stageWindow: 'W3.5–Adult (ED, LV, RV, LA, RA)',
        markers: ['NPR3', 'NFATC1', 'EMCN', 'PECAM1', 'CDH5'],
        subStates: ['Endocardial Endothelial (n=418 in GSE106118)'],
        caution: 'Emerges earliest (~CS9); never annotate endocardium using leaky CM NPPA reads or place terminal to lymphatics.',
        description: 'Chamber-lining endocardium regulating trabeculation and undergoing EndoMT to form cardiac valve cushions.',
        citationIds: ['Asp2019', 'Farah2024']
      },
      {
        id: 'node-valve-vic',
        label: 'EndoMT Cushion -> Valvular Interstitial Cell (VIC)',
        system: 'Endothelial & Valve',
        role: 'terminal',
        stageWindow: 'W5–Adult (AV, PV, BV, TV)',
        markers: ['POSTN', 'SOX9', 'TAGLN', 'CDH11', 'TIMP3', 'NOTCH1', 'MSX2'],
        subStates: ['Valvular Cushion / VIC (n=397 in GSE106118; 96% located in AV/PV/BV/TV!)'],
        description: 'Valve cushion endocardial-to-mesenchymal transition (EndoMT) maturing into collagen/proteoglycan valve leaflet VICs.',
        citationIds: ['Cui2019', 'Farah2024']
      },
      {
        id: 'node-coronary-ec',
        label: 'Coronary Vascular EC (Arterial / Venous / Capillary)',
        system: 'Endothelial & Valve',
        role: 'terminal',
        stageWindow: 'W5–Adult',
        markers: ['CDH5', 'PECAM1', 'VWF', 'PTPRB', 'RGCC', 'CA4', 'GJA5', 'ACKR1'],
        subStates: ['Vascular Endothelial (n=278 in GSE106118)'],
        description: 'Arterial (GJA5+ EFNB2+), capillary (RGCC+ CA4+), and venous (ACKR1+ EPHB4+) endothelial plexus from sinus venosus & endocardium.',
        citationIds: ['Litvinukova2020', 'Kanemaru2023']
      },
      {
        id: 'node-lymphatic-ec',
        label: 'Cardiac Lymphatic EC',
        system: 'Endothelial & Valve',
        role: 'terminal',
        stageWindow: 'W6.5–Adult',
        markers: ['PROX1', 'FLT4', 'PDPN', 'CCL21', 'LYVE1', 'NRP2'],
        dynamicalSupport: ['NRP2 (#89)'],
        caution: 'Require PROX1+ FLT4+ PTPRC- gating so LYVE1+ TLF+ macrophages do not merge with lymphatics.',
        description: 'Late-emerging lymphatic network draining myocardial interstitial fluid.',
        citationIds: ['Litvinukova2020', 'Kanemaru2023']
      }
    ]
  },
  {
    id: 'root-epicardial',
    label: 'Epicardial, Fibroblast & Mural Lineages (Mesoderm)',
    system: 'Epicardial & Stromal',
    role: 'root',
    stageWindow: 'W4–Adult (EP, PO, AO, Chambers)',
    markers: ['WT1', 'TBX18', 'ALDH1A2', 'UPK3B', 'MSLN'],
    atlasMatch: 'Epicardial (104) + Cardiac Fibroblast (621) + Smooth Muscle / Pericyte (293)',
    dynamicalSupport: ['FN1 (#5)', 'POSTN (#10)', 'DCN (#15)', 'COL1A2 (#16)', 'DDR2 (#33)', 'ELN (#48)'],
    caution: 'Do NOT connect Schwann/Glia or Autonomic Neurons downstream of EPDC/Pericyte — they are ectodermal neural crest.',
    description: 'Proepicardial organ envelopes myocardium and via EMT/EPDC differentiates in parallel into fibroblasts, coronary SMCs, pericytes, and cardiac adipocytes.',
    citationIds: ['KnightSchrijver2022', 'Cui2019', 'Litvinukova2020'],
    children: [
      {
        id: 'node-epicardial',
        label: 'Epicardial Mesothelium & EPDC',
        system: 'Epicardial & Stromal',
        role: 'progenitor',
        stageWindow: 'W4–Adult',
        markers: ['WT1', 'UPK3B', 'MSLN', 'TBX18', 'KRT19', 'BNC1'],
        subStates: ['Epicardial (n=104 in GSE106118)'],
        description: 'Outer cardiac epithelial sheet undergoing epithelial-to-mesenchymal transition (EMT) into multipotent EPDCs.',
        citationIds: ['KnightSchrijver2022', 'Cui2019']
      },
      {
        id: 'node-fibroblast',
        label: 'Cardiac Fibroblast (Fetal Matrix & PI16+ Adventitial)',
        system: 'Epicardial & Stromal',
        role: 'terminal',
        stageWindow: 'W6–Adult',
        markers: ['COL1A1', 'COL1A2', 'DCN', 'LUM', 'PDGFRA', 'TCF21', 'POSTN', 'PI16', 'COL15A1'],
        subStates: ['Cardiac Fibroblast (n=621 in GSE106118; 47,163 fetal FBs in sub-atlas)'],
        caution: 'ATP2A2/COX6A2/CKMT2 removed from FB panel; POSTN+ FB in fetal heart reflects normal morphogenesis whereas adult CTHRC1+ ACTA2+ marks pathology.',
        description: 'ECM-producing interstitial (DCN+ LUM+) and perivascular/adventitial (PI16+ COL15A1+) stromal fibroblasts.',
        citationIds: ['Cui2019', 'Litvinukova2020', 'Kanemaru2023', 'Koenig2022']
      },
      {
        id: 'node-mural',
        label: 'Vascular Smooth Muscle & Pericytes (Parallel Mural)',
        system: 'Epicardial & Stromal',
        role: 'terminal',
        stageWindow: 'W6–Adult',
        markers: ['PDGFRB', 'ACTA2', 'TAGLN', 'MYH11', 'CNN1', 'RGS5', 'KCNJ8', 'ABCC9'],
        subStates: ['Smooth Muscle / Pericyte (n=293 in GSE106118)'],
        description: 'Contractile coronary/great-vessel SMCs (MYH11+ CNN1+) and microvascular pericytes (KCNJ8+ ABCC9+ RGS5+ PDGFRB+) arranged in parallel.',
        citationIds: ['Litvinukova2020', 'Kanemaru2023']
      },
      {
        id: 'node-adipocyte',
        label: 'Epicardial / Cardiac Adipocyte',
        system: 'Epicardial & Stromal',
        role: 'terminal',
        stageWindow: 'Fetal–Adult',
        markers: ['PPARG', 'ADIPOQ', 'PLIN1', 'FABP4', 'GPAM'],
        description: 'Mesenchymal/EPDC-derived epicardial and perivascular adipose fate connected to stromal precursors (not neural crest).',
        citationIds: ['Litvinukova2020', 'KnightSchrijver2022']
      }
    ]
  },
  {
    id: 'root-neural-crest',
    label: 'Cardiac Neural Crest (Ectodermal Lineage)',
    system: 'Neural Crest',
    role: 'root',
    stageWindow: 'W4–Adult (OFT, Conduction, Intrinsic Ganglia)',
    markers: ['SOX10', 'PLP1', 'CDH19', 'MPZ', 'TUBB3', 'PHOX2B'],
    dynamicalSupport: ['CDH19 (#92)'],
    caution: 'Independent ectodermal germ layer — strictly decoupled from mesodermal Epicardial/Pericyte manifolds.',
    description: 'Cranial/vagal neural crest migrating through pharyngeal arches into outflow-tract cushions, Schwann/glial sheaths, and intrinsic autonomic ganglia.',
    citationIds: ['Farah2024', 'Lazar2025', 'Cui2019'],
    children: [
      {
        id: 'node-schwann',
        label: 'Schwann Cell Precursor & Glia',
        system: 'Neural Crest',
        role: 'terminal',
        stageWindow: 'W5–Adult',
        markers: ['SOX10', 'PLP1', 'CDH19', 'S100B', 'MPZ', 'NRXN1'],
        description: 'Myelinating and non-myelinating glial cells ensheathing cardiac autonomic fibers.',
        citationIds: ['Farah2024', 'Lazar2025']
      },
      {
        id: 'node-neuron',
        label: 'Intrinsic Cardiac Autonomic Neuron & Chromaffin',
        system: 'Neural Crest',
        role: 'terminal',
        stageWindow: 'W6–Adult',
        markers: ['TUBB3', 'PHOX2B', 'TH', 'GATA3', 'UCHL1'],
        description: 'Sympathetic/parasympathetic ganglionic and neuroendocrine cells innervating SAN, AVN, and myocardium.',
        citationIds: ['Farah2024', 'Lazar2025']
      }
    ]
  },
  {
    id: 'root-immune',
    label: 'Two-Wave Cardiac Immune Architecture',
    system: 'Immune',
    role: 'root',
    stageWindow: 'W5–Adult',
    markers: ['PTPRC', 'AIF1', 'LAPTM5', 'CD74', 'GPR183'],
    atlasMatch: 'Cardiac Macrophage (219) + NK / Lymphoid (190) in GSE106118',
    dynamicalSupport: ['AIF1 (#1)', 'LAPTM5 (#2)', 'GPR183 (#7)', 'CD74 (#64)', 'PTPRC (#55)'],
    caution: 'Parallel developmental waves — never set adult Inflammatory Macrophage as progenitor of B/T/NK cells or yolk-sac TLF+ macrophages.',
    description: 'Embryonic yolk-sac/fetal-liver resident macrophages plus definitive HSPC myeloid (monocyte/DC) and lymphoid (NK/T/B/Mast) lineages.',
    citationIds: ['Cui2019', 'Kanemaru2023', 'DominguezConde2022', 'Xu2023CellHint'],
    children: [
      {
        id: 'node-tlf-mac',
        label: 'Wave 1: Embryo-Seeded TLF+ Resident Macrophage',
        system: 'Immune',
        role: 'terminal',
        stageWindow: 'W5–Adult',
        markers: ['LYVE1', 'FOLR2', 'TIMD4', 'MRC1', 'C1QA', 'AIF1', 'CD68'],
        caution: 'Replace microglia-biased P2RY12 with validated TLF+ signature (TIMD4/LYVE1/FOLR2).',
        description: 'Self-renewing embryonic-derived macrophages supporting electrical conduction and tissue homeostasis.',
        citationIds: ['Farah2024', 'Litvinukova2020', 'Kanemaru2023']
      },
      {
        id: 'node-mono-mac',
        label: 'Wave 2: Monocyte-Derived, APC Macrophage & cDC/pDC',
        system: 'Immune',
        role: 'terminal',
        stageWindow: 'W7–Adult',
        markers: ['CD74', 'CCR2', 'CD14', 'FCGR3A', 'HLA-DRA', 'CD1C', 'LILRA4'],
        description: 'Definitive bone-marrow/fetal-liver CMP-derived monocytes, antigen-presenting macrophages, and dendritic subsets.',
        citationIds: ['Kanemaru2023', 'DominguezConde2022']
      },
      {
        id: 'node-lymphoid',
        label: 'Lymphoid (NK / CD8+ T / B / Plasma) & Mast Branch',
        system: 'Immune',
        role: 'terminal',
        stageWindow: 'W10–Adult',
        markers: ['NKG7', 'GNLY', 'CD3D', 'CD8A', 'MS4A1', 'MZB1', 'TPSAB1'],
        description: 'Parallel common lymphoid progenitor (CLP) lineages and tissue mast cells.',
        citationIds: ['Litvinukova2020', 'DominguezConde2022', 'Xu2023CellHint']
      }
    ]
  },
  {
    id: 'root-extracardiac',
    label: 'Co-Embedded Extracardiac Embryo Lineages (GSE155121 / GSE157329)',
    system: 'Extracardiac Embryo',
    role: 'qc',
    stageWindow: 'W3–W12 Whole-Embryo Co-Embedding (Separate from Heart)',
    markers: ['TBX6', 'OSR1', 'PRRX1', 'SOX9', 'RUNX2', 'NOTO', 'FOXA2'],
    harmonizedLabels: [
      'Paraxial mesoderm / Somite',
      'Intermediate mesoderm',
      'Limb bud mesoderm',
      'Myoblast / Muscle progenitor',
      'Chondroblast',
      'Osteoblast',
      'Hepatic stellate cell',
      'Notochord',
      'Endoderm / Gut',
      'Epithelium'
    ],
    caution: 'Carried over from multi-organ embryo cohorts inside Mesoderm_Heart_data.rds; quarantine from intrinsic heart differentiation trajectories.',
    description: 'Whole-embryo somitic, limb bud, nephrogenic, skeletal, hepatic stellate, chordamesoderm, and endodermal populations sharing LPM/ECM embeddings.',
    citationIds: ['Zeng2023', 'Xu2023Organogenesis', 'Hu2023'],
    children: [
      {
        id: 'node-paraxial-limb',
        label: 'Paraxial Somite, Limb Bud & Skeletal Myogenesis',
        system: 'Extracardiac Embryo',
        role: 'qc',
        stageWindow: 'CS12–16 / W3–12',
        markers: ['TBX6', 'MEOX1', 'PRRX1', 'PAX7', 'MYOD1', 'SOX9', 'RUNX2'],
        harmonizedLabels: ['Paraxial mesoderm / Somite', 'Limb bud mesoderm', 'Myoblast / Muscle progenitor', 'Chondroblast', 'Osteoblast'],
        originalAliases: ['Paraxial mesoderm', 'Presomitic Mesoderm', 'Somite', 'lateral plate mesoderm - CS12..16 forelimb/hindlimb', 'Myoblast 1..7', 'Chondroblast 1..5', 'Osteoblast 1..2'],
        description: 'Skeletal/appendicular mesoderm sharing TBX5 (forelimb), SOX9 (cartilage), or sarcomere genes with heart structures.',
        citationIds: ['Zeng2023', 'Xu2023Organogenesis']
      },
      {
        id: 'node-visceral-endoderm',
        label: 'Renal IM, Hepatic Stellate, Notochord & Endoderm/Gut',
        system: 'Extracardiac Embryo',
        role: 'qc',
        stageWindow: 'CS12–16 / W3–12',
        markers: ['OSR1', 'PAX2', 'RELN', 'TBX3', 'NOTO', 'SHH', 'FOXA2', 'EPCAM'],
        harmonizedLabels: ['Intermediate mesoderm', 'Hepatic stellate cell', 'Notochord', 'Endoderm / Gut', 'Epithelium'],
        originalAliases: ['IM - renal epithelium (mesenchyme)', 'lateral plate mesoderm - splanchnic LPM - hepatic stellate cell', 'Notochord', 'Endoderm', 'Intestine'],
        description: 'Urogenital, septum-transversum liver mesenchyme, axial chordamesoderm, and gut tube derivatives.',
        citationIds: ['Xu2023Organogenesis', 'Zeng2023']
      }
    ]
  },
  {
    id: 'root-qc',
    label: 'QC, Descartes Mixed Signatures & Dissociation Stress Filter',
    system: 'QC & Artifacts',
    role: 'qc',
    stageWindow: 'Technical / Artifact Layer (Hidden by Default)',
    markers: ['HBB', 'HBA1', 'KLF1', 'CLC', 'IL5RA', 'ELF3', 'AGBL2', 'SATB2', 'LRRC7', 'FOS', 'JUN'],
    harmonizedLabels: ['Erythroid', 'Megakaryocytes', 'Blood', 'CLC_IL5RA positive cells', 'ELF3_AGBL2 positive cells', 'SATB2_LRRC7 positive cells'],
    subStates: [
      'Erythroid (QC) [n=198 in GSE106118]',
      'Descartes CLC_IL5RA / ELF3_AGBL2 / SATB2_LRRC7 positive cells (Cao et al. 2020)',
      '*-Hb-signal / *-CM-signal ambient & Neural/adipocyte mixed states',
      'FOS/JUN/DUSP1 IEG dissociation stress FB'
    ],
    caution: 'Excluded from lineage inference; preserved explicitly behind QC visibility controls for transparent reproducibility.',
    description: 'Bloodborne erythrocytes, megakaryocytes, Descartes cross-tissue/doublet marker-pair clusters, and enzymatic digestion stress clusters.',
    citationIds: ['vanDenBrink2017', 'Cui2019', 'Cao2020']
  }
];

export interface AnatomicalRegionInfo {
  code: string;
  name: string;
  systemGroup: 'Chambers' | 'Valves' | 'Outflow & Vessels' | 'Layers & Conduction';
  gse106118Cells: number;
  center3d: [number, number, number];
  radius: number;
  color: string;
  keyLineages: string[];
  markers: string[];
  summary: string;
}

export const ANATOMICAL_REGIONS: AnatomicalRegionInfo[] = [
  {
    code: 'RA',
    name: 'Right Atrium',
    systemGroup: 'Chambers',
    gse106118Cells: 821,
    center3d: [-1.15, 0.95, 0.2],
    radius: 0.56,
    color: '#e07a5f',
    keyLineages: ['Atrial Cardiomyocyte', 'Endocardial Endothelial', 'Cardiac Fibroblast'],
    markers: ['MYH6', 'NPPA', 'MYL7', 'SHOX2 (SAN edge)'],
    summary: 'Posterior SHF & venous inflow chamber receiving systemic venous return and housing the sinoatrial pacemaker junction.'
  },
  {
    code: 'LA',
    name: 'Left Atrium',
    systemGroup: 'Chambers',
    gse106118Cells: 887,
    center3d: [1.1, 0.98, 0.12],
    radius: 0.55,
    color: '#ea9ab2',
    keyLineages: ['Atrial Cardiomyocyte', 'Endocardial Endothelial', 'Epicardial', 'Cardiac Fibroblast'],
    markers: ['MYH6', 'NPPA', 'PITX2', 'MYL4'],
    summary: 'Left atrial myocardium enriched in pulmonary venous connection sites and early W5–W24 epicardial/atrial differentiation.'
  },
  {
    code: 'RV',
    name: 'Right Ventricle',
    systemGroup: 'Chambers',
    gse106118Cells: 873,
    center3d: [-0.95, -0.75, 0.45],
    radius: 0.64,
    color: '#4ea8de',
    keyLineages: ['Ventricular Cardiomyocyte', 'Cycling Cardiomyocyte', 'Smooth Muscle / Pericyte', 'Cardiac Fibroblast'],
    markers: ['MYL2', 'MYH7', 'HAND2', 'IRX4'],
    summary: 'Anterior SHF-derived crescentic pumping chamber feeding the pulmonary trunk; shows rapid W6–W13 cycling-to-trabecular expansion.'
  },
  {
    code: 'LV',
    name: 'Left Ventricle',
    systemGroup: 'Chambers',
    gse106118Cells: 889,
    center3d: [0.98, -0.82, -0.08],
    radius: 0.68,
    color: '#3a86ff',
    keyLineages: ['Ventricular Cardiomyocyte', 'Cycling Cardiomyocyte', 'Cardiac Fibroblast', 'Endocardial Endothelial'],
    markers: ['MYL2', 'MYH7', 'HAND1', 'HEY2', 'TNNI3'],
    summary: 'First-heart-field systemic ventricular chamber; highest density of maturing compact MYH7+ MYL2+ TNNI3+ cardiomyocytes.'
  },
  {
    code: 'IS',
    name: 'Interventricular Septum',
    systemGroup: 'Chambers',
    gse106118Cells: 79,
    center3d: [0.02, -0.72, 0.2],
    radius: 0.34,
    color: '#8338ec',
    keyLineages: ['Ventricular Cardiomyocyte', 'Cardiac Fibroblast', 'Endocardial Endothelial'],
    markers: ['IRX4', 'IRX3', 'GJA5', 'TBX5'],
    summary: 'Muscular FHF/SHF junctional boundary harboring proximal His-bundle conduction branches.'
  },
  {
    code: 'AV',
    name: 'Aortic Valve',
    systemGroup: 'Valves',
    gse106118Cells: 139,
    center3d: [0.22, 0.25, 0.42],
    radius: 0.24,
    color: '#ffd166',
    keyLineages: ['Valvular Cushion / VIC', 'Endocardial Endothelial'],
    markers: ['TAGLN', 'POSTN', 'SOX9', 'COL1A1'],
    summary: 'Semilunar outflow valve remodeled from neural-crest and EndoMT conotruncal cushions (W22–W25 VIC maturation).'
  },
  {
    code: 'PV',
    name: 'Pulmonary Valve',
    systemGroup: 'Valves',
    gse106118Cells: 129,
    center3d: [-0.28, 0.36, 0.52],
    radius: 0.24,
    color: '#f4a261',
    keyLineages: ['Valvular Cushion / VIC', 'Endocardial Endothelial'],
    markers: ['TAGLN', 'POSTN', 'SOX9', 'FN1'],
    summary: 'Right ventricular outflow semilunar valve leaflets populated by elastin- and periostin-rich VICs.'
  },
  {
    code: 'BV',
    name: 'Bicuspid (Mitral) Valve',
    systemGroup: 'Valves',
    gse106118Cells: 135,
    center3d: [0.65, 0.16, 0.02],
    radius: 0.24,
    color: '#ff9f1c',
    keyLineages: ['Valvular Cushion / VIC', 'Endocardial Endothelial'],
    markers: ['POSTN', 'SOX9', 'COL1A2', 'LUM'],
    summary: 'Left atrioventricular inlet valve maturing via endocardial cushion EndoMT.'
  },
  {
    code: 'TV',
    name: 'Tricuspid Valve',
    systemGroup: 'Valves',
    gse106118Cells: 132,
    center3d: [-0.62, 0.12, 0.18],
    radius: 0.24,
    color: '#e76f51',
    keyLineages: ['Valvular Cushion / VIC', 'Endocardial Endothelial'],
    markers: ['POSTN', 'TAGLN', 'COL1A1', 'CDH11'],
    summary: 'Right atrioventricular leaflet apparatus with late-fetal VIC ECM deposition.'
  },
  {
    code: 'AO',
    name: 'Aorta / Outflow Tract',
    systemGroup: 'Outflow & Vessels',
    gse106118Cells: 77,
    center3d: [0.32, 1.48, 0.34],
    radius: 0.34,
    color: '#ef476f',
    keyLineages: ['Cardiac Fibroblast', 'Smooth Muscle / Pericyte', 'Vascular Endothelial'],
    markers: ['ELN', 'MYH11', 'DCN', 'COL1A1'],
    summary: 'Ascending aortic arch rich in elastin-producing fibroblasts and neural-crest/aSHF vascular smooth muscle.'
  },
  {
    code: 'PO',
    name: 'Pulmonary Trunk',
    systemGroup: 'Outflow & Vessels',
    gse106118Cells: 79,
    center3d: [-0.42, 1.42, 0.56],
    radius: 0.34,
    color: '#d90429',
    keyLineages: ['Cardiac Fibroblast', 'Smooth Muscle / Pericyte', 'Vascular Endothelial'],
    markers: ['DCN', 'LUM', 'ELN', 'ACTA2'],
    summary: 'Great arterial trunk exiting the right ventricle with high adventitial fibroblast and mural transcript turnover.'
  },
  {
    code: 'EP',
    name: 'Epicardium',
    systemGroup: 'Layers & Conduction',
    gse106118Cells: 25,
    center3d: [1.38, -0.3, 0.42],
    radius: 0.26,
    color: '#06d6a0',
    keyLineages: ['Epicardial', 'Cardiac Fibroblast'],
    markers: ['WT1', 'UPK3B', 'MSLN', 'ALDH1A2'],
    summary: 'Outer serosal mesothelium supplying EPDCs for coronary vessels and interstitial matrix.'
  },
  {
    code: 'ED',
    name: 'Endocardium',
    systemGroup: 'Layers & Conduction',
    gse106118Cells: 24,
    center3d: [-0.08, -0.35, -0.32],
    radius: 0.26,
    color: '#2ec4b6',
    keyLineages: ['Endocardial Endothelial', 'Vascular Endothelial'],
    markers: ['NPR3', 'EMCN', 'NFATC1', 'PECAM1'],
    summary: 'Innermost endothelial lining signaling myocardial trabeculation and valve cushion morphogenesis.'
  }
];

export const HARMONIZED_INTEGRATION = {
  totalCells: 1_332_765,
  evaluatedCellsGiniAri: 1_331_090,
  datasetsCount: 6,
  harmonizedTypesCount: 48,
  anchorGenesCount: 1_131,
  harmonyDims: 50,
  harmonyMaxIter: 15,
  pureSubClustersTotal: 41_532,
  pureSubClustersK10k: 15_966,
  pureCellsK10k: 1_288_111,
  retentionPctK10k: 96.65,
  fiveLineageSubStates: {
    cardiomyocyte: { states: 19, cells: 115_313 },
    endothelial: { states: 11, cells: null },
    fibroblast: { states: 14, cells: 47_163 },
    immune: { states: 19, cells: null },
    muralEpicardialNeural: { states: 17, cells: 45_408 },
    totalSubStates: 80
  }
};
