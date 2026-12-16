// Database Types

export interface SanitizedTestCase {
  id: string;
  area: string;
  scenario: string;
  expected: string;
  layer: 'PHPUnit' | 'Playwright' | 'UAT';
}

export interface ArchitectureDecision {
  code: string;
  title: string;
  context: string;
  decision: string;
  tradeoff: string;
}

export interface EngineeringArtifacts {
  summary_note?: string;
  artifact_badges?: string[];
  adrs?: ArchitectureDecision[];
  test_cases?: SanitizedTestCase[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  summary?: string | null;
  challenge?: string | null;
  contribution?: string | null;
  key_features?: string[] | null;
  category?: string | null;
  image_url: string | null;
  tech_stack: string[] | null;
  demo_url: string | null;
  repo_url: string | null;
  sort_order: number;
  additional_images?: string[] | null;
  engineering_artifacts?: EngineeringArtifacts | null;
  created_at: string;
}
