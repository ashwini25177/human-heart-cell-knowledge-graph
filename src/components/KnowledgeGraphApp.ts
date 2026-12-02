import {
  CITATIONS,
  LINEAGE_FOREST,
  type LineageNode,
  type NodeRole,
} from '../data/cardiacKnowledge';
import {
  GLOBAL_DEVELOPMENTAL_EPOCHS,
  CURATED_MISSING_CELL_TYPES,
  type CuratedMissingCellType,
} from '../data/globalLifecycleCuration';
import {
  HARMONIZED_CELL_TYPES,
  type HarmonizedCellTypeRecord,
} from '../data/harmonizedTaxonomy';
import type { HeartMarkersPayload } from '../types';

type EntrySource = 'tree' | 'harmonized' | 'curated' | 'original';
type SubTab = 'tree' | 'table';

interface DiscoEntry {
  key: string;
  source: EntrySource;
  label: string;
  parentLabel: string;
  color: string;
  stageOrCohort: string;
  policyOrRole: string;
  aliases: string[];
  markers: string[];
  summary: string;
  caution?: string;
  citationIds: string[];
  badgeText: string;
}

interface TreeNodeSpec {
  id: string;
  label: string;
  color: string;
  entryKey: string;
  children: TreeNodeSpec[];
}

interface TreeLayoutNode {
  id: string;
  label: string;
  color: string;
  entryKey: string;
  hasChildren: boolean;
  expanded: boolean;
  side: 'center' | 'left' | 'right';
  depth: number;
  x: number;
  y: number;
  width: number;
}

const COMPARTMENT_COLORS: Record<string, string> = {
  'Cardiomyocyte & Conduction': '#16a34a',
  'Cardiogenic Mesoderm': '#d97706',
  'Endothelial & Valve': '#ea580c',
  'Epicardial, Mural & Stromal': '#0d9488',
  'Hematopoietic & Immune': '#db2777',
  'Co-Embedded Extracardiac Embryo': '#7c3aed',
  'Descartes Multi-Organ / QC Flag': '#64748b',
};

const ROLE_LABELS: Record<NodeRole, string> = {
  root: 'System Root',
  progenitor: 'Progenitor',
  intermediate: 'Intermediate State',
  terminal: 'Terminal / Mature',
  qc: 'QC / Artifact',
  disease: 'Pathological / Adult Remodel',
};

