export interface CuratedMarkerMeta {
  gene: string;
  lineage: string;
  role: string;
}

export interface MarkerGroupSummary {
  levels: string[];
  mean: Record<string, number[]>;
  pct: Record<string, number[]>;
}

export interface DynamicalGeneRow {
  rank: number;
  gene: string;
  ensembl_id: string;
  fit_likelihood: number;
  fit_alpha: number;
  fit_beta: number;
  fit_gamma: number;
  fit_t_: number;
  fit_r2: number;
}

export interface HeartMarkersPayload {
  dataset: string;
  n_cells: number;
  n_raw_genes: number;
  genes: CuratedMarkerMeta[];
  by_cell_type: MarkerGroupSummary;
  top100_dynamical_genes: DynamicalGeneRow[];
}
