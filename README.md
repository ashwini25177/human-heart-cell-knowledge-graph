# Human Heart Development — Cell Type Knowledge Graph

Interactive, literature-audited **Cell Type Knowledge Graph** for human heart development from **Day 0 Fertilization to Adult**, inspired by DISCO (`/cell_type`).

## Features
- **Cell Type Tree**: Bidirectional interactive SVG dendrogram (`Scroll to zoom · Drag to pan · Click +/- to expand/collapse nodes`) across all `36` audited developmental lineage nodes.
- **Reference Cell Type Table**: Searchable `104`-entry compendium unifying `36` lineage nodes, `48` `Harmonized_cell_type_annotation` bins (`1.33M` Harmony reference), and `20` Day 0→Adult curated gap populations.
- **Empirical GSE106118 Marker & Citation Drawer**: Click any node or table row to inspect canonical markers, `$cell_type` original aliases, empirical `log1p(CP10k)` expression bars, and primary literature DOIs (`28` verified references in `REFERENCES.bib`).

## Local Development
```bash
npm install
npm run dev
npm run build
```