function nodeColor(node: LineageNode): string {
  const sys = node.system.toLowerCase();
  if (node.role === 'qc') return '#64748b';
  if (sys.includes('extracardiac')) return '#9333ea';
  if (sys.includes('day 0') || sys.includes('early mesoderm')) return '#d97706';
  if (sys.includes('cardiomyocyte') || sys.includes('conduction')) return '#16a34a';
  if (sys.includes('endothelial') || sys.includes('endocard')) return '#ea580c';
  if (sys.includes('epicard') || sys.includes('mural') || sys.includes('fibroblast')) return '#0d9488';
  if (sys.includes('neural crest')) return '#7c3aed';
  if (sys.includes('immune') || sys.includes('hemato')) return '#db2777';
  return '#ea580c';
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function flattenTreeEntries(nodes: LineageNode[], ancestors: string[] = []): DiscoEntry[] {
  const entries: DiscoEntry[] = [];
  for (const n of nodes) {
    const aliases = [
      ...(n.harmonizedLabels ?? []),
      ...(n.originalAliases ?? []),
      ...(n.atlasMatch ? [n.atlasMatch] : []),
    ];
    entries.push({
      key: `tree:${n.id}`,
      source: 'tree',
      label: n.label,
      parentLabel: ancestors.length > 0 ? ancestors[ancestors.length - 1] : n.system,
      color: nodeColor(n),
      stageOrCohort: n.stageWindow,
      policyOrRole: ROLE_LABELS[n.role],
      aliases,
      markers: n.markers,
      summary: n.description,
      caution: n.caution,
      citationIds: n.citationIds,
      badgeText: 'Lineage Tree',
    });
    if (n.children) {
      entries.push(...flattenTreeEntries(n.children, [...ancestors, n.label]));
    }
  }
  return entries;
}

function buildHarmonizedEntry(rec: HarmonizedCellTypeRecord): DiscoEntry {
  return {
    key: `harm:${rec.index}`,
    source: 'harmonized',
    label: rec.label,
    parentLabel: rec.compartment,
    color: COMPARTMENT_COLORS[rec.compartment] ?? '#2563eb',
    stageOrCohort: rec.sourceCohorts.join(' · '),
    policyOrRole: rec.policy,
    aliases: [...rec.originalLabels, ...(rec.variantSpellings ?? [])],
    markers: rec.markers,
    summary: rec.literatureNote,
    caution:
      rec.policy === 'Duplicate Bin (Recommended Merge)' ||
      rec.policy === 'Ambiguous / Ambient QC Flag'
        ? `Harmonized audit policy: ${rec.policy}`
        : undefined,
    citationIds: rec.citationIds,
    badgeText: `Harmonized #${rec.index}`,
  };
}

function buildCuratedEntry(rec: CuratedMissingCellType): DiscoEntry {
  const epoch = GLOBAL_DEVELOPMENTAL_EPOCHS.find(e => e.id === rec.epochId);
  return {
    key: `cur:${rec.id}`,
    source: 'curated',
    label: rec.label,
    parentLabel: epoch?.title ?? rec.epochId,
    color: epoch?.accentColor ?? '#0284c7',
    stageOrCohort: `${rec.stageWindow} · ${rec.referenceCohort}`,
    policyOrRole: rec.gapReason,
    aliases: [rec.referenceCohort],
    markers: rec.canonicalMarkers,
    summary: rec.biologicalRole,
    citationIds: rec.citationIds,
    badgeText: 'Day 0→Adult Curated',
  };
}

function buildOriginalEntries(): DiscoEntry[] {
  const out: DiscoEntry[] = [];
  for (const rec of HARMONIZED_CELL_TYPES) {
    const color = COMPARTMENT_COLORS[rec.compartment] ?? '#2563eb';
    const labels = [...rec.originalLabels, ...(rec.variantSpellings ?? [])];
    labels.forEach((orig, idx) => {
      out.push({
        key: `orig:${rec.index}:${idx}`,
        source: 'original',
        label: orig,
        parentLabel: `${rec.label} (Harmonized #${rec.index})`,
        color,
        stageOrCohort: rec.sourceCohorts.join(' · '),
        policyOrRole: `Original $cell_type → ${rec.label}`,
        aliases: [rec.label, rec.compartment],
        markers: rec.markers,
        summary: `Original source label mapped into Harmonized bin "${rec.label}". ${rec.literatureNote}`,
        citationIds: rec.citationIds,
        badgeText: 'Original $cell_type',
      });
    });
  }
  return out;
}

function harmChildren(label: string, fallbackColor: string): TreeNodeSpec[] {
  const rec = HARMONIZED_CELL_TYPES.find(
    h => h.label.toLowerCase() === label.toLowerCase()
  );
  if (!rec) return [];
  const color = COMPARTMENT_COLORS[rec.compartment] ?? fallbackColor;
  return [...rec.originalLabels, ...(rec.variantSpellings ?? [])].map((orig, idx) => ({
    id: `orig-${rec.index}-${idx}`,
    label: orig,
    color,
    entryKey: `orig:${rec.index}:${idx}`,
    children: [],
  }));
}

function harmNode(
  shortLabel: string,
  harmonizedLabel: string,
  color: string,
  extraChildren: TreeNodeSpec[] = []
): TreeNodeSpec {
  const rec = HARMONIZED_CELL_TYPES.find(
    h => h.label.toLowerCase() === harmonizedLabel.toLowerCase()
  );
  const entryKey = rec ? `harm:${rec.index}` : 'tree:node-ventric-cm';
  const id = rec ? `harm-${rec.index}` : `n-${shortLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  return {
    id,
    label: shortLabel,
    color,
    entryKey,
    children: [...extraChildren, ...(rec ? harmChildren(harmonizedLabel, color) : [])],
  };
}

/**
 * Crisp, shallow 3-4 level biological Human Heart Development tree in DISCO style:
 * Short, clean labels on every node; markers, aliases & citations in the click drawer & table.
 */
function buildBiologicalTreeSpec(): { left: TreeNodeSpec[]; right: TreeNodeSpec[] } {
  const amber = '#d97706';
  const green = '#16a34a';
  const coral = '#ea580c';
  const teal = '#0d9488';
  const purple = '#7c3aed';
  const pink = '#db2777';
  const indigo = '#6366f1';
  const slate = '#64748b';

  const left: TreeNodeSpec[] = [
    {
      id: 'bio-embryo',
      label: 'Pre-Implantation & Gastrula',
      color: amber,
      entryKey: 'tree:root-fertilization',
      children: [
        { id: 'bio-zygote', label: 'Zygote & Morula (E1–E4)', color: amber, entryKey: 'tree:node-preimplant-morula', children: [] },
        { id: 'bio-epiblast', label: 'Epiblast vs Hypoblast / TE (E5–E7)', color: amber, entryKey: 'tree:node-preimplant-epi-pre', children: [] },
        { id: 'bio-cs7', label: 'CS7 Primitive Streak & Nascent Mesoderm', color: amber, entryKey: 'tree:node-cs7-gastrula', children: [] },
      ],
    },
    {
      id: 'bio-cardiogenic',
      label: 'Cardiogenic Mesoderm',
      color: amber,
      entryKey: 'tree:root-cardiogenic',
      children: [
        harmNode('Pro-mesoderm (ProMeso)', 'Pro-mesoderm (ProMeso)', amber),
        harmNode('Lateral plate mesoderm (LPM)', 'Lateral plate mesoderm (LPM)', amber),
        harmNode('First Heart Field (FHF)', 'Cardiomyocyte', amber, [
          { id: 'bio-fhf-node', label: 'Cardiac Crescent (TBX5+ HCN4+)', color: amber, entryKey: 'tree:node-fhf', children: [] },
        ]),
        harmNode('Second Heart Field (SHF)', 'Second heart field (SHF)', amber, [
          { id: 'bio-shf-a', label: 'Anterior SHF (OFT / RV)', color: amber, entryKey: 'tree:node-shf', children: [] },
          { id: 'bio-shf-p', label: 'Posterior SHF (Atria / SAN)', color: amber, entryKey: 'tree:node-shf', children: [] },
        ]),
        harmNode('Pharyngeal mesoderm', 'Pharyngeal mesoderm', amber),
      ],
    },
    {
      id: 'bio-immune',
      label: 'Hematopoietic & Immune',
      color: pink,
      entryKey: 'tree:root-immune',
      children: [
        {
          id: 'bio-macrophage',
          label: 'Cardiac Macrophage',
          color: pink,
          entryKey: 'tree:node-tlf-mac',
          children: [
            { id: 'bio-tlf', label: 'TLF+ Resident Macrophage', color: pink, entryKey: 'tree:node-tlf-mac', children: [] },
            { id: 'bio-ccr2', label: 'CCR2+ Monocyte-Derived Macrophage', color: pink, entryKey: 'tree:node-ccr2-mac', children: [] },
            { id: 'bio-apc', label: 'Antigen-Presenting Macrophage & cDC', color: pink, entryKey: 'tree:node-ccr2-mac', children: [] },
          ],
        },
        harmNode('Myeloid', 'Myeloid', pink),
        harmNode('Lymphoid', 'Lymphoid', pink, [
          { id: 'bio-nk', label: 'NK / CD8+ T / B / Plasma', color: pink, entryKey: 'tree:node-lymphoid', children: [] },
        ]),
        harmNode('Mast cell', 'Mast cell', pink, [
          { id: 'bio-mast-dup', label: 'Mast (duplicate bin)', color: pink, entryKey: 'harm:30', children: [] },
        ]),
        harmNode('Immune / Immune Cell', 'Immune', pink, [
          { id: 'bio-imm-dup', label: 'Immune Cell (duplicate bin)', color: pink, entryKey: 'harm:24', children: [] },
        ]),
        harmNode('Megakaryocytes', 'Megakaryocytes', pink),
        harmNode('Erythroid & Blood', 'Erythroid', pink, [
          { id: 'bio-blood', label: 'Blood (mixed hematopoietic)', color: pink, entryKey: 'harm:5', children: [] },
        ]),
      ],
    },
    {
      id: 'bio-extracardiac',
      label: 'Extracardiac Embryo',
      color: indigo,
      entryKey: 'tree:root-extracardiac',
      children: [
        harmNode('Paraxial mesoderm / Somite', 'Paraxial mesoderm / Somite', indigo),
        harmNode('Intermediate mesoderm', 'Intermediate mesoderm', indigo),
        harmNode('Limb bud mesoderm', 'Limb bud mesoderm', indigo),
        harmNode('Myoblast / Muscle progenitor', 'Myoblast / Muscle progenitor', indigo),
        harmNode('Chondroblast', 'Chondroblast', indigo),
        harmNode('Osteoblast', 'Osteoblast', indigo),
        harmNode('Endoderm / Gut & Hepatic', 'Endoderm / Gut', indigo, [
          harmNode('Hepatic stellate cell', 'Hepatic stellate cell', indigo),
        ]),
        harmNode('Notochord', 'Notochord', indigo),
        harmNode('NMP (Non-Cardiogenic)', 'Neuromesodermal progenitor (NMP)', indigo),
        harmNode('Epithelium', 'Epithelium', indigo),
      ],
    },
    {
      id: 'bio-qc',
      label: 'QC & Descartes Flags',
      color: slate,
      entryKey: 'tree:root-qc',
      children: [
        harmNode('Cycling cells', 'Cycling cells', slate),
        harmNode('CLC_IL5RA positive cells', 'CLC_IL5RA positive cells', slate),
        harmNode('ELF3_AGBL2 positive cells', 'ELF3_AGBL2 positive cells', slate),
        harmNode('SATB2_LRRC7 positive cells', 'SATB2_LRRC7 positive cells', slate),
        { id: 'bio-qc-amb', label: 'Ambient / Dissociation Stress QC', color: slate, entryKey: 'tree:root-qc', children: [] },
      ],
    },
  ];

  const right: TreeNodeSpec[] = [
    {
      id: 'bio-cm',
      label: 'Cardiomyocyte & Conduction',
      color: green,
      entryKey: 'tree:root-cardiomyocyte',
      children: [
        { id: 'bio-cycling-cm', label: 'Early Embryonic & Cycling CM', color: green, entryKey: 'tree:node-early-cm', children: [] },
        harmNode('Cardiomyocyte (Pan-CM)', 'Cardiomyocyte', green),
        harmNode('Atrial Cardiomyocyte', 'Atrial Cardiomyocyte', green),
        harmNode('Ventricular Cardiomyocyte', 'Ventricular Cardiomyocyte', green, [
          { id: 'bio-trab', label: 'Trabecular Ventricular CM', color: green, entryKey: 'tree:node-ventric-cm', children: [] },
          { id: 'bio-comp', label: 'Compact Ventricular CM', color: green, entryKey: 'tree:node-ventric-cm', children: [] },
          { id: 'bio-postnatal', label: 'Postnatal / Adult Maturing CM', color: green, entryKey: 'tree:node-postnatal-cm', children: [] },
          { id: 'bio-adult-dcm', label: 'Adult / Hypertrophic Remodeled CM', color: green, entryKey: 'tree:node-adult-dcm-cm', children: [] },
        ]),
        harmNode('Sinoatrial node (SAN)', 'Sinoatrial node (SAN)', green, [
          { id: 'bio-san-head', label: 'SAN Pacemaker Head & Tail', color: green, entryKey: 'tree:node-conduction', children: [] },
          { id: 'bio-purk', label: 'His-Purkinje Conduction', color: green, entryKey: 'tree:node-conduction', children: [] },
        ]),
        harmNode('Atrioventricular canal', 'Atrioventricular canal', green),
      ],
    },
    {
      id: 'bio-endo',
      label: 'Endocardial & Endothelial',
      color: coral,
      entryKey: 'tree:root-endothelial',
      children: [
        harmNode('Endocardium', 'Endocardium', coral),
        harmNode('Endocardial-derived cell', 'Endocardial-derived cell', coral, [
          { id: 'bio-vic', label: 'Valvular Interstitial Cell (VIC)', color: coral, entryKey: 'tree:node-endomt-vic', children: [] },
        ]),
        harmNode('Arterial endothelium', 'Arterial endothelium', coral),
        harmNode('Endothelial cell', 'Endothelial cell', coral, [
          { id: 'bio-cap-ec', label: 'Coronary Capillary & Venous EC', color: coral, entryKey: 'tree:node-coronary-ec', children: [] },
          { id: 'bio-lymph-ec', label: 'Cardiac Lymphatic EC', color: coral, entryKey: 'tree:node-lymphatic-ec', children: [] },
        ]),
      ],
    },
    {
      id: 'bio-epi-stromal',
      label: 'Epicardial, Fibroblast & Mural',
      color: teal,
      entryKey: 'tree:root-epicardial-mural',
      children: [
        harmNode('Epicardium', 'Epicardium', teal, [
          harmNode('Mesothelial cell', 'Mesothelial cell', teal),
        ]),
        harmNode('Epicardial-derived cell', 'Epicardial-derived cell', teal),
        harmNode('Fibroblast', 'Fibroblast', teal, [
          harmNode('Stromal cell', 'Stromal cell', teal),
          harmNode('Mesenchyme', 'Mesenchyme', teal),
          { id: 'bio-pi16', label: 'Adventitial PI16+ Fibroblast', color: teal, entryKey: 'tree:node-cardiac-fb', children: [] },
        ]),
        harmNode('Pericyte', 'Pericyte', teal),
        harmNode('Smooth muscle cell', 'Smooth muscle cell', teal),
        harmNode('Mural cell', 'Mural cell', teal),
        harmNode('Epicardial fat cell', 'Epicardial fat cell', teal, [
          harmNode('Adipocyte', 'Adipocyte', teal),
        ]),
      ],
    },
    {
      id: 'bio-nc',
      label: 'Cardiac Neural Crest',
      color: purple,
      entryKey: 'tree:root-neural-crest',
      children: [
        { id: 'bio-schwann', label: 'Schwann Cell Precursor & Glia', color: purple, entryKey: 'tree:node-schwann', children: [] },
        { id: 'bio-neuron', label: 'Intrinsic Cardiac Neuron & Chromaffin', color: purple, entryKey: 'tree:node-autonomic-neuron', children: [] },
      ],
    },
  ];

  return { left, right };
}

function matchGse106118Level(entry: DiscoEntry, levels: string[]): string | null {
  const haystack = `${entry.label} ${entry.parentLabel} ${entry.aliases.join(' ')}`.toLowerCase();
  const rules: Array<[RegExp, string]> = [
    [/proliferat|cycling|mki67/, 'Cycling Cardiomyocyte'],
    [/early.*cm|5w.*cm|progenitor|fhf|shf/, 'Early Cardiomyocyte (5W)'],
    [/atrial/, 'Atrial Cardiomyocyte'],
    [/ventricular|\bcm\b|cardiomyocyte|pacemaker|sinoatrial|\bsan\b|purkinje/, 'Ventricular Cardiomyocyte'],
    [/endocard|npr3/, 'Endocardial Endothelial'],
    [/endothel|pecam1|arterial|vascular|lymphatic/, 'Vascular Endothelial'],
    [/epicard|mesothel|wt1|tbx18/, 'Epicardial'],
    [/valve|cushion|\bvic\b|sox9/, 'Valvular Cushion / VIC'],
    [/fibroblast|stromal|mesenchym|postn/, 'Cardiac Fibroblast'],
    [/mural|pericyt|smooth muscle|acta2|myh11/, 'Smooth Muscle / Pericyte'],
    [/lymphoid|t cell|\bnk\b/, 'NK / Lymphoid'],
    [/macrophage|myeloid|immune|monocyt|mast/, 'Cardiac Macrophage'],
    [/erythr|blood|hbb|megakaryo|ambient|qc|doublet|stress|malat1|unannotated/, 'Erythroid (QC)'],
  ];
  for (const [pattern, target] of rules) {
    if (pattern.test(haystack) && levels.includes(target)) return target;
  }
  return null;
}

function layoutBidirectionalTree(
  spec: { left: TreeNodeSpec[]; right: TreeNodeSpec[] },
  expandedIds: Set<string>,
  rootExpanded: boolean
): { nodes: TreeLayoutNode[]; links: Array<{ from: TreeLayoutNode; to: TreeLayoutNode; side: 'left' | 'right' }> } {
  const centerNode: TreeLayoutNode = {
    id: '__root__',
    label: 'Cell Type',
    color: '#ea580c',
    entryKey: 'tree:node-ventric-cm',
    hasChildren: true,
    expanded: rootExpanded,
    side: 'center',
    depth: 0,
    x: 0,
    y: 0,
    width: 96,
  };

  if (!rootExpanded) return { nodes: [centerNode], links: [] };

  const rowGap = 28;
  const depthGap = 64;
  const allNodes: TreeLayoutNode[] = [centerNode];
  const links: Array<{ from: TreeLayoutNode; to: TreeLayoutNode; side: 'left' | 'right' }> = [];

  const measureLeaves = (node: TreeNodeSpec): number => {
    if (node.children.length === 0 || !expandedIds.has(node.id)) return 1;
    return node.children.reduce((sum, c) => sum + measureLeaves(c), 0);
  };

  const labelWidthOf = (text: string): number => Math.max(110, text.length * 6.2 + 24);

  const placeWing = (wingRoots: TreeNodeSpec[], side: 'left' | 'right'): void => {
    const totalLeaves = wingRoots.reduce((s, r) => s + measureLeaves(r), 0);
    let cursorY = -((totalLeaves - 1) * rowGap) / 2;
    const wingNodes: TreeLayoutNode[] = [];

    const placeNode = (node: TreeNodeSpec, depth: number, parentLayout: TreeLayoutNode): number => {
      const isExpanded = node.children.length > 0 && expandedIds.has(node.id);
      const width = labelWidthOf(node.label);

      if (!isExpanded) {
        const y = cursorY;
        cursorY += rowGap;
        const ln: TreeLayoutNode = {
          id: node.id,
          label: node.label,
          color: node.color,
          entryKey: node.entryKey,
          hasChildren: node.children.length > 0,
          expanded: false,
          side,
          depth,
          x: 0,
          y,
          width,
        };
        wingNodes.push(ln);
        links.push({ from: parentLayout, to: ln, side });
        return y;
      }

      const ln: TreeLayoutNode = {
        id: node.id,
        label: node.label,
        color: node.color,
        entryKey: node.entryKey,
        hasChildren: node.children.length > 0,
        expanded: true,
        side,
        depth,
        x: 0,
        y: cursorY,
        width,
      };
      wingNodes.push(ln);
      links.push({ from: parentLayout, to: ln, side });
      const childYs = node.children.map(c => placeNode(c, depth + 1, ln));
      ln.y = (childYs[0] + childYs[childYs.length - 1]) / 2;
      return ln.y;
    };

    for (const r of wingRoots) placeNode(r, 1, centerNode);

    const maxWidthAtDepth = new Map<number, number>();
    maxWidthAtDepth.set(0, centerNode.width / 2);
    for (const n of wingNodes) {
      maxWidthAtDepth.set(n.depth, Math.max(maxWidthAtDepth.get(n.depth) ?? 0, n.width));
    }
    const xAtDepth = new Map<number, number>();
    xAtDepth.set(0, 0);
    const maxDepth = Math.max(0, ...wingNodes.map(n => n.depth));
    for (let d = 1; d <= maxDepth; d++) {
      const prevAnchor = xAtDepth.get(d - 1) ?? 0;
      const prevSpan = maxWidthAtDepth.get(d - 1) ?? 110;
      const offset = prevSpan + depthGap;
      xAtDepth.set(d, side === 'right' ? prevAnchor + offset : prevAnchor - offset);
    }
    for (const n of wingNodes) {
      n.x = xAtDepth.get(n.depth) ?? 0;
    }
    allNodes.push(...wingNodes);
  };

  placeWing(spec.left, 'left');
  placeWing(spec.right, 'right');

  return { nodes: allNodes, links };
}

export function mountKnowledgeGraph(
  root: HTMLElement,
  markersPayload: HeartMarkersPayload | null
): void {
  const treeEntries = flattenTreeEntries(LINEAGE_FOREST);
  const harmonizedEntries = HARMONIZED_CELL_TYPES.map(buildHarmonizedEntry);
  const curatedEntries = CURATED_MISSING_CELL_TYPES.map(buildCuratedEntry);
  const originalEntries = buildOriginalEntries();
  const allEntries: DiscoEntry[] = [
    ...treeEntries,
    ...harmonizedEntries,
    ...curatedEntries,
    ...originalEntries,
  ];
  const bioTreeSpec = buildBiologicalTreeSpec();

  let selectedKey = 'tree:node-ventric-cm';
  let search = '';
  let rootExpanded = true;

  // Clean 2-level default view: all 9 biological roots expanded to show crisp cell types;
  // click + on any cell type to reveal developmental subtypes & original $cell_type labels.
  const expandedIds = new Set<string>([
    'bio-embryo',
    'bio-cardiogenic',
    'bio-immune',
    'bio-extracardiac',
    'bio-qc',
    'bio-cm',
    'bio-endo',
    'bio-epi-stromal',
    'bio-nc',
  ]);

  let zoom = 0.68;
  let panX = 0;
  let panY = 0;
  let hasCentered = false;
  let showInspector = false;

  root.innerHTML = `
    <div class="disco-page">
      <div class="disco-subtabs" role="tablist" aria-label="Cell Type Knowledge Graph views">
        <button type="button" class="disco-subtab" id="disco-subtab-table" role="tab" aria-selected="false">Reference Cell Type (${allEntries.length})</button>
        <button type="button" class="disco-subtab active" id="disco-subtab-tree" role="tab" aria-selected="true">Cell Type Tree</button>
      </div>

      <section id="disco-view-tree" class="disco-tree-view">
        <div class="disco-tree-hint-bar">
          <span class="disco-hint-text">Scroll to zoom &middot; Drag to pan &middot; Click +/- to expand subtypes &amp; $cell_type labels &middot; Click any label for markers &amp; citations</span>
          <div class="disco-tree-toolbar">
            <button type="button" class="btn-secondary" id="disco-tree-expand">Expand All</button>
            <button type="button" class="btn-secondary" id="disco-tree-collapse">Collapse Roots</button>
            <button type="button" class="btn-secondary" id="disco-tree-reset">Reset View</button>
          </div>
        </div>

        <div class="disco-tree-canvas-wrap" id="disco-canvas-wrap">
          <svg id="disco-tree-svg" class="disco-tree-svg" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Human Heart Cell Type Tree">
            <g id="disco-tree-viewport"></g>
          </svg>
        </div>

        <section class="card disco-node-drawer" id="disco-tree-inspector" hidden></section>
      </section>

      <section id="disco-view-table" class="disco-table-view" hidden>
        <div class="card">
          <div class="disco-table-top">
            <div>
              <h3>Reference Cell Type &amp; Ontology Table</h3>
              <p class="muted" id="disco-table-meta"></p>
            </div>
            <input
              type="search"
              id="disco-search"
              class="search-input"
              placeholder="Search cell type, parent, $cell_type alias, or marker..."
              aria-label="Search Reference Cell Type table"
            />
          </div>
          <div class="table-wrapper">
            <table class="audit-table">
              <thead>
                <tr>
                  <th scope="col">Cell Type</th>
                  <th scope="col">Parent / Compartment</th>
                  <th scope="col">Aliases ($cell_type)</th>
                  <th scope="col">Curated Markers</th>
                  <th scope="col">Stage / Policy</th>
                </tr>
              </thead>
              <tbody id="disco-table-body"></tbody>
            </table>
          </div>
        </div>

        <section class="card" id="tree-evidence-drawer" aria-live="polite"></section>
      </section>
    </div>
  `;

  const subtabTableBtn = root.querySelector<HTMLButtonElement>('#disco-subtab-table')!;
  const subtabTreeBtn = root.querySelector<HTMLButtonElement>('#disco-subtab-tree')!;
  const viewTreeEl = root.querySelector<HTMLElement>('#disco-view-tree')!;
  const viewTableEl = root.querySelector<HTMLElement>('#disco-view-table')!;
  const canvasWrap = root.querySelector<HTMLElement>('#disco-canvas-wrap')!;
  const svgEl = root.querySelector<SVGSVGElement>('#disco-tree-svg')!;
  const viewportG = root.querySelector<SVGGElement>('#disco-tree-viewport')!;
  const treeInspectorEl = root.querySelector<HTMLElement>('#disco-tree-inspector')!;
  const expandAllBtn = root.querySelector<HTMLButtonElement>('#disco-tree-expand')!;
  const collapseAllBtn = root.querySelector<HTMLButtonElement>('#disco-tree-collapse')!;
  const resetViewBtn = root.querySelector<HTMLButtonElement>('#disco-tree-reset')!;
  const searchInput = root.querySelector<HTMLInputElement>('#disco-search')!;
  const tableBodyEl = root.querySelector<HTMLElement>('#disco-table-body')!;
  const tableMetaEl = root.querySelector<HTMLElement>('#disco-table-meta')!;
  const tableProfileEl = root.querySelector<HTMLElement>('#tree-evidence-drawer')!;

  const applyTransform = (): void => {
    viewportG.setAttribute('transform', `translate(${panX}, ${panY}) scale(${zoom})`);
  };

  const centerCanvas = (): void => {
    const rect = canvasWrap.getBoundingClientRect();
    panX = (rect.width || 1100) / 2;
    panY = (rect.height || 660) / 2;
    zoom = 0.68;
    hasCentered = true;
    applyTransform();
  };

  const renderProfileInto = (container: HTMLElement, entry: DiscoEntry, closable: boolean): void => {
    const matchedLevel =
      markersPayload ? matchGse106118Level(entry, markersPayload.by_cell_type.levels) : null;
    const levelMeans =
      matchedLevel && markersPayload ? markersPayload.by_cell_type.mean[matchedLevel] : undefined;
    const levelPcts =
      matchedLevel && markersPayload ? markersPayload.by_cell_type.pct[matchedLevel] : undefined;

    const empiricalBarsHtml =
      levelMeans && markersPayload
        ? entry.markers
            .map(g => ({ gene: g, geneIdx: markersPayload.genes.findIndex(m => m.gene === g) }))
            .filter(item => item.geneIdx >= 0)
            .slice(0, 6)
            .map(({ gene, geneIdx }) => {
              const meanVal = levelMeans[geneIdx] ?? 0;
              const pctVal = (levelPcts?.[geneIdx] ?? 0) * 100;
              const widthPct = Math.min(100, Math.round((meanVal / 5.5) * 100));
              return `
                <div class="disco-expr-row">
                  <span class="gene-chip">${escapeHtml(gene)}</span>
                  <div class="disco-expr-track">
                    <div class="disco-expr-fill" style="width:${widthPct}%;background:${entry.color}"></div>
                  </div>
                  <span class="disco-expr-val">${meanVal.toFixed(2)} (${pctVal.toFixed(0)}%)</span>
                </div>
              `;
            })
            .join('')
        : '';

    const citationsHtml = entry.citationIds
      .map(id => CITATIONS[id])
      .filter(Boolean)
      .map(c => `<li><strong>${escapeHtml(c.shortLabel)}</strong> &mdash; ${escapeHtml(c.title)} ${c.doi ? `<a href="https://doi.org/${encodeURIComponent(c.doi)}" target="_blank" rel="noopener noreferrer">DOI &#8599;</a>` : ''}</li>`)
      .join('');

    container.innerHTML = `
      <div class="drawer-head">
        <div>
          <span class="detail-badge">
            <span class="dot" style="background:${entry.color}"></span>
            ${escapeHtml(entry.badgeText)} &middot; ${escapeHtml(entry.policyOrRole)}
          </span>
          <h3>${escapeHtml(entry.label)}</h3>
          <p class="muted"><strong>Parent:</strong> ${escapeHtml(entry.parentLabel)} &middot; <strong>Stage:</strong> ${escapeHtml(entry.stageOrCohort)}</p>
        </div>
        ${closable ? '<button type="button" class="btn-secondary" data-close-inspector>Close</button>' : ''}
      </div>
      <p class="drawer-summary">${escapeHtml(entry.summary)}</p>
      ${entry.caution ? `<div class="caution-box"><strong>Audit Note:</strong> ${escapeHtml(entry.caution)}</div>` : ''}
      <div class="disco-profile-grid">
        <div class="disco-profile-block">
          <h4>Canonical Markers</h4>
          <div class="gene-chips">
            ${entry.markers.map(g => `<span class="gene-chip">${escapeHtml(g)}</span>`).join('') || '<span class="muted">None logged</span>'}
          </div>
          ${entry.aliases.length > 0 ? `<h4 class="disco-subhead">Aliases (<code>$cell_type</code>)</h4><div class="disco-alias-list">${entry.aliases.map(a => `<span class="badge-pill">${escapeHtml(a)}</span>`).join('')}</div>` : ''}
        </div>
        <div class="disco-profile-block">
          <h4>GSE106118 Expression ${matchedLevel ? `(${escapeHtml(matchedLevel)})` : ''}</h4>
          ${empiricalBarsHtml ? `<div class="disco-expr-bars">${empiricalBarsHtml}</div>` : '<p class="muted">No overlapping gene in 101-marker panel.</p>'}
        </div>
      </div>
      <div class="drawer-section">
        <h4>Literature References</h4>
        <ul class="citation-list">${citationsHtml}</ul>
      </div>
    `;

    container.querySelector('[data-close-inspector]')?.addEventListener('click', () => {
      showInspector = false;
      treeInspectorEl.hidden = true;
    });
  };

  const renderTreeSvg = (): void => {
    if (!hasCentered) centerCanvas();
    const { nodes, links } = layoutBidirectionalTree(bioTreeSpec, expandedIds, rootExpanded);

    const linkSvg = links
      .map(({ from, to, side }) => {
        const startX =
          from.side === 'center'
            ? side === 'right'
              ? from.x + from.width / 2
              : from.x - from.width / 2
            : side === 'right'
              ? from.x + from.width
              : from.x - from.width;
        const endX = to.x;
        const midX = (startX + endX) / 2;
        return `<path d="M ${startX} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${endX} ${to.y}" fill="none" stroke="#cbd5e1" stroke-width="1.25" />`;
      })
      .join('');

    const nodeSvg = nodes
      .map(n => {
        const isCenter = n.side === 'center';
        const isLeft = n.side === 'left';
        const lineX1 = isCenter ? n.x - n.width / 2 : isLeft ? n.x - n.width : n.x;
        const lineX2 = isCenter ? n.x + n.width / 2 : isLeft ? n.x : n.x + n.width;
        const textX = isCenter ? n.x : isLeft ? n.x - 10 : n.x + 10;
        const textAnchor = isCenter ? 'middle' : isLeft ? 'end' : 'start';
        const toggleX = isCenter ? n.x + n.width / 2 + 10 : isLeft ? n.x - n.width - 10 : n.x + n.width + 10;
        const isSelected = n.entryKey === selectedKey && showInspector;

        return `
          <g class="disco-svg-node${isSelected ? ' selected' : ''}" data-entry-key="${escapeHtml(n.entryKey)}">
            <text x="${textX}" y="${n.y - 4}" text-anchor="${textAnchor}" class="disco-svg-label">${escapeHtml(n.label)}</text>
            <line x1="${lineX1}" y1="${n.y}" x2="${lineX2}" y2="${n.y}" stroke="${n.color}" stroke-width="${isSelected ? 3 : 2}" stroke-linecap="round" />
            ${
              n.hasChildren
                ? `
                  <g class="disco-svg-toggle" data-toggle-id="${escapeHtml(n.id)}" transform="translate(${toggleX}, ${n.y})">
                    <circle r="14" fill="transparent" />
                    <circle r="8.5" fill="#ffffff" stroke="#64748b" stroke-width="1.3" />
                    <text x="0" y="3.8" text-anchor="middle" class="disco-svg-plusminus">${n.expanded ? '−' : '+'}</text>
                  </g>
                `
                : ''
            }
          </g>
        `;
      })
      .join('');

    viewportG.innerHTML = `${linkSvg}${nodeSvg}`;
    applyTransform();
  };

  const renderTable = (): void => {
    const q = search.trim().toLowerCase();
    const rows = allEntries.filter(e => {
      if (!q) return true;
      return (
        e.label.toLowerCase().includes(q) ||
        e.parentLabel.toLowerCase().includes(q) ||
        e.aliases.some(a => a.toLowerCase().includes(q)) ||
        e.markers.some(m => m.toLowerCase().includes(q))
      );
    });

    tableMetaEl.textContent = `Showing ${rows.length} of ${allEntries.length} records (36 Lineage + 48 Harmonized + 20 Curated + ${originalEntries.length} Original $cell_type)`;
    const activeEntry = allEntries.find(e => e.key === selectedKey) ?? rows[0] ?? allEntries[0];
    if (activeEntry) renderProfileInto(tableProfileEl, activeEntry, false);

    tableBodyEl.innerHTML = rows
      .map(e => {
        const isActive = e.key === selectedKey ? ' active' : '';
        const aliasText = e.aliases.slice(0, 3).join('; ') + (e.aliases.length > 3 ? ` (+${e.aliases.length - 3})` : '');
        return `
          <tr class="disco-table-row${isActive}" data-entry-key="${escapeHtml(e.key)}" tabindex="0">
            <td>
              <div class="disco-cell-name">
                <span class="dot" style="background:${e.color}"></span>
                <strong>${escapeHtml(e.label)}</strong>
              </div>
              <span class="disco-source-tag">${escapeHtml(e.badgeText)}</span>
            </td>
            <td>${escapeHtml(e.parentLabel)}</td>
            <td class="disco-alias-col">${escapeHtml(aliasText || '—')}</td>
            <td>
              <div class="disco-marker-inline">
                ${e.markers.slice(0, 4).map(g => `<span class="gene-chip">${escapeHtml(g)}</span>`).join('')}
              </div>
            </td>
            <td><span class="badge-pill">${escapeHtml(e.policyOrRole)}</span></td>
          </tr>
        `;
      })
      .join('');
  };

  const switchSubTab = (tab: SubTab): void => {
    const isTree = tab === 'tree';
    subtabTreeBtn.classList.toggle('active', isTree);
    subtabTreeBtn.setAttribute('aria-selected', String(isTree));
    subtabTableBtn.classList.toggle('active', !isTree);
    subtabTableBtn.setAttribute('aria-selected', String(!isTree));
    viewTreeEl.hidden = !isTree;
    viewTableEl.hidden = isTree;
    if (isTree) {
      if (!hasCentered) centerCanvas();
      renderTreeSvg();
    } else {
      renderTable();
    }
  };

  subtabTreeBtn.addEventListener('click', () => switchSubTab('tree'));
  subtabTableBtn.addEventListener('click', () => switchSubTab('table'));

  let dragging = false;
  let dragMoved = false;
  let startX = 0;
  let startY = 0;
  let startPanX = 0;
  let startPanY = 0;

  canvasWrap.addEventListener('pointerdown', ev => {
    dragMoved = false;
    if ((ev.target as Element).closest('.disco-svg-toggle')) return;
    dragging = true;
    startX = ev.clientX;
    startY = ev.clientY;
    startPanX = panX;
    startPanY = panY;
    canvasWrap.classList.add('panning');
  });

  window.addEventListener('pointermove', ev => {
    if (!dragging) return;
    const dx = ev.clientX - startX;
    const dy = ev.clientY - startY;
    if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragMoved = true;
    panX = startPanX + dx;
    panY = startPanY + dy;
    applyTransform();
  });

  window.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    canvasWrap.classList.remove('panning');
  });

  canvasWrap.addEventListener('wheel', ev => {
    ev.preventDefault();
    const rect = svgEl.getBoundingClientRect();
    const mx = ev.clientX - rect.left;
    const my = ev.clientY - rect.top;
    const factor = ev.deltaY < 0 ? 1.1 : 0.9;
    const nextZoom = Math.min(2.4, Math.max(0.2, zoom * factor));
    panX = mx - ((mx - panX) / zoom) * nextZoom;
    panY = my - ((my - panY) / zoom) * nextZoom;
    zoom = nextZoom;
    applyTransform();
  }, { passive: false });

  svgEl.addEventListener('click', ev => {
    const toggleEl = (ev.target as Element).closest<SVGGElement>('[data-toggle-id]');
    if (toggleEl?.dataset.toggleId) {
      ev.stopPropagation();
      dragMoved = false;
      const id = toggleEl.dataset.toggleId;
      if (id === '__root__') {
        rootExpanded = !rootExpanded;
      } else if (expandedIds.has(id)) {
        expandedIds.delete(id);
      } else {
        expandedIds.add(id);
      }
      renderTreeSvg();
      return;
    }
    if (dragMoved) {
      dragMoved = false;
      return;
    }
    const nodeEl = (ev.target as Element).closest<SVGGElement>('[data-entry-key]');
    if (nodeEl?.dataset.entryKey) {
      selectedKey = nodeEl.dataset.entryKey;
      const entry = allEntries.find(e => e.key === selectedKey);
      if (entry) {
        showInspector = true;
        treeInspectorEl.hidden = false;
        renderProfileInto(treeInspectorEl, entry, true);
        renderTreeSvg();
      }
    }
  });

  expandAllBtn.addEventListener('click', () => {
    rootExpanded = true;
    const addAll = (nodes: TreeNodeSpec[]) => {
      for (const n of nodes) {
        if (n.children.length > 0) {
          expandedIds.add(n.id);
          addAll(n.children);
        }
      }
    };
    addAll(bioTreeSpec.left);
    addAll(bioTreeSpec.right);
    renderTreeSvg();
  });

  collapseAllBtn.addEventListener('click', () => {
    rootExpanded = true;
    expandedIds.clear();
    renderTreeSvg();
  });

  resetViewBtn.addEventListener('click', () => centerCanvas());

  searchInput.addEventListener('input', () => {
    search = searchInput.value;
    renderTable();
  });

  tableBodyEl.addEventListener('click', ev => {
    const row = (ev.target as HTMLElement).closest<HTMLTableRowElement>('[data-entry-key]');
    if (!row?.dataset.entryKey) return;
    selectedKey = row.dataset.entryKey;
    renderTable();
  });

  switchSubTab('tree');
}
