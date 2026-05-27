export interface NewsItem {
  id: string;
  content: string;
  source: string;
  timestamp: string;
  propagationNodes: number; // Simulated graph node count
  credibilityScore: number; // 0-1
  isFake: boolean;
  confidence: number; // 0-1
  type: 'training' | 'test';
  reasoning?: string;
  processed?: boolean;
}

export interface ModelOption {
  name: string;
  displayName: string;
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  ANALYZE = 'ANALYZE',
  DATASET = 'DATASET',
  SETTINGS = 'SETTINGS',
}

export interface AnalysisResult {
  isFake: boolean;
  confidence: number;
  nodes: number;
  reasoning: string;
  socialGraphRisk: number; // 0-1
}