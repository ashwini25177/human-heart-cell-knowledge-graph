import './style.css';
import { mountKnowledgeGraph } from './components/KnowledgeGraphApp';
import type { HeartMarkersPayload } from './types';

async function bootstrap(): Promise<void> {
  const root = document.getElementById('app');
  if (!root) return;

  let markersPayload: HeartMarkersPayload | null = null;
  try {
    const res = await fetch('./data/heart_markers.json');
    if (res.ok) {
      markersPayload = (await res.json()) as HeartMarkersPayload;
    }
  } catch {
    markersPayload = null;
  }

  mountKnowledgeGraph(root, markersPayload);
}

void bootstrap();
